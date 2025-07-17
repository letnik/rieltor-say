import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { AuthService } from '../services/auth.service.js';
import { authenticate } from '../middleware/auth.js';

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  role: z.enum(['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN']),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const refreshSchema = z.object({
  refreshToken: z.string(),
});

// Request types
interface RegisterRequest {
  Body: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
    phone?: string;
  };
}

interface LoginRequest {
  Body: {
    email: string;
    password: string;
  };
}

interface RefreshRequest {
  Body: {
    refreshToken: string;
  };
}

export async function authRoutes(fastify: FastifyInstance) {
  const authService = new AuthService(fastify);

  // POST /api/auth/register
  fastify.post<RegisterRequest>('/register', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password', 'firstName', 'lastName', 'role'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          firstName: { type: 'string', minLength: 2 },
          lastName: { type: 'string', minLength: 2 },
          role: { type: 'string', enum: ['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN'] },
          phone: { type: 'string' },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            user: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                email: { type: 'string' },
                firstName: { type: 'string' },
                lastName: { type: 'string' },
                role: { type: 'string' },
              },
            },
            tokens: {
              type: 'object',
              properties: {
                accessToken: { type: 'string' },
                refreshToken: { type: 'string' },
              },
            },
          },
        },
        400: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<RegisterRequest>, reply: FastifyReply) => {
    try {
      const validatedData = registerSchema.parse(request.body);
      
      const result = await authService.register(validatedData);
      
      return reply.status(201).send({
        message: 'User registered successfully',
        user: result.user,
        tokens: result.tokens,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      if (error instanceof Error && error.message.includes('already exists')) {
        return reply.status(400).send({
          error: 'User already exists',
          message: 'Email is already registered',
        });
      }
      
      fastify.log.error('Registration error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to register user',
      });
    }
  });

  // POST /api/auth/login
  fastify.post<LoginRequest>('/login', {
    schema: {
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            user: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                email: { type: 'string' },
                firstName: { type: 'string' },
                lastName: { type: 'string' },
                role: { type: 'string' },
              },
            },
            tokens: {
              type: 'object',
              properties: {
                accessToken: { type: 'string' },
                refreshToken: { type: 'string' },
              },
            },
          },
        },
        401: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<LoginRequest>, reply: FastifyReply) => {
    try {
      const validatedData = loginSchema.parse(request.body);
      
      const result = await authService.login(validatedData);
      
      return reply.send({
        message: 'Login successful',
        user: result.user,
        tokens: result.tokens,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      if (error instanceof Error && error.message.includes('Invalid credentials')) {
        return reply.status(401).send({
          error: 'Invalid credentials',
          message: 'Email or password is incorrect',
        });
      }
      
      fastify.log.error('Login error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to login',
      });
    }
  });

  // POST /api/auth/logout
  fastify.post('/logout', {
    preHandler: [authenticate],
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const userId = request.user?.id;
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      await authService.logout(userId);
      
      return reply.send({
        message: 'Logout successful',
      });
    } catch (error) {
      fastify.log.error('Logout error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to logout',
      });
    }
  });

  // POST /api/auth/refresh
  fastify.post<RefreshRequest>('/refresh', {
    schema: {
      body: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
          refreshToken: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            tokens: {
              type: 'object',
              properties: {
                accessToken: { type: 'string' },
                refreshToken: { type: 'string' },
              },
            },
          },
        },
        401: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<RefreshRequest>, reply: FastifyReply) => {
    try {
      const validatedData = refreshSchema.parse(request.body);
      
      const result = await authService.refreshToken(validatedData.refreshToken);
      
      return reply.send({
        message: 'Token refreshed successfully',
        tokens: result,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      if (error instanceof Error && error.message.includes('Invalid token')) {
        return reply.status(401).send({
          error: 'Invalid refresh token',
          message: 'Token is invalid or expired',
        });
      }
      
      fastify.log.error('Token refresh error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to refresh token',
      });
    }
  });
} 