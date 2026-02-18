'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode, useRef } from 'react';
import { AuthState, AuthError, LoginData, RegisterData } from '../types';
import { User } from '../../../shared/types';
import { api, ApiException, apiClient } from '../../../shared/api';
import { STORAGE_KEYS } from '../../../shared/constants';

// Action types
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string; refreshToken: string } }
  | { type: 'AUTH_ERROR'; payload: AuthError }
  | { type: 'LOGOUT' }
  | { type: 'REFRESH_TOKEN_SUCCESS'; payload: { token: string; refreshToken: string } }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'SYNC_FROM_STORAGE' };

// Initial state
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true, // Змінюємо на true для правильного стану завантаження
  error: null,
  token: null,
  refreshToken: null,
};

// Reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  console.log('AuthReducer: Processing action:', action.type);
  console.log('AuthReducer: Current state:', state);
  
  switch (action.type) {
    case 'AUTH_START':
      console.log('AuthReducer: AUTH_START - setting loading state');
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'AUTH_SUCCESS':
      console.log('AuthReducer: AUTH_SUCCESS - setting auth data:', {
        hasUser: !!action.payload.user,
        hasToken: !!action.payload.token,
        hasRefreshToken: !!action.payload.refreshToken,
        userData: action.payload.user,
        tokenLength: action.payload.token?.length,
        refreshTokenLength: action.payload.refreshToken?.length
      });
      const newState = {
        ...state,
        isLoading: false,
        error: null,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
      };
      console.log('AuthReducer: New state after AUTH_SUCCESS:', {
        isAuthenticated: newState.isAuthenticated,
        hasUser: !!newState.user,
        hasToken: !!newState.token,
        hasRefreshToken: !!newState.refreshToken,
        isLoading: newState.isLoading,
        error: newState.error
      });
      console.log('AuthReducer: Returning new state:', newState);
      return newState;
    case 'AUTH_ERROR':
      console.log('AuthReducer: AUTH_ERROR - setting error:', action.payload);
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
      console.log('AuthReducer: LOGOUT - clearing auth data');
      return {
        ...initialState,
      };
    case 'REFRESH_TOKEN_SUCCESS':
      console.log('AuthReducer: REFRESH_TOKEN_SUCCESS - updating tokens');
      return {
        ...state,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
      };
    case 'UPDATE_USER':
      console.log('AuthReducer: UPDATE_USER - updating user data');
      return {
        ...state,
        user: action.payload,
      };
    case 'SYNC_FROM_STORAGE':
      console.log('AuthReducer: SYNC_FROM_STORAGE - syncing from localStorage');
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      const userStr = localStorage.getItem('user');
      
      console.log('AuthReducer: Found in localStorage during sync:', {
        hasToken: !!token,
        hasRefreshToken: !!refreshToken,
        hasUser: !!userStr,
        tokenLength: token?.length,
        refreshTokenLength: refreshToken?.length,
        userStrLength: userStr?.length
      });
      
      // Додаткова перевірка: чи змінився стан
      const currentHasAuth = !!(state.token && state.refreshToken && state.user);
      const localStorageHasAuth = !!(token && refreshToken && userStr);
      
      console.log('AuthReducer: State comparison during sync:', {
        currentHasAuth,
        localStorageHasAuth,
        currentTokenLength: state.token?.length,
        localStorageTokenLength: token?.length
      });
      
      if (token && refreshToken && userStr) {
        try {
          const user = JSON.parse(userStr);
          console.log('AuthReducer: Successfully parsed user data during sync:', user);
          
          // Перевіряємо чи дійсно потрібно оновлювати стан
          if (state.token !== token || state.refreshToken !== refreshToken || JSON.stringify(state.user) !== userStr) {
            console.log('AuthReducer: State differs from localStorage, updating...');
          return {
            ...state,
            isLoading: false,
            error: null,
            isAuthenticated: true,
            user,
            token,
            refreshToken,
          };
          } else {
            console.log('AuthReducer: State already matches localStorage, no update needed');
            return state;
          }
        } catch (error) {
          console.log('AuthReducer: Error parsing user data during sync:', error);
          return {
            ...state,
            isLoading: false,
            error: { message: 'Invalid user data during sync' },
            isAuthenticated: false,
            user: null,
            token: null,
            refreshToken: null,
          };
        }
      } else {
        console.log('AuthReducer: No auth data found during sync, clearing state');
        return {
          ...state,
          isLoading: false,
          error: null,
          isAuthenticated: false,
          user: null,
          token: null,
          refreshToken: null,
        };
      }
    default:
      console.log('AuthReducer: Unknown action type:', (action as any).type);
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
  const prevStateRef = useRef<AuthState>(state);

  // Load auth data from localStorage on mount
  useEffect(() => {
    console.log('AuthContext: Loading auth data from localStorage');
    console.log('AuthContext: Storage keys:', {
      AUTH_TOKEN: STORAGE_KEYS.AUTH_TOKEN,
      REFRESH_TOKEN: STORAGE_KEYS.REFRESH_TOKEN
    });
    
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    const userStr = localStorage.getItem('user');

    console.log('AuthContext: Found in localStorage:', {
      hasToken: !!token,
      hasRefreshToken: !!refreshToken,
      hasUser: !!userStr,
      tokenLength: token?.length,
      refreshTokenLength: refreshToken?.length,
      userStrLength: userStr?.length
    });

    if (token && refreshToken && userStr) {
      try {
        const user = JSON.parse(userStr);
        console.log('AuthContext: Parsed user data:', user);
        
        // Перевіряємо валідність токена через API
        const validateToken = async () => {
          try {
            console.log('AuthContext: Validating token...');
            // Встановлюємо токен для API клієнта
            apiClient.setAuthToken(token);
            
            // Спроба завантажити профіль для перевірки токена
            const response = await api.users.getProfile();
            console.log('AuthContext: Profile response:', response);
            
            if (response.success && response.data) {
              console.log('AuthContext: Token is valid, setting auth state');
              // Токен валідний, встановлюємо стан
              dispatch({
                type: 'AUTH_SUCCESS',
                payload: { user, token, refreshToken },
              });
            } else {
              console.log('AuthContext: Token validation failed, clearing auth data');
              // Токен не валідний, очищаємо
              localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
              localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
              localStorage.removeItem('user');
              apiClient.removeAuthToken();
              dispatch({ type: 'AUTH_ERROR', payload: { message: 'Token validation failed' } });
            }
          } catch (error) {
            console.log('AuthContext: Token validation error, clearing auth data:', error);
            // Токен не валідний, очищаємо
            localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
            localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
            localStorage.removeItem('user');
            apiClient.removeAuthToken();
            dispatch({ type: 'AUTH_ERROR', payload: { message: 'Token validation failed' } });
          }
        };
        
        validateToken();
      } catch (error) {
        console.log('AuthContext: Error parsing user data, clearing auth data:', error);
        // Clear invalid data
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem('user');
        dispatch({ type: 'AUTH_ERROR', payload: { message: 'Invalid user data' } });
      }
    } else {
      console.log('AuthContext: No auth data found in localStorage');
      // Встановлюємо стан як не авторизований
      dispatch({ type: 'AUTH_ERROR', payload: { message: 'No auth data found' } });
    }
  }, []);

  // Синхронізація між вкладками
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      console.log('AuthContext: Storage event detected:', {
        key: event.key,
        newValue: event.newValue,
        oldValue: event.oldValue,
        url: event.url,
        isAuthKey: event.key === STORAGE_KEYS.AUTH_TOKEN || 
                   event.key === STORAGE_KEYS.REFRESH_TOKEN || 
                   event.key === 'user'
      });

      // Перевіряємо чи це наші ключі авторизації
      if (event.key === STORAGE_KEYS.AUTH_TOKEN || 
          event.key === STORAGE_KEYS.REFRESH_TOKEN || 
          event.key === 'user') {
        console.log('AuthContext: Auth-related storage change detected, syncing...');
        
        // Затримка для забезпечення того, що localStorage оновився
        setTimeout(() => {
        dispatch({ type: 'SYNC_FROM_STORAGE' });
        }, 100);
      }
    };

    // BroadcastChannel для синхронізації між вкладками
    let authChannel: BroadcastChannel | null = null;
    
    try {
      authChannel = new BroadcastChannel('auth-sync');
      
      authChannel.onmessage = (event) => {
        console.log('AuthContext: BroadcastChannel message received:', event.data);
        
        if (event.data.type === 'AUTH_CHANGE') {
          console.log('AuthContext: Auth change broadcast received, syncing...');
          // Затримка для забезпечення синхронізації
          setTimeout(() => {
          dispatch({ type: 'SYNC_FROM_STORAGE' });
          }, 100);
        }
      };
      
      console.log('AuthContext: BroadcastChannel created');
    } catch (error) {
      console.log('AuthContext: BroadcastChannel not supported, using storage events only');
    }

    // Додаємо слухач подій
    window.addEventListener('storage', handleStorageChange);
    
    console.log('AuthContext: Storage event listener added');

    // Очищаємо слухач при розмонтуванні
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      if (authChannel) {
        authChannel.close();
      }
      console.log('AuthContext: Storage event listener and BroadcastChannel removed');
    };
  }, []);

  // Періодична перевірка localStorage для синхронізації
  useEffect(() => {
    const checkLocalStorage = () => {
      const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      const userStr = localStorage.getItem('user');
      
      // Перевіряємо чи наш поточний стан відповідає localStorage
      const localStorageHasAuth = !!(token && refreshToken && userStr);
      const currentHasAuth = !!(state.token && state.refreshToken && state.user);
      
      console.log('AuthContext: Periodic check - localStorage vs current state:', {
        localStorageHasAuth,
        currentHasAuth,
        localStorageTokenLength: token?.length,
        currentTokenLength: state.token?.length,
        localStorageUserLength: userStr?.length,
        currentUserLength: state.user ? JSON.stringify(state.user).length : 0
      });
      
      // Додаємо детальну перевірку щоб уникнути зайвих викликів
      if (localStorageHasAuth !== currentHasAuth) {
        console.log('AuthContext: State mismatch detected, syncing from localStorage');
        console.log('AuthContext: localStorage has auth:', localStorageHasAuth);
        console.log('AuthContext: current state has auth:', currentHasAuth);
        
        // Додаткова перевірка: якщо localStorage має дані, але поточний стан не має
        if (localStorageHasAuth && !currentHasAuth) {
          console.log('AuthContext: Syncing auth data from localStorage');
        dispatch({ type: 'SYNC_FROM_STORAGE' });
      }
        // Якщо localStorage не має даних, але поточний стан має - очищаємо
        else if (!localStorageHasAuth && currentHasAuth) {
          console.log('AuthContext: Clearing auth data from state');
          dispatch({ type: 'LOGOUT' });
        }
      }
    };

    // Перевіряємо кожні 2 секунди для швидшої синхронізації
    const interval = setInterval(checkLocalStorage, 2000);
    
    console.log('AuthContext: Periodic localStorage check started');

    return () => {
      clearInterval(interval);
      console.log('AuthContext: Periodic localStorage check stopped');
    };
  }, [state.token, state.refreshToken, state.user]); // Додаємо залежності для реакції на зміни стану

  // Save auth data to localStorage
  useEffect(() => {
    // Перевіряємо чи змінився стан порівняно з попереднім
    const prevState = prevStateRef.current;
    const hasChanged = (
      prevState.token !== state.token ||
      prevState.refreshToken !== state.refreshToken ||
      prevState.user !== state.user
    );

    if (!hasChanged) {
      return; // Не робимо нічого якщо стан не змінився
    }

    console.log('AuthContext: Saving auth data to localStorage:', {
      hasToken: !!state.token,
      hasRefreshToken: !!state.refreshToken,
      hasUser: !!state.user,
      tokenLength: state.token?.length,
      refreshTokenLength: state.refreshToken?.length,
      userData: state.user
    });
    
    if (state.token && state.refreshToken && state.user) {
      console.log('AuthContext: Saving auth data...');
      console.log('AuthContext: Storage keys being used:', {
        AUTH_TOKEN: STORAGE_KEYS.AUTH_TOKEN,
        REFRESH_TOKEN: STORAGE_KEYS.REFRESH_TOKEN
      });
      
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, state.token);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, state.refreshToken);
      localStorage.setItem('user', JSON.stringify(state.user));
      
      // Зберігаємо токен також у cookies для middleware
      document.cookie = `authToken=${state.token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict`;
      
      console.log('AuthContext: Auth data saved to localStorage and cookies');
      console.log('AuthContext: Cookie set:', {
        name: 'authToken',
        value: state.token ? '***' + state.token.slice(-4) : 'null',
        path: '/',
        maxAge: 60 * 60 * 24 * 7
      });
      
      // Перевіряємо що збереглося
      const savedToken = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      const savedRefreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      const savedUser = localStorage.getItem('user');
      
      console.log('AuthContext: Verification of saved data:', {
        savedTokenLength: savedToken?.length,
        savedRefreshTokenLength: savedRefreshToken?.length,
        savedUserLength: savedUser?.length
      });

      // Перевіряємо cookies
      const cookies = document.cookie.split(';').reduce((acc, cookie) => {
        const [key, value] = cookie.trim().split('=');
        acc[key] = value;
        return acc;
      }, {} as Record<string, string>);
      
      console.log('AuthContext: Current cookies:', {
        hasAuthToken: !!cookies.authToken,
        authTokenLength: cookies.authToken?.length
      });

      // Примусово викликаємо storage event для синхронізації з іншими вкладками
      window.dispatchEvent(new StorageEvent('storage', {
        key: STORAGE_KEYS.AUTH_TOKEN,
        newValue: state.token,
        oldValue: null,
        url: window.location.href
      }));

      // Відправляємо повідомлення через BroadcastChannel
      try {
        const authChannel = new BroadcastChannel('auth-sync');
        authChannel.postMessage({
          type: 'AUTH_CHANGE',
          hasToken: !!state.token,
          timestamp: Date.now()
        });
        console.log('AuthContext: BroadcastChannel message sent');
      } catch (error) {
        console.log('AuthContext: BroadcastChannel not available for sending');
      }
    } else {
      console.log('AuthContext: Clearing auth data from localStorage');
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem('user');
      
      // Очищаємо cookies
      document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      console.log('AuthContext: Cookies cleared');
      
      // Перевіряємо cookies після очищення
      const cookies = document.cookie.split(';').reduce((acc, cookie) => {
        const [key, value] = cookie.trim().split('=');
        acc[key] = value;
        return acc;
      }, {} as Record<string, string>);
      
      console.log('AuthContext: Cookies after clearing:', {
        hasAuthToken: !!cookies.authToken,
        allCookies: Object.keys(cookies)
      });

      // Примусово викликаємо storage event для синхронізації з іншими вкладками
      window.dispatchEvent(new StorageEvent('storage', {
        key: STORAGE_KEYS.AUTH_TOKEN,
        newValue: null,
        oldValue: null,
        url: window.location.href
      }));

      // Відправляємо повідомлення через BroadcastChannel
      try {
        const authChannel = new BroadcastChannel('auth-sync');
        authChannel.postMessage({
          type: 'AUTH_CHANGE',
          hasToken: false,
          timestamp: Date.now()
        });
        console.log('AuthContext: BroadcastChannel logout message sent');
      } catch (error) {
        console.log('AuthContext: BroadcastChannel not available for sending logout');
      }
    }

    // Оновлюємо ref з поточним станом
    prevStateRef.current = state;
  }, [state.token, state.refreshToken, state.user, state.isAuthenticated]); // Додаємо залежності для реакції на зміни стану

  const login = async (data: LoginData) => {
    console.log('AuthContext: Starting login process...');
    console.log('AuthContext: Login data:', { email: data.email, passwordLength: data.password.length });
    console.log('AuthContext: Current state before login:', {
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      hasToken: !!state.token,
      hasUser: !!state.user,
      error: state.error
    });
    
    dispatch({ type: 'AUTH_START' });
    try {
      console.log('AuthContext: Attempting login with:', data.email);
      const response = await api.auth.login(data.email, data.password);
      console.log('AuthContext: Login response:', response);
      const authData = response.data as any;
      
      console.log('AuthContext: Auth data structure:', {
        hasUser: !!authData.user,
        hasTokens: !!authData.tokens,
        hasAccessToken: !!authData.tokens?.accessToken,
        hasRefreshToken: !!authData.tokens?.refreshToken,
        userData: authData.user,
        tokenLength: authData.tokens?.accessToken?.length,
        refreshTokenLength: authData.tokens?.refreshToken?.length
      });
      
      console.log('AuthContext: Setting token for API client');
      // Встановлюємо токен для API клієнта
      apiClient.setAuthToken(authData.tokens.accessToken);
      
      console.log('AuthContext: Dispatching AUTH_SUCCESS');
      const authSuccessAction = {
        type: 'AUTH_SUCCESS' as const,
        payload: {
          user: authData.user,
          token: authData.tokens.accessToken,
          refreshToken: authData.tokens.refreshToken,
        },
      };
      console.log('AuthContext: Action to dispatch:', authSuccessAction);
      dispatch(authSuccessAction);
      console.log('AuthContext: Login completed successfully');
      console.log('AuthContext: New state after login:', {
        user: authData.user,
        hasToken: !!authData.tokens.accessToken,
        hasRefreshToken: !!authData.tokens.refreshToken,
        tokenLength: authData.tokens.accessToken?.length,
        refreshTokenLength: authData.tokens.refreshToken?.length
      });
      
      // Повертаємо Promise для синхронного оновлення
      return new Promise<void>((resolve) => {
        // Використовуємо requestAnimationFrame для гарантії оновлення стану
        requestAnimationFrame(() => {
          console.log('AuthContext: Login promise resolved');
          resolve();
        });
      });
    } catch (error) {
      console.error('AuthContext: Login error:', error);
      console.error('AuthContext: Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        name: error instanceof Error ? error.name : 'Unknown',
        status: error instanceof ApiException ? error.status : 'Unknown'
      });
      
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
      
      // Встановлюємо токен для API клієнта
      apiClient.setAuthToken(authData.tokens.accessToken);
      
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
      // Очищаємо токен з API клієнта
      apiClient.removeAuthToken();
      
      // Очищаємо localStorage (це викличе storage event в інших вкладках)
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem('user');
      
      // Очищаємо cookies
      document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      
      dispatch({ type: 'LOGOUT' });
    }
  };

  const refreshTokenFunc = async () => {
    try {
      const response = await api.auth.refresh();
      const tokenData = response.data as any;
      
      // Встановлюємо новий токен для API клієнта
      apiClient.setAuthToken(tokenData.accessToken);
      
      dispatch({
        type: 'REFRESH_TOKEN_SUCCESS',
        payload: {
          token: tokenData.accessToken,
          refreshToken: tokenData.refreshToken,
        },
      });
    } catch (error) {
      // Очищаємо токен з API клієнта при помилці
      apiClient.removeAuthToken();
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
