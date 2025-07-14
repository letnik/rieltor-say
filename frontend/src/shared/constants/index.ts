// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
  },
  USERS: {
    PROFILE: '/users/profile',
    AVATAR: '/users/avatar',
    REALTORS: '/users/realtors',
    VERIFY_REALTOR: '/users/verify-realtor',
  },
  PROPERTIES: {
    BASE: '/properties',
    SEARCH: '/properties/search',
    IMAGES: '/properties/:id/images',
    FAVORITE: '/properties/:id/favorite',
    ANALYTICS: '/properties/:id/analytics',
  },
  REVIEWS: {
    BASE: '/reviews',
    BY_REALTOR: '/reviews/realtor/:id',
    BY_PROPERTY: '/reviews/property/:id',
  },
  MESSAGES: {
    CHATS: '/messages/chats',
    CHAT_MESSAGES: '/messages/chats/:id',
    SEND: '/messages/send',
    READ: '/messages/read',
  },
  FAVORITES: {
    BASE: '/favorites',
    TOGGLE: '/favorites/toggle',
  },
  ANALYTICS: {
    PROPERTY: '/analytics/properties/:id',
    REALTOR: '/analytics/realtor',
    DASHBOARD: '/analytics/dashboard',
  },
  MODERATION: {
    PROPERTIES: '/moderation/properties',
    REPORTS: '/moderation/reports',
    ACTIONS: '/moderation/actions',
  },
  MISC: {
    REGIONS: '/misc/regions',
    CITIES: '/misc/cities',
    DISTRICTS: '/misc/districts',
    UPLOAD: '/misc/upload',
  },
} as const;

// Property types
export const PROPERTY_TYPES = {
  APARTMENT: 'apartment',
  HOUSE: 'house',
  ROOM: 'room',
  COMMERCIAL: 'commercial',
  LAND: 'land',
} as const;

export const PROPERTY_CATEGORIES = {
  RENT: 'rent',
  SALE: 'sale',
  COMMERCIAL: 'commercial',
} as const;

export const RENT_TYPES = {
  LONG_TERM: 'long_term',
  SHORT_TERM: 'short_term',
  DAILY: 'daily',
} as const;

export const BUILDING_TYPES = {
  NEW_BUILDING: 'new_building',
  SECONDARY: 'secondary',
  PRIVATE_HOUSE: 'private_house',
} as const;

export const PROPERTY_CONDITIONS = {
  EURO_RENOVATION: 'euro_renovation',
  GOOD_CONDITION: 'good_condition',
  NEEDS_RENOVATION: 'needs_renovation',
  UNDER_CONSTRUCTION: 'under_construction',
} as const;

export const HEATING_TYPES = {
  CENTRAL: 'central',
  INDIVIDUAL: 'individual',
  GAS: 'gas',
  ELECTRIC: 'electric',
  SOLID_FUEL: 'solid_fuel',
} as const;

export const PARKING_TYPES = {
  UNDERGROUND: 'underground',
  GROUND: 'ground',
  STREET: 'street',
  NONE: 'none',
} as const;

// User roles
export const USER_ROLES = {
  USER: 'user',
  REALTOR: 'realtor',
  VERIFIED_REALTOR: 'verified_realtor',
  MODERATOR: 'moderator',
  ADMIN: 'admin',
} as const;

// Property status
export const PROPERTY_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  SOLD: 'sold',
  RENTED: 'rented',
} as const;

// Currencies
export const CURRENCIES = {
  UAH: 'UAH',
  USD: 'USD',
  EUR: 'EUR',
} as const;

// Regions of Ukraine
export const REGIONS = [
  {
    id: 'kyiv',
    name: 'Київська область',
    cities: ['Київ', 'Біла Церква', 'Бровари', 'Буча', 'Васильків'],
  },
  {
    id: 'kharkiv',
    name: 'Харківська область',
    cities: ['Харків', 'Лозова', 'Первомайський', 'Чугуїв'],
  },
  {
    id: 'odesa',
    name: 'Одеська область',
    cities: ['Одеса', 'Чорноморськ', 'Южне', 'Білгород-Дністровський'],
  },
  {
    id: 'dnipro',
    name: 'Дніпропетровська область',
    cities: ['Дніпро', "Кам'янське", 'Кривий Ріг', 'Нікополь'],
  },
  { id: 'lviv', name: 'Львівська область', cities: ['Львів', 'Дрогобич', 'Червоноград', 'Стрий'] },
  {
    id: 'zaporizhzhia',
    name: 'Запорізька область',
    cities: ['Запоріжжя', 'Мелітополь', 'Бердянськ', 'Енергодар'],
  },
] as const;

// Navigation sections
export const NAVIGATION_SECTIONS = {
  RENT: 'rent',
  SALE: 'sale',
  COMMERCIAL: 'commercial',
  HOME: 'home',
  MESSAGES: 'messages',
  GLOBAL: 'global',
} as const;

// Notification types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
} as const;

// Message types
export const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  FILE: 'file',
  PROPERTY_INQUIRY: 'property_inquiry',
} as const;

// Report types
export const REPORT_TYPES = {
  SPAM: 'spam',
  INAPPROPRIATE: 'inappropriate',
  FAKE: 'fake',
  DUPLICATE: 'duplicate',
  OTHER: 'other',
} as const;

// Moderation actions
export const MODERATION_ACTIONS = {
  APPROVE: 'approve',
  REJECT: 'reject',
  REQUEST_CHANGES: 'request_changes',
} as const;

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  DEFAULT_PAGE: 1,
} as const;

// File upload limits
export const FILE_UPLOAD_LIMITS = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_VIDEO_SIZE: 50 * 1024 * 1024, // 50MB
  MAX_DOCUMENT_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_IMAGES_PER_PROPERTY: 20,
  MAX_VIDEOS_PER_PROPERTY: 3,
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/webm'],
  ALLOWED_DOCUMENT_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ],
} as const;

// Time constants
export const TIME_CONSTANTS = {
  DEBOUNCE_DELAY: 300,
  API_TIMEOUT: 10000,
  TOAST_DURATION: 5000,
  CACHE_TTL: 300000, // 5 minutes
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Z-index layers
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
  TOAST: 1080,
} as const;

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_PREFERENCES: 'user_preferences',
  SEARCH_HISTORY: 'search_history',
  FAVORITES: 'favorites',
  THEME: 'theme',
  LANGUAGE: 'language',
} as const;

// Feature flags
export const FEATURE_FLAGS = {
  ENABLE_DARK_MODE: false,
  ENABLE_NOTIFICATIONS: true,
  ENABLE_CHAT: true,
  ENABLE_ANALYTICS: true,
  ENABLE_MODERATION: true,
  ENABLE_REVIEWS: true,
} as const;
