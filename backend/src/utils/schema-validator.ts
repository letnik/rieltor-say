import { PrismaClient } from '@prisma/client';
import { logger, LogCategory } from './logger.js';

// Schema validation interface
export interface SchemaValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  model: string;
  operation: string;
}

// Database model types from Prisma
export type PrismaModels = {
  User: any;
  Agency: any;
  UserSession: any;
  Currency: any;
  CurrencyRate: any;
  Property: any;
  PropertyAnnouncement: any;
  PropertyPhoto: any;
  PropertyFeature: any;
  Amenity: any;
  PropertyAmenity: any;
  Appliance: any;
  PropertyAppliance: any;
  PropertyNearby: any;
  PropertyView: any;
  PropertyHistory: any;
  Tag: any;
  PropertyTag: any;
  Favorite: any;
  Review: any;
  UserFilter: any;
  PropertyCategory: any;
  PropertyType: any;
  City: any;
  District: any;
  AuditLog: any;
  SystemLog: any;
};

// Schema validator class
export class SchemaValidator {
  private prisma: PrismaClient;
  private models: PrismaModels;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
    this.models = prisma as any;
  }

  // Validate model exists in schema
  validateModel(modelName: string): boolean {
    const validModels = [
      'User', 'Agency', 'UserSession', 'Currency', 'CurrencyRate',
      'Property', 'PropertyAnnouncement', 'PropertyPhoto', 'PropertyFeature',
      'Amenity', 'PropertyAmenity', 'Appliance', 'PropertyAppliance',
      'PropertyNearby', 'PropertyView', 'PropertyHistory', 'Tag',
      'PropertyTag', 'Favorite', 'Review', 'UserFilter',
      'PropertyCategory', 'PropertyType', 'City', 'District',
      'AuditLog', 'SystemLog'
    ];

    const isValid = validModels.includes(modelName);
    
    if (!isValid) {
      logger.warn(LogCategory.DATABASE, `Invalid model name: ${modelName}`, {
        validModels,
        providedModel: modelName
      });
    }

    return isValid;
  }

  // Validate field exists in model
  validateField(modelName: string, fieldName: string): boolean {
    const modelFields: Record<string, string[]> = {
      User: [
        'id', 'role', 'name', 'phone', 'email', 'passwordHash', 'photo',
        'rating', 'agencyId', 'socialLinks', 'verified', 'twoFactorEnabled',
        'twoFactorSecret', 'lastLoginAt', 'loginAttempts', 'lockedUntil',
        'createdAt', 'updatedAt'
      ],
      Property: [
        'id', 'type', 'subtype', 'status', 'address', 'district',
        'latitude', 'longitude', 'price', 'currencyId', 'areaTotal',
        'areaLiving', 'areaKitchen', 'floor', 'totalFloors', 'rooms',
        'createdById', 'updatedById', 'isActive', 'isDeleted', 'mainPhotoId',
        'createdAt', 'updatedAt'
      ],
      PropertyAnnouncement: [
        'id', 'propertyId', 'agentId', 'agencyId', 'title', 'description',
        'price', 'currencyId', 'status', 'showStart', 'showEnd',
        'availableDays', 'availableHours', 'mainPhotoId', 'viewsCount',
        'favoritesCount', 'commentsCount', 'createdAt', 'updatedAt', 'deletedAt'
      ],
      Favorite: [
        'id', 'userId', 'propertyId', 'createdAt'
      ],
      Currency: [
        'id', 'code', 'symbol', 'name', 'rateToUsd', 'isActive',
        'createdAt', 'updatedAt'
      ],
      Agency: [
        'id', 'name', 'logo', 'phone', 'email', 'description', 'address',
        'rating', 'website', 'verified', 'createdAt', 'updatedAt'
      ]
    };

    const fields = modelFields[modelName];
    if (!fields) {
      logger.warn(LogCategory.DATABASE, `Model ${modelName} not found in validation schema`);
      return false;
    }

    const isValid = fields.includes(fieldName);
    
    if (!isValid) {
      logger.warn(LogCategory.DATABASE, `Invalid field ${fieldName} for model ${modelName}`, {
        model: modelName,
        field: fieldName,
        validFields: fields
      });
    }

    return isValid;
  }

  // Validate data types match schema
  validateDataType(modelName: string, fieldName: string, value: any): boolean {
    const typeMap: Record<string, Record<string, string>> = {
      User: {
        id: 'number',
        role: 'string',
        name: 'string',
        phone: 'string',
        email: 'string',
        passwordHash: 'string',
        photo: 'string',
        rating: 'number',
        agencyId: 'number',
        socialLinks: 'string',
        verified: 'boolean',
        twoFactorEnabled: 'boolean',
        twoFactorSecret: 'string',
        lastLoginAt: 'Date',
        loginAttempts: 'number',
        lockedUntil: 'Date',
        createdAt: 'Date',
        updatedAt: 'Date'
      },
      Property: {
        id: 'number',
        type: 'string',
        subtype: 'string',
        status: 'string',
        address: 'string',
        district: 'string',
        latitude: 'number',
        longitude: 'number',
        price: 'number',
        currencyId: 'number',
        areaTotal: 'number',
        areaLiving: 'number',
        areaKitchen: 'number',
        floor: 'number',
        totalFloors: 'number',
        rooms: 'number',
        createdById: 'number',
        updatedById: 'number',
        isActive: 'boolean',
        isDeleted: 'boolean',
        mainPhotoId: 'number',
        createdAt: 'Date',
        updatedAt: 'Date'
      },
      Favorite: {
        id: 'number',
        userId: 'number',
        propertyId: 'number',
        createdAt: 'Date'
      }
    };

    const modelTypes = typeMap[modelName];
    if (!modelTypes) {
      logger.warn(LogCategory.DATABASE, `Type validation not configured for model ${modelName}`);
      return true; // Skip validation if not configured
    }

    const expectedType = modelTypes[fieldName];
    if (!expectedType) {
      logger.warn(LogCategory.DATABASE, `Type validation not configured for field ${fieldName} in model ${modelName}`);
      return true; // Skip validation if not configured
    }

    let isValid = false;
    
    switch (expectedType) {
      case 'number':
        isValid = typeof value === 'number' && !isNaN(value);
        break;
      case 'string':
        isValid = typeof value === 'string';
        break;
      case 'boolean':
        isValid = typeof value === 'boolean';
        break;
      case 'Date':
        isValid = value instanceof Date || (typeof value === 'string' && !isNaN(Date.parse(value)));
        break;
      default:
        isValid = true; // Skip validation for unknown types
    }

    if (!isValid) {
      logger.warn(LogCategory.DATABASE, `Type mismatch for field ${fieldName} in model ${modelName}`, {
        model: modelName,
        field: fieldName,
        expectedType,
        actualType: typeof value,
        value
      });
    }

    return isValid;
  }

  // Validate Prisma operation
  validatePrismaOperation(operation: string, modelName: string, data?: any): SchemaValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Validate model exists
    if (!this.validateModel(modelName)) {
      errors.push(`Invalid model: ${modelName}`);
    }

    // Validate data if provided
    if (data && typeof data === 'object') {
      for (const [field, value] of Object.entries(data)) {
        // Skip Prisma-specific fields
        if (field.startsWith('_') || field === 'select' || field === 'include' || field === 'where') {
          continue;
        }

        // Validate field exists
        if (!this.validateField(modelName, field)) {
          errors.push(`Invalid field: ${field} for model ${modelName}`);
        }

        // Validate data type
        if (!this.validateDataType(modelName, field, value)) {
          warnings.push(`Type mismatch: ${field} in model ${modelName}`);
        }
      }
    }

    const result: SchemaValidationResult = {
      isValid: errors.length === 0,
      errors,
      warnings,
      model: modelName,
      operation
    };

    // Log validation result
    if (result.isValid) {
      logger.info(LogCategory.DATABASE, `Schema validation passed for ${modelName}.${operation}`, {
        model: modelName,
        operation,
        warnings: warnings.length
      });
    } else {
      logger.error(LogCategory.DATABASE, `Schema validation failed for ${modelName}.${operation}`, {
        model: modelName,
        operation,
        errors,
        warnings
      });
    }

    return result;
  }

  // Validate service method against schema
  validateServiceMethod(serviceName: string, methodName: string, params: any): SchemaValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Service-specific validations
    switch (serviceName) {
      case 'auth':
        if (methodName === 'login' || methodName === 'register') {
          if (!params.email && !params.phone) {
            errors.push('Auth service requires email or phone');
          }
          if (!params.password) {
            errors.push('Auth service requires password');
          }
        }
        break;

      case 'property':
        if (methodName === 'create' || methodName === 'update') {
          if (!params.type) {
            errors.push('Property requires type field');
          }
          if (!params.price || typeof params.price !== 'number') {
            errors.push('Property requires valid price');
          }
          if (!params.currencyId || typeof params.currencyId !== 'number') {
            errors.push('Property requires valid currencyId');
          }
        }
        break;

      case 'favorite':
        if (methodName === 'add' || methodName === 'remove' || methodName === 'check') {
          if (!params.userId || typeof params.userId !== 'number') {
            errors.push('Favorite operations require valid userId');
          }
          if (!params.propertyId || typeof params.propertyId !== 'number') {
            errors.push('Favorite operations require valid propertyId');
          }
        }
        break;
    }

    const result: SchemaValidationResult = {
      isValid: errors.length === 0,
      errors,
      warnings,
      model: serviceName,
      operation: methodName
    };

    // Log validation result
    if (result.isValid) {
      logger.info(LogCategory.DATABASE, `Service validation passed for ${serviceName}.${methodName}`, {
        service: serviceName,
        method: methodName,
        warnings: warnings.length
      });
    } else {
      logger.error(LogCategory.DATABASE, `Service validation failed for ${serviceName}.${methodName}`, {
        service: serviceName,
        method: methodName,
        errors,
        warnings
      });
    }

    return result;
  }
}

// Create global schema validator instance
export const schemaValidator = new SchemaValidator(new PrismaClient());

// Decorator for automatic schema validation
export function validateSchema(model: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]) {
      const validator = new SchemaValidator(new PrismaClient());
      
      // Validate the operation
      const result = validator.validatePrismaOperation(propertyKey, model, args[0]);
      
      if (!result.isValid) {
        throw new Error(`Schema validation failed: ${result.errors.join(', ')}`);
      }

      // Call original method
      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
} 