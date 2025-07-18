'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { api } from '../../shared/api';
import { User } from '../../shared/types';

// Схема валідації для форми профілю
const profileSchema = z.object({
  username: z
    .string()
    .min(2, "Ім'я має бути не менше 2 символів")
    .max(50, "Ім'я має бути не більше 50 символів"),
  email: z.string().email('Введіть коректний email'),
  phone: z.string().optional(),
  bio: z.string().max(500, 'Біографія має бути не більше 500 символів').optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  user: User;
  onSuccess: (updatedUser: User) => void;
  onCancel: () => void;
}

export default function ProfileForm({ user, onSuccess, onCancel }: ProfileFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: user.username || '',
      email: user.email || '',
      phone: user.phone || '',
      bio: user.bio || '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.users.updateProfile(data);

      if (response.success && response.data) {
        onSuccess(response.data as User);
        reset(data); // Оновлюємо defaultValues
      } else {
        setError('Помилка оновлення профілю');
      }
    } catch (error: any) {
      console.error('Error updating profile:', error);
      setError(error.message || 'Помилка оновлення профілю');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    reset(); // Повертаємо початкові значення
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
          Ім'я користувача *
        </label>
        <input
          {...register('username')}
          type="text"
          id="username"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
            errors.username ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Введіть ваше ім'я"
        />
        {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email *
        </label>
        <input
          {...register('email')}
          type="email"
          id="email"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
            errors.email ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="your@email.com"
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
          Телефон
        </label>
        <input
          {...register('phone')}
          type="tel"
          id="phone"
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
            errors.phone ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="+380XXXXXXXXX"
        />
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
          Про себе
        </label>
        <textarea
          {...register('bio')}
          id="bio"
          rows={4}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 ${
            errors.bio ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Розкажіть про себе..."
        />
        {errors.bio && <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>}
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading || !isDirty}
          className={`px-6 py-2 rounded-lg transition-colors ${
            loading || !isDirty
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-orange-600 text-white hover:bg-orange-700'
          }`}
        >
          {loading ? 'Збереження...' : 'Зберегти зміни'}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          disabled={loading}
          className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50"
        >
          Скасувати
        </button>
      </div>
    </form>
  );
}
