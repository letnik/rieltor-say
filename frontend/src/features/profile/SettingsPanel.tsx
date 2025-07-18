'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';


// Схема валідації для налаштувань
const settingsSchema = z.object({
  emailNotifications: z.boolean(),
  smsNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  marketingEmails: z.boolean(),
  priceAlerts: z.boolean(),
  newPropertyAlerts: z.boolean(),
  securityAlerts: z.boolean(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

interface SettingsPanelProps {
  className?: string;
}

export default function SettingsPanel({ className = '' }: SettingsPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { isDirty },
    reset,
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      marketingEmails: false,
      priceAlerts: true,
      newPropertyAlerts: true,
      securityAlerts: true,
    },
  });

  const onSubmit = async (data: SettingsFormData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      // Тут буде API виклик для збереження налаштувань
      // const response = await api.users.updateSettings(data);

      // Поки що симулюємо успішне збереження
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess('Налаштування успішно збережено');
      reset(data);
    } catch (error: any) {
      console.error('Error updating settings:', error);
      setError(error.message || 'Помилка збереження налаштувань');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Налаштування</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-600 text-sm">{success}</p>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Сповіщення */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Сповіщення</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Email сповіщення</label>
                <p className="text-xs text-gray-500">Отримувати сповіщення на email</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  {...register('emailNotifications')}
                  type="checkbox"
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">SMS сповіщення</label>
                <p className="text-xs text-gray-500">Отримувати сповіщення на телефон</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input {...register('smsNotifications')} type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Push сповіщення</label>
                <p className="text-xs text-gray-500">Отримувати сповіщення в браузері</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  {...register('pushNotifications')}
                  type="checkbox"
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Типи сповіщень */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Типи сповіщень</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Маркетингові email</label>
                <p className="text-xs text-gray-500">Отримувати рекламні повідомлення</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input {...register('marketingEmails')} type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Сповіщення про зміну цін
                </label>
                <p className="text-xs text-gray-500">
                  Отримувати сповіщення про зміну цін улюблених об'єктів
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input {...register('priceAlerts')} type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Нові об'єкти</label>
                <p className="text-xs text-gray-500">
                  Отримувати сповіщення про нові об'єкти за вашими критеріями
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  {...register('newPropertyAlerts')}
                  type="checkbox"
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Безпека акаунту</label>
                <p className="text-xs text-gray-500">
                  Отримувати сповіщення про підозрілу активність
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input {...register('securityAlerts')} type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Кнопки */}
        <div className="flex gap-4 pt-6">
          <button
            type="submit"
            disabled={loading || !isDirty}
            className={`px-6 py-2 rounded-lg transition-colors ${
              loading || !isDirty
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
          >
            {loading ? 'Збереження...' : 'Зберегти налаштування'}
          </button>
          <button
            type="button"
            onClick={() => reset()}
            disabled={loading}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors disabled:opacity-50"
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
}
