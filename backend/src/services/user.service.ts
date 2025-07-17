import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

// Types
export interface UpdateProfileData {
  name?: string;
  phone?: string;
  photo?: string;
  socialLinks?: string;
}

export interface UpdateUserData extends UpdateProfileData {
  email?: string;
  role?: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
  verified?: boolean;
}

export interface UserQuery {
  page: number;
  limit: number;
  role?: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN';
  verified?: boolean;
  search?: string;
  sortBy: 'createdAt' | 'name' | 'email';
  sortOrder: 'asc' | 'desc';
}

export interface User {
  id: string;
  name: string;
  email?: string;
  role: string;
  phone?: string;
  photo?: string;
  socialLinks?: string;
  verified: boolean;
  rating?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserListResult {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class UserService {
  private fastify: FastifyInstance;

  constructor(fastify?: FastifyInstance) {
    this.fastify = fastify as FastifyInstance;
  }

  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  async getUsers(query: UserQuery): Promise<UserListResult> {
    const { page, limit, role, verified, search, sortBy, sortOrder } = query;
    
    // Build where clause
    const where: any = {};

    if (role) {
      where.role = role;
    }

    if (verified !== undefined) {
      where.verified = verified;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    // Get total count
    const total = await prisma.user.count({ where });

    // Get users with pagination
    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        photo: true,
        socialLinks: true,
        verified: true,
        rating: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    // Transform to response format
    const transformedUsers: User[] = users.map(user => ({
      id: user.id.toString(),
      name: user.name,
      email: user.email || undefined,
      role: user.role,
      phone: user.phone || undefined,
      photo: user.photo || undefined,
      socialLinks: user.socialLinks || undefined,
      verified: user.verified,
      rating: user.rating || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));

    return {
      users: transformedUsers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getUserById(id: number): Promise<User | null> {
    const user = await prisma.user.findFirst({
      where: {
        id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        photo: true,
        socialLinks: true,
        verified: true,
        rating: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return null;
    }

    return {
      id: user.id.toString(),
      name: user.name,
      email: user.email || undefined,
      role: user.role,
      phone: user.phone || undefined,
      photo: user.photo || undefined,
      socialLinks: user.socialLinks || undefined,
      verified: user.verified,
      rating: user.rating || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async updateProfile(userId: number, data: UpdateProfileData): Promise<User> {
    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        phone: data.phone,
        photo: data.photo,
        socialLinks: data.socialLinks,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        photo: true,
        socialLinks: true,
        verified: true,
        rating: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      id: user.id.toString(),
      name: user.name,
      email: user.email || undefined,
      role: user.role,
      phone: user.phone || undefined,
      photo: user.photo || undefined,
      socialLinks: user.socialLinks || undefined,
      verified: user.verified,
      rating: user.rating || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async updateUser(id: number, data: UpdateUserData): Promise<User | null> {
    const existingUser = await prisma.user.findFirst({
      where: {
        id,
      },
    });

    if (!existingUser) {
      return null;
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        role: data.role,
        phone: data.phone,
        photo: data.photo,
        socialLinks: data.socialLinks,
        verified: data.verified,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        photo: true,
        socialLinks: true,
        verified: true,
        rating: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      id: user.id.toString(),
      name: user.name,
      email: user.email || undefined,
      role: user.role,
      phone: user.phone || undefined,
      photo: user.photo || undefined,
      socialLinks: user.socialLinks || undefined,
      verified: user.verified,
      rating: user.rating || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async deleteUser(id: number): Promise<boolean> {
    const existingUser = await prisma.user.findFirst({
      where: {
        id,
      },
    });

    if (!existingUser) {
      return false;
    }

    await prisma.user.delete({
      where: { id },
    });

    return true;
  }

  async changeUserRole(id: number, role: 'CLIENT' | 'REALTOR' | 'AGENCY' | 'ADMIN'): Promise<User | null> {
    const existingUser = await prisma.user.findFirst({
      where: {
        id,
      },
    });

    if (!existingUser) {
      return null;
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        photo: true,
        socialLinks: true,
        verified: true,
        rating: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      id: user.id.toString(),
      name: user.name,
      email: user.email || undefined,
      role: user.role,
      phone: user.phone || undefined,
      photo: user.photo || undefined,
      socialLinks: user.socialLinks || undefined,
      verified: user.verified,
      rating: user.rating || undefined,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
} 