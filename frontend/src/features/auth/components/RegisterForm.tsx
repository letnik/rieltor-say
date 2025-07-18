'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RegisterData } from '../types';
import { useAuthContext } from '../context/AuthContext';

interface RegisterFormProps {
  onSuccess?: () => void;
  onToggleForm?: () => void;
  standalone?: boolean;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onToggleForm,
  standalone = false,
}) => {
  const router = useRouter();
  const { state, register } = useAuthContext();
  const [formData, setFormData] = useState<RegisterData>({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    phone: '',
    agencyName: '',
    termsAccepted: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Username validation
    if (!formData.username.trim()) {
      errors.username = "Ім'я користувача обов'язкове";
    } else if (formData.username.trim().length < 2) {
      errors.username = "Ім'я користувача повинно містити мінімум 2 символи";
    }

    // Email validation
    if (!formData.email) {
      errors.email = "Email обов'язковий";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Невірний формат email';
    }

    // Password validation
    if (!formData.password) {
      errors.password = "Пароль обов'язковий";
    } else if (formData.password.length < 8) {
      errors.password = 'Пароль повинен містити мінімум 8 символів';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = 'Пароль повинен містити великі та малі літери, цифри';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      errors.confirmPassword = "Підтвердження пароля обов'язкове";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Паролі не співпадають';
    }

    // Phone validation (optional but if provided should be valid)
    if (formData.phone && !/^\+?3?8?0\d{9}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.phone = 'Невірний формат телефону (наприклад: +380671234567)';
    }

    // Terms validation
    if (!formData.termsAccepted) {
      errors.termsAccepted = 'Необхідно прийняти умови користування';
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
    if (validationErrors[name]) {
      clearFieldError(name);
    }
  };

  const clearFieldError = (name: string) => {
    if (validationErrors[name]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await register(formData);
      onSuccess?.();

      if (standalone) {
        // Redirect to dashboard or onboarding
        router.push('/dashboard');
      }
    } catch (error) {
      // Error is handled by AuthContext
      console.error('Registration failed:', error);
    }
  };

  const getFieldError = (field: keyof RegisterData) => {
    return validationErrors[field] || (state.error?.field === field ? state.error.message : '');
  };

  return (
    <div className={`w-full ${standalone ? 'max-w-md mx-auto' : ''}`}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Username Field */}
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
            Ім'я користувача *
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            disabled={state.isLoading}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
              ${getFieldError('username') ? 'border-red-500' : 'border-gray-300'}
              ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
            `}
            placeholder="Ваше ім'я"
          />
          {getFieldError('username') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('username')}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email адреса *
          </label>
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
          {getFieldError('email') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('email')}</p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Номер телефону
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            disabled={state.isLoading}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
              ${getFieldError('phone') ? 'border-red-500' : 'border-gray-300'}
              ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
            `}
            placeholder="+380671234567"
          />
          {getFieldError('phone') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('phone')}</p>
          )}
        </div>

        {/* Agency Name Field */}
        <div>
          <label htmlFor="agencyName" className="block text-sm font-medium text-gray-700 mb-2">
            Назва агенції
          </label>
          <input
            id="agencyName"
            name="agencyName"
            type="text"
            value={formData.agencyName}
            onChange={handleChange}
            disabled={state.isLoading}
            className={`
              w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
              ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white border-gray-300'}
            `}
            placeholder="Назва вашої агенції (необов'язково)"
          />
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Пароль *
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
              placeholder="Створіть пароль"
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

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Підтвердження пароля *
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={state.isLoading}
              className={`
                w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent pr-12
                ${getFieldError('confirmPassword') ? 'border-red-500' : 'border-gray-300'}
                ${state.isLoading ? 'bg-gray-50 cursor-not-allowed' : 'bg-white'}
              `}
              placeholder="Повторіть пароль"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
              disabled={state.isLoading}
            >
              {showConfirmPassword ? (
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
          {getFieldError('confirmPassword') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('confirmPassword')}</p>
          )}
        </div>

        {/* Terms Checkbox */}
        <div>
          <label className="flex items-start">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
              disabled={state.isLoading}
              className={`
                w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500 mt-1 flex-shrink-0
                ${getFieldError('termsAccepted') ? 'border-red-500' : ''}
              `}
            />
            <span className="ml-2 text-sm text-gray-600">
              Я погоджуюся з{' '}
              <Link href="/terms" className="text-orange-600 hover:text-orange-500">
                умовами користування
              </Link>{' '}
              та{' '}
              <Link href="/privacy" className="text-orange-600 hover:text-orange-500">
                політикою конфіденційності
              </Link>
            </span>
          </label>
          {getFieldError('termsAccepted') && (
            <p className="mt-1 text-sm text-red-600">{getFieldError('termsAccepted')}</p>
          )}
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
              Реєстрація...
            </div>
          ) : (
            'Зареєструватися'
          )}
        </button>

        {/* Toggle to Login */}
        {!standalone && onToggleForm && (
          <div className="text-center">
            <span className="text-sm text-gray-600">Вже маєте акаунт? </span>
            <button
              type="button"
              onClick={onToggleForm}
              className="text-sm text-orange-600 hover:text-orange-500 font-medium"
            >
              Увійти
            </button>
          </div>
        )}

        {standalone && (
          <div className="text-center">
            <span className="text-sm text-gray-600">Вже маєте акаунт? </span>
            <Link
              href="/login"
              className="text-sm text-orange-600 hover:text-orange-500 font-medium"
            >
              Увійти
            </Link>
          </div>
        )}
      </form>
    </div>
  );
};

export default RegisterForm;
