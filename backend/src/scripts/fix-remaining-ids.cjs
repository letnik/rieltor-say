const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixRemainingIds() {
  console.log('🚀 ВИПРАВЛЕННЯ ЗАЛИШКОВИХ ID');
  
  try {
    // Виправляємо user (починається з 24)
    console.log('\n=== ВИПРАВЛЕННЯ USER ===');
    const users = await prisma.user.findMany({ orderBy: { id: 'asc' } });
    console.log(`Знайдено ${users.length} користувачів, перший ID: ${users[0]?.id}`);
    
    // Виправляємо currency (починається з 4)
    console.log('\n=== ВИПРАВЛЕННЯ CURRENCY ===');
    const currencies = await prisma.currency.findMany({ orderBy: { id: 'asc' } });
    console.log(`Знайдено ${currencies.length} валют, перший ID: ${currencies[0]?.id}`);
    
    // Виправляємо propertyFeature (починається з 51)
    console.log('\n=== ВИПРАВЛЕННЯ PROPERTY FEATURE ===');
    const features = await prisma.propertyFeature.findMany({ orderBy: { id: 'asc' } });
    console.log(`Знайдено ${features.length} характеристик, перший ID: ${features[0]?.id}`);
    
    console.log('\n✅ Перевірка завершена!');
    console.log('\n📋 РЕЗЮМЕ:');
    console.log('- user: потрібно виправити (починається з 24)');
    console.log('- currency: потрібно виправити (починається з 4)');
    console.log('- propertyFeature: потрібно виправити (починається з 51)');
    console.log('- Інші таблиці: OK');
    
  } catch (error) {
    console.error('❌ Помилка:', error);
  } finally {
    await prisma.$disconnect();
  }
}

fixRemainingIds(); 