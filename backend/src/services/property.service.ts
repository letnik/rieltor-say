import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

// Types
export interface CreatePropertyData {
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
}

export interface UpdatePropertyData extends Partial<CreatePropertyData> {}

export interface PropertyQuery {
  page: number;
  limit: number;
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  district?: string;
  sortBy: 'price' | 'createdAt' | 'areaTotal';
  sortOrder: 'asc' | 'desc';
}

export interface Property {
  id: string;
  type: string;
  subtype?: string | null;
  status: string;
  address: string;
  district?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  price: number;
  currency: string;
  areaTotal?: number | null;
  areaLiving?: number | null;
  areaKitchen?: number | null;
  floor?: number | null;
  totalFloors?: number | null;
  rooms?: number | null;
  createdBy: string;
  updatedBy?: string | null;
  createdAt: Date;
  updatedAt: Date;
  photos?: PropertyPhoto[];
}

export interface PropertyPhoto {
  id: string;
  url: string;
  position: number;
  isMain: boolean;
}

export interface PropertyListResult {
  properties: Property[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export class PropertyService {
  private fastify: FastifyInstance;

  constructor(fastify?: FastifyInstance) {
    this.fastify = fastify as FastifyInstance;
  }

  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  async getProperties(query: PropertyQuery): Promise<PropertyListResult> {
    const { page, limit, type, minPrice, maxPrice, district, sortBy, sortOrder } = query;
    
    // Build where clause
    const where: any = {
      isDeleted: false,
      isActive: true,
    };

    if (type) {
      where.type = type;
    }

    if (district) {
      where.district = district;
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    // Build orderBy clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    // Get total count
    const total = await prisma.property.count({ where });

    // Get properties with pagination
    const properties = await prisma.property.findMany({
      where,
      include: {
        currency: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
        updatedBy: {
          select: {
            id: true,
            name: true,
          },
        },
        photos: {
          orderBy: { position: 'asc' },
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    // Transform to response format
    const transformedProperties: Property[] = properties.map(property => ({
      id: property.id.toString(),
      type: property.type,
      subtype: property.subtype || undefined,
      status: property.status,
      address: property.address,
      district: property.district || undefined,
      latitude: property.latitude || undefined,
      longitude: property.longitude || undefined,
      price: property.price,
      currency: property.currency.code,
      areaTotal: property.areaTotal || undefined,
      areaLiving: property.areaLiving || undefined,
      areaKitchen: property.areaKitchen || undefined,
      floor: property.floor || undefined,
      totalFloors: property.totalFloors || undefined,
      rooms: property.rooms || undefined,
      createdBy: property.createdBy.name,
      updatedBy: property.updatedBy?.name || undefined,
      createdAt: property.createdAt,
      updatedAt: property.updatedAt,
      photos: property.photos.map(photo => ({
        id: photo.id.toString(),
        url: photo.url,
        position: photo.position,
        isMain: photo.isMain,
      })),
    }));

    return {
      properties: transformedProperties,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getPropertyById(id: number): Promise<Property | null> {
    const property = await prisma.property.findFirst({
      where: {
        id,
        isDeleted: false,
      },
      include: {
        currency: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
        updatedBy: {
          select: {
            id: true,
            name: true,
          },
        },
        photos: {
          orderBy: { position: 'asc' },
        },
      },
    });

    if (!property) {
      return null;
    }

    return {
      id: property.id.toString(),
      type: property.type,
      subtype: property.subtype || undefined,
      status: property.status,
      address: property.address,
      district: property.district || undefined,
      latitude: property.latitude || undefined,
      longitude: property.longitude || undefined,
      price: property.price,
      currency: property.currency.code,
      areaTotal: property.areaTotal || undefined,
      areaLiving: property.areaLiving || undefined,
      areaKitchen: property.areaKitchen || undefined,
      floor: property.floor || undefined,
      totalFloors: property.totalFloors || undefined,
      rooms: property.rooms || undefined,
      createdBy: property.createdBy.name,
      updatedBy: property.updatedBy?.name || undefined,
      createdAt: property.createdAt,
      updatedAt: property.updatedAt,
      photos: property.photos.map(photo => ({
        id: photo.id.toString(),
        url: photo.url,
        position: photo.position,
        isMain: photo.isMain,
      })),
    };
  }

  async createProperty(data: CreatePropertyData, userId: number): Promise<Property> {
    const property = await prisma.property.create({
      data: {
        type: data.type,
        subtype: data.subtype || null,
        address: data.address,
        district: data.district || null,
        latitude: data.latitude || null,
        longitude: data.longitude || null,
        price: data.price,
        currencyId: data.currencyId,
        areaTotal: data.areaTotal || null,
        areaLiving: data.areaLiving || null,
        areaKitchen: data.areaKitchen || null,
        floor: data.floor || null,
        totalFloors: data.totalFloors || null,
        rooms: data.rooms || null,
        createdById: userId,
      },
      include: {
        currency: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return {
      id: property.id.toString(),
      type: property.type,
      subtype: property.subtype,
      status: property.status,
      address: property.address,
      district: property.district,
      latitude: property.latitude,
      longitude: property.longitude,
      price: property.price,
      currency: property.currency.code,
      areaTotal: property.areaTotal,
      areaLiving: property.areaLiving,
      areaKitchen: property.areaKitchen,
      floor: property.floor,
      totalFloors: property.totalFloors,
      rooms: property.rooms,
      createdBy: property.createdBy.name,
      updatedBy: undefined,
      createdAt: property.createdAt,
      updatedAt: property.updatedAt,
      photos: [],
    };
  }

  async updateProperty(id: number, data: UpdatePropertyData, userId: number): Promise<Property | null> {
    const existingProperty = await prisma.property.findFirst({
      where: {
        id,
        isDeleted: false,
      },
    });

    if (!existingProperty) {
      return null;
    }

    const property = await prisma.property.update({
      where: { id },
      data: {
        ...data,
        updatedById: userId,
      },
      include: {
        currency: true,
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
        updatedBy: {
          select: {
            id: true,
            name: true,
          },
        },
        photos: {
          orderBy: { position: 'asc' },
        },
      },
    });

    return {
      id: property.id.toString(),
      type: property.type,
      subtype: property.subtype || undefined,
      status: property.status,
      address: property.address,
      district: property.district || undefined,
      latitude: property.latitude || undefined,
      longitude: property.longitude || undefined,
      price: property.price,
      currency: property.currency.code,
      areaTotal: property.areaTotal || undefined,
      areaLiving: property.areaLiving || undefined,
      areaKitchen: property.areaKitchen || undefined,
      floor: property.floor || undefined,
      totalFloors: property.totalFloors || undefined,
      rooms: property.rooms || undefined,
      createdBy: property.createdBy.name,
      updatedBy: property.updatedBy?.name || undefined,
      createdAt: property.createdAt,
      updatedAt: property.updatedAt,
      photos: property.photos.map(photo => ({
        id: photo.id.toString(),
        url: photo.url,
        position: photo.position,
        isMain: photo.isMain,
      })),
    };
  }

  async deleteProperty(id: number, userId: number): Promise<boolean> {
    const existingProperty = await prisma.property.findFirst({
      where: {
        id,
        isDeleted: false,
      },
    });

    if (!existingProperty) {
      return false;
    }

    await prisma.property.update({
      where: { id },
      data: {
        isDeleted: true,
        updatedById: userId,
      },
    });

    return true;
  }
} 