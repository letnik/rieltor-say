'use client';

import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { User, SearchFilters, Notification, NavigationSection } from '../shared/types';

interface AppState {
  // Navigation
  activeSection: NavigationSection;
  isSidebarOpen: boolean;

  // Auth
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;

  // Search
  searchQuery: string;
  searchFilters: SearchFilters;

  // UI
  errors: string[];
  notifications: Notification[];
}

type AppAction =
  | { type: 'SET_ACTIVE_SECTION'; payload: NavigationSection }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_SIDEBAR_OPEN'; payload: boolean }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_AUTHENTICATED'; payload: boolean }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_SEARCH_FILTERS'; payload: Partial<AppState['searchFilters']> }
  | { type: 'ADD_ERROR'; payload: string }
  | { type: 'REMOVE_ERROR'; payload: string }
  | {
      type: 'ADD_NOTIFICATION';
      payload: { message: string; type: 'success' | 'error' | 'warning' | 'info' };
    }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'RESET_STATE' };

const initialState: AppState = {
  activeSection: 'rent' as NavigationSection,
  isSidebarOpen: false,
  isAuthenticated: false,
  user: null,
  isLoading: false,
  searchQuery: '',
  searchFilters: {
    category: 'rent',
    type: [],
    currency: 'UAH',
  },
  errors: [],
  notifications: [],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ACTIVE_SECTION':
      return { ...state, activeSection: action.payload };

    case 'TOGGLE_SIDEBAR':
      return { ...state, isSidebarOpen: !state.isSidebarOpen };

    case 'SET_SIDEBAR_OPEN':
      return { ...state, isSidebarOpen: action.payload };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'SET_USER':
      return { ...state, user: action.payload };

    case 'SET_AUTHENTICATED':
      return { ...state, isAuthenticated: action.payload };

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };

    case 'SET_SEARCH_FILTERS':
      return {
        ...state,
        searchFilters: { ...state.searchFilters, ...action.payload },
      };

    case 'ADD_ERROR':
      return {
        ...state,
        errors: [...state.errors, action.payload],
      };

    case 'REMOVE_ERROR':
      return {
        ...state,
        errors: state.errors.filter((error) => error !== action.payload),
      };

    case 'ADD_NOTIFICATION':
      const notification: Notification = {
        id: Date.now().toString(),
        message: action.payload.message,
        type: action.payload.type,
        timestamp: new Date().toISOString(),
        read: false,
      };
      return {
        ...state,
        notifications: [...state.notifications, notification],
      };

    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };

    case 'CLEAR_ERRORS':
      return { ...state, errors: [] };

    case 'RESET_STATE':
      return initialState;

    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;

  // Actions
  setActiveSection: (section: NavigationSection) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setLoading: (loading: boolean) => void;
  setUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: Partial<AppState['searchFilters']>) => void;
  addError: (error: string) => void;
  removeError: (error: string) => void;
  addNotification: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
  removeNotification: (id: string) => void;
  clearErrors: () => void;
  resetState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Action creators
  const setActiveSection = useCallback((section: NavigationSection) => {
    dispatch({ type: 'SET_ACTIVE_SECTION', payload: section });
  }, []);

  const toggleSidebar = useCallback(() => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  }, []);

  const setSidebarOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_SIDEBAR_OPEN', payload: open });
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const setUser = useCallback((user: User | null) => {
    dispatch({ type: 'SET_USER', payload: user });
  }, []);

  const setAuthenticated = useCallback((authenticated: boolean) => {
    dispatch({ type: 'SET_AUTHENTICATED', payload: authenticated });
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  }, []);

  const setSearchFilters = useCallback((filters: Partial<AppState['searchFilters']>) => {
    dispatch({ type: 'SET_SEARCH_FILTERS', payload: filters });
  }, []);

  const addError = useCallback((error: string) => {
    dispatch({ type: 'ADD_ERROR', payload: error });
  }, []);

  const removeError = useCallback((error: string) => {
    dispatch({ type: 'REMOVE_ERROR', payload: error });
  }, []);

  const addNotification = useCallback(
    (message: string, type: 'success' | 'error' | 'warning' | 'info') => {
      dispatch({ type: 'ADD_NOTIFICATION', payload: { message, type } });
    },
    [],
  );

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  const clearErrors = useCallback(() => {
    dispatch({ type: 'CLEAR_ERRORS' });
  }, []);

  const resetState = useCallback(() => {
    dispatch({ type: 'RESET_STATE' });
  }, []);

  const value: AppContextType = {
    state,
    dispatch,
    setActiveSection,
    toggleSidebar,
    setSidebarOpen,
    setLoading,
    setUser,
    setAuthenticated,
    setSearchQuery,
    setSearchFilters,
    addError,
    removeError,
    addNotification,
    removeNotification,
    clearErrors,
    resetState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
