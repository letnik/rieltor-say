import { FastifyInstance, FastifyPluginOptions } from 'fastify';
import { z } from 'zod';

const listingQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
  propertyType: z.string().optional(),
  dealType: z.string().optional(),
});

export async function listingRoutes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  // GET / - список всіх оголошень
  fastify.get('/', async (request, reply) => {
    try {
      const { page, limit, propertyType, dealType } = listingQuerySchema.parse(request.query);
      const skip = (page - 1) * limit;
      const where: any = { status: 'ACTIVE' };
      if (propertyType) where.propertyType = propertyType;
      if (dealType) where.dealType = dealType;

      const [listings, total] = await Promise.all([
        fastify.prisma.listing.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
          include: {
            realtor: true,
            media: { orderBy: { sortOrder: 'asc' } },
            _count: { select: { favorites: true, views: true } },
          },
        }),
        fastify.prisma.listing.count({ where }),
      ]);

      const totalPages = Math.ceil(total / limit);

      return {
        success: true,
        data: {
          listings: listings.map(listing => {
            const realtorProfile = listing.realtor?.realtorProfile || {};
            return {
              id: listing.id,
              propertyType: listing.propertyType,
              dealType: listing.dealType,
              basicInfo: listing.basicInfo,
              priceInfo: listing.priceInfo,
              title: listing.title,
              description: listing.description,
              region: listing.region,
              city: listing.city,
              district: listing.district,
              viewsCount: listing.viewsCount,
              favoritesCount: listing._count.favorites,
              createdAt: listing.createdAt,
              mainImage: listing.media[0]?.fileUrl || null,
              realtor: listing.realtor
                ? {
                    id: listing.realtor.id,
                    email: listing.realtor.email,
                    phone: listing.realtor.phone,
                    role: listing.realtor.role,
                    createdAt: listing.realtor.createdAt,
                    updatedAt: listing.realtor.updatedAt,
                    ...listing.realtor.realtorProfile,
                  }
                : null,
            };
          }),
          pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNext: page < totalPages,
            hasPrev: page > 1,
          },
        },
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

  // GET /:id - отримання конкретного оголошення
  fastify.get('/:id', async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      
      const listing = await fastify.prisma.listing.findUnique({
        where: { id },
        include: {
          realtor: {
            include: {
              realtorProfile: true,
            },
          },
          media: { 
            orderBy: { sortOrder: 'asc' } 
          },
          _count: { 
            select: { 
              favorites: true, 
              views: true 
            } 
          },
        },
      });

      if (!listing) {
        return reply.status(404).send({
          success: false,
          error: 'Listing not found',
        });
      }

      return {
        success: true,
        data: {
          id: listing.id,
          propertyType: listing.propertyType,
          dealType: listing.dealType,
          basicInfo: listing.basicInfo,
          priceInfo: listing.priceInfo,
          title: listing.title,
          description: listing.description,
          region: listing.region,
          city: listing.city,
          district: listing.district,
          viewsCount: listing.viewsCount,
          favoritesCount: listing._count.favorites,
          createdAt: listing.createdAt,
          mainImage: listing.media[0]?.fileUrl || null,
          media: listing.media.map(media => ({
            id: media.id,
            fileUrl: media.fileUrl,
            fileType: media.fileType,
            altText: media.altText,
            sortOrder: media.sortOrder,
          })),
          realtor: listing.realtor
            ? {
                id: listing.realtor.id,
                email: listing.realtor.email,
                phone: listing.realtor.phone,
                role: listing.realtor.role,
                createdAt: listing.realtor.createdAt,
                updatedAt: listing.realtor.updatedAt,
                ...listing.realtor.realtorProfile,
              }
            : null,
        },
      };
    } catch (error) {
      console.error('Error fetching listing:', error);
      return reply.status(500).send({
        success: false,
        error: 'Internal server error',
      });
    }
  });
} 