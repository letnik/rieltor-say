// Re-export all types from shared/types for backward compatibility
export * from '../shared/types';

// Entity-specific exports
export type { User, Realtor } from '../shared/types';
export type {
  Property,
  PropertyType,
  PropertyCategory,
  PropertyLocation,
  PropertyFeatures,
  PropertyPricing,
  PropertyMedia,
  PropertySchedule,
} from '../shared/types';
export type { SearchFilters, SearchResults } from '../shared/types';
export type { Review, Message, Chat } from '../shared/types';
export type { PropertyAnalytics, ModerationAction, Report } from '../shared/types';
