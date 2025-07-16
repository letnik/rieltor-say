'use client';

import { useState } from 'react';
import { AddListingData } from '../../shared/types';

interface Step3Props {
  data: Partial<AddListingData>;
  onUpdate: (data: Partial<AddListingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const REGIONS = [
  { value: 'lviv', label: 'Львівська область' },
  { value: 'kyiv', label: 'Київська область' },
  { value: 'kharkiv', label: 'Харківська область' },
  { value: 'odesa', label: 'Одеська область' },
  { value: 'dnipro', label: 'Дніпропетровська область' },
];

const CITIES = {
  lviv: ['Львів', 'Дрогобич', 'Червоноград', 'Стрий', 'Самбір'],
  kyiv: ['Київ', 'Біла Церква', 'Бровари', 'Ірпінь', 'Васильків'],
  kharkiv: ['Харків', 'Лозова', 'Ізюм', 'Куп\'янськ', 'Первомайський'],
  odesa: ['Одеса', 'Чорноморськ', 'Южне', 'Котовськ', 'Білгород-Дністровський'],
  dnipro: ['Дніпро', 'Кривий Ріг', 'Кам\'янське', 'Нікополь', 'Павлоград'],
};

const DISTRICTS = {
  'Львів': ['Галицький', 'Залізничний', 'Личаківський', 'Сихівський', 'Шевченківський', 'Франківський'],
  'Київ': ['Голосіївський', 'Дарницький', 'Деснянський', 'Дніпровський', 'Оболонський', 'Печерський', 'Подільський', 'Святошинський', 'Солом\'янський', 'Шевченківський'],
  'Харків': ['Київський', 'Московський', 'Новобаварський', 'Основ\'янський', 'Салтівський', 'Слобідський', 'Холодногірський', 'Червонозаводський', 'Шевченківський'],
  'Одеса': ['Київський', 'Малиновський', 'Приморський', 'Суворовський'],
  'Дніпро': ['Амур-Нижньодніпровський', 'Індустріальний', 'Новокодацький', 'Самарський', 'Соборний', 'Центральний', 'Чечелівський', 'Шевченківський'],
};

const CURRENCIES = [
  { value: 'UAH', label: 'грн', symbol: '₴' },
  { value: 'USD', label: 'дол', symbol: '$' },
  { value: 'EUR', label: 'євро', symbol: '€' },
];

export default function Step3Location({ data, onUpdate, onNext, onPrev }: Step3Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const updateField = (field: keyof AddListingData, value: any) => {
    onUpdate({ [field]: value });
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!data.address?.trim()) newErrors.address = 'Вкажіть адресу';
    if (!data.city?.trim()) newErrors.city = 'Виберіть місто';
    if (!data.district?.trim()) newErrors.district = 'Виберіть район';
    if (!data.description?.trim()) newErrors.description = 'Додайте опис';
    if (!data.price || data.price <= 0) newErrors.price = 'Вкажіть ціну';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleRegionChange = (region: string) => {
    setSelectedRegion(region);
    updateField('region', region);
    updateField('city', '');
    updateField('district', '');
    setSelectedCity('');
  };

  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    updateField('city', city);
    updateField('district', '');
    // Можна додати автоматичне встановлення координат для міста
    if (city === 'Львів') {
      updateField('coordinates', { lat: 49.8397, lng: 24.0297 });
    } else if (city === 'Київ') {
      updateField('coordinates', { lat: 50.4501, lng: 30.5234 });
    }
  };

  const availableCities = selectedRegion ? CITIES[selectedRegion as keyof typeof CITIES] || [] : [];
  const availableDistricts = selectedCity ? DISTRICTS[selectedCity as keyof typeof DISTRICTS] || [] : [];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Розташування та ціна
        </h2>
        <p className="text-gray-600">
          Вкажіть адресу та ціну вашого об'єкта
        </p>
      </div>

      <div className="space-y-8">
        {/* Регіон та місто */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Область *
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => handleRegionChange(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="">Виберіть область</option>
              {REGIONS.map((region) => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Місто *
            </label>
            <select
              value={data.city || ''}
              onChange={(e) => handleCityChange(e.target.value)}
              disabled={!selectedRegion}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <option value="">Виберіть місто</option>
              {availableCities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.city && <p className="text-red-500 text-sm mt-2">{errors.city}</p>}
          </div>
        </div>

        {/* Район та адреса */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Район *
            </label>
            <select
              value={data.district || ''}
              onChange={(e) => updateField('district', e.target.value)}
              disabled={!selectedCity}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              <option value="">Виберіть район</option>
              {availableDistricts.map((district) => (
                <option key={district} value={district}>
                  {district}
                </option>
              ))}
            </select>
            {errors.district && <p className="text-red-500 text-sm mt-2">{errors.district}</p>}
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Адреса *
            </label>
            <input
              type="text"
              value={data.address || ''}
              onChange={(e) => updateField('address', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="вул. Шевченка, 15"
            />
            {errors.address && <p className="text-red-500 text-sm mt-2">{errors.address}</p>}
          </div>
        </div>

        {/* Карта (заглушка) */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Розташування на карті
          </label>
          <div className="w-full h-64 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">🗺️</div>
              <p>Інтерактивна карта буде тут</p>
              <p className="text-sm mt-1">Координати: {data.coordinates?.lat?.toFixed(4)}, {data.coordinates?.lng?.toFixed(4)}</p>
            </div>
          </div>
        </div>

        {/* Опис */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Опис об'єкта *
          </label>
          <textarea
            value={data.description || ''}
            onChange={(e) => updateField('description', e.target.value)}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
            placeholder="Детально опишіть ваш об'єкт: переваги розташування, стан, особливості..."
          />
          {errors.description && <p className="text-red-500 text-sm mt-2">{errors.description}</p>}
          <p className="text-sm text-gray-500 mt-2">
            Мінімум 50 символів. Поточно: {data.description?.length || 0}
          </p>
        </div>

        {/* Ціна */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Ціна та умови</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Ціна * 
              </label>
              <div className="flex">
                <input
                  type="number"
                  min="1"
                  value={data.price || ''}
                  onChange={(e) => updateField('price', parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  placeholder="15000"
                />
                <select
                  value={data.currency || 'UAH'}
                  onChange={(e) => updateField('currency', e.target.value)}
                  className="px-4 py-3 border border-l-0 border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent bg-white"
                >
                  {CURRENCIES.map((currency) => (
                    <option key={currency.value} value={currency.value}>
                      {currency.symbol} {currency.label}
                    </option>
                  ))}
                </select>
              </div>
              {errors.price && <p className="text-red-500 text-sm mt-2">{errors.price}</p>}
              {data.category === 'rent' && (
                <p className="text-sm text-gray-500 mt-2">За місяць</p>
              )}
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Комісія (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={data.commission || ''}
                onChange={(e) => updateField('commission', parseFloat(e.target.value) || undefined)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                placeholder="10"
              />
              <p className="text-sm text-gray-500 mt-2">Не обов'язково</p>
            </div>
          </div>

          {data.category === 'rent' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Застава
                </label>
                <input
                  type="number"
                  min="0"
                  value={data.deposit || ''}
                  onChange={(e) => updateField('deposit', parseFloat(e.target.value) || undefined)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  placeholder="15000"
                />
              </div>

              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Комунальні послуги
                </label>
                <input
                  type="number"
                  min="0"
                  value={data.utilitiesCost || ''}
                  onChange={(e) => updateField('utilitiesCost', parseFloat(e.target.value) || undefined)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  placeholder="3000"
                />
              </div>
            </div>
          )}

          <div className="mt-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={data.priceNegotiable || false}
                onChange={(e) => updateField('priceNegotiable', e.target.checked)}
                className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 rounded focus:ring-brand-500 focus:ring-2"
              />
              <span className="ml-3 text-gray-900">Ціна договірна</span>
            </label>
          </div>
        </div>

        {/* Кнопки навігації */}
        <div className="flex justify-between pt-6 border-t border-gray-200 bg-white sticky bottom-0 z-10">
          <button
            onClick={onPrev}
            className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-md"
          >
            <span>←</span> Назад
          </button>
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