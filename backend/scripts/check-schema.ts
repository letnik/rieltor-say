#!/usr/bin/env tsx

import { runSchemaCheck } from '../utils/schema-checker.js';
import { logger, LogCategory } from '../utils/logger.js';

async function main() {
  try {
    logger.info(LogCategory.SYSTEM, '🔍 Starting schema compliance check...');
    
    const results = await runSchemaCheck();
    
    // Summary
    const totalServices = results.length;
    const validServices = results.filter(r => r.isValid).length;
    const totalErrors = results.reduce((sum, r) => sum + r.errors.length, 0);
    const totalWarnings = results.reduce((sum, r) => sum + r.warnings.length, 0);
    
    console.log('\n📊 Schema Compliance Check Results:');
    console.log('=====================================');
    console.log(`Total Services: ${totalServices}`);
    console.log(`Valid Services: ${validServices}`);
    console.log(`Invalid Services: ${totalServices - validServices}`);
    console.log(`Total Errors: ${totalErrors}`);
    console.log(`Total Warnings: ${totalWarnings}`);
    
    if (totalErrors === 0 && totalWarnings === 0) {
      console.log('\n✅ All services are compliant with the database schema!');
    } else {
      console.log('\n⚠️  Schema compliance issues found:');
      
      for (const result of results) {
        if (result.errors.length > 0 || result.warnings.length > 0) {
          console.log(`\n🔍 ${result.service}:`);
          
          if (result.errors.length > 0) {
            console.log('  ❌ Errors:');
            result.errors.forEach(error => console.log(`    - ${error}`));
          }
          
          if (result.warnings.length > 0) {
            console.log('  ⚠️  Warnings:');
            result.warnings.forEach(warning => console.log(`    - ${warning}`));
          }
        }
      }
    }
    
    logger.info(LogCategory.SYSTEM, 'Schema compliance check completed');
    
  } catch (error) {
    logger.error(LogCategory.SYSTEM, 'Schema compliance check failed', { error });
    console.error('❌ Schema compliance check failed:', error);
    process.exit(1);
  }
}

// Run the check
main(); 