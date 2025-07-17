import { PrismaClient } from '@prisma/client';
import { logger, LogCategory } from './logger.js';
import { schemaValidator } from './schema-validator.js';
import fs from 'fs';
import path from 'path';

// Interface for schema check results
export interface SchemaCheckResult {
  service: string;
  isValid: boolean;
  errors: string[];
  warnings: string[];
  modelUsage: string[];
  fieldUsage: string[];
}

// Schema checker class
export class SchemaChecker {
  private prisma: PrismaClient;
  private results: SchemaCheckResult[] = [];

  constructor() {
    this.prisma = new PrismaClient();
  }

  // Check all services against schema
  async checkAllServices(): Promise<SchemaCheckResult[]> {
    logger.info(LogCategory.SYSTEM, 'Starting comprehensive schema compliance check');

    // Check each service
    await this.checkAuthService();
    await this.checkPropertyService();
    await this.checkAnnouncementService();
    await this.checkUserService();
    await this.checkSearchService();
    await this.checkFavoriteService();

    // Generate report
    this.generateReport();

    return this.results;
  }

  // Check Auth Service
  private async checkAuthService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'AuthService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['User'],
      fieldUsage: ['id', 'email', 'passwordHash', 'name', 'role', 'phone', 'lastLoginAt', 'createdAt', 'updatedAt']
    };

    // Check User model fields
    const userFields = ['id', 'email', 'passwordHash', 'name', 'role', 'phone', 'lastLoginAt', 'createdAt', 'updatedAt'];
    
    for (const field of userFields) {
      if (!schemaValidator.validateField('User', field)) {
        result.errors.push(`Invalid field: User.${field}`);
        result.isValid = false;
      }
    }

    // Check data types
    const testUser = {
      id: 1,
      email: 'test@example.com',
      passwordHash: 'hashed_password',
      name: 'Test User',
      role: 'CLIENT',
      phone: '+1234567890',
      lastLoginAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    for (const [field, value] of Object.entries(testUser)) {
      if (!schemaValidator.validateDataType('User', field, value)) {
        result.warnings.push(`Type mismatch: User.${field}`);
      }
    }

    this.results.push(result);
  }

  // Check Property Service
  private async checkPropertyService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'PropertyService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['Property', 'PropertyPhoto', 'PropertyFeature', 'Currency'],
      fieldUsage: ['id', 'type', 'subtype', 'status', 'address', 'district', 'latitude', 'longitude', 'price', 'currencyId', 'areaTotal', 'areaLiving', 'areaKitchen', 'floor', 'totalFloors', 'rooms', 'createdById', 'updatedById', 'isActive', 'isDeleted', 'mainPhotoId', 'createdAt', 'updatedAt']
    };

    // Check Property model fields
    const propertyFields = ['id', 'type', 'subtype', 'status', 'address', 'district', 'latitude', 'longitude', 'price', 'currencyId', 'areaTotal', 'areaLiving', 'areaKitchen', 'floor', 'totalFloors', 'rooms', 'createdById', 'updatedById', 'isActive', 'isDeleted', 'mainPhotoId', 'createdAt', 'updatedAt'];
    
    for (const field of propertyFields) {
      if (!schemaValidator.validateField('Property', field)) {
        result.errors.push(`Invalid field: Property.${field}`);
        result.isValid = false;
      }
    }

    // Check data types
    const testProperty = {
      id: 1,
      type: 'apartment',
      subtype: 'studio',
      status: 'active',
      address: 'Test Address',
      district: 'Test District',
      latitude: 50.4501,
      longitude: 30.5234,
      price: 100000,
      currencyId: 1,
      areaTotal: 50.5,
      areaLiving: 35.2,
      areaKitchen: 8.3,
      floor: 5,
      totalFloors: 12,
      rooms: 2,
      createdById: 1,
      updatedById: 1,
      isActive: true,
      isDeleted: false,
      mainPhotoId: 1,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    for (const [field, value] of Object.entries(testProperty)) {
      if (!schemaValidator.validateDataType('Property', field, value)) {
        result.warnings.push(`Type mismatch: Property.${field}`);
      }
    }

    this.results.push(result);
  }

  // Check Announcement Service
  private async checkAnnouncementService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'AnnouncementService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['PropertyAnnouncement', 'Property', 'User', 'Agency', 'Currency'],
      fieldUsage: ['id', 'propertyId', 'agentId', 'agencyId', 'title', 'description', 'price', 'currencyId', 'status', 'showStart', 'showEnd', 'availableDays', 'availableHours', 'mainPhotoId', 'viewsCount', 'favoritesCount', 'commentsCount', 'createdAt', 'updatedAt', 'deletedAt']
    };

    // Check PropertyAnnouncement model fields
    const announcementFields = ['id', 'propertyId', 'agentId', 'agencyId', 'title', 'description', 'price', 'currencyId', 'status', 'showStart', 'showEnd', 'availableDays', 'availableHours', 'mainPhotoId', 'viewsCount', 'favoritesCount', 'commentsCount', 'createdAt', 'updatedAt', 'deletedAt'];
    
    for (const field of announcementFields) {
      if (!schemaValidator.validateField('PropertyAnnouncement', field)) {
        result.errors.push(`Invalid field: PropertyAnnouncement.${field}`);
        result.isValid = false;
      }
    }

    this.results.push(result);
  }

  // Check User Service
  private async checkUserService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'UserService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['User', 'Agency'],
      fieldUsage: ['id', 'role', 'name', 'phone', 'email', 'passwordHash', 'photo', 'rating', 'agencyId', 'socialLinks', 'verified', 'twoFactorEnabled', 'twoFactorSecret', 'lastLoginAt', 'loginAttempts', 'lockedUntil', 'createdAt', 'updatedAt']
    };

    // Check User model fields (already checked in AuthService)
    const userFields = ['id', 'role', 'name', 'phone', 'email', 'passwordHash', 'photo', 'rating', 'agencyId', 'socialLinks', 'verified', 'twoFactorEnabled', 'twoFactorSecret', 'lastLoginAt', 'loginAttempts', 'lockedUntil', 'createdAt', 'updatedAt'];
    
    for (const field of userFields) {
      if (!schemaValidator.validateField('User', field)) {
        result.errors.push(`Invalid field: User.${field}`);
        result.isValid = false;
      }
    }

    this.results.push(result);
  }

  // Check Search Service
  private async checkSearchService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'SearchService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['Property', 'PropertyAnnouncement', 'Currency', 'PropertyPhoto'],
      fieldUsage: ['id', 'type', 'subtype', 'status', 'address', 'district', 'latitude', 'longitude', 'price', 'currencyId', 'areaTotal', 'areaLiving', 'areaKitchen', 'floor', 'totalFloors', 'rooms', 'createdById', 'updatedById', 'isActive', 'isDeleted', 'mainPhotoId', 'createdAt', 'updatedAt']
    };

    // Search service uses Property model fields (already checked)
    this.results.push(result);
  }

  // Check Favorite Service
  private async checkFavoriteService(): Promise<void> {
    const result: SchemaCheckResult = {
      service: 'FavoriteService',
      isValid: true,
      errors: [],
      warnings: [],
      modelUsage: ['Favorite', 'Property', 'Currency', 'PropertyPhoto'],
      fieldUsage: ['id', 'userId', 'propertyId', 'createdAt']
    };

    // Check Favorite model fields
    const favoriteFields = ['id', 'userId', 'propertyId', 'createdAt'];
    
    for (const field of favoriteFields) {
      if (!schemaValidator.validateField('Favorite', field)) {
        result.errors.push(`Invalid field: Favorite.${field}`);
        result.isValid = false;
      }
    }

    // Check data types
    const testFavorite = {
      id: 1,
      userId: 1,
      propertyId: 1,
      createdAt: new Date()
    };

    for (const [field, value] of Object.entries(testFavorite)) {
      if (!schemaValidator.validateDataType('Favorite', field, value)) {
        result.warnings.push(`Type mismatch: Favorite.${field}`);
      }
    }

    this.results.push(result);
  }

  // Generate comprehensive report
  private generateReport(): void {
    const totalServices = this.results.length;
    const validServices = this.results.filter(r => r.isValid).length;
    const totalErrors = this.results.reduce((sum, r) => sum + r.errors.length, 0);
    const totalWarnings = this.results.reduce((sum, r) => sum + r.warnings.length, 0);

    logger.info(LogCategory.SYSTEM, 'Schema compliance check completed', {
      totalServices,
      validServices,
      invalidServices: totalServices - validServices,
      totalErrors,
      totalWarnings
    });

    // Log detailed results
    for (const result of this.results) {
      if (result.isValid) {
        logger.info(LogCategory.SYSTEM, `${result.service}: ✅ Valid`, {
          modelUsage: result.modelUsage,
          fieldUsage: result.fieldUsage.length,
          warnings: result.warnings.length
        });
      } else {
        logger.error(LogCategory.SYSTEM, `${result.service}: ❌ Invalid`, {
          errors: result.errors,
          warnings: result.warnings
        });
      }
    }

    // Save report to file
    this.saveReportToFile();
  }

  // Save detailed report to file
  private saveReportToFile(): void {
    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        totalServices: this.results.length,
        validServices: this.results.filter(r => r.isValid).length,
        totalErrors: this.results.reduce((sum, r) => sum + r.errors.length, 0),
        totalWarnings: this.results.reduce((sum, r) => sum + r.warnings.length, 0)
      },
      results: this.results
    };

    const reportPath = path.join(process.cwd(), 'logs', 'schema-compliance-report.json');
    
    try {
      // Ensure logs directory exists
      const logsDir = path.dirname(reportPath);
      if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
      }

      fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
      logger.info(LogCategory.SYSTEM, `Schema compliance report saved to ${reportPath}`);
    } catch (error) {
      logger.error(LogCategory.SYSTEM, 'Failed to save schema compliance report', { error });
    }
  }

  // Close database connection
  async close(): Promise<void> {
    await this.prisma.$disconnect();
  }
}

// Export function to run schema check
export async function runSchemaCheck(): Promise<SchemaCheckResult[]> {
  const checker = new SchemaChecker();
  try {
    return await checker.checkAllServices();
  } finally {
    await checker.close();
  }
} 