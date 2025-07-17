import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { SearchService } from '../services/search.service.js';
import { optionalAuth } from '../middleware/auth.js';

// Validation schemas
const searchPropertiesSchema = z.object({
  query: z.string().optional(),
  type: z.string().optional(),
  district: z.string().optional(),
  minPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  maxPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  minArea: z.string().transform(Number).pipe(z.number().positive()).optional(),
  maxArea: z.string().transform(Number).pipe(z.number().positive()).optional(),
  rooms: z.string().transform(Number).pipe(z.number().int().positive()).optional(),
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('10'),
  sortBy: z.enum(['price', 'createdAt', 'areaTotal']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

const searchAnnouncementsSchema = z.object({
  query: z.string().optional(),
  propertyType: z.string().optional(),
  district: z.string().optional(),
  minPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  maxPrice: z.string().transform(Number).pipe(z.number().positive()).optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED']).optional(),
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('10'),
  sortBy: z.enum(['price', 'createdAt', 'viewsCount']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

const suggestionsSchema = z.object({
  query: z.string().min(1),
  type: z.enum(['properties', 'announcements', 'districts']).default('properties'),
  limit: z.string().transform(Number).pipe(z.number().int().positive()).default('5'),
});

// Request types
interface SearchPropertiesRequest {
  Querystring: {
    query?: string;
    type?: string;
    district?: string;
    minPrice?: string;
    maxPrice?: string;
    minArea?: string;
    maxArea?: string;
    rooms?: string;
    page?: string;
    limit?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}

interface SearchAnnouncementsRequest {
  Querystring: {
    query?: string;
    propertyType?: string;
    district?: string;
    minPrice?: string;
    maxPrice?: string;
    status?: string;
    page?: string;
    limit?: string;
    sortBy?: string;
    sortOrder?: string;
  };
}

interface SuggestionsRequest {
  Querystring: {
    query: string;
    type?: string;
    limit?: string;
  };
}

export async function searchRoutes(fastify: FastifyInstance) {
  const searchService = new SearchService(fastify);

  // GET /api/search/properties - пошук об'єктів нерухомості
  fastify.get<SearchPropertiesRequest>('/properties', {
    preHandler: [optionalAuth],
    schema: {
      querystring: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          type: { type: 'string' },
          district: { type: 'string' },
          minPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          maxPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          minArea: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          maxArea: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          rooms: { type: 'string', pattern: '^\\d+$' },
          page: { type: 'string', pattern: '^[1-9]\\d*$' },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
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
                  mainPhoto: { type: 'string' },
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
            filters: {
              type: 'object',
              properties: {
                types: { type: 'array', items: { type: 'string' } },
                districts: { type: 'array', items: { type: 'string' } },
                priceRange: {
                  type: 'object',
                  properties: {
                    min: { type: 'number' },
                    max: { type: 'number' },
                  },
                },
              },
            },
          },
        },
      },
    },
  }, async (request: FastifyRequest<SearchPropertiesRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = searchPropertiesSchema.parse(request.query);
      
      const result = await searchService.searchProperties(validatedQuery);
      
      return reply.send(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Search properties error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to search properties',
      });
    }
  });

  // GET /api/search/announcements - пошук оголошень
  fastify.get<SearchAnnouncementsRequest>('/announcements', {
    preHandler: [optionalAuth],
    schema: {
      querystring: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          propertyType: { type: 'string' },
          district: { type: 'string' },
          minPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          maxPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$' },
          status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'SOLD', 'RENTED'] },
          page: { type: 'string', pattern: '^[1-9]\\d*$' },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
          sortBy: { type: 'string', enum: ['price', 'createdAt', 'viewsCount'] },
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
                      areaTotal: { type: 'number' },
                      rooms: { type: 'number' },
                      mainPhoto: { type: 'string' },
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
            filters: {
              type: 'object',
              properties: {
                propertyTypes: { type: 'array', items: { type: 'string' } },
                districts: { type: 'array', items: { type: 'string' } },
                statuses: { type: 'array', items: { type: 'string' } },
                priceRange: {
                  type: 'object',
                  properties: {
                    min: { type: 'number' },
                    max: { type: 'number' },
                  },
                },
              },
            },
          },
        },
      },
    },
  }, async (request: FastifyRequest<SearchAnnouncementsRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = searchAnnouncementsSchema.parse(request.query);
      
      const result = await searchService.searchAnnouncements(validatedQuery);
      
      return reply.send(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Search announcements error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to search announcements',
      });
    }
  });

  // GET /api/search/suggestions - автодоповнення пошуку
  fastify.get<SuggestionsRequest>('/suggestions', {
    schema: {
      querystring: {
        type: 'object',
        required: ['query'],
        properties: {
          query: { type: 'string', minLength: 1 },
          type: { type: 'string', enum: ['properties', 'announcements', 'districts'] },
          limit: { type: 'string', pattern: '^[1-9]\\d*$' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            suggestions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  text: { type: 'string' },
                  type: { type: 'string' },
                  count: { type: 'number' },
                },
              },
            },
          },
        },
      },
    },
  }, async (request: FastifyRequest<SuggestionsRequest>, reply: FastifyReply) => {
    try {
      const validatedQuery = suggestionsSchema.parse(request.query);
      
      const suggestions = await searchService.getSuggestions(validatedQuery);
      
      return reply.send({ suggestions });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return reply.status(400).send({
          error: 'Validation error',
          message: error.errors[0].message,
        });
      }
      
      fastify.log.error('Get suggestions error:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get suggestions',
      });
    }
  });

  // GET /api/search/filters - отримання доступних фільтрів
  fastify.get('/filters', {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            propertyTypes: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  value: { type: 'string' },
                  label: { type: 'string' },
                  count: { type: 'number' },
                },
              },
            },
            districts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  value: { type: 'string' },
                  label: { type: 'string' },
                  count: { type: 'number' },
                },
              },
            },
            priceRanges: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  min: { type: 'number' },
                  max: { type: 'number' },
                  label: { type: 'string' },
                  count: { type: 'number' },
                },
              },
            },
            roomCounts: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  value: { type: 'number' },
                  label: { type: 'string' },
                  count: { type: 'number' },
                },
              },
            },
          },
        },
      },
    },
  }, async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      fastify.log.info('🔍 Starting getFilters...');
      
      const filters = await searchService.getFilters();
      
      fastify.log.info('✅ getFilters completed successfully');
      return reply.send(filters);
    } catch (error) {
      fastify.log.error('❌ getFilters error:', error);
      
      // Детальний debug-вивід для діагностики
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get filters',
        debug: {
          errorMessage: error.message,
          errorStack: error.stack,
          errorName: error.name,
          timestamp: new Date().toISOString(),
        },
      });
    }
  });
} 