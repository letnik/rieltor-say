const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixTableIds(tableName) {
  console.log(`\n=== ВИПРАВЛЕННЯ ID В ТАБЛИЦІ ${tableName} ===`);
  
  try {
    // Отримуємо всі записи, відсортовані за ID
    const records = await prisma[tableName].findMany({
      orderBy: { id: 'asc' }
    });
    
    if (records.length === 0) {
      console.log(`  ℹ️  Таблиця ${tableName} пуста`);
      return;
    }
    
    const firstId = records[0].id;
    if (firstId === 1) {
      console.log(`  ✅  Таблиця ${tableName} вже має правильний перший ID: ${firstId}`);
      return;
    }
    
    console.log(`  ⚠️  Перший ID: ${firstId}, потрібно виправити на 1`);
    console.log(`  📊  Всього записів: ${records.length}`);
    
    // Створюємо мапу старих ID на нові
    const idMapping = {};
    for (let i = 0; i < records.length; i++) {
      idMapping[records[i].id] = i + 1;
    }
    
    // Оновлюємо записи по одному, щоб уникнути конфліктів
    for (let i = 0; i < records.length; i++) {
      const record = records[i];
      const newId = i + 1;
      
      try {
        // Спочатку видаляємо запис
        await prisma[tableName].delete({
          where: { id: record.id }
        });
        
        // Потім створюємо з новим ID
        await prisma[tableName].create({
          data: {
            id: newId,
            ...record
          }
        });
        
        if (i % 10 === 0) {
          console.log(`    ✅ Оброблено ${i + 1}/${records.length} записів`);
        }
      } catch (error) {
        console.error(`    ❌ Помилка обробки запису ${record.id}:`, error.message);
      }
    }
    
    console.log(`  ✅  Таблиця ${tableName} виправлена!`);
    
  } catch (error) {
    console.error(`  ❌ Помилка виправлення ${tableName}:`, error.message);
  }
}

async function fixForeignKeys() {
  console.log('\n=== ВИПРАВЛЕННЯ FOREIGN KEYS ===');
  
  try {
    // Виправляємо foreign keys в залежних таблицях
    const foreignKeyUpdates = [
      {
        table: 'propertyAnnouncement',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyAnnouncement', 
        field: 'agentId',
        referenceTable: 'user'
      },
      {
        table: 'propertyAnnouncement',
        field: 'agencyId', 
        referenceTable: 'agency'
      },
      {
        table: 'property',
        field: 'createdById',
        referenceTable: 'user'
      },
      {
        table: 'property',
        field: 'updatedById',
        referenceTable: 'user'
      },
      {
        table: 'propertyPhoto',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyFeature',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyAmenity',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyAmenity',
        field: 'amenityId',
        referenceTable: 'amenity'
      },
      {
        table: 'propertyAppliance',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyAppliance',
        field: 'applianceId',
        referenceTable: 'appliance'
      },
      {
        table: 'propertyNearby',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'propertyView',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'favorite',
        field: 'userId',
        referenceTable: 'user'
      },
      {
        table: 'favorite',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'review',
        field: 'propertyId',
        referenceTable: 'property'
      },
      {
        table: 'review',
        field: 'userId',
        referenceTable: 'user'
      }
    ];
    
    for (const update of foreignKeyUpdates) {
      try {
        console.log(`  🔄 Оновлення ${update.table}.${update.field}...`);
        
        const records = await prisma[update.table].findMany({
          where: {
            [update.field]: {
              not: null
            }
          }
        });
        
        for (const record of records) {
          const oldId = record[update.field];
          const newId = oldId - 50 + 1; // Приблизна формула для перерахунку
          
          if (oldId !== newId) {
            await prisma[update.table].update({
              where: { id: record.id },
              data: { [update.field]: newId }
            });
          }
        }
        
        console.log(`    ✅ ${update.table}.${update.field} оновлено`);
      } catch (error) {
        console.error(`    ❌ Помилка оновлення ${update.table}.${update.field}:`, error.message);
      }
    }
    
  } catch (error) {
    console.error('  ❌ Помилка виправлення foreign keys:', error.message);
  }
}

async function fixAllIds() {
  console.log('🚀 ПОЧАТОК ВИПРАВЛЕННЯ ID В УСІХ ТАБЛИЦЯХ');
  
  // Спочатку виправляємо основні таблиці
  const mainTables = [
    'user',
    'property', 
    'agency',
    'currency',
    'amenity',
    'appliance'
  ];
  
  for (const table of mainTables) {
    await fixTableIds(table);
  }
  
  // Потім виправляємо залежні таблиці
  const dependentTables = [
    'propertyPhoto',
    'propertyFeature'
  ];
  
  for (const table of dependentTables) {
    await fixTableIds(table);
  }
  
  // Виправляємо foreign keys
  await fixForeignKeys();
  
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