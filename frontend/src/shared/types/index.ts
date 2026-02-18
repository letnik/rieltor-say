// User types
export interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  bio?: string;
  role: 'user' | 'realtor' | 'verified_realtor' | 'moderator' | 'admin';
  isVerified: boolean;
  rating?: number;
  reviewsCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Realtor extends User {
  role: 'realtor' | 'verified_realtor';
  agencyName?: string;
  licenseNumber?: string;
  workExperience?: number;
  specializations: string[];
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    telegram?: string;
    viber?: string;
  };
  workingHours?: {
    start: string;
    end: string;
    days: string[];
  };
}

// Property types
export type PropertyType = 'квартира' | 'будинок' | 'кімната' | 'офіс' | 'магазин' | 'склад' | 'житлова ділянка' | 'комерційна ділянка';
export type PropertyCategory = 'житлова' | 'комерційна' | 'земельні ділянки';
export type DealType = 'rent' | 'sale';
export type RentType = 'long_term' | 'short_term' | 'daily';
export type BuildingType = 'new_building' | 'secondary' | 'private_house';
export type PropertyCondition =
  | 'euro_renovation'
  | 'good_condition'
  | 'needs_renovation'
  | 'under_construction';
export type HeatingType = 'central' | 'individual' | 'gas' | 'electric' | 'solid_fuel';
export type ParkingType = 'underground' | 'ground' | 'street' | 'none';

export interface PropertyLocation {
  address: string;
  city: string;
  district: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  nearbyTransport?: string[];
  nearbyInfrastructure?: string[];
}

export interface PropertyFeatures {
  // Основні характеристики
  totalArea: number;
  livingArea?: number;
  kitchenArea?: number;
  rooms: number;
  bedrooms?: number;
  bathrooms?: number;
  floor: number;
  totalFloors: number;
  ceilingHeight?: number;

  // Будівля
  buildingType: BuildingType;
  buildYear?: number;
  wallMaterial?: string;

  // Стан та ремонт
  condition: PropertyCondition;

  // Опалення та комунікації
  heating: HeatingType;
  utilities: string[];

  // Зручності
  hasBalcony: boolean;
  balconyType?: string;
  hasLoggia: boolean;
  hasElevator: boolean;
  hasGarage: boolean;
  parkingType: ParkingType;

  // Безпека
  hasSecurity: boolean;
  hasIntercom: boolean;
  hasAlarm: boolean;

  // Техніка та меблі
  appliances: string[];
  furniture: string[];

  // Додатково
  petFriendly: boolean;
  smokingAllowed: boolean;
  childrenFriendly: boolean;
}

export interface PropertyPricing {
  price: number;
  currency: 'UAH' | 'USD' | 'EUR';
  pricePerSqm?: number;
  commission?: number;
  deposit?: number;
  utilities?: number;
  priceNegotiable: boolean;
  priceHistory?: {
    price: number;
    date: string;
  }[];
}

export interface PropertySchedule {
  availableFrom?: string;
  availableTo?: string;
  viewingSchedule: {
    day: string;
    timeSlots: {
      start: string;
      end: string;
      available: boolean;
    }[];
  }[];
}

export interface PropertyMedia {
  images: {
    id: string;
    url: string;
    thumbnail: string;
    alt: string;
    order: number;
  }[];
  videos?: {
    id: string;
    url: string;
    thumbnail: string;
    title: string;
  }[];
  virtualTour?: string;
  floorPlan?: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  category: PropertyCategory;
  type: PropertyType;
  dealType: DealType;
  rentType?: RentType;

  // Основна інформація
  location: PropertyLocation;
  features: PropertyFeatures;
  pricing: PropertyPricing;
  media: PropertyMedia;
  schedule?: PropertySchedule;

  // Власник/Ріелтор
  realtor: Realtor;

  // Статус
  status: 'active' | 'inactive' | 'pending' | 'sold' | 'rented';
  isPromoted: boolean;
  isFeatured: boolean;

  // Статистика
  views: number;
  contacts: number;
  favorites: number;

  // Дати
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}

// Search and filter types
export interface SearchFilters {
  // Основні фільтри
  category: PropertyCategory;
  dealType: DealType;
  type: PropertyType[];
  rentType?: RentType;

  // Локація
  city?: string;
  district?: string;
  region?: string;

  // Ціна
  priceFrom?: number;
  priceTo?: number;
  currency: 'UAH' | 'USD' | 'EUR';

  // Характеристики
  rooms?: number[];
  areaFrom?: number;
  areaTo?: number;
  floorFrom?: number;
  floorTo?: number;

  // Будівля
  buildingType?: BuildingType[];
  buildYearFrom?: number;
  buildYearTo?: number;

  // Зручності
  hasBalcony?: boolean;
  hasElevator?: boolean;
  hasParking?: boolean;
  petFriendly?: boolean;

  // Опалення
  heating?: HeatingType[];

  // Стан
  condition?: PropertyCondition[];

  // Додатково
  withPhotos?: boolean;
  verifiedRealtor?: boolean;
  promoted?: boolean;
}

export interface SearchResults {
  properties: Property[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  filters: SearchFilters;
}

export interface SearchFormData {
  query: string;
  filters: SearchFilters;
  section: NavigationSection;
}

export interface AddListingData {
  // Крок 1: Базова інформація
  category: PropertyCategory;
  dealType: DealType;
  type: PropertyType;
  rentType?: RentType;
  buildingType?: BuildingType;
  rooms: number;
  floor: number;
  totalFloors: number;
  totalArea: number;
  livingArea?: number;
  kitchenArea?: number;

  // Крок 2: Характеристики
  wallMaterial?: string;
  ceilingHeight?: number;
  heating: HeatingType;
  balconyType?: string;
  hasBalcony: boolean;
  hasLoggia: boolean;
  condition: PropertyCondition;
  bathroomType?: string;
  hasElevator: boolean;
  hasGarage: boolean;
  parkingType: ParkingType;
  hasSecurity: boolean;
  utilities: string[];
  appliances: string[];
  furniture: string[];

  // Крок 3: Локація та ціна
  address: string;
  city: string;
  district: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  price: number;
  currency: 'UAH' | 'USD' | 'EUR';
  commission?: number;
  deposit?: number;
  utilitiesCost?: number;
  priceNegotiable: boolean;

  // Крок 4: Фото та розклад
  images: File[];
  videos?: File[];
  schedule: {
    availableFrom?: string;
    viewingSchedule: {
      day: string;
      timeSlots: {
        start: string;
        end: string;
        available: boolean;
      }[];
    }[];
  };
}

export interface PropertyFormData {
  // Базова інформація
  title: string;
  description: string;
  category: PropertyCategory;
  dealType: DealType;
  type: PropertyType;
  rentType?: RentType;

  // Локація
  address: string;
  city: string;
  district: string;
  coordinates?: {
    lat: number;
    lng: number;
  };

  // Характеристики
  totalArea: number;
  livingArea?: number;
  kitchenArea?: number;
  rooms: number;
  floor: number;
  totalFloors: number;

  // Ціна
  price: number;
  currency: 'UAH' | 'USD' | 'EUR';
  commission?: number;
  deposit?: number;

  // Зручності
  features: string[];
  appliances: string[];

  // Розклад
  schedule?: PropertySchedule;

  // Медіа
  images: File[];
  videos?: File[];
}

// Notification types
export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

// Navigation types
export type NavigationSection = 'rent' | 'sale' | 'commercial' | 'home' | 'messages' | 'global';

// Component types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// API types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    hasMore?: boolean;
  };
}

export interface ApiError {
  message: string;
  code?: string;
  field?: string;
  details?: Record<string, any>;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Utility types
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RegionData {
  id: string;
  name: string;
  cities: {
    id: string;
    name: string;
    districts: string[];
  }[];
}

// Review types
export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  realtorId: string;
  propertyId?: string;
  rating: number;
  comment: string;
  pros?: string[];
  cons?: string[];
  createdAt: string;
  helpful: number;
  response?: {
    comment: string;
    createdAt: string;
  };
}

// Message types
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  propertyId?: string;
  content: string;
  type: 'text' | 'image' | 'file' | 'property_inquiry';
  timestamp: string;
  read: boolean;
  edited?: boolean;
  editedAt?: string;
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

// Analytics types
export interface PropertyAnalytics {
  views: {
    total: number;
    today: number;
    thisWeek: number;
    thisMonth: number;
  };
  contacts: {
    total: number;
    today: number;
    thisWeek: number;
    thisMonth: number;
  };
  favorites: number;
  averageViewTime: number;
  topSources: {
    source: string;
    count: number;
  }[];
}

// Moderation types
export interface ModerationAction {
  id: string;
  propertyId: string;
  moderatorId: string;
  action: 'approve' | 'reject' | 'request_changes';
  reason?: string;
  comment?: string;
  timestamp: string;
}

export interface Report {
  id: string;
  reporterId: string;
  propertyId: string;
  realtorId?: string;
  type: 'spam' | 'inappropriate' | 'fake' | 'duplicate' | 'other';
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
}
