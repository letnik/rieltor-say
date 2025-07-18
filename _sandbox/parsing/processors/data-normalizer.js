const fs = require('fs').promises;
const path = require('path');

class DataNormalizer {
  constructor() {
    this.normalizedData = [];
    this.errors = [];
    this.stats = {
      processed: 0,
      normalized: 0,
      errors: 0,
      duplicates: 0
    };
  }

  // Нормалізація адрес
  normalizeAddress(rawAddress) {
    if (!rawAddress) return null;
    
    let address = rawAddress.trim();
    
    // Приведення до стандартного формату
    address = address
      .replace(/^вул\.\s*/i, 'вул. ')
      .replace(/^пр\.\s*/i, 'просп. ')
      .replace(/^пл\.\s*/i, 'пл. ')
      .replace(/^наб\.\s*/i, 'наб. ')
      .replace(/^пров\.\s*/i, 'пров. ')
      .replace(/^туп\.\s*/i, 'туп. ');
    
    // Видалення зайвих пробілів
    address = address.replace(/\s+/g, ' ');
    
    // Нормалізація номерів будинків
    address = address.replace(/(\d+)\s*\/\s*(\d+)/g, '$1/$2');
    
    return address;
  }

  // Витяг району з адреси
  extractDistrict(address) {
    if (!address) return null;
    
    const districts = [
      'Галицький район',
      'Залізничний район',
      'Личаківський район', 
      'Сихівський район',
      'Франківський район',
      'Шевченківський район'
    ];
    
    for (const district of districts) {
      if (address.toLowerCase().includes(district.toLowerCase())) {
        return district;
      }
    }
    
    return null;
  }

  // Валідація ціни
  validatePrice(price, currency, type) {
    if (!price || !currency) return false;
    
    const ranges = {
      apartment: {
        sale: { min: 30000, max: 300000, currencies: ['USD', 'EUR'] },
        rent: { min: 8000, max: 40000, currencies: ['UAH'] }
      },
      house: {
        sale: { min: 50000, max: 500000, currencies: ['USD', 'EUR'] },
        rent: { min: 12000, max: 80000, currencies: ['UAH'] }
      },
      commercial: {
        sale: { min: 20000, max: 1000000, currencies: ['USD', 'EUR'] },
        rent: { min: 5000, max: 200000, currencies: ['UAH', 'USD'] }
      }
    };
    
    // Визначення типу нерухомості за заголовком
    const propertyType = this.detectPropertyType(type);
    const range = ranges[propertyType];
    
    if (!range) return false;
    
    // Перевірка валюти
    const validCurrencies = range.sale.currencies.concat(range.rent.currencies);
    if (!validCurrencies.includes(currency)) return false;
    
    // Перевірка діапазону ціни
    const announcementType = this.detectAnnouncementType(type);
    const priceRange = range[announcementType];
    
    return price >= priceRange.min && price <= priceRange.max;
  }

  // Визначення типу нерухомості
  detectPropertyType(title) {
    if (!title) return 'apartment';
    
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes('будинок') || lowerTitle.includes('котедж') || lowerTitle.includes('таунхаус')) {
      return 'house';
    }
    
    if (lowerTitle.includes('офіс') || lowerTitle.includes('магазин') || lowerTitle.includes('склад') || 
        lowerTitle.includes('ресторан') || lowerTitle.includes('кафе') || lowerTitle.includes('салон')) {
      return 'commercial';
    }
    
    return 'apartment';
  }

  // Визначення типу оголошення
  detectAnnouncementType(title) {
    if (!title) return 'sale';
    
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes('оренда') || lowerTitle.includes('здам') || lowerTitle.includes('здається')) {
      return 'rent';
    }
    
    return 'sale';
  }

  // Нормалізація кількості кімнат
  normalizeRooms(rooms, title) {
    if (rooms && rooms > 0 && rooms <= 10) {
      return rooms;
    }
    
    // Спробуємо витягти з заголовка
    if (title) {
      const roomMatch = title.match(/(\d+)-к|(\d+)\s*кімнат/i);
      if (roomMatch) {
        const extracted = parseInt(roomMatch[1] || roomMatch[2]);
        if (extracted > 0 && extracted <= 10) {
          return extracted;
        }
      }
    }
    
    return null;
  }

  // Нормалізація площі
  normalizeArea(area, title) {
    if (area && area > 10 && area <= 1000) {
      return area;
    }
    
    // Спробуємо витягти з заголовка
    if (title) {
      const areaMatch = title.match(/(\d+)\s*м²|(\d+)\s*кв\.м/i);
      if (areaMatch) {
        const extracted = parseInt(areaMatch[1] || areaMatch[2]);
        if (extracted > 10 && extracted <= 1000) {
          return extracted;
        }
      }
    }
    
    return null;
  }

  // Детекція дублікатів
  detectDuplicates(data) {
    const duplicates = [];
    const seen = new Set();
    
    data.forEach((item, index) => {
      const key = `${item.address}-${item.type}-${item.rooms}-${item.area}`;
      
      if (seen.has(key)) {
        duplicates.push({ ...item, duplicateIndex: index });
      } else {
        seen.add(key);
      }
    });
    
    return duplicates;
  }

  // Основна функція нормалізації
  async normalizeData(rawData) {
    console.log('🔄 Початок нормалізації даних...');
    
    for (const item of rawData) {
      try {
        this.stats.processed++;
        
        // Нормалізація адреси
        const normalizedAddress = this.normalizeAddress(item.address);
        if (!normalizedAddress) {
          this.errors.push({ item, error: 'Невалідна адреса' });
          this.stats.errors++;
          continue;
        }
        
        // Витяг району
        const district = this.extractDistrict(normalizedAddress);
        
        // Визначення типів
        const propertyType = this.detectPropertyType(item.title);
        const announcementType = this.detectAnnouncementType(item.title);
        
        // Валідація ціни
        if (!this.validatePrice(item.price, item.currency, item.title)) {
          this.errors.push({ item, error: 'Невалідна ціна' });
          this.stats.errors++;
          continue;
        }
        
        // Нормалізація кімнат та площі
        const rooms = this.normalizeRooms(item.rooms, item.title);
        const area = this.normalizeArea(item.area, item.title);
        
        const normalizedItem = {
          title: item.title,
          description: item.description || '',
          type: announcementType,
          price: item.price,
          currency: item.currency,
          address: normalizedAddress,
          district,
          propertyType,
          rooms,
          area,
          source: item.source,
          scrapedAt: item.scrapedAt,
          normalizedAt: new Date().toISOString()
        };
        
        this.normalizedData.push(normalizedItem);
        this.stats.normalized++;
        
      } catch (error) {
        this.errors.push({ item, error: error.message });
        this.stats.errors++;
      }
    }
    
    // Детекція дублікатів
    const duplicates = this.detectDuplicates(this.normalizedData);
    this.stats.duplicates = duplicates.length;
    
    console.log('✅ Нормалізація завершена');
    console.log(`📊 Статистика:`);
    console.log(`   - Оброблено: ${this.stats.processed}`);
    console.log(`   - Нормалізовано: ${this.stats.normalized}`);
    console.log(`   - Помилки: ${this.stats.errors}`);
    console.log(`   - Дублікати: ${this.stats.duplicates}`);
    
    return {
      normalized: this.normalizedData,
      duplicates,
      errors: this.errors,
      stats: this.stats
    };
  }

  // Збереження результатів
  async saveResults(results, filename = null) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const defaultFilename = `normalized-data-${timestamp}.json`;
    const finalFilename = filename || defaultFilename;
    
    const filepath = path.join(__dirname, '..', '..', 'logs', finalFilename);
    
    try {
      await fs.writeFile(filepath, JSON.stringify(results, null, 2));
      console.log(`💾 Нормалізовані дані збережено в ${filepath}`);
      return filepath;
    } catch (error) {
      console.error('❌ Помилка при збереженні:', error);
      throw error;
    }
  }
}

module.exports = DataNormalizer;

// Приклад використання
async function main() {
  const normalizer = new DataNormalizer();
  
  // Приклад даних для тестування
  const testData = [
    {
      title: 'Продаж 2-к квартири на вул. Франка, 15',
      price: 50000,
      currency: 'USD',
      address: 'вул. Франка, 15, Галицький район',
      rooms: 2,
      area: 65,
      source: 'olx',
      scrapedAt: new Date().toISOString()
    }
  ];
  
  const results = await normalizer.normalizeData(testData);
  await normalizer.saveResults(results);
}

if (require.main === module) {
  main().catch(console.error);
} 