// User types
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'moderator' | 'admin';
}

// Search types
export interface SearchFilters {
  type: string;
  priceRange: [number, number];
  rooms: number | null;
  area: [number, number];
}

// Notification types
export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

// Navigation types
export type NavigationSection = 'rent' | 'sale' | 'commercial' | 'home' | 'messages' | 'global';

// Component props types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Property types
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  address: string;
  type: 'apartment' | 'house' | 'commercial';
  rooms: number;
  area: number;
  images: string[];
  createdAt: string;
  updatedAt: string;
}

// Form types
export interface SearchFormData {
  query: string;
  filters: SearchFilters;
  section: NavigationSection;
}
