#!/usr/bin/env node

const fs = require('fs').promises;
const path = require('path');
const OLXScraper = require('./scrapers/olx-scraper');
const DataNormalizer = require('./processors/data-normalizer');

class ParsingManager {
  constructor() {
    this.config = require('./config/scraping-config.json');
    this.results = [];
  }

  async runScraper(scraperName, options = {}) {
    console.log(`🚀 Запуск парсера: ${scraperName}`);
    
    let scraper;
    switch (scraperName.toLowerCase()) {
      case 'olx':
        scraper = new OLXScraper();
        break;
      case 'rieltor':
        // TODO: Implement RieltorScraper
        console.log('⚠️ Rieltor парсер ще не реалізовано');
        return;
      case 'domria':
        // TODO: Implement DomriaScraper
        console.log('⚠️ Domria парсер ще не реалізовано');
        return;
      default:
        throw new Error(`Невідомий парсер: ${scraperName}`);
    }
    
    try {
      await scraper.scrape(options.maxPages || this.config.scrapers[scraperName.toLowerCase()].maxPages);
      this.results = scraper.results;
      
      console.log(`✅ Парсинг ${scraperName} завершено. Знайдено ${this.results.length} оголошень`);
      
    } catch (error) {
      console.error(`❌ Помилка при парсингу ${scraperName}:`, error);
      throw error;
    }
  }

  async normalizeData() {
    console.log('🔄 Нормалізація даних...');
    
    const normalizer = new DataNormalizer();
    const results = await normalizer.normalizeData(this.results);
    
    // Збереження нормалізованих даних
    await normalizer.saveResults(results);
    
    return results;
  }

  async runFullPipeline(scrapers = ['olx'], options = {}) {
    console.log('🎯 Запуск повного пайплайну парсингу');
    console.log(`📋 Парсери: ${scrapers.join(', ')}`);
    
    const allResults = [];
    
    for (const scraper of scrapers) {
      try {
        await this.runScraper(scraper, options);
        allResults.push(...this.results);
      } catch (error) {
        console.error(`❌ Помилка в парсері ${scraper}:`, error.message);
        continue;
      }
    }
    
    if (allResults.length === 0) {
      console.log('⚠️ Не знайдено даних для обробки');
      return;
    }
    
    console.log(`📊 Всього знайдено ${allResults.length} оголошень`);
    
    // Нормалізація всіх даних
    this.results = allResults;
    const normalizedResults = await this.normalizeData();
    
    console.log('✅ Пайплайн завершено успішно');
    return normalizedResults;
  }

  async loadResults(filename) {
    const filepath = path.join(__dirname, '..', 'logs', filename);
    
    try {
      const data = await fs.readFile(filepath, 'utf8');
      this.results = JSON.parse(data);
      console.log(`📂 Завантажено ${this.results.length} записів з ${filename}`);
      return this.results;
    } catch (error) {
      console.error(`❌ Помилка при завантаженні ${filename}:`, error.message);
      throw error;
    }
  }

  printStats() {
    if (this.results.length === 0) {
      console.log('📊 Немає даних для статистики');
      return;
    }
    
    const stats = {
      total: this.results.length,
      bySource: {},
      byType: {},
      byCurrency: {},
      priceRange: {
        min: Infinity,
        max: -Infinity
      }
    };
    
    this.results.forEach(item => {
      // По джерелу
      stats.bySource[item.source] = (stats.bySource[item.source] || 0) + 1;
      
      // По типу
      stats.byType[item.type] = (stats.byType[item.type] || 0) + 1;
      
      // По валюті
      stats.byCurrency[item.currency] = (stats.byCurrency[item.currency] || 0) + 1;
      
      // Діапазон цін
      if (item.price) {
        stats.priceRange.min = Math.min(stats.priceRange.min, item.price);
        stats.priceRange.max = Math.max(stats.priceRange.max, item.price);
      }
    });
    
    console.log('📊 Статистика даних:');
    console.log(`   Загальна кількість: ${stats.total}`);
    console.log('   По джерелам:', stats.bySource);
    console.log('   По типам:', stats.byType);
    console.log('   По валютах:', stats.byCurrency);
    console.log(`   Діапазон цін: ${stats.priceRange.min} - ${stats.priceRange.max}`);
  }
}

// CLI інтерфейс
async function main() {
  const args = process.argv.slice(2);
  const manager = new ParsingManager();
  
  if (args.length === 0) {
    console.log(`
🎯 Rieltor Says - Парсинг даних нерухомості

Використання:
  node index.js <команда> [опції]

Команди:
  scrape <парсер>     - Запуск конкретного парсера (olx, rieltor, domria)
  pipeline [парсери]  - Повний пайплайн з нормалізацією
  normalize <файл>    - Нормалізація даних з файлу
  stats               - Показ статистики поточних даних

Приклади:
  node index.js scrape olx
  node index.js pipeline olx rieltor
  node index.js normalize olx-results-2024-01-17.json
  node index.js stats
    `);
    return;
  }
  
  const command = args[0];
  
  try {
    switch (command) {
      case 'scrape':
        const scraper = args[1] || 'olx';
        await manager.runScraper(scraper);
        manager.printStats();
        break;
        
      case 'pipeline':
        const scrapers = args.slice(1);
        await manager.runFullPipeline(scrapers.length > 0 ? scrapers : ['olx']);
        break;
        
      case 'normalize':
        const filename = args[1];
        if (!filename) {
          console.error('❌ Вкажіть ім\'я файлу для нормалізації');
          return;
        }
        await manager.loadResults(filename);
        await manager.normalizeData();
        break;
        
      case 'stats':
        if (manager.results.length === 0) {
          console.log('📊 Немає даних для статистики. Спочатку запустіть парсер.');
          return;
        }
        manager.printStats();
        break;
        
      default:
        console.error(`❌ Невідома команда: ${command}`);
        return;
    }
    
  } catch (error) {
    console.error('❌ Помилка:', error.message);
    process.exit(1);
  }
}

// Експорт для використання в інших модулях
module.exports = ParsingManager;

// Запуск якщо файл викликається напряму
if (require.main === module) {
  main().catch(console.error);
} 