const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkForeignKeys() {
  console.log('=== ПЕРЕВІРКА FOREIGN KEYS ===');
  
  try {
    // Отримуємо всі існуючі ID
    const propertyIds = await prisma.property.findMany({ select: { id: true } });
    const userIds = await prisma.user.findMany({ select: { id: true } });
    const agencyIds = await prisma.agency.findMany({ select: { id: true } });
    const currencyIds = await prisma.currency.findMany({ select: { id: true } });
    
    const propertyIdList = propertyIds.map(p => p.id);
    const userIdList = userIds.map(u => u.id);
    const agencyIdList = agencyIds.map(a => a.id);
    const currencyIdList = currencyIds.map(c => c.id);
    
    console.log('\n1. ПЕРЕВІРКА ОГОЛОШЕНЬ:');
    const invalidAnnouncements = await prisma.propertyAnnouncement.findMany({
      where: {
        OR: [
          { propertyId: { not: { in: propertyIdList } } },
          { agentId: { not: { in: userIdList } } },
          { agencyId: { not: { in: agencyIdList } } },
          { currencyId: { not: { in: currencyIdList } } }
        ]
      }
    });
    
    console.log(`❌ Знайдено ${invalidAnnouncements.length} оголошень з неіснуючими зв'язками`);
    
    console.log('\n2. ПЕРЕВІРКА ОБ\'ЄКТІВ:');
    const invalidProperties = await prisma.property.findMany({
      where: {
        OR: [
          { createdById: { not: { in: userIdList } } },
          { updatedById: { not: { in: userIdList } } },
          { currencyId: { not: { in: currencyIdList } } }
        ]
      }
    });
    
    console.log(`❌ Знайдено ${invalidProperties.length} об'єктів з неіснуючими зв'язками`);
    
    console.log('\n3. ПЕРЕВІРКА ФОТО:');
    const invalidPhotos = await prisma.propertyPhoto.findMany({
      where: {
        propertyId: { not: { in: propertyIdList } }
      }
    });
    
    console.log(`❌ Знайдено ${invalidPhotos.length} фото з неіснуючими об'єктами`);
    
    console.log('\n4. ПЕРЕВІРКА ХАРАКТЕРИСТИК:');
    const invalidFeatures = await prisma.propertyFeature.findMany({
      where: {
        propertyId: { not: { in: propertyIdList } }
      }
    });
    
    console.log(`❌ Знайдено ${invalidFeatures.length} характеристик з неіснуючими об'єктами`);
    
    console.log('\n5. ПЕРЕВІРКА УЛЮБЛЕНИХ:');
    const invalidFavorites = await prisma.favorite.findMany({
      where: {
        OR: [
          { userId: { not: { in: userIdList } } },
          { propertyId: { not: { in: propertyIdList } } }
        ]
      }
    });
    
    console.log(`❌ Знайдено ${invalidFavorites.length} улюблених з неіснуючими зв'язками`);
    
    console.log('\n6. ПЕРЕВІРКА ВІДГУКІВ:');
    const invalidReviews = await prisma.review.findMany({
      where: {
        OR: [
          { propertyId: { not: { in: propertyIdList } } },
          { userId: { not: { in: userIdList } } }
        ]
      }
    });
    
    console.log(`❌ Знайдено ${invalidReviews.length} відгуків з неіснуючими зв'язками`);
    
    // Загальний підсумок
    const totalErrors = invalidAnnouncements.length + invalidProperties.length + 
                       invalidPhotos.length + invalidFeatures.length + 
                       invalidFavorites.length + invalidReviews.length;
    
    console.log('\n📊 ЗАГАЛЬНИЙ ПІДСУМОК:');
    console.log(`✅ Помилок foreign keys: ${totalErrors}`);
    
    if (totalErrors === 0) {
      console.log('🎉 Всі foreign keys коректні!');
    } else {
      console.log('⚠️ Є проблеми з foreign keys!');
    }
    
  } catch (error) {
    console.error('❌ Помилка перевірки foreign keys:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkForeignKeys(); 