import { FastifyInstance, FastifyPluginOptions } from 'fastify';
import { z } from 'zod';

// Validation schemas
const addToFavoritesSchema = z.object({
  listingId: z.string().uuid(),
});

export async function userRoutes(
  fastify: FastifyInstance,
  options: FastifyPluginOptions
) {
  // Get user profile
  fastify.get<{
    Params: { id: string };
  }>('/:id', async (request, reply) => {
    const { id } = request.params;
    
    const user = await fastify.prisma.user.findUnique({
      where: { id },
      include: {
        realtorProfile: true,
        _count: {
          select: {
            listings: true,
            receivedReviews: true,
          },
        },
      },
    });
    
    if (!user) {
      return reply.status(404).send({
        error: 'User not found',
      });
    }
    
    // Return only public information
    return {
      id: user.id,
      role: user.role,
      createdAt: user.createdAt,
      listingsCount: user._count.listings,
      reviewsCount: user._count.receivedReviews,
      ...(user.realtorProfile && {
        profile: {
          firstName: user.realtorProfile.firstName,
          lastName: user.realtorProfile.lastName,
          agencyName: user.realtorProfile.agencyName,
          experienceYears: user.realtorProfile.experienceYears,
          specializations: user.realtorProfile.specializations,
          description: user.realtorProfile.description,
          avatar: user.realtorProfile.avatar,
          verificationStatus: user.realtorProfile.verificationStatus,
          rating: user.realtorProfile.rating,
          reviewsCount: user.realtorProfile.reviewsCount,
        },
      }),
    };
  });

  // Get current user profile (protected)
  fastify.get('/profile', {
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
      phone: user.phone,
      role: user.role,
      emailVerifiedAt: user.emailVerifiedAt,
      phoneVerifiedAt: user.phoneVerifiedAt,
      createdAt: user.createdAt,
      ...(user.realtorProfile && {
        profile: user.realtorProfile,
      }),
    };
  });

  // Update user profile (protected)
  fastify.put('/profile', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    const body = request.body as any;
    
    // Update user basic info
    const updatedUser = await fastify.prisma.user.update({
      where: { id: userId },
      data: {
        phone: body.phone,
        ...(body.realtorProfile && {
          realtorProfile: {
            upsert: {
              create: body.realtorProfile,
              update: body.realtorProfile,
            },
          },
        }),
      },
      include: {
        realtorProfile: true,
      },
    });
    
    return {
      id: updatedUser.id,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role,
      ...(updatedUser.realtorProfile && {
        profile: updatedUser.realtorProfile,
      }),
    };
  });

  // ======= FAVORITES ENDPOINTS =======

  // Get user's favorite listings (protected)
  fastify.get('/favorites', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    
    const favorites = await fastify.prisma.favorite.findMany({
      where: { userId },
      include: {
        listing: {
          include: {
            media: {
              where: { isMain: true },
              take: 1,
            },
            realtor: {
              include: {
                realtorProfile: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      favorites: favorites.map(fav => ({
        id: fav.id,
        createdAt: fav.createdAt,
        listing: {
          id: fav.listing.id,
          propertyType: fav.listing.propertyType,
          dealType: fav.listing.dealType,
          status: fav.listing.status,
          basicInfo: JSON.parse(fav.listing.basicInfo),
          location: JSON.parse(fav.listing.location),
          priceInfo: JSON.parse(fav.listing.priceInfo),
          description: fav.listing.description,
          mainImage: fav.listing.media[0]?.fileUrl || null,
          realtor: {
            id: fav.listing.realtor.id,
            firstName: fav.listing.realtor.realtorProfile?.firstName,
            lastName: fav.listing.realtor.realtorProfile?.lastName,
            agencyName: fav.listing.realtor.realtorProfile?.agencyName,
            rating: fav.listing.realtor.realtorProfile?.rating,
          },
          createdAt: fav.listing.createdAt,
        },
      })),
    };
  });

  // Add listing to favorites (protected)
  fastify.post('/favorites', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    
    // Validate request body
    const bodyValidation = addToFavoritesSchema.safeParse(request.body);
    if (!bodyValidation.success) {
      return reply.status(400).send({
        error: 'Invalid request body',
        details: bodyValidation.error.issues,
      });
    }
    
    const { listingId } = bodyValidation.data;

    // Check if listing exists
    const listing = await fastify.prisma.listing.findUnique({
      where: { id: listingId },
    });

    if (!listing) {
      return reply.status(404).send({
        error: 'Listing not found',
      });
    }

    // Check if already in favorites
    const existingFavorite = await fastify.prisma.favorite.findUnique({
      where: {
        userId_listingId: {
          userId,
          listingId,
        },
      },
    });

    if (existingFavorite) {
      return reply.status(409).send({
        error: 'Already in favorites',
      });
    }

    // Add to favorites
    const favorite = await fastify.prisma.favorite.create({
      data: {
        userId,
        listingId,
      },
    });

    // Update listing favorites count
    await fastify.prisma.listing.update({
      where: { id: listingId },
      data: {
        favoritesCount: {
          increment: 1,
        },
      },
    });

    return {
      id: favorite.id,
      listingId: favorite.listingId,
      createdAt: favorite.createdAt,
      message: 'Added to favorites',
    };
  });

  // Remove listing from favorites (protected)
  fastify.delete('/favorites/:listingId', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    const { listingId } = request.params as { listingId: string };

    // Find and remove favorite
    const favorite = await fastify.prisma.favorite.findUnique({
      where: {
        userId_listingId: {
          userId,
          listingId,
        },
      },
    });

    if (!favorite) {
      return reply.status(404).send({
        error: 'Not in favorites',
      });
    }

    await fastify.prisma.favorite.delete({
      where: {
        id: favorite.id,
      },
    });

    // Update listing favorites count
    await fastify.prisma.listing.update({
      where: { id: listingId },
      data: {
        favoritesCount: {
          decrement: 1,
        },
      },
    });

    return {
      message: 'Removed from favorites',
    };
  });

  // Check if listing is in user's favorites (protected)
  fastify.get('/favorites/:listingId/check', {
    preHandler: [fastify.authenticate],
  }, async (request, reply) => {
    const userId = (request.user as any).id;
    const { listingId } = request.params as { listingId: string };

    const favorite = await fastify.prisma.favorite.findUnique({
      where: {
        userId_listingId: {
          userId,
          listingId,
        },
      },
    });

    return {
      isFavorite: !!favorite,
      favoriteId: favorite?.id || null,
    };
  });
} 