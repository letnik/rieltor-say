import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create a test realtor user
  const passwordHash = await bcrypt.hash('password123', 12);
  
  const realtor = await prisma.user.create({
    data: {
      email: 'realtor@test.com',
      passwordHash,
      phone: '+3801234567891', // унікальний
      role: 'REALTOR',
      emailVerifiedAt: new Date(),
      realtorProfile: {
        create: {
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
      },
    },
    include: {
      realtorProfile: true,
    },
  });

  const realtor2 = await prisma.user.create({
    data: {
      email: 'anna.realtor@test.com',
      passwordHash,
      phone: '+3801234567892', // унікальний
      role: 'REALTOR',
      emailVerifiedAt: new Date(),
      realtorProfile: {
        create: {
          firstName: 'Анна',
          lastName: 'Коваленко',
          agencyName: 'Київська Нерухомість',
          experienceYears: 8,
          description: 'Спеціаліст з комерційної нерухомості та елітного житла.',
          specializations: JSON.stringify(['COMMERCIAL', 'APARTMENT']),
          verificationStatus: 'VERIFIED',
          rating: 4.9,
          reviewsCount: 42,
        },
      },
    },
    include: {
      realtorProfile: true,
    },
  });

  // Масив Unsplash фото для seed
  const unsplashPhotos = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1540518614846-7eded1ee7d44?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1460518451285-97b6aa326961?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=800&h=600&fit=crop',
  ];

  // Додаємо 20 об'єктів тільки з орендою
  for (let i = 1; i <= 20; i++) {
    // Різні типи оренди
    const rentTypes = ['RENT_LONG', 'RENT_SHORT', 'RENT_DAILY'];
    const dealType = rentTypes[i % 3]; // Циклічно вибираємо тип оренди
    
    const listing = await prisma.listing.create({
      data: {
        realtorId: realtor.id!,
        propertyType: i % 2 === 0 ? 'APARTMENT' : 'HOUSE',
        dealType: dealType, // Тільки оренда
        status: 'ACTIVE',
        basicInfo: JSON.stringify({
          rooms: (i % 5) + 1,
          floor: (i % 10) + 1,
          totalFloors: 10,
          totalArea: 40 + i * 3,
          livingArea: 30 + i * 2,
          kitchenArea: 10 + i,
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
          address: `вул. Тестова, ${i}`,
          coordinates: { lat: 50.45 + i * 0.01, lng: 30.52 + i * 0.01 },
        }),
        priceInfo: JSON.stringify({
          price: 10000 + i * 1000,
          currency: i % 2 === 0 ? 'UAH' : 'USD',
          commission: 3,
        }),
        description: `Тестовий об'єкт №${i}. Сучасна нерухомість з усіма зручностями. Тип оренди: ${dealType}.`,
        availabilitySchedule: JSON.stringify({
          monday: ['09:00', '18:00'],
          tuesday: ['09:00', '18:00'],
        }),
      },
    });
    // Додаємо 7 фото
    for (let j = 0; j < 7; j++) {
      await prisma.listingMedia.create({
        data: {
          listingId: listing.id!,
          fileUrl: unsplashPhotos[(i + j) % unsplashPhotos.length],
          fileType: 'image/jpeg',
          altText: `Фото ${j + 1} для об'єкта ${i}`,
          sortOrder: j + 1,
        },
      });
    }
  }

  // Create a test client user
  const client = await prisma.user.create({
    data: {
      email: 'client@test.com',
      passwordHash,
      phone: '+380567890123',
      role: 'CLIENT',
      emailVerifiedAt: new Date(),
    },
  });

  // Add favorites for the client
  // await prisma.favorite.create({
  //   data: {
  //     userId: client.id,
  //     listingId: listing1.id,
  //   },
  // });

  // await prisma.favorite.create({
  //   data: {
  //     userId: client.id,
  //     listingId: listing3.id,
  //   },
  // });

  // Add some listing views
  // await prisma.listingView.createMany({
  //   data: [
  //     {
  //       listingId: listing1.id,
  //       userId: client.id,
  //       viewerIp: '192.168.1.100',
  //       sessionId: 'session_1',
  //     },
  //     {
  //       listingId: listing2.id,
  //       viewerIp: '192.168.1.101',
  //       sessionId: 'session_2',
  //     },
  //     {
  //       listingId: listing3.id,
  //       userId: client.id,
  //       viewerIp: '192.168.1.100',
  //       sessionId: 'session_1',
  //     },
  //   ],
  // });

  // Add a sample message
  // await prisma.message.create({
  //   data: {
  //     senderId: client.id,
  //     recipientId: realtor.id,
  //     listingId: listing1.id,
  //     content: 'Привіт! Мене цікавить ця квартира. Коли можна подивитися?',
  //     messageType: 'text',
  //   },
  // });

  console.log('✅ Database seeded successfully!');
  console.log(`👤 Realtor 1: ${realtor.email} / password123`);
  console.log(`👤 Realtor 2: ${realtor2.email} / password123`);
  console.log(`👤 Client: ${client.email} / password123`);
  console.log(`🏠 Created ${20} listings with media`);
  // console.log(`❤️ Created ${2} favorites`);
  // console.log(`📊 Created ${3} listing views`);
  // console.log(`💬 Created ${1} message`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 