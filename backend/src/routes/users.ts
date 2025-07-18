import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { UserService } from '../services/user.service.js';
import { authenticate, requireRole } from '../middleware/auth.js';

// Validation schemas
const updateProfileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  phone: z.string().optional(),
  photo: z.string().url().optional(),
  socialLinks: z.string().optional(),
});

const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  role: z.enum(['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN']).optional(),
  verified: z.boolean().optional(),
  photo: z.string().url().optional(),
  socialLinks: z.string().optional(),
});

const querySchema = z.object({
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('10'),
  role: z.enum(['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN']).optional(),
  verified: z.string().transform(val => val === 'true').optional(),
  search: z.string().optional(),
  sortBy: z.enum(['createdAt', 'name', 'email']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

const changeRoleSchema = z.object({
  role: z.enum(['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN']),
});

// Request types
interface UpdateProfileRequest {
  Body: {
    name?: string;
    phone?: string;
    photo?: string;
    socialLinks?: string;
  };
}

interface UpdateUserRequest {
  Params: {
    id: string;
  };
  Body: {
    name?: string;
    email?: string;
    phone?: string;
    role?: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
    verified?: boolean;
    photo?: string;
    socialLinks?: string;
  };
}

interface GetUserRequest {
  Params: {
    id: string;
  };
}

interface GetUsersRequest {
  Querystring: {
    page?: string;
    limit?: string;
    role?: string;
    status?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}

interface DeleteUserRequest {
  Params: {
    id: string;
  };
}

interface ChangeRoleRequest {
  Params: {
    id: string;
  };
  Body: {
    role: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
  };
}

export async function userRoutes(fastify: FastifyInstance) {
  const userService = new UserService(fastify);

  // GET /api/users - список користувачів (тільки для адміністраторів)
  fastify.get<GetUsersRequest>('/', {
    preHandler: [authenticate, requireRole(['ADMIN'])],
    schema: {
      querystring: {
        type: 'object',
        properties: {
          page: { type: 'string', pattern: '^[1-9]\\d*$' },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
          role: { type: 'string', enum: ['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN'] },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'BANNED'] },
          search: { type: 'string' },
          sortBy: { type: 'string', enum: ['createdAt', 'firstName', 'lastName', 'email'] },
          sortOrder: { type: 'string', enum: ['asc', 'desc'] },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            users: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  firstName: { type: 'string' },
                  lastName: { type: 'string' },
                  email: { type: 'string' },
                  role: { type: 'string' },
                  status: { type: 'string' },
                  avatar: { type: 'string' },
                  createdAt: { type: 'string' },
                },
              },
            },
            pagination: {
              type: 'object',
              properties: {
                page: { type: 'number' },
                limit: { type: 'number' },
                total: { type: 'number' },
                totalPages: { type: 'number' },
              },
            },
          },
        },
        403: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<GetUsersRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = querySchema.parse(request.query);
      
      const result = await userService.getUsers(validatedQuery);
      
      return reply.send(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Get users error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get users',
      });
    }
  });

  // GET /api/users/:id - деталі користувача
  fastify.get<GetUserRequest>('/:id', {
    preHandler: [authenticate],
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string', pattern: '^\\d+$' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            status: { type: 'string' },
            phone: { type: 'string' },
            avatar: { type: 'string' },
            bio: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<GetUserRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const currentUserId = request.user?.id;
      
      // Користувач може переглядати тільки свій профіль або адміністратор може переглядати всіх
      if (currentUserId !== id && request.user?.role !== 'ADMIN') {
        return reply.status(403).send({
          error: 'Forbidden',
          message: 'You can only view your own profile',
        });
      }
      
      const user = await userService.getUserById(parseInt(id));
      
      if (!user) {
        return reply.status(404).send({
          error: 'User not found',
          message: 'User with this ID does not exist',
        });
      }
      
      return reply.send(user);
    } catch (error) {
      fastify.log.error('Get user error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get user',
      });
    }
  });

  // GET /api/users/profile - профіль поточного користувача
  fastify.get('/profile', {
    preHandler: [authenticate],
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            status: { type: 'string' },
            phone: { type: 'string' },
            avatar: { type: 'string' },
            bio: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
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
      
      const user = await userService.getUserById(parseInt(userId));
      
      if (!user) {
        return reply.status(404).send({
          error: 'User not found',
          message: 'User profile not found',
        });
      }
      
      return reply.send(user);
    } catch (error) {
      fastify.log.error('Get profile error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get profile',
      });
    }
  });

  // PUT /api/users/profile - оновлення профілю
  fastify.put<UpdateProfileRequest>('/profile', {
    preHandler: [authenticate],
    schema: {
      body: {
        type: 'object',
        properties: {
          firstName: { type: 'string', minLength: 1, maxLength: 50 },
          lastName: { type: 'string', minLength: 1, maxLength: 50 },
          phone: { type: 'string' },
          avatar: { type: 'string', format: 'uri' },
          bio: { type: 'string', maxLength: 500 },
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
                firstName: { type: 'string' },
                lastName: { type: 'string' },
                email: { type: 'string' },
                role: { type: 'string' },
                status: { type: 'string' },
                phone: { type: 'string' },
                avatar: { type: 'string' },
                bio: { type: 'string' },
                updatedAt: { type: 'string' },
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
  }, async (request: FastifyRequest<UpdateProfileRequest>, reply: FastifyReply) => {
    try {
      const validatedData = updateProfileSchema.parse(request.body);
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const user = await userService.updateProfile(parseInt(userId), validatedData);
      
      return reply.send({
        message: 'Profile updated successfully',
        user,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Update profile error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to update profile',
      });
    }
  });

  // PUT /api/users/:id - оновлення користувача (тільки для адміністраторів)
  fastify.put<UpdateUserRequest>('/:id', {
    preHandler: [authenticate, requireRole(['ADMIN'])],
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string', pattern: '^\\d+$' },
        },
      },
      body: {
        type: 'object',
        properties: {
          firstName: { type: 'string', minLength: 1, maxLength: 50 },
          lastName: { type: 'string', minLength: 1, maxLength: 50 },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          role: { type: 'string', enum: ['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN'] },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'BANNED'] },
          avatar: { type: 'string', format: 'uri' },
          bio: { type: 'string', maxLength: 500 },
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
                firstName: { type: 'string' },
                lastName: { type: 'string' },
                email: { type: 'string' },
                role: { type: 'string' },
                status: { type: 'string' },
                phone: { type: 'string' },
                avatar: { type: 'string' },
                bio: { type: 'string' },
                updatedAt: { type: 'string' },
              },
            },
          },
        },
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<UpdateUserRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const validatedData = updateUserSchema.parse(request.body);
      
      const user = await userService.updateUser(parseInt(id), validatedData);
      
      if (!user) {
        return reply.status(404).send({
          error: 'User not found',
          message: 'User with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'User updated successfully',
        user,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Update user error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to update user',
      });
    }
  });

  // DELETE /api/users/:id - видалення користувача (тільки для адміністраторів)
  fastify.delete<DeleteUserRequest>('/:id', {
    preHandler: [authenticate, requireRole(['ADMIN'])],
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string', pattern: '^\\d+$' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
          },
        },
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<DeleteUserRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      
      const deleted = await userService.deleteUser(parseInt(id));
      
      if (!deleted) {
        return reply.status(404).send({
          error: 'User not found',
          message: 'User with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'User deleted successfully',
      });
    } catch (error) {
      fastify.log.error('Delete user error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to delete user',
      });
    }
  });

  // POST /api/users/:id/change-role - зміна ролі користувача (тільки для адміністраторів)
  fastify.post<ChangeRoleRequest>('/:id/change-role', {
    preHandler: [authenticate, requireRole(['ADMIN'])],
    schema: {
      params: {
        type: 'object',
        required: ['id'],
        properties: {
          id: { type: 'string', pattern: '^\\d+$' },
        },
      },
      body: {
        type: 'object',
        required: ['role'],
        properties: {
          role: { type: 'string', enum: ['CLIENT', 'REALTOR', 'AGENCY', 'ADMIN'] },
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
                firstName: { type: 'string' },
                lastName: { type: 'string' },
                email: { type: 'string' },
                role: { type: 'string' },
                status: { type: 'string' },
                updatedAt: { type: 'string' },
              },
            },
          },
        },
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<ChangeRoleRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const validatedData = changeRoleSchema.parse(request.body);
      
      const user = await userService.changeUserRole(parseInt(id), validatedData.role);
      
      if (!user) {
        return reply.status(404).send({
          error: 'User not found',
          message: 'User with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'User role changed successfully',
        user,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Change user role error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to change user role',
      });
    }
  });
} 