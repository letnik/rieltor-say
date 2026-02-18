'use client';

import { useState } from 'react';
import { AddListingData, PropertyType, RentType, BuildingType, PropertyCategory } from '../../shared/types';

interface Step1Props {
  data: Partial<AddListingData>;
  onUpdate: (data: Partial<AddListingData>) => void;
  onNext: () => void;
}

// Категорії нерухомості
const PROPERTY_CATEGORIES: { value: string; label: string; description: string }[] = [
  { value: 'житлова', label: 'Житлова', description: 'Нерухомість для проживання' },
  { value: 'комерційна', label: 'Комерційна', description: 'Нерухомість для бізнесу' },
  { value: 'земельні ділянки', label: 'Земельні ділянки', description: 'Ділянки для будівництва' },
];

// Типи нерухомості за категоріями
const PROPERTY_TYPES: Record<string, { value: string; label: string }[]> = {
  'житлова': [
    { value: 'квартира', label: 'Квартира' },
    { value: 'будинок', label: 'Будинок' },
    { value: 'кімната', label: 'Кімната' },
  ],
  'комерційна': [
    { value: 'офіс', label: 'Офіс' },
    { value: 'магазин', label: 'Магазин' },
    { value: 'склад', label: 'Склад' },
  ],
  'земельні ділянки': [
    { value: 'житлова ділянка', label: 'Житлова ділянка' },
    { value: 'комерційна ділянка', label: 'Комерційна ділянка' },
  ],
};

// Типи угод
const DEAL_TYPES: { value: string; label: string; description: string }[] = [
  { value: 'rent', label: 'Оренда', description: 'Довгострокова та короткострокова оренда' },
  { value: 'sale', label: 'Продаж', description: 'Продаж нерухомості' },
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
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const getPropertyTypes = () => {
    if (!data.category) return [];
    return PROPERTY_TYPES[data.category] || [];
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!data.category) newErrors.category = 'Виберіть категорію';
    if (!data.dealType) newErrors.dealType = 'Виберіть тип угоди';
    if (!data.type) newErrors.type = "Виберіть тип об'єкта";
    if (!data.rooms || data.rooms < 1) newErrors.rooms = 'Вкажіть кількість кімнат';
    if (!data.totalArea || data.totalArea < 1) newErrors.totalArea = 'Вкажіть загальну площу';
    if (!data.floor || data.floor < 1) newErrors.floor = 'Вкажіть поверх';
    if (!data.totalFloors || data.totalFloors < data.floor!)
      newErrors.totalFloors = 'Загальна кількість поверхів має бути більшою за поверх';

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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Базова інформація</h2>
        <p className="text-gray-600">Виберіть категорію та тип нерухомості</p>
      </div>

      <div className="space-y-8">
        {/* Категорія нерухомості */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">Категорія нерухомості *</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROPERTY_CATEGORIES.map((category) => (
              <div
                key={category.value}
                className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  data.category === category.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => {
                  updateField('category', category.value);
                  // Скидаємо тип при зміні категорії
                  updateField('type', undefined);
                }}
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">
                    {category.value === 'житлова' && '🏠'}
                    {category.value === 'комерційна' && '🏢'}
                    {category.value === 'земельні ділянки' && '🌱'}
                  </div>
                  <div className="font-semibold text-gray-900">{category.label}</div>
                  <div className="text-sm text-gray-500 mt-1">{category.description}</div>
                </div>
              </div>
            ))}
          </div>
          {errors.category && <p className="text-red-500 text-sm mt-2">{errors.category}</p>}
        </div>

        {/* Тип угоди */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">Тип угоди *</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEAL_TYPES.map((dealType) => (
              <div
                key={dealType.value}
                className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                  data.dealType === dealType.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => updateField('dealType', dealType.value)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">
                    {dealType.value === 'rent' && '🔑'}
                    {dealType.value === 'sale' && '💰'}
                  </div>
                  <div className="font-semibold text-gray-900">{dealType.label}</div>
                  <div className="text-sm text-gray-500 mt-1">{dealType.description}</div>
                </div>
              </div>
            ))}
          </div>
          {errors.dealType && <p className="text-red-500 text-sm mt-2">{errors.dealType}</p>}
        </div>

        {/* Тип оренди (тільки для оренди) */}
        {data.dealType === 'rent' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Тип оренди</label>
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
        {data.category && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Тип об'єкта *</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getPropertyTypes().map((propertyType) => (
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
                      {propertyType.value === 'квартира' && '🏠'}
                      {propertyType.value === 'будинок' && '🏡'}
                      {propertyType.value === 'кімната' && '🚪'}
                      {propertyType.value === 'офіс' && '🏢'}
                      {propertyType.value === 'магазин' && '🛍️'}
                      {propertyType.value === 'склад' && '📦'}
                      {propertyType.value === 'житлова ділянка' && '🌱'}
                      {propertyType.value === 'комерційна ділянка' && '🏗️'}
                    </div>
                    <div className="font-semibold text-gray-900">{propertyType.label}</div>
                  </div>
                </div>
              ))}
            </div>
            {errors.type && <p className="text-red-500 text-sm mt-2">{errors.type}</p>}
          </div>
        )}

        {/* Тип будівлі (тільки для житла) */}
        {data.category === 'житлова' && data.type && data.type !== 'кімната' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Тип будівлі</label>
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
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{buildingType.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Кількість кімнат (тільки для житла) */}
        {data.category === 'житлова' && data.type && data.type !== 'кімната' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Кількість кімнат *</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((room) => (
                <div
                  key={room}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all text-center ${
                    data.rooms === room
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => updateField('rooms', room)}
                >
                  <div className="font-semibold text-gray-900">{room}</div>
                  <div className="text-sm text-gray-500">
                    {room === 1 ? 'кімната' : room < 5 ? 'кімнати' : 'кімнат'}
                  </div>
                </div>
              ))}
            </div>
            {errors.rooms && <p className="text-red-500 text-sm mt-2">{errors.rooms}</p>}
          </div>
        )}

        {/* Площа */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">Загальна площа (м²) *</label>
          <input
            type="number"
            min="1"
            value={data.totalArea || ''}
            onChange={(e) => updateField('totalArea', parseInt(e.target.value) || 0)}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-500 focus:outline-none"
            placeholder="Введіть загальну площу"
          />
          {errors.totalArea && <p className="text-red-500 text-sm mt-2">{errors.totalArea}</p>}
        </div>

        {/* Житлова площа (тільки для житла) */}
        {data.category === 'житлова' && data.type && data.type !== 'кімната' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Житлова площа (м²)</label>
            <input
              type="number"
              min="1"
              value={data.livingArea || ''}
              onChange={(e) => updateField('livingArea', parseInt(e.target.value) || 0)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-500 focus:outline-none"
              placeholder="Введіть житлову площу"
            />
          </div>
        )}

        {/* Площа кухні (тільки для квартир) */}
        {data.category === 'житлова' && data.type === 'квартира' && (
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">Площа кухні (м²)</label>
            <input
              type="number"
              min="1"
              value={data.kitchenArea || ''}
              onChange={(e) => updateField('kitchenArea', parseInt(e.target.value) || 0)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-500 focus:outline-none"
              placeholder="Введіть площу кухні"
            />
          </div>
        )}

        {/* Поверх (тільки для квартир) */}
        {data.category === 'житлова' && data.type === 'квартира' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">Поверх *</label>
              <input
                type="number"
                min="1"
                value={data.floor || ''}
                onChange={(e) => updateField('floor', parseInt(e.target.value) || 0)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-500 focus:outline-none"
                placeholder="Введіть поверх"
              />
              {errors.floor && <p className="text-red-500 text-sm mt-2">{errors.floor}</p>}
            </div>
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">Всього поверхів *</label>
              <input
                type="number"
                min="1"
                value={data.totalFloors || ''}
                onChange={(e) => updateField('totalFloors', parseInt(e.target.value) || 0)}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-brand-500 focus:outline-none"
                placeholder="Введіть кількість поверхів"
              />
              {errors.totalFloors && <p className="text-red-500 text-sm mt-2">{errors.totalFloors}</p>}
            </div>
          </div>
        )}

        {/* Кнопка "Далі" */}
        <div className="flex justify-end pt-8">
          <button
            onClick={handleNext}
            className="px-8 py-4 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors"
          >
            Далі
          </button>
        </div>
      </div>
    </div>
  );
}
