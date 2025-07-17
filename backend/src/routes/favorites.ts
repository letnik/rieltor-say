import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { FavoriteService } from '../services/favorite.service';
import { authenticate } from '../middleware/auth';

const favoriteService = new FavoriteService();

// Типи для запитів
interface AddToFavoritesRequest {
  Body: {
    propertyId: number;
  };
}

interface GetFavoritesRequest {
  Querystring: {
    page?: number;
    limit?: number;
  };
}

interface CheckFavoriteRequest {
  Params: {
    propertyId: string;
  };
}

interface RemoveFavoriteRequest {
  Params: {
    id: string;
  };
}

export async function favoriteRoutes(fastify: FastifyInstance) {
  // Middleware для аутентифікації
  fastify.addHook('preHandler', authenticate);

  /**
   * GET /api/favorites - Отримати список обраного користувача
   */
  fastify.get<GetFavoritesRequest>('/api/favorites', async (request, reply) => {
    try {
      const userId = parseInt((request.user as any).id);
      const { page = 1, limit = 10 } = request.query;

      // Валідація параметрів
      const validatedParams = favoriteService.validateGetFavorites({ page, limit });

      const result = await favoriteService.getFavorites(
        userId,
        validatedParams.page,
        validatedParams.limit
      );

      return reply.status(200).send({
        success: true,
        data: result.favorites,
        pagination: result.pagination,
      });
    } catch (error) {
      console.error('Error getting favorites:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get favorites',
        debug: {
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : undefined,
          errorName: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString(),
        },
      });
    }
  });

  /**
   * POST /api/favorites - Додати об'єкт до обраного
   */
  fastify.post<AddToFavoritesRequest>('/api/favorites', async (request, reply) => {
    try {
      const userId = parseInt((request.user as any).id);
      const { propertyId } = request.body;

      // Валідація даних
      const validatedData = favoriteService.validateAddToFavorites({ propertyId });

      const favorite = await favoriteService.addToFavorites(userId, validatedData.propertyId);

      return reply.status(201).send({
        success: true,
        data: favorite,
        message: 'Property added to favorites',
      });
    } catch (error) {
      console.error('Error adding to favorites:', error);
      
      if (error instanceof Error) {
        if (error.message === 'Property not found') {
          return reply.status(404).send({
            error: 'Not found',
            message: 'Property not found',
          });
        }
        if (error.message === 'Property already in favorites') {
          return reply.status(409).send({
            error: 'Conflict',
            message: 'Property already in favorites',
          });
        }
      }

      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to add to favorites',
        debug: {
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : undefined,
          errorName: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString(),
        },
      });
    }
  });

  /**
   * DELETE /api/favorites/:id - Видалити з обраного
   */
  fastify.delete<RemoveFavoriteRequest>('/api/favorites/:id', async (request, reply) => {
    try {
      const userId = parseInt((request.user as any).id);
      const propertyId = parseInt(request.params.id);

      if (isNaN(propertyId)) {
        return reply.status(400).send({
          error: 'Bad request',
          message: 'Invalid property ID',
        });
      }

      await favoriteService.removeFromFavorites(userId, propertyId);

      return reply.status(200).send({
        success: true,
        message: 'Property removed from favorites',
      });
    } catch (error) {
      console.error('Error removing from favorites:', error);
      
      if (error instanceof Error && error.message === 'Favorite not found') {
        return reply.status(404).send({
          error: 'Not found',
          message: 'Favorite not found',
        });
      }

      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to remove from favorites',
        debug: {
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : undefined,
          errorName: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString(),
        },
      });
    }
  });

  /**
   * GET /api/favorites/check/:propertyId - Перевірити чи об'єкт в обраному
   */
  fastify.get<CheckFavoriteRequest>('/api/favorites/check/:propertyId', async (request, reply) => {
    try {
      const userId = parseInt((request.user as any).id);
      const propertyId = parseInt(request.params.propertyId);

      if (isNaN(propertyId)) {
        return reply.status(400).send({
          error: 'Bad request',
          message: 'Invalid property ID',
        });
      }

      // Валідація даних
      const validatedData = favoriteService.validateCheckFavorite({ propertyId });

      const result = await favoriteService.checkFavorite(userId, validatedData.propertyId);

      return reply.status(200).send({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Error checking favorite:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to check favorite status',
        debug: {
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : undefined,
          errorName: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString(),
        },
      });
    }
  });

  /**
   * GET /api/favorites/count - Отримати кількість обраного
   */
  fastify.get('/api/favorites/count', async (request, reply) => {
    try {
      const userId = parseInt((request.user as any).id);

      const result = await favoriteService.getFavoritesCount(userId);

      return reply.status(200).send({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Error getting favorites count:', error);
      return reply.status(500).send({
        error: 'Internal server error',
        message: 'Failed to get favorites count',
        debug: {
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          errorStack: error instanceof Error ? error.stack : undefined,
          errorName: error instanceof Error ? error.name : 'Unknown',
          timestamp: new Date().toISOString(),
        },
      });
    }
  });
} 