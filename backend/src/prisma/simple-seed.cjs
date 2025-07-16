const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.favorite.deleteMany({});
  await prisma.listingView.deleteMany({});
  await prisma.listingContact.deleteMany({});
  await prisma.message.deleteMany({});
  await prisma.listingMedia.deleteMany({});
  await prisma.listing.deleteMany({});
  await prisma.realtorProfile.deleteMany({});
  await prisma.user.deleteMany({});

  // Create password hash
  const passwordHash = await bcrypt.hash('password123', 12);

  // Create realtor user
  const realtor = await prisma.user.create({
    data: {
      email: 'realtor@test.com',
      passwordHash,
      phone: '+380123456789',
      role: 'REALTOR',
      emailVerifiedAt: new Date(),
    },
  });

  // Create realtor profile
  await prisma.realtorProfile.create({
    data: {
      userId: realtor.id,
      firstName: 'Іван',
      lastName: 'Петренко',
      agencyName: 'Петренко Нерухомість',
      experienceYears: 5,
      description: 'Досвідчений ріелтор з 5-річним стажем у сфері нерухомості.',
      specializations: JSON.stringify(['APARTMENT', 'HOUSE']),
      verificationStatus: 'VERIFIED',
      rating: 4.8,
      reviewsCount: 25,
    },
  });

  // Create test listings
  const listing1 = await prisma.listing.create({
    data: {
      realtorId: realtor.id,
      propertyType: 'APARTMENT',
      dealType: 'RENT_LONG',
      status: 'ACTIVE',
      basicInfo: JSON.stringify({
        rooms: 2,
        floor: 5,
        totalFloors: 9,
        totalArea: 65,
        livingArea: 45,
        kitchenArea: 12,
      }),
      characteristics: JSON.stringify({
        amenities: ['lift', 'parking', 'security'],
        appliances: ['refrigerator', 'washing_machine'],
        renovation: 'euro',
        heating: 'individual',
        balcony: 'loggia',
      }),
      location: JSON.stringify({
        city: 'Київ',
        district: 'Печерський',
        address: 'вул. Хрещатик, 15',
        coordinates: { lat: 50.4501, lng: 30.5234 },
      }),
      priceInfo: JSON.stringify({
        price: 15000,
        currency: 'UAH',
        commission: 50,
        deposit: 15000,
        utilities: 2000,
      }),
      description: 'Затишна 2-кімнатна квартира в центрі Києва з сучасним ремонтом.',
      availabilitySchedule: JSON.stringify({
        monday: ['09:00', '18:00'],
        tuesday: ['09:00', '18:00'],
        wednesday: ['09:00', '18:00'],
        thursday: ['09:00', '18:00'],
        friday: ['09:00', '18:00'],
        saturday: ['10:00', '16:00'],
      }),
    },
  });

  const listing2 = await prisma.listing.create({
    data: {
      realtorId: realtor.id,
      propertyType: 'HOUSE',
      dealType: 'SALE',
      status: 'ACTIVE',
      basicInfo: JSON.stringify({
        rooms: 4,
        totalArea: 150,
        livingArea: 100,
        kitchenArea: 20,
        plot: 600,
      }),
      characteristics: JSON.stringify({
        amenities: ['garden', 'garage', 'security'],
        heating: 'gas',
        renovation: 'designer',
      }),
      location: JSON.stringify({
        city: 'Київ',
        district: 'Оболонський',
        address: 'вул. Оболонська, 25',
        coordinates: { lat: 50.5135, lng: 30.4980 },
      }),
      priceInfo: JSON.stringify({
        price: 250000,
        currency: 'USD',
        commission: 3,
      }),
      description: 'Сучасний будинок з садом та гаражем у тихому районі.',
      availabilitySchedule: JSON.stringify({
        saturday: ['10:00', '17:00'],
        sunday: ['10:00', '17:00'],
      }),
    },
  });

  // Add media
  await prisma.listingMedia.createMany({
    data: [
      {
        listingId: listing1.id,
        fileUrl: '/images/apartment1-living.jpg',
        fileType: 'image',
        sortOrder: 1,
        isMain: true,
        altText: 'Вітальня',
      },
      {
        listingId: listing2.id,
        fileUrl: '/images/house1-facade.jpg',
        fileType: 'image',
        sortOrder: 1,
        isMain: true,
        altText: 'Фасад будинку',
      },
    ],
  });

  // Create client user
  const client = await prisma.user.create({
    data: {
      email: 'client@test.com',
      passwordHash,
      phone: '+380567890123',
      role: 'CLIENT',
      emailVerifiedAt: new Date(),
    },
  });

  // Add favorite
  await prisma.favorite.create({
    data: {
      userId: client.id,
      listingId: listing1.id,
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log(`👤 Realtor: realtor@test.com / password123`);
  console.log(`👤 Client: client@test.com / password123`);
  console.log(`🏠 Created 2 listings`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 