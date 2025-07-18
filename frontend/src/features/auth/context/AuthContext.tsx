'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AuthState, AuthError, LoginData, RegisterData } from '../types';
import { User } from '../../../shared/types';
import { api, ApiException } from '../../../shared/api';
import { STORAGE_KEYS } from '../../../shared/constants';

// Action types
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string; refreshToken: string } }
  | { type: 'AUTH_ERROR'; payload: AuthError }
  | { type: 'LOGOUT' }
  | { type: 'REFRESH_TOKEN_SUCCESS'; payload: { token: string; refreshToken: string } }
  | { type: 'UPDATE_USER'; payload: User };

// Initial state
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  token: null,
  refreshToken: null,
};

// Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'AUTH_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case 'AUTH_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        isAuthenticated: false,
        user: null,
        token: null,
        refreshToken: null,
      };
    case 'LOGOUT':
      return {
        ...initialState,
      };
    case 'REFRESH_TOKEN_SUCCESS':
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };
    default:
      return state;
  }
}

// Context type
interface AuthContextType {
  state: AuthState;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
  updateUser: (user: User) => void;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load auth data from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    const userStr = localStorage.getItem('user');

    if (token && refreshToken && userStr) {
      try {
        const user = JSON.parse(userStr);
        dispatch({
          type: 'AUTH_SUCCESS',
          payload: { user, token, refreshToken },
        });
      } catch (error) {
        // Clear invalid data
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Save auth data to localStorage
  useEffect(() => {
    if (state.token && state.refreshToken && state.user) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, state.token);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, state.refreshToken);
      localStorage.setItem('user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem('user');
    }
  }, [state.token, state.refreshToken, state.user]);

  const login = async (data: LoginData) => {
    dispatch({ type: 'AUTH_START' });
    try {
      console.log('Attempting login with:', data.email);
      const response = await api.auth.login(data.email, data.password);
      console.log('Login response:', response);
      const authData = response.data as any;
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          user: authData.user,
          token: authData.tokens.accessToken,
          refreshToken: authData.tokens.refreshToken,
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      const authError: AuthError =
        error instanceof ApiException
          ? {
              message: error.message,
              field: error.field,
              code: error.code,
            }
          : {
              message: 'Помилка входу. Спробуйте ще раз.',
            };
      dispatch({ type: 'AUTH_ERROR', payload: authError });
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const response = await api.auth.register(data);
      const authData = response.data as any;
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          user: authData.user,
          token: authData.tokens.accessToken,
          refreshToken: authData.tokens.refreshToken,
        },
      });
    } catch (error) {
      const authError: AuthError =
        error instanceof ApiException
          ? {
              message: error.message,
              field: error.field,
              code: error.code,
            }
          : {
              message: 'Помилка реєстрації. Спробуйте ще раз.',
            };
      dispatch({ type: 'AUTH_ERROR', payload: authError });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.auth.logout();
    } catch (error) {
      // Ignore logout errors
    } finally {
      dispatch({ type: 'LOGOUT' });
    }
  };

  const refreshTokenFunc = async () => {
    try {
      const response = await api.auth.refresh();
      const tokenData = response.data as any;
      dispatch({
        type: 'REFRESH_TOKEN_SUCCESS',
        payload: {
          token: tokenData.accessToken,
          refreshToken: tokenData.refreshToken,
        },
      });
    } catch (error) {
      dispatch({ type: 'LOGOUT' });
      throw error;
    }
  };

  const updateUser = (user: User) => {
    dispatch({ type: 'UPDATE_USER', payload: user });
  };

  const value: AuthContextType = {
    state,
    login,
    register,
    logout,
    refreshToken: refreshTokenFunc,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook to use auth context
export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
