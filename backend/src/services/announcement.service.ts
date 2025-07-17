import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

// Types
export interface CreateAnnouncementData {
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
}

export interface UpdateAnnouncementData extends Partial<CreateAnnouncementData> {}

export interface AnnouncementQuery {
  page: number;
  limit: number;
  status?: 'ACTIVE' | 'INACTIVE' | 'SOLD' | 'RENTED';
  minPrice?: number;
  maxPrice?: number;
  propertyType?: string;
  sortBy: 'createdAt' | 'price' | 'viewsCount';
  sortOrder: 'asc' | 'desc';
}

export interface Announcement {
  id: string;
  title: string;
  description?: string;
  price: number;
  currency: string;
  status: string;
  viewsCount: number;
  favoritesCount: number;
  commentsCount: number;
  showStart?: string;
  showEnd?: string;
  availableDays?: string;
  availableHours?: string;
  property: {
    id: string;
    type: string;
    subtype?: string;
    address: string;
    district?: string;
    areaTotal?: number;
    rooms?: number;
    floor?: number;
    totalFloors?: number;
    photos?: PropertyPhoto[];
  };
  agent?: {
    id: string;
    name: string;
    phone?: string;
    email?: string;
  };
  agency?: {
    id: string;
    name: string;
    logo?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyPhoto {
  id: string;
  url: string;
  position: number;
  isMain: boolean;
}

export interface AnnouncementListResult {
  announcements: Announcement[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class AnnouncementService {
  private fastify: FastifyInstance;

  constructor(fastify?: FastifyInstance) {
    this.fastify = fastify as FastifyInstance;
  }

  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  async getAnnouncements(query: AnnouncementQuery): Promise<AnnouncementListResult> {
    const { page, limit, status, minPrice, maxPrice, propertyType, sortBy, sortOrder } = query;
    
    // Build where clause
    const where: any = {
      deletedAt: null,
    };

    if (status) {
      where.status = status;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    if (propertyType) {
      where.property = {
        type: propertyType,
      };
    }

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    // Get total count
    const total = await prisma.propertyAnnouncement.count({ where });

    // Get announcements with pagination
    const announcements = await prisma.propertyAnnouncement.findMany({
      where,
      include: {
        property: {
          include: {
            photos: {
              orderBy: { position: 'asc' },
            },
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
          },
        },
        agency: {
          select: {
            id: true,
            name: true,
            logo: true,
          },
        },
        currency: true,
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    // Transform to response format
    const transformedAnnouncements: Announcement[] = announcements.map(announcement => ({
      id: announcement.id.toString(),
      title: announcement.title,
      description: announcement.description || undefined,
      price: announcement.price,
      currency: announcement.currency.code,
      status: announcement.status,
      viewsCount: announcement.viewsCount,
      favoritesCount: announcement.favoritesCount,
      commentsCount: announcement.commentsCount,
      showStart: announcement.showStart?.toISOString(),
      showEnd: announcement.showEnd?.toISOString(),
      availableDays: announcement.availableDays || undefined,
      availableHours: announcement.availableHours || undefined,
      property: {
        id: announcement.property.id.toString(),
        type: announcement.property.type,
        subtype: announcement.property.subtype || undefined,
        address: announcement.property.address,
        district: announcement.property.district || undefined,
        areaTotal: announcement.property.areaTotal || undefined,
        rooms: announcement.property.rooms || undefined,
        floor: announcement.property.floor || undefined,
        totalFloors: announcement.property.totalFloors || undefined,
        photos: announcement.property.photos.map(photo => ({
          id: photo.id.toString(),
          url: photo.url,
          position: photo.position,
          isMain: photo.isMain,
        })),
      },
      agent: announcement.agent ? {
        id: announcement.agent.id.toString(),
        name: announcement.agent.name,
        phone: announcement.agent.phone || undefined,
        email: announcement.agent.email || undefined,
      } : undefined,
      agency: announcement.agency ? {
        id: announcement.agency.id.toString(),
        name: announcement.agency.name,
        logo: announcement.agency.logo || undefined,
      } : undefined,
      createdAt: announcement.createdAt,
      updatedAt: announcement.updatedAt,
    }));

    return {
      announcements: transformedAnnouncements,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getAnnouncementById(id: number): Promise<Announcement | null> {
    const announcement = await prisma.propertyAnnouncement.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        property: {
          include: {
            photos: {
              orderBy: { position: 'asc' },
            },
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
          },
        },
        agency: {
          select: {
            id: true,
            name: true,
            logo: true,
          },
        },
        currency: true,
      },
    });

    if (!announcement) {
      return null;
    }

    return {
      id: announcement.id.toString(),
      title: announcement.title,
      description: announcement.description || undefined,
      price: announcement.price,
      currency: announcement.currency.code,
      status: announcement.status,
      viewsCount: announcement.viewsCount,
      favoritesCount: announcement.favoritesCount,
      commentsCount: announcement.commentsCount,
      showStart: announcement.showStart?.toISOString(),
      showEnd: announcement.showEnd?.toISOString(),
      availableDays: announcement.availableDays || undefined,
      availableHours: announcement.availableHours || undefined,
      property: {
        id: announcement.property.id.toString(),
        type: announcement.property.type,
        subtype: announcement.property.subtype || undefined,
        address: announcement.property.address,
        district: announcement.property.district || undefined,
        areaTotal: announcement.property.areaTotal || undefined,
        rooms: announcement.property.rooms || undefined,
        floor: announcement.property.floor || undefined,
        totalFloors: announcement.property.totalFloors || undefined,
        photos: announcement.property.photos.map(photo => ({
          id: photo.id.toString(),
          url: photo.url,
          position: photo.position,
          isMain: photo.isMain,
        })),
      },
      agent: announcement.agent ? {
        id: announcement.agent.id.toString(),
        name: announcement.agent.name,
        phone: announcement.agent.phone || undefined,
        email: announcement.agent.email || undefined,
      } : undefined,
      agency: announcement.agency ? {
        id: announcement.agency.id.toString(),
        name: announcement.agency.name,
        logo: announcement.agency.logo || undefined,
      } : undefined,
      createdAt: announcement.createdAt,
      updatedAt: announcement.updatedAt,
    };
  }

  async createAnnouncement(data: CreateAnnouncementData, userId: number): Promise<Announcement> {
    const announcement = await prisma.propertyAnnouncement.create({
      data: {
        propertyId: data.propertyId,
        title: data.title,
        description: data.description,
        price: data.price,
        currencyId: data.currencyId,
        status: data.status || 'ACTIVE',
        showStart: data.showStart ? new Date(data.showStart) : null,
        showEnd: data.showEnd ? new Date(data.showEnd) : null,
        availableDays: data.availableDays,
        availableHours: data.availableHours,
        agentId: userId,
      },
      include: {
        property: {
          include: {
            photos: {
              orderBy: { position: 'asc' },
            },
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
          },
        },
        currency: true,
      },
    });

    return {
      id: announcement.id.toString(),
      title: announcement.title,
      description: announcement.description || undefined,
      price: announcement.price,
      currency: announcement.currency.code,
      status: announcement.status,
      viewsCount: announcement.viewsCount,
      favoritesCount: announcement.favoritesCount,
      commentsCount: announcement.commentsCount,
      showStart: announcement.showStart?.toISOString(),
      showEnd: announcement.showEnd?.toISOString(),
      availableDays: announcement.availableDays || undefined,
      availableHours: announcement.availableHours || undefined,
      property: {
        id: announcement.property.id.toString(),
        type: announcement.property.type,
        subtype: announcement.property.subtype || undefined,
        address: announcement.property.address,
        district: announcement.property.district || undefined,
        areaTotal: announcement.property.areaTotal || undefined,
        rooms: announcement.property.rooms || undefined,
        floor: announcement.property.floor || undefined,
        totalFloors: announcement.property.totalFloors || undefined,
        photos: announcement.property.photos.map(photo => ({
          id: photo.id.toString(),
          url: photo.url,
          position: photo.position,
          isMain: photo.isMain,
        })),
      },
      agent: announcement.agent ? {
        id: announcement.agent.id.toString(),
        name: announcement.agent.name,
        phone: announcement.agent.phone || undefined,
        email: announcement.agent.email || undefined,
      } : undefined,
      agency: undefined,
      createdAt: announcement.createdAt,
      updatedAt: announcement.updatedAt,
    };
  }

  async updateAnnouncement(id: number, data: UpdateAnnouncementData, userId: number): Promise<Announcement | null> {
    const existingAnnouncement = await prisma.propertyAnnouncement.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!existingAnnouncement) {
      return null;
    }

    const announcement = await prisma.propertyAnnouncement.update({
      where: { id },
      data: {
        ...data,
        showStart: data.showStart ? new Date(data.showStart) : undefined,
        showEnd: data.showEnd ? new Date(data.showEnd) : undefined,
      },
      include: {
        property: {
          include: {
            photos: {
              orderBy: { position: 'asc' },
            },
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
          },
        },
        agency: {
          select: {
            id: true,
            name: true,
            logo: true,
          },
        },
        currency: true,
      },
    });

    return {
      id: announcement.id.toString(),
      title: announcement.title,
      description: announcement.description || undefined,
      price: announcement.price,
      currency: announcement.currency.code,
      status: announcement.status,
      viewsCount: announcement.viewsCount,
      favoritesCount: announcement.favoritesCount,
      commentsCount: announcement.commentsCount,
      showStart: announcement.showStart?.toISOString(),
      showEnd: announcement.showEnd?.toISOString(),
      availableDays: announcement.availableDays || undefined,
      availableHours: announcement.availableHours || undefined,
      property: {
        id: announcement.property.id.toString(),
        type: announcement.property.type,
        subtype: announcement.property.subtype || undefined,
        address: announcement.property.address,
        district: announcement.property.district || undefined,
        areaTotal: announcement.property.areaTotal || undefined,
        rooms: announcement.property.rooms || undefined,
        floor: announcement.property.floor || undefined,
        totalFloors: announcement.property.totalFloors || undefined,
        photos: announcement.property.photos.map(photo => ({
          id: photo.id.toString(),
          url: photo.url,
          position: photo.position,
          isMain: photo.isMain,
        })),
      },
      agent: announcement.agent ? {
        id: announcement.agent.id.toString(),
        name: announcement.agent.name,
        phone: announcement.agent.phone || undefined,
        email: announcement.agent.email || undefined,
      } : undefined,
      agency: announcement.agency ? {
        id: announcement.agency.id.toString(),
        name: announcement.agency.name,
        logo: announcement.agency.logo || undefined,
      } : undefined,
      createdAt: announcement.createdAt,
      updatedAt: announcement.updatedAt,
    };
  }

  async deleteAnnouncement(id: number, userId: number): Promise<boolean> {
    const existingAnnouncement = await prisma.propertyAnnouncement.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!existingAnnouncement) {
      return false;
    }

    await prisma.propertyAnnouncement.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });

    return true;
  }
} 