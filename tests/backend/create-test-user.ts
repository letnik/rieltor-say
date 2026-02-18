import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function createTestUser() {
  try {
    console.log('🔧 Creating test user...');
    
    // Хешуємо пароль
    const passwordHash = await bcrypt.hash('password123', 10);
    
    // Створюємо тестового користувача
    const testUser = await prisma.user.create({
      data: {
        email: 'test@example.com',
        passwordHash: passwordHash,
        name: 'Test User',
        role: 'CLIENT',
        phone: '+380123456789',
        verified: true,
        rating: 4.5,
        socialLinks: JSON.stringify({
          facebook: 'https://facebook.com/testuser',
          instagram: 'https://instagram.com/testuser',
        }),
        twoFactorEnabled: false,
        lastLoginAt: new Date(),
        loginAttempts: 0,
      },
    });
    
    console.log('✅ Test user created successfully!');
    console.log('📋 Test user details:');
    console.log(`   Email: ${testUser.email}`);
    console.log(`   Password: password123`);
    console.log(`   Role: ${testUser.role}`);
    console.log(`   ID: ${testUser.id}`);
    
    // Створюємо ще одного тестового користувача (REALTOR)
    const testRealtor = await prisma.user.create({
      data: {
        email: 'realtor@example.com',
        passwordHash: passwordHash,
        name: 'Test Realtor',
        role: 'REALTOR',
        phone: '+380987654321',
        verified: true,
        rating: 4.8,
        socialLinks: JSON.stringify({
          facebook: 'https://facebook.com/testrealtor',
          instagram: 'https://instagram.com/testrealtor',
        }),
        twoFactorEnabled: false,
        lastLoginAt: new Date(),
        loginAttempts: 0,
      },
    });
    
    console.log('✅ Test realtor created successfully!');
    console.log('📋 Test realtor details:');
    console.log(`   Email: ${testRealtor.email}`);
    console.log(`   Password: password123`);
    console.log(`   Role: ${testRealtor.role}`);
    console.log(`   ID: ${testRealtor.id}`);
    
  } catch (error) {
    console.error('❌ Error creating test user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestUser(); 