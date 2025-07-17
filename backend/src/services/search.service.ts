import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma.js';

// Types
export interface SearchPropertiesQuery {
  query?: string;
  type?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  rooms?: number;
  page: number;
  limit: number;
  sortBy: 'price' | 'createdAt' | 'areaTotal';
  sortOrder: 'asc' | 'desc';
}

export interface SearchAnnouncementsQuery {
  query?: string;
  propertyType?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: 'ACTIVE' | 'INACTIVE' | 'SOLD' | 'RENTED';
  page: number;
  limit: number;
  sortBy: 'price' | 'createdAt' | 'viewsCount';
  sortOrder: 'asc' | 'desc';
}

export interface SuggestionsQuery {
  query: string;
  type: 'properties' | 'announcements' | 'districts';
  limit: number;
}

export interface SearchResult<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters?: any;
}

export interface PropertySearchResult {
  id: string;
  type: string;
  subtype?: string;
  address: string;
  district?: string;
  price: number;
  currency: string;
  areaTotal?: number;
  rooms?: number;
  floor?: number;
  totalFloors?: number;
  mainPhoto?: string;
  createdAt: Date;
}

export interface AnnouncementSearchResult {
  id: string;
  title: string;
  price: number;
  currency: string;
  status: string;
  viewsCount: number;
  favoritesCount: number;
  property: {
    id: string;
    type: string;
    address: string;
    district?: string;
    areaTotal?: number;
    rooms?: number;
    mainPhoto?: string;
  };
  agent?: {
    id: string;
    name: string;
  };
  createdAt: Date;
}

export interface Suggestion {
  text: string;
  type: string;
  count: number;
}

export interface SearchFilters {
  propertyTypes: Array<{ value: string; label: string; count: number }>;
  districts: Array<{ value: string; label: string; count: number }>;
  priceRanges: Array<{ min: number; max: number; label: string; count: number }>;
  roomCounts: Array<{ value: number; label: string; count: number }>;
}

export class SearchService {
  private fastify: FastifyInstance;

  constructor(fastify?: FastifyInstance) {
    this.fastify = fastify as FastifyInstance;
  }

  setFastify(fastify: FastifyInstance) {
    this.fastify = fastify;
  }

  async searchProperties(query: SearchPropertiesQuery): Promise<SearchResult<PropertySearchResult>> {
    const { query: searchQuery, type, district, minPrice, maxPrice, minArea, maxArea, rooms, page, limit, sortBy, sortOrder } = query;
    
    // Build where clause
    const where: any = {
      isDeleted: false,
    };

    if (searchQuery) {
      where.OR = [
        { address: { contains: searchQuery, mode: 'insensitive' } },
        { district: { contains: searchQuery, mode: 'insensitive' } },
      ];
    }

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

    if (minArea || maxArea) {
      where.areaTotal = {};
      if (minArea) where.areaTotal.gte = minArea;
      if (maxArea) where.areaTotal.lte = maxArea;
    }

    if (rooms) {
      where.rooms = rooms;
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
        photos: {
          where: { isMain: true },
          take: 1,
        },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    // Transform to response format
    const transformedProperties: PropertySearchResult[] = properties.map(property => ({
      id: property.id.toString(),
      type: property.type,
      subtype: property.subtype || undefined,
      address: property.address,
      district: property.district || undefined,
      price: property.price,
      currency: property.currency.code,
      areaTotal: property.areaTotal || undefined,
      rooms: property.rooms || undefined,
      floor: property.floor || undefined,
      totalFloors: property.totalFloors || undefined,
      mainPhoto: property.photos[0]?.url || undefined,
      createdAt: property.createdAt,
    }));

    // Get filters
    const filters = await this.getPropertyFilters();

    return {
      items: transformedProperties,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      filters,
    };
  }

  async searchAnnouncements(query: SearchAnnouncementsQuery): Promise<SearchResult<AnnouncementSearchResult>> {
    const { query: searchQuery, propertyType, district, minPrice, maxPrice, status, page, limit, sortBy, sortOrder } = query;
    
    // Build where clause
    const where: any = {
      deletedAt: null,
    };

    if (searchQuery) {
      where.OR = [
        { title: { contains: searchQuery, mode: 'insensitive' } },
        { description: { contains: searchQuery, mode: 'insensitive' } },
        { property: { address: { contains: searchQuery, mode: 'insensitive' } } },
        { property: { district: { contains: searchQuery, mode: 'insensitive' } } },
      ];
    }

    if (propertyType) {
      where.property = { type: propertyType };
    }

    if (district) {
      where.property = { ...where.property, district };
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = minPrice;
      if (maxPrice) where.price.lte = maxPrice;
    }

    if (status) {
      where.status = status;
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
              where: { isMain: true },
              take: 1,
            },
          },
        },
        agent: {
          select: {
            id: true,
            name: true,
          },
        },
        currency: true,
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    });

    // Transform to response format
    const transformedAnnouncements: AnnouncementSearchResult[] = announcements.map(announcement => ({
      id: announcement.id.toString(),
      title: announcement.title,
      price: announcement.price,
      currency: announcement.currency.code,
      status: announcement.status,
      viewsCount: announcement.viewsCount,
      favoritesCount: announcement.favoritesCount,
      property: {
        id: announcement.property.id.toString(),
        type: announcement.property.type,
        address: announcement.property.address,
        district: announcement.property.district || undefined,
        areaTotal: announcement.property.areaTotal || undefined,
        rooms: announcement.property.rooms || undefined,
        mainPhoto: announcement.property.photos[0]?.url || undefined,
      },
      agent: announcement.agent ? {
        id: announcement.agent.id.toString(),
        name: announcement.agent.name,
      } : undefined,
      createdAt: announcement.createdAt,
    }));

    // Get filters
    const filters = await this.getAnnouncementFilters();

    return {
      items: transformedAnnouncements,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      filters,
    };
  }

  async getSuggestions(query: SuggestionsQuery): Promise<Suggestion[]> {
    const { query: searchQuery, type, limit } = query;

    let suggestions: Suggestion[] = [];

    switch (type) {
      case 'properties':
        suggestions = await this.getPropertySuggestions(searchQuery, limit);
        break;
      case 'announcements':
        suggestions = await this.getAnnouncementSuggestions(searchQuery, limit);
        break;
      case 'districts':
        suggestions = await this.getDistrictSuggestions(searchQuery, limit);
        break;
    }

    return suggestions;
  }

  async getFilters(): Promise<SearchFilters> {
    const [propertyTypes, districts, priceRanges, roomCounts] = await Promise.all([
      this.getPropertyTypeFilters(),
      this.getDistrictFilters(),
      this.getPriceRangeFilters(),
      this.getRoomCountFilters(),
    ]);

    return {
      propertyTypes,
      districts,
      priceRanges,
      roomCounts,
    };
  }

  private async getPropertyFilters() {
    const [types, districts, priceRange] = await Promise.all([
      this.getPropertyTypeFilters(),
      this.getDistrictFilters(),
      this.getPriceRange(),
    ]);

    return {
      types,
      districts,
      priceRange,
    };
  }

  private async getAnnouncementFilters() {
    const [propertyTypes, districts, statuses, priceRange] = await Promise.all([
      this.getAnnouncementPropertyTypeFilters(),
      this.getAnnouncementDistrictFilters(),
      this.getStatusFilters(),
      this.getAnnouncementPriceRange(),
    ]);

    return {
      propertyTypes,
      districts,
      statuses,
      priceRange,
    };
  }

  private async getPropertySuggestions(query: string, limit: number): Promise<Suggestion[]> {
    const properties = await prisma.property.findMany({
      where: {
        isDeleted: false,
        OR: [
          { address: { contains: query } },
          { district: { contains: query } },
        ],
      },
      select: {
        address: true,
        district: true,
        type: true,
      },
      take: limit,
    });

    return properties.map(property => ({
      text: property.address,
      type: 'address',
      count: 1,
    }));
  }

  private async getAnnouncementSuggestions(query: string, limit: number): Promise<Suggestion[]> {
    const announcements = await prisma.propertyAnnouncement.findMany({
      where: {
        deletedAt: null,
        OR: [
          { title: { contains: query } },
          { description: { contains: query } },
        ],
      },
      select: {
        title: true,
      },
      take: limit,
    });

    return announcements.map(announcement => ({
      text: announcement.title,
      type: 'title',
      count: 1,
    }));
  }

  private async getDistrictSuggestions(query: string, limit: number): Promise<Suggestion[]> {
    const districts = await prisma.property.findMany({
      where: {
        isDeleted: false,
        district: { contains: query },
      },
      select: {
        district: true,
      },
      distinct: ['district'],
      take: limit,
    });

    return districts.map(district => ({
      text: district.district || '',
      type: 'district',
      count: 1,
    }));
  }

  private async getPropertyTypeFilters() {
    const types = await prisma.property.groupBy({
      by: ['type'],
      where: { isDeleted: false },
      _count: { type: true },
    });

    return types.map(type => ({
      value: type.type,
      label: type.type,
      count: type._count.type,
    }));
  }

  private async getAnnouncementPropertyTypeFilters() {
    // Використовуємо окремий запит для отримання типів нерухомості з оголошень
    const announcements = await prisma.propertyAnnouncement.findMany({
      where: { deletedAt: null },
      include: {
        property: {
          select: { type: true }
        }
      },
      distinct: ['propertyId'],
    });

    const typeCounts = announcements.reduce((acc, announcement) => {
      const type = announcement.property.type;
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(typeCounts).map(([type, count]) => ({
      value: type,
      label: type,
      count,
    }));
  }

  private async getDistrictFilters() {
    const districts = await prisma.property.groupBy({
      by: ['district'],
      where: { isDeleted: false, district: { not: null } },
      _count: { district: true },
    });

    return districts.map(district => ({
      value: district.district || '',
      label: district.district || '',
      count: district._count.district,
    }));
  }

  private async getAnnouncementDistrictFilters() {
    // Використовуємо окремий запит для отримання районів з оголошень
    const announcements = await prisma.propertyAnnouncement.findMany({
      where: { deletedAt: null },
      include: {
        property: {
          select: { district: true }
        }
      },
      distinct: ['propertyId'],
    });

    const districtCounts = announcements.reduce((acc, announcement) => {
      const district = announcement.property.district;
      if (district) {
        acc[district] = (acc[district] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(districtCounts).map(([district, count]) => ({
      value: district,
      label: district,
      count,
    }));
  }

  private async getStatusFilters() {
    const statuses = await prisma.propertyAnnouncement.groupBy({
      by: ['status'],
      where: { deletedAt: null },
      _count: { status: true },
    });

    return statuses.map(status => ({
      value: status.status,
      label: status.status,
      count: status._count.status,
    }));
  }

  private async getPriceRange() {
    const result = await prisma.property.aggregate({
      where: { isDeleted: false },
      _min: { price: true },
      _max: { price: true },
    });

    return {
      min: result._min.price || 0,
      max: result._max.price || 0,
    };
  }

  private async getAnnouncementPriceRange() {
    const result = await prisma.propertyAnnouncement.aggregate({
      where: { deletedAt: null },
      _min: { price: true },
      _max: { price: true },
    });

    return {
      min: result._min.price || 0,
      max: result._max.price || 0,
    };
  }

  private async getPriceRangeFilters() {
    const ranges = [
      { min: 0, max: 50000, label: 'До 50,000' },
      { min: 50000, max: 100000, label: '50,000 - 100,000' },
      { min: 100000, max: 200000, label: '100,000 - 200,000' },
      { min: 200000, max: 500000, label: '200,000 - 500,000' },
      { min: 500000, max: 0, label: 'Від 500,000' },
    ];

    const counts = await Promise.all(
      ranges.map(async (range) => {
        const where: any = { isDeleted: false };
        
        // Ініціалізуємо price об'єкт, якщо потрібно фільтрувати за ціною
        if (range.min !== null || (range.max !== null && range.max > 0)) {
          where.price = {};
          if (range.min !== null) where.price.gte = range.min;
          if (range.max !== null && range.max > 0) where.price.lte = range.max;
        }

        const count = await prisma.property.count({ where });
        return { ...range, count };
      })
    );

    return counts.filter(range => range.count > 0);
  }

  private async getRoomCountFilters() {
    const rooms = await prisma.property.groupBy({
      by: ['rooms'],
      where: { isDeleted: false, rooms: { not: null } },
      _count: { rooms: true },
    });

    return rooms.map(room => ({
      value: room.rooms || 0,
      label: `${room.rooms} кімнат`,
      count: room._count.rooms,
    }));
  }
} 