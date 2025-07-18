import { PrismaClient } from '@prisma/client';

async function createDatabase() {
  const prisma = new PrismaClient();
  
  try {
    console.log('Creating database...');
    
    // Створюємо тестового користувача
    const user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        phone: '+380991234567',
        passwordHash: 'test',
        role: 'CLIENT'
      }
    });
    
    console.log('Database created successfully!');
    console.log('Test user created:', user.id);
    
  } catch (error) {
    console.error('Error creating database:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createDatabase(); 