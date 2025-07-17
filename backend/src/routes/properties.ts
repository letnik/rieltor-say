import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { PropertyService } from '../services/property.service.js';
import { authenticate } from '../middleware/auth.js';

// Validation schemas
const createPropertySchema = z.object({
  type: z.string().min(1),
  subtype: z.string().optional(),
  address: z.string().min(1),
  district: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  price: z.number().positive(),
  currencyId: z.number().int().positive(),
  areaTotal: z.number().positive().optional(),
  areaLiving: z.number().positive().optional(),
  areaKitchen: z.number().positive().optional(),
  floor: z.number().int().positive().optional(),
  totalFloors: z.number().int().positive().optional(),
  rooms: z.number().int().positive().optional(),
});

const updatePropertySchema = createPropertySchema.partial();

const querySchema = z.object({
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('10'),
  type: z.string().optional(),
  minPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  maxPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  district: z.string().optional(),
  sortBy: z.enum(['price', 'createdAt', 'areaTotal']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// Request types
interface CreatePropertyRequest {
  Body: {
    type: string;
    subtype?: string;
    address: string;
    district?: string;
    latitude?: number;
    longitude?: number;
    price: number;
    currencyId: number;
    areaTotal?: number;
    areaLiving?: number;
    areaKitchen?: number;
    floor?: number;
    totalFloors?: number;
    rooms?: number;
  };
}

interface UpdatePropertyRequest {
  Params: {
    id: string;
  };
  Body: Partial<CreatePropertyRequest['Body']>;
}

interface GetPropertyRequest {
  Params: {
    id: string;
  };
}

interface GetPropertiesRequest {
  Querystring: {
    page?: string;
    limit?: string;
    type?: string;
    minPrice?: string;
    maxPrice?: string;
    district?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}

interface DeletePropertyRequest {
  Params: {
    id: string;
  };
}

export async function propertyRoutes(fastify: FastifyInstance) {
  const propertyService = new PropertyService(fastify);

  // GET /api/properties - список об'єктів з пагінацією
  fastify.get<GetPropertiesRequest>('/', {
    schema: {
      querystring: {
        type: 'object',
        properties: {
          page: { type: 'string', pattern: '^[1-9]\\d*$' },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
          type: { type: 'string' },
          minPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          maxPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          district: { type: 'string' },
          sortBy: { type: 'string', enum: ['price', 'createdAt', 'areaTotal'] },
          sortOrder: { type: 'string', enum: ['asc', 'desc'] },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            properties: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  type: { type: 'string' },
                  subtype: { type: 'string' },
                  address: { type: 'string' },
                  district: { type: 'string' },
                  price: { type: 'number' },
                  currency: { type: 'string' },
                  areaTotal: { type: 'number' },
                  rooms: { type: 'number' },
                  floor: { type: 'number' },
                  totalFloors: { type: 'number' },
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
  }, async (request: FastifyRequest<GetPropertiesRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = querySchema.parse(request.query);
      
      const result = await propertyService.getProperties(validatedQuery);
      
      return reply.send(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Get properties error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get properties',
      });
    }
  });

  // GET /api/properties/:id - деталі об'єкта
  fastify.get<GetPropertyRequest>('/:id', {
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
            type: { type: 'string' },
            subtype: { type: 'string' },
            status: { type: 'string' },
            address: { type: 'string' },
            district: { type: 'string' },
            latitude: { type: 'number' },
            longitude: { type: 'number' },
            price: { type: 'number' },
            currency: { type: 'string' },
            areaTotal: { type: 'number' },
            areaLiving: { type: 'number' },
            areaKitchen: { type: 'number' },
            floor: { type: 'number' },
            totalFloors: { type: 'number' },
            rooms: { type: 'number' },
            createdBy: { type: 'string' },
            updatedBy: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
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
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            message: { type: 'string' },
          },
        },
      },
    },
  }, async (request: FastifyRequest<GetPropertyRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      
      const property = await propertyService.getPropertyById(parseInt(id));
      
      if (!property) {
        return reply.status(404).send({
          error: 'Property not found',
          message: 'Property with this ID does not exist',
        });
      }
      
      return reply.send(property);
    } catch (error) {
      fastify.log.error('Get property error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get property',
      });
    }
  });

  // POST /api/properties - створення об'єкта
  fastify.post<CreatePropertyRequest>('/', {
    preHandler: [authenticate],
    schema: {
      body: {
        type: 'object',
        required: ['type', 'address', 'price', 'currencyId'],
        properties: {
          type: { type: 'string', minLength: 1 },
          subtype: { type: 'string' },
          address: { type: 'string', minLength: 1 },
          district: { type: 'string' },
          latitude: { type: 'number' },
          longitude: { type: 'number' },
          price: { type: 'number', minimum: 0 },
          currencyId: { type: 'number', minimum: 1 },
          areaTotal: { type: 'number', minimum: 0 },
          areaLiving: { type: 'number', minimum: 0 },
          areaKitchen: { type: 'number', minimum: 0 },
          floor: { type: 'number', minimum: 1 },
          totalFloors: { type: 'number', minimum: 1 },
          rooms: { type: 'number', minimum: 1 },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            property: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                type: { type: 'string' },
                address: { type: 'string' },
                price: { type: 'number' },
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
  }, async (request: FastifyRequest<CreatePropertyRequest>, reply: FastifyReply) => {
    try {
      const validatedData = createPropertySchema.parse(request.body);
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const property = await propertyService.createProperty(validatedData, parseInt(userId));
      
      return reply.status(201).send({
        message: 'Property created successfully',
        property,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Create property error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to create property',
      });
    }
  });

  // PUT /api/properties/:id - оновлення об'єкта
  fastify.put<UpdatePropertyRequest>('/:id', {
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
          type: { type: 'string', minLength: 1 },
          subtype: { type: 'string' },
          address: { type: 'string', minLength: 1 },
          district: { type: 'string' },
          latitude: { type: 'number' },
          longitude: { type: 'number' },
          price: { type: 'number', minimum: 0 },
          currencyId: { type: 'number', minimum: 1 },
          areaTotal: { type: 'number', minimum: 0 },
          areaLiving: { type: 'number', minimum: 0 },
          areaKitchen: { type: 'number', minimum: 0 },
          floor: { type: 'number', minimum: 1 },
          totalFloors: { type: 'number', minimum: 1 },
          rooms: { type: 'number', minimum: 1 },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            property: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                type: { type: 'string' },
                address: { type: 'string' },
                price: { type: 'number' },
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
  }, async (request: FastifyRequest<UpdatePropertyRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const validatedData = updatePropertySchema.parse(request.body);
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const property = await propertyService.updateProperty(parseInt(id), validatedData, parseInt(userId));
      
      if (!property) {
        return reply.status(404).send({
          error: 'Property not found',
          message: 'Property with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'Property updated successfully',
        property,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Update property error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to update property',
      });
    }
  });

  // DELETE /api/properties/:id - видалення об'єкта
  fastify.delete<DeletePropertyRequest>('/:id', {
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
  }, async (request: FastifyRequest<DeletePropertyRequest>, reply: FastifyReply) => {
    try {
      const { id } = request.params;
      const userId = request.user?.id;
      
      if (!userId) {
        return reply.status(401).send({
          error: 'Unauthorized',
          message: 'User not authenticated',
        });
      }
      
      const deleted = await propertyService.deleteProperty(parseInt(id), parseInt(userId));
      
      if (!deleted) {
        return reply.status(404).send({
          error: 'Property not found',
          message: 'Property with this ID does not exist',
        });
      }
      
      return reply.send({
        message: 'Property deleted successfully',
      });
    } catch (error) {
      fastify.log.error('Delete property error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to delete property',
      });
    }
  });
} 