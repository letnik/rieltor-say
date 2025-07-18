import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function verifyData() {
  console.log('🔍 Verifying seeded data...\n');

  try {
    // Check currencies
    const currencies = await prisma.currency.findMany();
    console.log(`💰 Currencies: ${currencies.length}`);
    currencies.forEach(c => console.log(`   - ${c.code}: ${c.symbol} ${c.name}`));

    // Check agencies
    const agencies = await prisma.agency.findMany();
    console.log(`\n🏢 Agencies: ${agencies.length}`);
    agencies.forEach(a => console.log(`   - ${a.name} (${a.verified ? 'verified' : 'not verified'})`));

    // Check users
    const users = await prisma.user.findMany();
    const agents = users.filter(u => u.role === 'agent');
    const regularUsers = users.filter(u => u.role === 'user');
    console.log(`\n👥 Users: ${users.length} total`);
    console.log(`   - Agents: ${agents.length}`);
    console.log(`   - Regular users: ${regularUsers.length}`);

    // Check properties
    const properties = await prisma.property.findMany();
    console.log(`\n🏘️ Properties: ${properties.length}`);
    
    // Check property types distribution
    const typeCounts = properties.reduce((acc, p) => {
      acc[p.type] = (acc[p.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    Object.entries(typeCounts).forEach(([type, count]) => {
      console.log(`   - ${type}: ${count}`);
    });

    // Check announcements
    const announcements = await prisma.propertyAnnouncement.findMany();
    console.log(`\n📢 Announcements: ${announcements.length}`);
    
    // Check status distribution
    const statusCounts = announcements.reduce((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    Object.entries(statusCounts).forEach(([status, count]) => {
      console.log(`   - ${status}: ${count}`);
    });

    // Check photos
    const photos = await prisma.propertyPhoto.findMany();
    console.log(`\n📸 Photos: ${photos.length} total`);
    
    const mainPhotos = photos.filter(p => p.isMain);
    console.log(`   - Main photos: ${mainPhotos.length}`);
    
    const avgPhotosPerProperty = photos.length / properties.length;
    console.log(`   - Average photos per property: ${avgPhotosPerProperty.toFixed(1)}`);

    // Check high-resolution photos
    const highResPhotos = photos.filter(p => p.width && p.width >= 1000);
    console.log(`   - High-resolution photos (≥1000px): ${highResPhotos.length}`);

    // Check amenities
    const amenities = await prisma.amenity.findMany();
    console.log(`\n🏪 Amenities: ${amenities.length}`);
    amenities.forEach(a => console.log(`   - ${a.name} (${a.category})`));

    // Check appliances
    const appliances = await prisma.appliance.findMany();
    console.log(`\n🔧 Appliances: ${appliances.length}`);
    appliances.forEach(a => console.log(`   - ${a.name} (${a.category})`));

    // Check favorites
    const favorites = await prisma.favorite.findMany();
    console.log(`\n❤️ Favorites: ${favorites.length}`);

    // Check reviews
    const reviews = await prisma.review.findMany();
    console.log(`\n⭐ Reviews: ${reviews.length}`);
    
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    console.log(`   - Average rating: ${avgRating.toFixed(1)}/5`);

    // Check property views
    const views = await prisma.propertyView.findMany();
    console.log(`\n👀 Property views: ${views.length}`);

    // Check nearby places
    const nearby = await prisma.propertyNearby.findMany();
    console.log(`\n📍 Nearby places: ${nearby.length}`);

    // Check Lviv properties
    const lvivProperties = properties.filter(p => 
      p.address.toLowerCase().includes('львів') || 
      p.district?.toLowerCase().includes('львів')
    );
    console.log(`\n🏙️ Properties in Lviv: ${lvivProperties.length}`);

    // Check price ranges
    const prices = properties.map(p => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
    
    console.log(`\n💰 Price statistics:`);
    console.log(`   - Min: $${minPrice.toLocaleString()}`);
    console.log(`   - Max: $${maxPrice.toLocaleString()}`);
    console.log(`   - Average: $${avgPrice.toLocaleString()}`);

    console.log('\n✅ Data verification completed!');

  } catch (error) {
    console.error('❌ Error during verification:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verifyData(); 