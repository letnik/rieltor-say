const puppeteer = require('puppeteer');
const fs = require('fs').promises;
const path = require('path');

// Завантаження конфігурації
const config = require('../config/scraping-config.json');

class OLXScraper {
  constructor() {
    this.browser = null;
    this.page = null;
    this.results = [];
    this.currentPage = 1;
  }

  async init() {
    console.log('🚀 Ініціалізація OLX парсера...');
    
    this.browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    });

    this.page = await this.browser.newPage();
    
    // Налаштування User-Agent
    await this.page.setUserAgent(config.scrapers.olx.userAgent);
    
    // Налаштування viewport
    await this.page.setViewport({ width: 1920, height: 1080 });
    
    console.log('✅ Браузер ініціалізовано');
  }

  async scrapePage(pageNumber) {
    try {
      const url = `${config.scrapers.olx.baseUrl}?page=${pageNumber}`;
      console.log(`📄 Парсинг сторінки ${pageNumber}: ${url}`);
      
      await this.page.goto(url, { 
        waitUntil: 'networkidle2',
        timeout: 30000 
      });

      // Затримка для поваги до сервера
      await this.delay(config.scrapers.olx.delays.betweenRequests);

      const listings = await this.extractListings();
      console.log(`✅ Знайдено ${listings.length} оголошень на сторінці ${pageNumber}`);
      
      this.results.push(...listings);
      
    } catch (error) {
      console.error(`❌ Помилка при парсингу сторінки ${pageNumber}:`, error.message);
    }
  }

  async extractListings() {
    return await this.page.evaluate((selectors) => {
      const listings = [];
      const elements = document.querySelectorAll(selectors.listings);
      
      elements.forEach((element, index) => {
        try {
          const title = element.querySelector(selectors.title)?.textContent?.trim();
          const priceText = element.querySelector(selectors.price)?.textContent?.trim();
          const address = element.querySelector(selectors.address)?.textContent?.trim();
          
          if (!title || !priceText) return; // Пропускаємо невалідні записи
          
          // Парсинг ціни
          const price = parsePrice(priceText);
          if (!price) return;
          
          // Визначення типу оголошення
          const type = detectAnnouncementType(title);
          
          // Визначення кількості кімнат
          const rooms = extractRooms(title);
          
          // Визначення площі
          const area = extractArea(title);
          
          listings.push({
            title,
            price: price.value,
            currency: price.currency,
            address,
            type,
            rooms,
            area,
            source: 'olx',
            scrapedAt: new Date().toISOString()
          });
          
        } catch (error) {
          console.warn(`Помилка при обробці елемента ${index}:`, error);
        }
      });
      
      return listings;
      
      // Допоміжні функції
      function parsePrice(priceText) {
        const priceMatch = priceText.match(/(\d+(?:\s*\d+)*)\s*(грн|USD|EUR|₴|\$|€)/i);
        if (!priceMatch) return null;
        
        const value = parseInt(priceMatch[1].replace(/\s/g, ''));
        const currency = priceMatch[2].toUpperCase();
        
        return { value, currency };
      }
      
      function detectAnnouncementType(title) {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('оренда') || lowerTitle.includes('здам')) {
          return 'rent';
        }
        return 'sale';
      }
      
      function extractRooms(title) {
        const roomMatch = title.match(/(\d+)-к|(\d+)\s*кімнат/i);
        if (roomMatch) {
          return parseInt(roomMatch[1] || roomMatch[2]);
        }
        return null;
      }
      
      function extractArea(title) {
        const areaMatch = title.match(/(\d+)\s*м²|(\d+)\s*кв\.м/i);
        if (areaMatch) {
          return parseInt(areaMatch[1] || areaMatch[2]);
        }
        return null;
      }
      
    }, config.scrapers.olx.selectors);
  }

  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async scrape(maxPages = config.scrapers.olx.maxPages) {
    console.log(`🎯 Початок парсингу OLX (максимум ${maxPages} сторінок)`);
    
    try {
      await this.init();
      
      for (let page = 1; page <= maxPages; page++) {
        await this.scrapePage(page);
        
        // Затримка між сторінками
        if (page < maxPages) {
          await this.delay(config.scrapers.olx.delays.betweenPages);
        }
      }
      
      console.log(`✅ Парсинг завершено. Знайдено ${this.results.length} оголошень`);
      
      // Збереження результатів
      await this.saveResults();
      
    } catch (error) {
      console.error('❌ Критична помилка при парсингу:', error);
    } finally {
      await this.cleanup();
    }
  }

  async saveResults() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `olx-results-${timestamp}.json`;
    const filepath = path.join(__dirname, '..', '..', 'logs', filename);
    
    try {
      await fs.writeFile(filepath, JSON.stringify(this.results, null, 2));
      console.log(`💾 Результати збережено в ${filepath}`);
    } catch (error) {
      console.error('❌ Помилка при збереженні результатів:', error);
    }
  }

  async cleanup() {
    if (this.browser) {
      await this.browser.close();
      console.log('🧹 Браузер закрито');
    }
  }
}

// Запуск парсера
async function main() {
  const scraper = new OLXScraper();
  await scraper.scrape();
}

// Експорт для використання в інших модулях
module.exports = OLXScraper;

// Запуск якщо файл викликається напряму
if (require.main === module) {
  main().catch(console.error);
} 