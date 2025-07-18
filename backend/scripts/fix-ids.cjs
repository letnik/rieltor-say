const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixTableIds(tableName, orderBy = 'id') {
  console.log(`\n=== ВИПРАВЛЕННЯ ID В ТАБЛИЦІ ${tableName} ===`);
  
  try {
    // Отримуємо всі записи, відсортовані за ID
    const records = await prisma[tableName].findMany({
      orderBy: { [orderBy]: 'asc' }
    });
    
    if (records.length === 0) {
      console.log(`  ℹ️  Таблиця ${tableName} пуста`);
      return;
    }
    
    const firstId = records[0][orderBy];
    if (firstId === 1) {
      console.log(`  ✅  Таблиця ${tableName} вже має правильний перший ID: ${firstId}`);
      return;
    }
    
    console.log(`  ⚠️  Перший ID: ${firstId}, потрібно виправити на 1`);
    console.log(`  📊  Всього записів: ${records.length}`);
    
    // Створюємо тимчасову таблицю для збереження даних
    const tempTableName = `${tableName}_temp`;
    
    // Копіюємо дані з правильними ID
    for (let i = 0; i < records.length; i++) {
      const record = records[i];
      const newId = i + 1;
      
      // Видаляємо старий ID
      delete record.id;
      
      // Створюємо новий запис з правильним ID
      await prisma[tableName].create({
        data: {
          id: newId,
          ...record
        }
      });
      
      if (i % 10 === 0) {
        console.log(`    ✅ Оброблено ${i + 1}/${records.length} записів`);
      }
    }
    
    // Видаляємо старі записи
    await prisma[tableName].deleteMany({
      where: {
        [orderBy]: {
          gte: firstId
        }
      }
    });
    
    console.log(`  ✅  Таблиця ${tableName} виправлена!`);
    
  } catch (error) {
    console.error(`  ❌ Помилка виправлення ${tableName}:`, error.message);
  }
}

async function fixAllIds() {
  console.log('🚀 ПОЧАТОК ВИПРАВЛЕННЯ ID В УСІХ ТАБЛИЦЯХ');
  
  const tables = [
    'user',
    'property', 
    'agency',
    'currency',
    'propertyPhoto',
    'propertyFeature',
    'amenity',
    'appliance'
  ];
  
  for (const table of tables) {
    await fixTableIds(table);
  }
  
  console.log('\n✅ ВИПРАВЛЕННЯ ЗАВЕРШЕНО!');
}

// Запуск виправлення
fixAllIds()
  .then(() => {
    console.log('🎉 Всі ID виправлені успішно!');
  })
  .catch((error) => {
    console.error('❌ Помилка:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 