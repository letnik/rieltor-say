import { FastifyInstance, FastifyRequest } from 'fastify';
import fs from 'fs';
import path from 'path';

// Log levels
export enum LogLevel {
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
  DEBUG = 'debug',
}

// Log categories
export enum LogCategory {
  AUTH = 'auth',
  PROPERTY = 'property',
  ANNOUNCEMENT = 'announcement',
  USER = 'user',
  SEARCH = 'search',
  FAVORITE = 'favorite',
  DATABASE = 'database',
  API = 'api',
  SYSTEM = 'system',
}

// Log entry interface
export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  category: LogCategory;
  message: string;
  context?: Record<string, any> | undefined;
  userId?: number;
  requestId?: string;
  ip?: string;
  userAgent?: string;
}

// Logger class
export class Logger {
  private logDir: string;
  private fastify?: FastifyInstance;

  constructor(logDir: string = 'logs') {
    this.logDir = logDir;
    this.ensureLogDirectory();
  }

  // Set Fastify instance for request logging
  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  // Ensure log directory exists
  private ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  // Додаємо новий метод для визначення файлу логу
  private getLogFilePathByLevelAndCategory(level: LogLevel, category: LogCategory): string {
    const date = new Date().toISOString().split('T')[0];
    if (level === LogLevel.ERROR) return path.join(this.logDir, `errors_${date}.log`);
    if (category === LogCategory.API) return path.join(this.logDir, `access_${date}.log`);
    if (category === LogCategory.SYSTEM) return path.join(this.logDir, `system_${date}.log`);
    if (category === LogCategory.DATABASE) return path.join(this.logDir, `database_${date}.log`);
    if (category === LogCategory.AUTH) return path.join(this.logDir, `auth_${date}.log`);
    // fallback: окремий файл для категорії
    return path.join(this.logDir, `${category}_${date}.log`);
  }

  // Format log entry
  private formatLogEntry(entry: LogEntry): string {
    const base = `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.category.toUpperCase()}] ${entry.message}`;
    
    if (entry.context) {
      return `${base} | Context: ${JSON.stringify(entry.context)}`;
    }
    
    return base;
  }

  // Оновлений метод writeToFile
  private writeToFile(level: LogLevel, category: LogCategory, entry: LogEntry) {
    try {
      const logPath = this.getLogFilePathByLevelAndCategory(level, category);
      const logLine = this.formatLogEntry(entry) + '\n';
      fs.appendFileSync(logPath, logLine);
    } catch (error) {
      console.error('Failed to write log to file:', error);
    }
  }

  // Оновлений метод log
  public log(level: LogLevel, category: LogCategory, message: string, context?: Record<string, any>, request?: any) {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      context,
      userId: request?.user?.id,
      requestId: request?.id,
      ip: request?.ip,
      userAgent: request?.headers?.['user-agent'],
    };

    // Write to file (оновлений виклик)
    this.writeToFile(level, category, entry);

    // Also log to console in development
    if (process.env.NODE_ENV === 'development') {
      const consoleMessage = this.formatLogEntry(entry);
      switch (level) {
        case LogLevel.ERROR:
          console.error(consoleMessage);
          break;
        case LogLevel.WARN:
          console.warn(consoleMessage);
          break;
        case LogLevel.INFO:
          console.info(consoleMessage);
          break;
        case LogLevel.DEBUG:
          console.debug(consoleMessage);
          break;
      }
    }

    // Use Fastify logger if available
    if (this.fastify) {
      this.fastify.log[level](`[${category.toUpperCase()}] ${message}`, context);
    }
  }

  // Public logging methods
  error(category: LogCategory, message: string, context?: Record<string, any>, request?: any) {
    this.log(LogLevel.ERROR, category, message, context, request);
  }

  warn(category: LogCategory, message: string, context?: Record<string, any>, request?: any) {
    this.log(LogLevel.WARN, category, message, context, request);
  }

  info(category: LogCategory, message: string, context?: Record<string, any>, request?: any) {
    this.log(LogLevel.INFO, category, message, context, request);
  }

  debug(category: LogCategory, message: string, context?: Record<string, any>, request?: any) {
    this.log(LogLevel.DEBUG, category, message, context, request);
  }

  // Database operation logging
  dbOperation(operation: string, table: string, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.DATABASE, `DB ${operation} on ${table}`, context, request);
  }

  // API request logging
  apiRequest(method: string, path: string, statusCode: number, duration: number, request?: any) {
    this.info(LogCategory.API, `${method} ${path} - ${statusCode} (${duration}ms)`, {
      method,
      path,
      statusCode,
      duration,
    }, request);
  }

  // Authentication logging
  authEvent(event: string, userId?: number, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.AUTH, event, { userId, ...context }, request);
  }

  // Property operation logging
  propertyOperation(operation: string, propertyId?: number, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.PROPERTY, operation, { propertyId, ...context }, request);
  }

  // User operation logging
  userOperation(operation: string, userId?: number, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.USER, operation, { userId, ...context }, request);
  }

  // Search operation logging
  searchOperation(query: string, resultsCount: number, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.SEARCH, `Search: "${query}" returned ${resultsCount} results`, context, request);
  }

  // Favorite operation logging
  favoriteOperation(operation: string, userId: number, propertyId: number, context?: Record<string, any>, request?: any) {
    this.info(LogCategory.FAVORITE, operation, { userId, propertyId, ...context }, request);
  }
}

// Create global logger instance
export const logger = new Logger();

// Символ для зберігання startTime у FastifyRequest
const kStartTime = Symbol('startTime');

// Middleware for request logging
export const requestLogger = (fastify: FastifyInstance) => {
  fastify.addHook('onRequest', async (request, reply) => {
    (request as any)[kStartTime] = Date.now();
  });

  fastify.addHook('onResponse', async (request, reply) => {
    const duration = Date.now() - ((request as any)[kStartTime] || Date.now());
    logger.apiRequest(
      request.method,
      request.url,
      reply.statusCode,
      duration,
      request
    );
  });
};

// Schema validation logger
export const schemaValidationLogger = (schema: any, data: any, context?: string) => {
  logger.debug(LogCategory.SYSTEM, `Schema validation for ${context}`, {
    schema: Object.keys(schema),
    dataKeys: Object.keys(data),
  });
};

// Database schema compliance logger
export const schemaComplianceLogger = (model: string, operation: string, compliance: boolean, details?: string) => {
  const level = compliance ? LogLevel.INFO : LogLevel.WARN;
  const message = compliance 
    ? `Schema compliance check passed for ${model}.${operation}`
    : `Schema compliance check failed for ${model}.${operation}`;
  
  logger.log(level, LogCategory.DATABASE, message, {
    model,
    operation,
    compliance,
    details,
  });
}; 