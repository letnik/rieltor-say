import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { AnnouncementService } from '../services/announcement.service.js';
import { authenticate } from '../middleware/auth.js';

// Validation schemas
const createAnnouncementSchema = z.object({
  propertyId: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().optional(),
  price: z.number().positive(),
  currencyId: z.number().int().positive(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED']).default('ACTIVE'),
  showStart: z.string().datetime().optional(),
  showEnd: z.string().datetime().optional(),
  availableDays: z.string().optional(),
  availableHours: z.string().optional(),
});

const updateAnnouncementSchema = createAnnouncementSchema.partial();

const querySchema = z.object({
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('10'),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED']).optional(),
  minPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  maxPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  propertyType: z.string().optional(),
  sortBy: z.enum(['createdAt', 'price', 'viewsCount']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// Request types
interface CreateAnnouncementRequest {
  Body: {
    propertyId: number;
    title: string;
    description?: string;
    price: number;
    currencyId: number;
    status?: 'ACTIVE' | 'INACTIVE' | 'SOLD' | 'RENTED';
    showStart?: string;
    showEnd?: string;
    availableDays?: string;
    availableHours?: string;
  };
}

interface UpdateAnnouncementRequest {
  Params: {
    id: string;
  };
  Body: Partial<CreateAnnouncementRequest['Body']>;
}

interface GetAnnouncementRequest {
  Params: {
    id: string;
  };
}

interface GetAnnouncementsRequest {
  Querystring: {
    page?: string;
    limit?: string;
    status?: string;
    minPrice?: string;
    maxPrice?: string;
    propertyType?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}

interface DeleteAnnouncementRequest {
  Params: {
    id: string;
  };
}

export async function announcementRoutes(fastify: FastifyInstance) {
  const announcementService = new AnnouncementService(fastify);

  // GET /api/announcements - список оголошень
  fastify.get<GetAnnouncementsRequest>('/', {
    schema: {
      querystring: {
        type: 'object',
        properties: {
          page: { type: 'string', pattern: '^[1-9]\\d*$' },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED'] },
          minPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          maxPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          propertyType: { type: 'string' },
          sortBy: { type: 'string', enum: ['createdAt', 'price', 'viewsCount'] },
          sortOrder: { type: 'string', enum: ['asc', 'desc'] },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            announcements: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  title: { type: 'string' },
                  price: { type: 'number' },
                  currency: { type: 'string' },
                  status: { type: 'string' },
                  viewsCount: { type: 'number' },
                  favoritesCount: { type: 'number' },
                  property: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      type: { type: 'string' },
                      address: { type: 'string' },
                      district: { type: 'string' },
                    },
                  },
                  agent: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      name: { type: 'string' },
                    },
                  },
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
      },
    },
  }, async (request: FastifyRequest<GetAnnouncementsRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = querySchema.parse(request.query);
      
      const result = await announcementService.getAnnouncements(validatedQuery);
      
      return reply.send(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Get announcements error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get announcements',
      });
    }
  });

  // GET /api/announcements/:id - деталі оголошення
  fastify.get<GetAnnouncementRequest>('/:id', {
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
            title: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number' },
            currency: { type: 'string' },
            status: { type: 'string' },
            viewsCount: { type: 'number' },
            favoritesCount: { type: 'number' },
            commentsCount: { type: 'number' },
            showStart: { type: 'string' },
            showEnd: { type: 'string' },
            availableDays: { type: 'string' },
            availableHours: { type: 'string' },
            property: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                type: { type: 'string' },
                subtype: { type: 'string' },
                address: { type: 'string' },
                district: { type: 'string' },
                areaTotal: { type: 'number' },
                rooms: { type: 'number' },
                floor: { type: 'number' },
                totalFloors: { type: 'number' },
                photos: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      url: { type: 'string' },
                      position: { type: 'number' },
                      isMain: { type: 'boolean' },
                    },
                  },
                },
              },
            },
            agent: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                phone: { type: 'string' },
                email: { type: 'string' },
              },
            },
            agency: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                logo: { type: 'string' },
              },
            },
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
  }, async (request: FastifyRequest<GetAnnouncementRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      
      const announcement = await announcementService.getAnnouncementById(parseInt(id));
      
      if (!announcement) {
        return reply.status(404).send({
          error: 'Announcement not found',
          message: 'Announcement with this ID does not exist',
        });
      }
      
      return reply.send(announcement);
    } catch (error) {
      fastify.log.error('Get announcement error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get announcement',
      });
    }
  });

  // POST /api/announcements - створення оголошення
  fastify.post<CreateAnnouncementRequest>('/', {
    preHandler: [authenticate],
    schema: {
      body: {
        type: 'object',
        required: ['propertyId', 'title', 'price', 'currencyId'],
        properties: {
          propertyId: { type: 'number', minimum: 1 },
          title: { type: 'string', minLength: 1 },
          description: { type: 'string' },
          price: { type: 'number', minimum: 0 },
          currencyId: { type: 'number', minimum: 1 },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED'] },
          showStart: { type: 'string', format: 'date-time' },
          showEnd: { type: 'string', format: 'date-time' },
          availableDays: { type: 'string' },
          availableHours: { type: 'string' },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            announcement: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                title: { type: 'string' },
                price: { type: 'number' },
                status: { type: 'string' },
                createdAt: { type: 'string' },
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
  }, async (request: FastifyRequest<CreateAnnouncementRequest>, reply: FastifyReply) => {
    try {
      const validatedData = createAnnouncementSchema.parse(request.body);
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const announcement = await announcementService.createAnnouncement(validatedData, parseInt(userId));
      
      return reply.status(201).send({
        message: 'Announcement created successfully',
        announcement,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Create announcement error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to create announcement',
      });
    }
  });

  // PUT /api/announcements/:id - оновлення оголошення
  fastify.put<UpdateAnnouncementRequest>('/:id', {
    preHandler: [authenticate],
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
          title: { type: 'string', minLength: 1 },
          description: { type: 'string' },
          price: { type: 'number', minimum: 0 },
          currencyId: { type: 'number', minimum: 1 },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED'] },
          showStart: { type: 'string', format: 'date-time' },
          showEnd: { type: 'string', format: 'date-time' },
          availableDays: { type: 'string' },
          availableHours: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            announcement: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                title: { type: 'string' },
                price: { type: 'number' },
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
  }, async (request: FastifyRequest<UpdateAnnouncementRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const validatedData = updateAnnouncementSchema.parse(request.body);
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const announcement = await announcementService.updateAnnouncement(parseInt(id), validatedData, parseInt(userId));
      
      if (!announcement) {
        return reply.status(404).send({
          error: 'Announcement not found',
          message: 'Announcement with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'Announcement updated successfully',
        announcement,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Update announcement error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to update announcement',
      });
    }
  });

  // DELETE /api/announcements/:id - видалення оголошення
  fastify.delete<DeleteAnnouncementRequest>('/:id', {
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
  }, async (request: FastifyRequest<DeleteAnnouncementRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const deleted = await announcementService.deleteAnnouncement(parseInt(id), parseInt(userId));
      
      if (!deleted) {
        return reply.status(404).send({
          error: 'Announcement not found',
          message: 'Announcement with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'Announcement deleted successfully',
      });
    } catch (error) {
      fastify.log.error('Delete announcement error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to delete announcement',
      });
    }
  });
} 