import { PrismaClient } from '@prisma/client';
import { z } from 'zod';

const prisma = new PrismaClient();

// Zod схеми для валідації
const addToFavoritesSchema = z.object({
  propertyId: z.number().int().positive(),
});

const getFavoritesSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

const checkFavoriteSchema = z.object({
  propertyId: z.number().int().positive(),
});

export class FavoriteService {
  /**
   * Додати об'єкт до обраного
   */
  async addToFavorites(userId: number, propertyId: number) {
    try {
      // Перевіряємо існування Property
      const property = await prisma.property.findUnique({
        where: { id: propertyId, isDeleted: false },
      });

      if (!property) {
        throw new Error('Property not found');
      }

      // Перевіряємо чи вже в обраному
      const existingFavorite = await prisma.favorite.findUnique({
        where: {
          userId_propertyId: {
            userId,
            propertyId,
          },
        },
      });

      if (existingFavorite) {
        throw new Error('Property already in favorites');
      }

      // Додаємо до обраного
      const favorite = await prisma.favorite.create({
        data: {
          userId,
          propertyId,
        },
        include: {
          property: {
            include: {
              currency: true,
              photos: {
                where: { isMain: true },
                take: 1,
              },
            },
          },
        },
      });

      return favorite;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Видалити з обраного
   */
  async removeFromFavorites(userId: number, propertyId: number) {
    try {
      const favorite = await prisma.favorite.findUnique({
        where: {
          userId_propertyId: {
            userId,
            propertyId,
          },
        },
      });

      if (!favorite) {
        throw new Error('Favorite not found');
      }

      await prisma.favorite.delete({
        where: {
          userId_propertyId: {
            userId,
            propertyId,
          },
        },
      });

      return { success: true };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Отримати список обраного користувача
   */
  async getFavorites(userId: number, page: number = 1, limit: number = 10) {
    try {
      const skip = (page - 1) * limit;

      const [favorites, total] = await Promise.all([
        prisma.favorite.findMany({
          where: { userId },
          include: {
            property: {
              include: {
                currency: true,
                photos: {
                  where: { isMain: true },
                  take: 1,
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limit,
        }),
        prisma.favorite.count({
          where: { userId },
        }),
      ]);

      return {
        favorites,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Перевірити чи об'єкт в обраному
   */
  async checkFavorite(userId: number, propertyId: number) {
    try {
      const favorite = await prisma.favorite.findUnique({
        where: {
          userId_propertyId: {
            userId,
            propertyId,
          },
        },
      });

      return {
        isFavorite: !!favorite,
        addedAt: favorite?.createdAt || null,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Отримати кількість обраного для користувача
   */
  async getFavoritesCount(userId: number) {
    try {
      const count = await prisma.favorite.count({
        where: { userId },
      });

      return { count };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Валідація даних для додавання до обраного
   */
  validateAddToFavorites(data: unknown) {
    return addToFavoritesSchema.parse(data);
  }

  /**
   * Валідація даних для отримання списку обраного
   */
  validateGetFavorites(data: unknown) {
    return getFavoritesSchema.parse(data);
  }

  /**
   * Валідація даних для перевірки статусу обраного
   */
  validateCheckFavorite(data: unknown) {
    return checkFavoriteSchema.parse(data);
  }
} 