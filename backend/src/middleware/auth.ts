import { FastifyRequest, FastifyReply } from 'fastify';
import { FastifyJWT } from '@fastify/jwt';

// Extend FastifyRequest to include user
declare module 'fastify' {
  interface FastifyRequest {
    user: {
      id: string;
      email: string;
      role: string;
    };
  }
}

// Extend JWT payload
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: {
      id: string;
      email: string;
      role: string;
    };
    user: {
      id: string;
      email: string;
      role: string;
    };
  }
}

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  try {
    await request.jwtVerify();
  } catch (error) {
    reply.status(401).send({
      error: 'Unauthorized',
      message: 'Invalid or missing token',
    });
  }
}

export function requireRole(
  roles: string[]
): (request: FastifyRequest, reply: FastifyReply) => Promise<void> {
  return async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    try {
      await request.jwtVerify();
      
      const userRole = request.user.role;
      
      if (!roles.includes(userRole)) {
        reply.status(403).send({
          error: 'Forbidden',
          message: 'Insufficient permissions',
        });
        return;
      }
    } catch (error) {
      reply.status(401).send({
        error: 'Unauthorized',
        message: 'Invalid or missing token',
      });
    }
  };
}

export async function optionalAuth(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  try {
    await request.jwtVerify();
  } catch (error) {
    // Don't throw error, just set user to null
    request.user = null as any;
  }
} 