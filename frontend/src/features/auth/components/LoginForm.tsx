'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LoginData } from '../types';
import { useAuthContext } from '../context/AuthContext';
import { logFrontend } from '../../../shared/logger';

interface LoginFormProps {
  onSuccess?: () => void;
  onToggleForm?: () => void;
  standalone?: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, onToggleForm, standalone = false }) => {
  const router = useRouter();
  const { state, login } = useAuthContext();
  const [formData, setFormData] = useState<LoginData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Partial<LoginData>>({});

  const validateForm = (): boolean => {
    const errors: Partial<LoginData> = {};

    if (!formData.email) {
      errors.email = "Email обов'язковий";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Невірний формат email';
    }

    if (!formData.password) {
      errors.password = "Пароль обов'язковий";
    } else if (formData.password.length < 6) {
      errors.password = 'Пароль повинен містити мінімум 6 символів';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear validation error when user starts typing
    if (validationErrors[name as keyof LoginData]) {
      setValidationErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('LoginForm: Form submitted with data:', formData);

    if (!validateForm()) {
      console.log('LoginForm: Form validation failed');
      return;
    }

    console.log('LoginForm: Form validation passed, attempting login...');
    console.log('LoginForm: Current auth state before login:', {
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      hasToken: !!state.token,
      hasUser: !!state.user,
      error: state.error
    });
    
    try {
      console.log('LoginForm: Calling login function...');
      await login(formData);
      console.log('LoginForm: Login successful, calling onSuccess');
      console.log('LoginForm: Auth state after login:', {
        isAuthenticated: state.isAuthenticated,
        isLoading: state.isLoading,
        hasToken: !!state.token,
        hasUser: !!state.user,
        error: state.error
      });
      
      // Call onSuccess callback if provided
      if (onSuccess) {
        console.log('LoginForm: Calling onSuccess callback');
        onSuccess();
      } else {
        console.log('LoginForm: No onSuccess callback, handling redirect manually');
        
        // Wait for state to update and then redirect
        setTimeout(() => {
          console.log('LoginForm: Checking auth state for redirect:', {
            isAuthenticated: state.isAuthenticated,
            hasToken: !!state.token,
            hasUser: !!state.user
          });
          
          // Додаткова перевірка localStorage для синхронізації
          const token = localStorage.getItem('authToken');
          const user = localStorage.getItem('user');
          
          console.log('LoginForm: localStorage check for redirect:', {
            hasToken: !!token,
            hasUser: !!user,
            tokenLength: token?.length,
            userLength: user?.length
          });
          
        // Redirect to dashboard or previous page
        const redirect = new URLSearchParams(window.location.search).get('redirect') || '/';
        console.log('LoginForm: Redirecting to:', redirect);
        router.push(redirect);
        }, 1000); // Збільшуємо затримку до 1000ms для кращої синхронізації
      }
    } catch (error) {
      // Error is handled by AuthContext
      console.error('LoginForm: Login failed:', error);
      console.error('LoginForm: Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        name: error instanceof Error ? error.name : 'Unknown',
        stack: error instanceof Error ? error.stack : undefined
      });
      logFrontend('error', 'api', 'User login failed', { error });
    }
  };

  const getFieldError = (field: keyof LoginData) => {
    return validationErrors[field] || (state.error?.field === field ? state.error.message : '');
  };

  return (
    <div className={`w-full ${standalone ? 'max-w-md mx-auto' : ''}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email адреса
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              disabled={state.isLoading}
              className={`
                w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
                ${getFieldError('email') ? 'border-red-500' : 'border-gray-300'}
                ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
              `}
              placeholder="your@email.com"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
            </div>
          </div>
          {getFieldError('email') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('email')}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Пароль
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              disabled={state.isLoading}
              className={`
                w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent pr-12
                ${getFieldError('password') ? 'border-red-500' : 'border-gray-300'}
                ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
              `}
              placeholder="Введіть пароль"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              disabled={state.isLoading}
            >
              {showPassword ? (
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
          {getFieldError('password') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('password')}</p>
          )}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={state.isLoading}
              className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
            />
            <span className="ml-2 text-sm text-gray-600">Запам'ятати мене</span>
          </label>

          <Link href="/forgot-password" className="text-sm text-orange-600 hover:text-orange-500">
            Забули пароль?
          </Link>
        </div>

        {/* Global Error */}
        {state.error && !state.error.field && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{state.error.message}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={state.isLoading}
          className={`
            w-full py-3 px-4 rounded-lg font-medium text-white transition-colors
            ${
              state.isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2'
            }
          `}
        >
          {state.isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Вхід...
            </div>
          ) : (
            'Увійти'
          )}
        </button>

        {/* Toggle to Register */}
        {!standalone && onToggleForm && (
          <div className="text-center">
            <span className="text-sm text-gray-600">Ще немає акаунту? </span>
            <button
              type="button"
              onClick={onToggleForm}
              className="text-sm text-orange-600 hover:text-orange-500 font-medium"
            >
              Зареєструватися
            </button>
          </div>
        )}

        {standalone && (
          <div className="text-center">
            <span className="text-sm text-gray-600">Ще немає акаунту? </span>
            <Link
              href="/register"
              className="text-sm text-orange-600 hover:text-orange-500 font-medium"
            >
              Зареєструватися
            </Link>
          </div>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
