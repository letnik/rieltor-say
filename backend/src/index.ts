import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import multipart from '@fastify/multipart';
import jwt from '@fastify/jwt';
import { authRoutes } from './routes/auth.js';
import { propertyRoutes } from './routes/properties.js';
import { announcementRoutes } from './routes/announcements.js';
import { userRoutes } from './routes/users.js';
import { searchRoutes } from './routes/search.js';
import { favoriteRoutes } from './routes/favorites.js';
import { PrismaClient } from '@prisma/client';
import { logger, requestLogger } from './utils/logger.js';
import { schemaValidator } from './utils/schema-validator.js';

const prisma = new PrismaClient();

// Environment variables
const PORT = Number(process.env.PORT) || 8000;
const HOST = process.env.HOST || '0.0.0.0';
const NODE_ENV = process.env.NODE_ENV || 'development';
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-change-in-production';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

// Create Fastify instance
const fastify = Fastify({
  logger: NODE_ENV === 'development' ? {
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
      },
    },
  } : {
    level: 'warn',
  },
});

// Initialize logger with Fastify instance
logger.setFastify(fastify);

// Add request logging middleware
requestLogger(fastify);

// Global error handler
fastify.setErrorHandler(async (error, request, reply) => {
  fastify.log.error(error);
  
  // Validation errors
  if (error.validation) {
    return reply.status(400).send({
      error: 'Validation error',
      details: error.validation,
    });
  }
  
  // JWT errors
  if (error.code === 'FST_JWT_NO_AUTHORIZATION_IN_HEADER') {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'No authorization header',
    });
  }
  
  if (error.code === 'FST_JWT_AUTHORIZATION_TOKEN_INVALID') {
    return reply.status(401).send({
      error: 'Unauthorized',
      message: 'Invalid token',
    });
  }
  
  // Rate limit errors
  if (error.statusCode === 429) {
    return reply.status(429).send({
      error: 'Too many requests',
      message: 'Please try again later',
    });
  }
  
  // Default error
  const statusCode = error.statusCode || 500;
  reply.status(statusCode).send({
    error: statusCode >= 500 ? 'Internal Server Error' : 'Bad Request',
    message: NODE_ENV === 'development' ? error.message : 'Something went wrong',
  });
});

// Register plugins
async function registerPlugins() {
  // Security
  await fastify.register(helmet, {
    contentSecurityPolicy: false, // Disable for API
  });
  
  // CORS
  await fastify.register(cors, {
    origin: CORS_ORIGIN,
    credentials: true,
  });
  
  // Rate limiting
  await fastify.register(rateLimit, {
    max: Number(process.env.RATE_LIMIT_MAX) || 100,
    timeWindow: process.env.RATE_LIMIT_WINDOW || '15 minutes',
  });
  
  // File uploads
  await fastify.register(multipart, {
    limits: {
      fileSize: Number(process.env.UPLOAD_MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
    },
  });
  
  // JWT
  await fastify.register(jwt, {
    secret: JWT_SECRET,
    sign: {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    },
  });
}

// Register routes
async function registerRoutes() {
  // Health check
  fastify.get('/health', async () => {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: NODE_ENV,
    };
  });

  // Health check endpoint
  fastify.get('/api/health', async (request, reply) => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });
  
  // Debug endpoint for currencies
  fastify.get('/debug/currencies', async () => {
    const currencies = await prisma.currency.findMany();
    return { currencies };
  });
  
  // Auth routes
  await fastify.register(authRoutes, { prefix: '/api/auth' });
  
  // Property routes
  await fastify.register(propertyRoutes, { prefix: '/api/properties' });
  
  // Announcement routes
  await fastify.register(announcementRoutes, { prefix: '/api/announcements' });
  
  // User routes
  await fastify.register(userRoutes, { prefix: '/api/users' });
  
  // Search routes
  await fastify.register(searchRoutes, { prefix: '/api/search' });
  
  // Favorite routes
  await fastify.register(favoriteRoutes);
  
  // TODO: Register other routes when they are created
  // await fastify.register(userRoutes, { prefix: '/api/users' });
}

// Start server
async function start() {
  try {
    // Register plugins and routes
    await registerPlugins();
    await registerRoutes();
    
    // Start server
    await fastify.listen({ port: PORT, host: HOST });
    
    fastify.log.info(`🚀 Server running at http://${HOST}:${PORT}`);
    fastify.log.info(`📊 Environment: ${NODE_ENV}`);
    fastify.log.info(`🔒 CORS origin: ${CORS_ORIGIN}`);
    
  } catch (error) {
    fastify.log.error(error);
    process.exit(1);
  }
}

// Graceful shutdown
async function gracefulShutdown() {
  fastify.log.info('Received shutdown signal, closing server...');
  
  try {
    await fastify.close();
    fastify.log.info('Server closed successfully');
    process.exit(0);
  } catch (error) {
    fastify.log.error('Error during shutdown:', error);
    process.exit(1);
  }
}

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Start the server
start(); 