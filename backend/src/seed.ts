import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';
import { readFileSync } from 'fs';
import { join } from 'path';

interface SeedConfig {
  counts: {
    users: number;
    properties: number;
    announcements: number;
    agencies: number;
    amenities: number;
    appliances: number;
  };
  priceRanges: {
    apartment: {
      sale: { min: number; max: number; currencies: string[] };
      rent: { min: number; max: number; currencies: string[] };
    };
    house: {
      sale: { min: number; max: number; currencies: string[] };
      rent: { min: number; max: number; currencies: string[] };
    };
    commercial: {
      sale: { min: number; max: number; currencies: string[] };
      rent: { min: number; max: number; currencies: string[] };
    };
  };
  locations: {
    districts: string[];
    streets: string[];
  };
  features: {
    includePhotos: boolean;
    includeAmenities: boolean;
    includeAppliances: boolean;
    includeNearby: boolean;
    includeFeatures: boolean;
  };
  currencies: Array<{
    code: string;
    symbol: string;
    name: string;
    rateToUsd: number;
  }>;
  propertyTypes: Array<{
    type: string;
    subtypes: string[];
  }>;
  amenities: Array<{
    category: string;
    name: string;
    icon: string;
  }>;
  appliances: Array<{
    name: string;
    category: string;
  }>;
  announcementTitles: {
    apartment: { sale: string[]; rent: string[] };
    house: { sale: string[]; rent: string[] };
    commercial: { sale: string[]; rent: string[] };
  };
  announcementDescriptions: {
    apartment: { sale: string[]; rent: string[] };
    house: { sale: string[]; rent: string[] };
    commercial: { sale: string[]; rent: string[] };
  };
}

const config: SeedConfig = JSON.parse(readFileSync(join(process.cwd(), 'seed.config.json'), 'utf8'));

const prisma = new PrismaClient();

// Generate high-resolution photo URLs (1000-2000px width)
function generatePhotoUrl(width: number, height: number, index: number): string {
  const baseUrl = 'https://picsum.photos';
  return `${baseUrl}/${width}/${height}?random=${index}`;
}

// Generate realistic Lviv coordinates
function generateLvivCoordinates(): { latitude: number; longitude: number } {
  // Lviv center coordinates
  const centerLat = 49.8397;
  const centerLng = 24.0297;
  
  // Add some random offset within Lviv area
  const latOffset = (Math.random() - 0.5) * 0.02; // ~2km radius
  const lngOffset = (Math.random() - 0.5) * 0.02;
  
  return {
    latitude: centerLat + latOffset,
    longitude: centerLng + lngOffset
  };
}

// Generate realistic property data
function generatePropertyData(index: number) {
  const propertyType = faker.helpers.arrayElement(config.propertyTypes);
  const subtype = faker.helpers.arrayElement(propertyType.subtypes);
  const district = faker.helpers.arrayElement(config.locations.districts);
  const street = faker.helpers.arrayElement(config.locations.streets);
  const coordinates = generateLvivCoordinates();
  
  const priceRange = config.priceRanges[propertyType.type as keyof typeof config.priceRanges].sale;
  const basePrice = faker.number.int({ 
    min: priceRange.min, 
    max: priceRange.max 
  });
  
  return {
    type: propertyType.type,
    subtype,
    address: `${street}, ${faker.number.int({ min: 1, max: 200 })}`,
    district,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    price: basePrice,
    areaTotal: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 30, max: 120 }) :
      faker.number.int({ min: 80, max: 300 }),
    areaLiving: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 20, max: 80 }) : null,
    areaKitchen: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 8, max: 25 }) : null,
    floor: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 1, max: 20 }) : null,
    totalFloors: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 5, max: 25 }) : null,
    rooms: propertyType.type === 'apartment' ? 
      faker.number.int({ min: 1, max: 5 }) : null
  };
}

// Generate announcement data with proper type (sale/rent)
function generateAnnouncementData(propertyId: number, agentId: number, agencyId: number | null, propertyType: string, currencies: any[]) {
  const announcementType = faker.helpers.arrayElement(['sale', 'rent'] as const);
  const priceRange = config.priceRanges[propertyType as keyof typeof config.priceRanges][announcementType];
  const currencyCode = faker.helpers.arrayElement(priceRange.currencies);
  const currency = currencies.find(c => c.code === currencyCode)!;
  
  const titles = config.announcementTitles[propertyType as keyof typeof config.announcementTitles][announcementType];
  const descriptions = config.announcementDescriptions[propertyType as keyof typeof config.announcementDescriptions][announcementType];
  
  return {
    propertyId,
    agentId,
    agencyId,
    type: announcementType,
    title: faker.helpers.arrayElement(titles),
    description: faker.helpers.arrayElement(descriptions),
    price: faker.number.int({ min: priceRange.min, max: priceRange.max }),
    currencyId: currency.id,
    status: faker.helpers.arrayElement(['active', 'pending', 'sold']),
    showStart: faker.date.recent({ days: 30 }),
    showEnd: faker.date.future({ years: 1 }),
    availableDays: 'Пн-Пт, Сб-Нд',
    availableHours: '9:00-18:00',
    viewsCount: faker.number.int({ min: 0, max: 1000 }),
    favoritesCount: faker.number.int({ min: 0, max: 50 }),
    commentsCount: faker.number.int({ min: 0, max: 20 })
  };
}

async function main() {
  console.log('🌱 Starting database seeding...');
  console.log('📋 Configuration:', {
    users: config.counts.users,
    properties: config.counts.properties,
    announcements: config.counts.announcements,
    agencies: config.counts.agencies
  });

  // Clear existing data
  console.log('🧹 Clearing existing data...');
  await prisma.$transaction([
    prisma.propertyTag.deleteMany(),
    prisma.propertyPhoto.deleteMany(),
    prisma.propertyFeature.deleteMany(),
    prisma.propertyAmenity.deleteMany(),
    prisma.propertyAppliance.deleteMany(),
    prisma.propertyNearby.deleteMany(),
    prisma.propertyView.deleteMany(),
    prisma.propertyHistory.deleteMany(),
    prisma.favorite.deleteMany(),
    prisma.review.deleteMany(),
    prisma.propertyAnnouncement.deleteMany(),
    prisma.property.deleteMany(),
    prisma.userSession.deleteMany(),
    prisma.user.deleteMany(),
    prisma.agency.deleteMany(),
    prisma.currency.deleteMany(),
    prisma.amenity.deleteMany(),
    prisma.appliance.deleteMany(),
    prisma.tag.deleteMany(),
    prisma.city.deleteMany(),
    prisma.district.deleteMany(),
    prisma.propertyCategory.deleteMany(),
    prisma.propertyType.deleteMany(),
    prisma.auditLog.deleteMany(),
    prisma.systemLog.deleteMany(),
  ]);

  // Create currencies
  console.log('💰 Creating currencies...');
  const createdCurrencies = await Promise.all(
    config.currencies.map(currency => 
      prisma.currency.create({ data: currency })
    )
  );
  console.log(`✅ Created ${createdCurrencies.length} currencies`);

  // Create amenities
  console.log('🏢 Creating amenities...');
  const createdAmenities = await Promise.all(
    config.amenities.map(amenity => 
      prisma.amenity.create({ data: amenity })
    )
  );
  console.log(`✅ Created ${createdAmenities.length} amenities`);

  // Create appliances
  console.log('🔧 Creating appliances...');
  const createdAppliances = await Promise.all(
    config.appliances.map(appliance => 
      prisma.appliance.create({ data: appliance })
    )
  );
  console.log(`✅ Created ${createdAppliances.length} appliances`);

  // Create agencies
  console.log('🏢 Creating agencies...');
  const agencies = [];
  for (let i = 0; i < config.counts.agencies; i++) {
    const agency = await prisma.agency.create({
      data: {
        name: faker.company.name(),
        logo: faker.image.url(),
        phone: faker.phone.number(),
        email: faker.internet.email(),
        description: faker.lorem.paragraph(),
        address: faker.location.streetAddress(),
        rating: faker.number.float({ min: 3.0, max: 5.0, fractionDigits: 1 }),
        website: faker.internet.url(),
        verified: faker.datatype.boolean(),
      },
    });
    agencies.push(agency);
  }
  console.log(`✅ Created ${agencies.length} agencies`);

  // Create users
  console.log('👥 Creating users...');
  const users = [];
  for (let i = 0; i < config.counts.users; i++) {
    const user = await prisma.user.create({
      data: {
        role: faker.helpers.arrayElement(['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN']),
        name: faker.person.fullName(),
        phone: faker.phone.number(),
        email: faker.internet.email(),
        passwordHash: '$2b$10$example.hash.for.testing',
        photo: faker.image.avatar(),
        rating: faker.number.float({ min: 0, max: 5, fractionDigits: 1 }),
        agencyId: faker.helpers.arrayElement(agencies).id,
        socialLinks: JSON.stringify({
          facebook: faker.internet.url(),
          instagram: faker.internet.url(),
        }),
        verified: faker.datatype.boolean(),
        twoFactorEnabled: faker.datatype.boolean(),
        lastLoginAt: faker.date.recent(),
        loginAttempts: faker.number.int({ min: 0, max: 5 }),
      },
    });
    users.push(user);
  }
  console.log(`✅ Created ${users.length} users`);

  // Create properties
  console.log('🏠 Creating properties...');
  const properties = [];
  for (let i = 0; i < config.counts.properties; i++) {
    const propertyData = generatePropertyData(i);
    const createdBy = faker.helpers.arrayElement(users);
    const updatedBy = faker.helpers.arrayElement(users);
    const currency = faker.helpers.arrayElement(createdCurrencies);

    const property = await prisma.property.create({
      data: {
        ...propertyData,
        currency: { connect: { id: currency.id } },
        createdBy: { connect: { id: createdBy.id } },
        updatedBy: { connect: { id: updatedBy.id } },
      },
    });
    properties.push(property);

    // Add photos if enabled
    if (config.features.includePhotos) {
      const photoCount = faker.number.int({ min: 3, max: 10 });
      for (let j = 0; j < photoCount; j++) {
        await prisma.propertyPhoto.create({
          data: {
            propertyId: property.id,
            url: generatePhotoUrl(
              faker.number.int({ min: 1000, max: 2000 }),
              faker.number.int({ min: 800, max: 1500 }),
              i * 100 + j
            ),
            position: j,
            isMain: j === 0,
            fileSize: faker.number.int({ min: 100000, max: 5000000 }),
            mimeType: 'image/jpeg',
            width: faker.number.int({ min: 1000, max: 2000 }),
            height: faker.number.int({ min: 800, max: 1500 }),
          },
        });
      }
    }

    // Add amenities if enabled
    if (config.features.includeAmenities) {
      const amenityCount = faker.number.int({ min: 2, max: 6 });
      const selectedAmenities = faker.helpers.arrayElements(createdAmenities, amenityCount);
      for (const amenity of selectedAmenities) {
        await prisma.propertyAmenity.create({
          data: {
            propertyId: property.id,
            amenityId: amenity.id,
          },
        });
      }
    }

    // Add appliances if enabled
    if (config.features.includeAppliances) {
      const applianceCount = faker.number.int({ min: 2, max: 5 });
      const selectedAppliances = faker.helpers.arrayElements(createdAppliances, applianceCount);
      for (const appliance of selectedAppliances) {
        await prisma.propertyAppliance.create({
          data: {
            propertyId: property.id,
            applianceId: appliance.id,
            condition: faker.helpers.arrayElement(['new', 'good', 'fair', 'needs_repair']),
            notes: faker.lorem.sentence(),
          },
        });
      }
    }

    // Add nearby places if enabled
    if (config.features.includeNearby) {
      const nearbyCount = faker.number.int({ min: 3, max: 8 });
      for (let j = 0; j < nearbyCount; j++) {
        await prisma.propertyNearby.create({
          data: {
            propertyId: property.id,
            type: faker.helpers.arrayElement(['transport', 'education', 'shopping', 'healthcare', 'entertainment']),
            name: faker.company.name(),
            distanceMinutes: faker.number.int({ min: 5, max: 30 }),
            coordinates: `${faker.location.latitude()},${faker.location.longitude()}`,
          },
        });
      }
    }

    // Add features if enabled
    if (config.features.includeFeatures) {
      await prisma.propertyFeature.create({
        data: {
          propertyId: property.id,
          condition: faker.helpers.arrayElement(['excellent', 'good', 'fair', 'needs_repair']),
          furniture: faker.helpers.arrayElement(['furnished', 'partially_furnished', 'unfurnished']),
          heating: faker.helpers.arrayElement(['central', 'individual', 'floor', 'none']),
          multimedia: faker.helpers.arrayElement(['cable', 'satellite', 'internet', 'none']),
          bathroom: faker.helpers.arrayElement(['private', 'shared', 'separate']),
          repairStatus: faker.helpers.arrayElement(['new', 'renovated', 'good', 'needs_repair']),
          depositOptions: faker.helpers.arrayElement(['1_month', '2_months', '3_months', 'negotiable']),
          security: faker.helpers.arrayElement(['concierge', 'security_system', 'gated', 'none']),
        },
      });
    }
  }
  console.log(`✅ Created ${properties.length} properties`);

  // Create announcements
  console.log('📢 Creating announcements...');
  const announcements = [];
  for (let i = 0; i < config.counts.announcements; i++) {
    const property = faker.helpers.arrayElement(properties);
    const agent = faker.helpers.arrayElement(users);
    const agency = faker.helpers.arrayElement(agencies);
    const announcementData = generateAnnouncementData(property.id, agent.id, agency.id, property.type, createdCurrencies);

    const announcement = await prisma.propertyAnnouncement.create({
      data: announcementData,
    });
    announcements.push(announcement);
  }
  console.log(`✅ Created ${announcements.length} announcements`);

  // Create some views, favorites, and reviews
  console.log('👁️ Creating views, favorites, and reviews...');
  for (const property of properties) {
    // Add some views
    const viewCount = faker.number.int({ min: 0, max: 50 });
    for (let i = 0; i < viewCount; i++) {
      await prisma.propertyView.create({
        data: {
          propertyId: property.id,
          ipAddress: faker.internet.ip(),
          userAgent: faker.internet.userAgent(),
          viewedAt: faker.date.recent(),
        },
      });
    }

    // Add some favorites (with unique constraint check)
    const favoriteCount = faker.number.int({ min: 0, max: 10 });
    const selectedUsers = faker.helpers.arrayElements(users, Math.min(favoriteCount, users.length));
    for (const user of selectedUsers) {
      try {
        await prisma.favorite.create({
          data: {
            propertyId: property.id,
            userId: user.id,
          },
        });
      } catch (error) {
        // Skip if favorite already exists (unique constraint)
        continue;
      }
    }

    // Add some reviews
    const reviewCount = faker.number.int({ min: 0, max: 5 });
    for (let i = 0; i < reviewCount; i++) {
      const user = faker.helpers.arrayElement(users);
      await prisma.review.create({
        data: {
          propertyId: property.id,
          userId: user.id,
          userName: user.name,
          photo: user.photo,
          text: faker.lorem.paragraph(),
          rating: faker.number.int({ min: 1, max: 5 }),
        },
      });
    }
  }

  console.log('🎉 Database seeding completed successfully!');
  console.log('📊 Summary:');
  console.log(`  - Users: ${users.length}`);
  console.log(`  - Properties: ${properties.length}`);
  console.log(`  - Announcements: ${announcements.length}`);
  console.log(`  - Agencies: ${agencies.length}`);
  console.log(`  - Currencies: ${createdCurrencies.length}`);
  console.log(`  - Amenities: ${createdAmenities.length}`);
  console.log(`  - Appliances: ${createdAppliances.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 