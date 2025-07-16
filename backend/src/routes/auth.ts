import { FastifyInstance, FastifyPluginOptions } from 'fastify';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  agencyName: z.string().optional(),
  role: z.enum(['CLIENT', 'REALTOR']).default('CLIENT'),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  rememberMe: z.boolean().default(false),
});

// Types
interface AuthUser {
  id: string;
  email: string;
  role: string;
  realtorProfile?: {
    firstName: string;
    lastName: string;
    agencyName?: string;
    verificationStatus: string;
  };
}

export async function authRoutes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  // Register
  fastify.post<{
    Body: z.infer<typeof registerSchema>;
  }>('/register', async (request, reply) => {
    try {
      const data = registerSchema.parse(request.body);
      
      // Check if user already exists
      const existingUser = await fastify.prisma.user.findFirst({
        where: {
          OR: [
            { email: data.email },
            ...(data.phone ? [{ phone: data.phone }] : []),
          ],
        },
      });
      
      if (existingUser) {
        return reply.status(400).send({
          error: 'User already exists',
          message: 'Email or phone number is already registered',
        });
      }
      
      // Hash password
      const passwordHash = await bcrypt.hash(data.password, 12);
      
      // Create user
      const user = await fastify.prisma.user.create({
        data: {
          email: data.email,
          passwordHash,
          phone: data.phone,
          role: data.role,
        },
      });
      
      // Create realtor profile if needed
      let realtorProfile = null;
      if (data.role === 'REALTOR') {
        realtorProfile = await fastify.prisma.realtorProfile.create({
          data: {
            userId: user.id,
            firstName: data.firstName,
            lastName: data.lastName,
            agencyName: data.agencyName,
          },
        });
      }
      
      // Generate JWT
      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role,
      });
      
      // Set HTTP-only cookie for security
      reply.setCookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });
      
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          emailVerified: user.emailVerified,
          phoneVerified: user.phoneVerified,
          ...(realtorProfile && {
            realtorProfile: {
              firstName: realtorProfile.firstName,
              lastName: realtorProfile.lastName,
              agencyName: realtorProfile.agencyName,
              verificationStatus: realtorProfile.verificationStatus,
            },
          }),
        },
        token,
      };
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          details: error.errors,
        });
      }
      throw error;
    }
  });
  
  // Login
  fastify.post<{
    Body: z.infer<typeof loginSchema>;
  }>('/login', async (request, reply) => {
    try {
      const { email, password, rememberMe } = loginSchema.parse(request.body);
      
      // Find user with realtor profile
      const user = await fastify.prisma.user.findUnique({
        where: { email },
        include: {
          realtorProfile: true,
        },
      });
      
      if (!user) {
        return reply.status(401).send({
          error: 'Invalid credentials',
          message: 'Email or password is incorrect',
        });
      }
      
      // Check password
      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      if (!isValidPassword) {
        return reply.status(401).send({
          error: 'Invalid credentials',
          message: 'Email or password is incorrect',
        });
      }
      
      // TODO: Add lastLoginAt field to schema if needed
      // await fastify.prisma.user.update({
      //   where: { id: user.id },
      //   data: { lastLoginAt: new Date() },
      // });
      
      // Generate JWT
      const tokenPayload = {
        id: user.id,
        email: user.email,
        role: user.role,
      };
      
      const token = fastify.jwt.sign(tokenPayload, {
        expiresIn: rememberMe ? '30d' : '15m',
      });
      
      // Set cookie
      reply.setCookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 15 * 60 * 1000,
      });
      
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          emailVerified: user.emailVerified,
          phoneVerified: user.phoneVerified,
          // lastLoginAt: user.lastLoginAt,
          ...(user.realtorProfile && {
            realtorProfile: {
              firstName: user.realtorProfile.firstName,
              lastName: user.realtorProfile.lastName,
              agencyName: user.realtorProfile.agencyName,
              verificationStatus: user.realtorProfile.verificationStatus,
              rating: user.realtorProfile.rating,
              reviewsCount: user.realtorProfile.reviewsCount,
            },
          }),
        },
        token,
      };
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          details: error.errors,
        });
      }
      throw error;
    }
  });
  
  // Logout
  fastify.post('/logout', async (request, reply) => {
    reply.clearCookie('token');
    return { success: true, message: 'Logged out successfully' };
  });
  
  // Get current user (protected route)
  fastify.get('/me', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    
    const user = await fastify.prisma.user.findUnique({
      where: { id: userId },
      include: {
        realtorProfile: true,
      },
    });
    
    if (!user) {
      return reply.status(404).send({
        error: 'User not found',
      });
    }
    
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      emailVerified: user.emailVerified,
      phoneVerified: user.phoneVerified,
      createdAt: user.createdAt,
      // lastLoginAt: user.lastLoginAt,
      ...(user.realtorProfile && {
        realtorProfile: {
          firstName: user.realtorProfile.firstName,
          lastName: user.realtorProfile.lastName,
          agencyName: user.realtorProfile.agencyName,
          verificationStatus: user.realtorProfile.verificationStatus,
          rating: user.realtorProfile.rating,
          reviewsCount: user.realtorProfile.reviewsCount,
          listingsCount: user.realtorProfile.listingsCount,
        },
      }),
    };
  });
  
  // Refresh token
  fastify.post('/refresh', async (request, reply) => {
    try {
      const token = request.cookies.token;
      
      if (!token) {
        return reply.status(401).send({
          error: 'No token provided',
        });
      }
      
      const decoded = fastify.jwt.verify(token) as any;
      
      // Generate new token
      const newToken = fastify.jwt.sign({
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
      });
      
      // Set new cookie
      reply.setCookie('token', newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 15 * 60 * 1000, // 15 minutes
      });
      
      return {
        success: true,
        token: newToken,
      };
      
    } catch (error) {
      return reply.status(401).send({
        error: 'Invalid token',
      });
    }
  });
}

// Authentication middleware
declare module 'fastify' {
  interface FastifyInstance {
    authenticate: any;
  }
}

// Register auth middleware
export async function registerAuthMiddleware(fastify: FastifyInstance) {
  fastify.decorate('authenticate', async (request: any, reply: any) => {
    try {
      // Try to get token from header or cookie
      let token = request.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        token = request.cookies.token;
      }
      
      if (!token) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'No token provided',
        });
      }
      
      const decoded = fastify.jwt.verify(token);
      request.user = decoded;
      
    } catch (error) {
      return reply.status(401).send({
        error: 'Unauthorized',
        message: 'Invalid token',
      });
    }
  });
} 