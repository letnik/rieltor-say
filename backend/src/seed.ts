import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

// Lviv districts and addresses
const LVIV_DISTRICTS = [
  'Галицький район',
  'Залізничний район', 
  'Личаківський район',
  'Сихівський район',
  'Франківський район',
  'Шевченківський район'
];

const LVIV_STREETS = [
  'вул. Сихівська',
  'вул. Личаківська', 
  'вул. Франка',
  'вул. Городоцька',
  'вул. Саксаганського',
  'вул. Коперника',
  'вул. Левицького',
  'вул. Винниченка',
  'вул. Стефаника',
  'вул. Шевченка',
  'вул. Львівська',
  'вул. Зелена',
  'вул. Сонячна',
  'вул. Лесі Українки',
  'вул. Княгині Ольги',
  'вул. Святого Юра',
  'вул. Кривчицька',
  'вул. Сихівська',
  'вул. Наукова',
  'вул. Університетська',
  'вул. Дорошенка'
];

const PROPERTY_TYPES = [
  { type: 'apartment', subtypes: ['studio', '1-room', '2-room', '3-room', '4-room', '5-room'] },
  { type: 'house', subtypes: ['private', 'townhouse', 'cottage'] },
  { type: 'commercial', subtypes: ['office', 'shop', 'warehouse', 'restaurant'] }
];

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', rateToUsd: 1.0 },
  { code: 'EUR', symbol: '€', name: 'Euro', rateToUsd: 1.1 },
  { code: 'UAH', symbol: '₴', name: 'Ukrainian Hryvnia', rateToUsd: 0.027 }
];

const AMENITIES = [
  { category: 'transport', name: 'Метро', icon: '🚇' },
  { category: 'transport', name: 'Автобусна зупинка', icon: '🚌' },
  { category: 'transport', name: 'Тролейбусна зупинка', icon: '🚎' },
  { category: 'education', name: 'Школа', icon: '🏫' },
  { category: 'education', name: 'Дитсадок', icon: '🏫' },
  { category: 'education', name: 'Університет', icon: '🎓' },
  { category: 'shopping', name: 'Супермаркет', icon: '🛒' },
  { category: 'shopping', name: 'Торговий центр', icon: '🏬' },
  { category: 'healthcare', name: 'Лікарня', icon: '🏥' },
  { category: 'healthcare', name: 'Поліклініка', icon: '🏥' },
  { category: 'entertainment', name: 'Парк', icon: '🌳' },
  { category: 'entertainment', name: 'Кінотеатр', icon: '🎬' },
  { category: 'entertainment', name: 'Ресторан', icon: '🍽️' },
  { category: 'entertainment', name: 'Кафе', icon: '☕' },
  { category: 'sports', name: 'Спортзал', icon: '💪' },
  { category: 'sports', name: 'Басейн', icon: '🏊' }
];

const APPLIANCES = [
  { name: 'Холодильник', category: 'kitchen' },
  { name: 'Пральна машина', category: 'laundry' },
  { name: 'Посудомийна машина', category: 'kitchen' },
  { name: 'Мікрохвильова піч', category: 'kitchen' },
  { name: 'Кондиціонер', category: 'climate' },
  { name: 'Телевізор', category: 'entertainment' },
  { name: 'Wi-Fi', category: 'internet' },
  { name: 'Опалення', category: 'climate' }
];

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
  const propertyType = faker.helpers.arrayElement(PROPERTY_TYPES);
  const subtype = faker.helpers.arrayElement(propertyType.subtypes);
  const district = faker.helpers.arrayElement(LVIV_DISTRICTS);
  const street = faker.helpers.arrayElement(LVIV_STREETS);
  const coordinates = generateLvivCoordinates();
  
  const basePrice = propertyType.type === 'apartment' ? 
    faker.number.int({ min: 30000, max: 200000 }) :
    propertyType.type === 'house' ? 
    faker.number.int({ min: 100000, max: 500000 }) :
    faker.number.int({ min: 50000, max: 300000 });
  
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

// Generate announcement data
function generateAnnouncementData(propertyId: number, agentId: number, agencyId: number | null) {
  const titles = [
    'Сучасна квартира в центрі Львова',
    'Затишна квартира з ремонтом',
    'Новобудова в престижному районі',
    'Квартира з видом на місто',
    'Стильна квартира для молодої сім\'ї',
    'Квартира біля парку',
    'Квартира з підземним паркінгом',
    'Світла квартира з балконом',
    'Квартира з меблями',
    'Елітна квартира в історичному центрі'
  ];
  
  const descriptions = [
    'Чудова квартира в самому серці Львова. Сучасний ремонт, зручне розташування, всі зручності поруч.',
    'Затишна квартира з якісним ремонтом. Ідеально підходить для сім\'ї або для інвестицій.',
    'Нова квартира в сучасному будинку. Відмінна інфраструктура, транспортна доступність.',
    'Стильна квартира з видом на історичний центр. Унікальне розташування та атмосфера.',
    'Світла квартира з балконом. Сучасне планування та якісні матеріали.',
    'Квартира з підземним паркінгом. Безпека та комфорт для вашого автомобіля.',
    'Затишна квартира біля парку. Свіже повітря та відпочинок поруч.',
    'Елітна квартира в історичному будинку. Унікальна архітектура та атмосфера.',
    'Сучасна квартира з меблями. Готовність до заселення.',
    'Квартира для молодих. Сучасний дизайн та функціональність.'
  ];
  
  return {
    propertyId,
    agentId,
    agencyId,
    title: faker.helpers.arrayElement(titles),
    description: faker.helpers.arrayElement(descriptions),
    price: faker.number.int({ min: 25000, max: 250000 }),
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
    prisma.userSession.deleteMany(),
    prisma.userFilter.deleteMany(),
    prisma.currencyRate.deleteMany()
  ]);

  // Create currencies
  console.log('💰 Creating currencies...');
  const currencies = await Promise.all(
    CURRENCIES.map(currency => 
      prisma.currency.create({ data: currency })
    )
  );
  const usdCurrency = currencies.find(c => c.code === 'USD')!;

  // Create amenities
  console.log('🏠 Creating amenities...');
  const amenities = await Promise.all(
    AMENITIES.map(amenity => 
      prisma.amenity.create({ data: amenity })
    )
  );

  // Create appliances
  console.log('🔧 Creating appliances...');
  const appliances = await Promise.all(
    APPLIANCES.map(appliance => 
      prisma.appliance.create({ data: appliance })
    )
  );

  // Create agencies
  console.log('🏢 Creating agencies...');
  const agencies = await Promise.all([
    prisma.agency.create({
      data: {
        name: 'Львівська нерухомість',
        logo: 'https://picsum.photos/200/200?random=1',
        phone: '+380322123456',
        email: 'info@lviv-realty.com',
        description: 'Провідна агенція нерухомості у Львові',
        address: 'вул. Саксаганського, 15, Львів',
        rating: 4.8,
        website: 'https://lviv-realty.com',
        verified: true
      }
    }),
    prisma.agency.create({
      data: {
        name: 'Еліт Брокер',
        logo: 'https://picsum.photos/200/200?random=2',
        phone: '+380322654321',
        email: 'info@elit-broker.com',
        description: 'Елітна нерухомість Львова',
        address: 'вул. Франка, 25, Львів',
        rating: 4.9,
        website: 'https://elit-broker.com',
        verified: true
      }
    }),
    prisma.agency.create({
      data: {
        name: 'Сучасний дім',
        logo: 'https://picsum.photos/200/200?random=3',
        phone: '+380322789123',
        email: 'info@modern-home.com',
        description: 'Сучасна нерухомість для молодих',
        address: 'вул. Городоцька, 8, Львів',
        rating: 4.7,
        website: 'https://modern-home.com',
        verified: true
      }
    })
  ]);

  // Create users (agents and regular users)
  console.log('👥 Creating users...');
  const users = await Promise.all([
    // Agents
    ...agencies.map((agency, index) => 
      prisma.user.create({
        data: {
          role: 'agent',
          name: faker.person.fullName(),
          phone: faker.phone.number(),
          email: faker.internet.email(),
          passwordHash: '$2b$10$hashedpassword',
          photo: `https://picsum.photos/200/200?random=${10 + index}`,
          rating: faker.number.float({ min: 4.0, max: 5.0, fractionDigits: 1 }),
          agencyId: agency.id,
          socialLinks: JSON.stringify({
            facebook: faker.internet.url(),
            instagram: faker.internet.url()
          }),
          verified: true
        }
      })
    ),
    // Regular users
    ...Array.from({ length: 20 }, () => 
      prisma.user.create({
        data: {
          role: 'user',
          name: faker.person.fullName(),
          phone: faker.phone.number(),
          email: faker.internet.email(),
          passwordHash: '$2b$10$hashedpassword',
          photo: faker.image.avatar(),
          rating: faker.number.float({ min: 3.5, max: 5.0, fractionDigits: 1 }),
          verified: faker.datatype.boolean()
        }
      })
    )
  ]);

  const agents = users.slice(0, agencies.length);
  const regularUsers = users.slice(agencies.length);

  // Create properties
  console.log('🏘️ Creating properties...');
  const properties = [];
  
  for (let i = 0; i < 50; i++) {
    const propertyData = generatePropertyData(i);
    const createdBy = faker.helpers.arrayElement(agents);
    
    const property = await prisma.property.create({
      data: {
        ...propertyData,
        currencyId: usdCurrency.id,
        createdById: createdBy.id,
        updatedById: createdBy.id
      }
    });
    
    properties.push(property);
  }

  // Create property photos (10+ per property, high resolution)
  console.log('📸 Creating property photos...');
  for (const property of properties) {
    const photoCount = faker.number.int({ min: 10, max: 20 });
    const photos = [];
    
    for (let i = 0; i < photoCount; i++) {
      const width = faker.number.int({ min: 1000, max: 2000 });
      const height = faker.number.int({ min: 800, max: 1500 });
      
      const photo = await prisma.propertyPhoto.create({
        data: {
          propertyId: property.id,
          url: generatePhotoUrl(width, height, property.id * 100 + i),
          position: i,
          isMain: i === 0,
          fileSize: faker.number.int({ min: 500000, max: 2000000 }),
          mimeType: 'image/jpeg',
          width,
          height
        }
      });
      
      photos.push(photo);
    }
    
    // Update property with main photo
    if (photos.length > 0) {
      await prisma.property.update({
        where: { id: property.id },
        data: { mainPhotoId: photos[0].id }
      });
    }
  }

  // Create property features
  console.log('✨ Creating property features...');
  for (const property of properties) {
    await prisma.propertyFeature.create({
      data: {
        propertyId: property.id,
        condition: faker.helpers.arrayElement(['excellent', 'good', 'average', 'needs_repair']),
        furniture: faker.helpers.arrayElement(['furnished', 'partially_furnished', 'unfurnished']),
        heating: faker.helpers.arrayElement(['central', 'individual', 'electric', 'gas']),
        multimedia: faker.helpers.arrayElement(['cable_tv', 'internet', 'smart_home']),
        bathroom: faker.helpers.arrayElement(['private', 'shared', 'ensuite']),
        repairStatus: faker.helpers.arrayElement(['new', 'renovated', 'good_condition', 'needs_repair']),
        depositOptions: faker.helpers.arrayElement(['1_month', '2_months', '3_months']),
        security: faker.helpers.arrayElement(['concierge', 'security_system', 'cctv', 'none'])
      }
    });
  }

  // Create property amenities
  console.log('🏪 Creating property amenities...');
  for (const property of properties) {
    const amenityCount = faker.number.int({ min: 3, max: 8 });
    const selectedAmenities = faker.helpers.arrayElements(amenities, amenityCount);
    
    for (const amenity of selectedAmenities) {
      await prisma.propertyAmenity.create({
        data: {
          propertyId: property.id,
          amenityId: amenity.id
        }
      });
    }
  }

  // Create property appliances
  console.log('🔌 Creating property appliances...');
  for (const property of properties) {
    const applianceCount = faker.number.int({ min: 2, max: 6 });
    const selectedAppliances = faker.helpers.arrayElements(appliances, applianceCount);
    
    for (const appliance of selectedAppliances) {
      await prisma.propertyAppliance.create({
        data: {
          propertyId: property.id,
          applianceId: appliance.id,
          condition: faker.helpers.arrayElement(['new', 'good', 'average', 'needs_repair']),
          notes: faker.lorem.sentence()
        }
      });
    }
  }

  // Create property announcements (100+ total)
  console.log('📢 Creating property announcements...');
  const announcements = [];
  
  // Create multiple announcements for some properties
  for (const property of properties) {
    const announcementCount = faker.number.int({ min: 1, max: 4 });
    
    for (let i = 0; i < announcementCount; i++) {
      const agent = faker.helpers.arrayElement(agents);
      const agency = faker.helpers.arrayElement([...agencies, null]);
      
      const announcement = await prisma.propertyAnnouncement.create({
        data: {
          ...generateAnnouncementData(property.id, agent.id, agency?.id || null),
          currencyId: usdCurrency.id
        }
      });
      
      announcements.push(announcement);
    }
  }

  // Create additional announcements to reach 100+
  const additionalAnnouncements = 100 - announcements.length;
  for (let i = 0; i < additionalAnnouncements; i++) {
    const property = faker.helpers.arrayElement(properties);
    const agent = faker.helpers.arrayElement(agents);
    const agency = faker.helpers.arrayElement([...agencies, null]);
    
    const announcement = await prisma.propertyAnnouncement.create({
      data: {
        ...generateAnnouncementData(property.id, agent.id, agency?.id || null),
        currencyId: usdCurrency.id
      }
    });
    
    announcements.push(announcement);
  }

  // Create favorites
  console.log('❤️ Creating favorites...');
  for (let i = 0; i < 50; i++) {
    const user = faker.helpers.arrayElement(regularUsers);
    const property = faker.helpers.arrayElement(properties);
    
    await prisma.favorite.create({
      data: {
        userId: user.id,
        propertyId: property.id
      }
    });
  }

  // Create reviews
  console.log('⭐ Creating reviews...');
  for (let i = 0; i < 30; i++) {
    const user = faker.helpers.arrayElement(regularUsers);
    const property = faker.helpers.arrayElement(properties);
    
    await prisma.review.create({
      data: {
        userName: user.name,
        photo: user.photo,
        text: faker.lorem.paragraph(),
        rating: faker.number.int({ min: 1, max: 5 }),
        propertyId: property.id,
        userId: user.id
      }
    });
  }

  // Create property views
  console.log('👀 Creating property views...');
  for (const property of properties) {
    const viewCount = faker.number.int({ min: 10, max: 100 });
    
    for (let i = 0; i < viewCount; i++) {
      await prisma.propertyView.create({
        data: {
          propertyId: property.id,
          ipAddress: faker.internet.ip(),
          userAgent: faker.internet.userAgent(),
          viewedAt: faker.date.recent({ days: 30 })
        }
      });
    }
  }

  // Create nearby places
  console.log('📍 Creating nearby places...');
  for (const property of properties) {
    const nearbyCount = faker.number.int({ min: 2, max: 6 });
    
    for (let i = 0; i < nearbyCount; i++) {
      await prisma.propertyNearby.create({
        data: {
          propertyId: property.id,
          name: faker.company.name(),
          type: faker.helpers.arrayElement(['restaurant', 'shop', 'school', 'hospital', 'park']),
          distanceMinutes: faker.number.int({ min: 5, max: 30 }),
          coordinates: `${faker.location.latitude()},${faker.location.longitude()}`
        }
      });
    }
  }

  console.log('✅ Database seeding completed successfully!');
  console.log(`📊 Created:`);
  console.log(`   - ${currencies.length} currencies`);
  console.log(`   - ${amenities.length} amenities`);
  console.log(`   - ${appliances.length} appliances`);
  console.log(`   - ${agencies.length} agencies`);
  console.log(`   - ${users.length} users`);
  console.log(`   - ${properties.length} properties`);
  console.log(`   - ${announcements.length} announcements`);
  console.log(`   - Multiple photos per property (10-20 each)`);
  console.log(`   - Property features, amenities, and appliances`);
  console.log(`   - Favorites, reviews, and views`);
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 