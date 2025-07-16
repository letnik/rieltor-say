'use client';

import { useState } from 'react';
import { AddListingData, PropertyType, RentType, BuildingType } from '../../shared/types';

interface Step1Props {
  data: Partial<AddListingData>;
  onUpdate: (data: Partial<AddListingData>) => void;
  onNext: () => void;
}

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'apartment', label: 'Квартира' },
  { value: 'house', label: 'Будинок' },
  { value: 'room', label: 'Частина будинку / Кімната' },
];

const RENT_TYPES: { value: RentType; label: string; description: string }[] = [
  { value: 'long_term', label: 'Довготривала', description: 'від 6 місяців' },
  { value: 'short_term', label: 'Короткотривала', description: '1-6 місяців' },
  { value: 'daily', label: 'Подобова', description: 'посуточно' },
];

const BUILDING_TYPES: { value: BuildingType; label: string }[] = [
  { value: 'new_building', label: 'Новобудова' },
  { value: 'secondary', label: 'Вторинне житло' },
  { value: 'private_house', label: 'Приватний будинок' },
];

export default function Step1BasicInfo({ data, onUpdate, onNext }: Step1Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: keyof AddListingData, value: any) => {
    onUpdate({ [field]: value });
    // Видаляємо помилку при зміні поля
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!data.type) newErrors.type = 'Виберіть тип об\'єкта';
    if (!data.rooms || data.rooms < 1) newErrors.rooms = 'Вкажіть кількість кімнат';
    if (!data.totalArea || data.totalArea < 1) newErrors.totalArea = 'Вкажіть загальну площу';
    if (!data.floor || data.floor < 1) newErrors.floor = 'Вкажіть поверх';
    if (!data.totalFloors || data.totalFloors < data.floor!) newErrors.totalFloors = 'Загальна кількість поверхів має бути більшою за поверх';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Базова інформація
        </h2>
        <p className="text-gray-600">
          Виберіть тип нерухомості та вкажіть основні характеристики
        </p>
      </div>

      <div className="space-y-8">
        {/* Категорія оренди */}
        {data.category === 'rent' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Тип оренди
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RENT_TYPES.map((rentType) => (
                <div
                  key={rentType.value}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    data.rentType === rentType.value
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => updateField('rentType', rentType.value)}
                >
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{rentType.label}</div>
                    <div className="text-sm text-gray-500 mt-1">{rentType.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Тип об'єкта */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Тип об'єкта *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROPERTY_TYPES.map((propertyType) => (
              <div
                key={propertyType.value}
                className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  data.type === propertyType.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => updateField('type', propertyType.value)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">
                    {propertyType.value === 'apartment' && '🏠'}
                    {propertyType.value === 'house' && '🏡'}
                    {propertyType.value === 'room' && '🚪'}
                  </div>
                  <div className="font-semibold text-gray-900">{propertyType.label}</div>
                </div>
              </div>
            ))}
          </div>
          {errors.type && <p className="text-red-500 text-sm mt-2">{errors.type}</p>}
        </div>

        {/* Тип будівлі */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Тип будівлі
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BUILDING_TYPES.map((buildingType) => (
              <div
                key={buildingType.value}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  data.buildingType === buildingType.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => updateField('buildingType', buildingType.value)}
              >
                <div className="text-center font-medium text-gray-900">
                  {buildingType.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Кімнати та поверхи */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Кількість кімнат *
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={data.rooms || ''}
              onChange={(e) => updateField('rooms', parseInt(e.target.value) || 0)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="Наприклад: 2"
            />
            {errors.rooms && <p className="text-red-500 text-sm mt-2">{errors.rooms}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Поверх *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                min="1"
                max="100"
                value={data.floor || ''}
                onChange={(e) => updateField('floor', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Поверх"
              />
              <input
                type="number"
                min="1"
                max="100"
                value={data.totalFloors || ''}
                onChange={(e) => updateField('totalFloors', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="Всього"
              />
            </div>
            {errors.floor && <p className="text-red-500 text-sm mt-2">{errors.floor}</p>}
            {errors.totalFloors && <p className="text-red-500 text-sm mt-2">{errors.totalFloors}</p>}
          </div>
        </div>

        {/* Площі */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Загальна площа (м²) *
            </label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={data.totalArea || ''}
              onChange={(e) => updateField('totalArea', parseFloat(e.target.value) || 0)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="Наприклад: 65"
            />
            {errors.totalArea && <p className="text-red-500 text-sm mt-2">{errors.totalArea}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Житлова площа (м²)
            </label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={data.livingArea || ''}
              onChange={(e) => updateField('livingArea', parseFloat(e.target.value) || undefined)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="Наприклад: 45"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Площа кухні (м²)
            </label>
            <input
              type="number"
              min="1"
              step="0.1"
              value={data.kitchenArea || ''}
              onChange={(e) => updateField('kitchenArea', parseFloat(e.target.value) || undefined)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="Наприклад: 12"
            />
          </div>
        </div>

        {/* Кнопка Далі */}
        <div className="flex justify-end pt-6 border-t border-gray-200 bg-white sticky bottom-0 z-10">
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-md"
          >
            Далі <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
} 