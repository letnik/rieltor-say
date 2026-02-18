import { prisma } from './lib/prisma.js';

async function testCreateProperty() {
  try {
    console.log('Testing property creation...');
    
    const property = await prisma.property.create({
      data: {
        categoryId: 10, // житлова
        typeId: 26,     // квартира
        address: 'Test Address',
        price: 100000,
        currencyId: 3,
        createdById: 101, // test@example.com
      },
      include: {
        currency: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    console.log('Property created successfully:', {
      id: property.id,
      categoryId: property.categoryId,
      typeId: property.typeId,
      address: property.address,
      price: property.price,
      currency: property.currency.code,
      createdBy: property.createdBy.name,
    });
  } catch (error) {
    console.error('Error creating property:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testCreateProperty(); 