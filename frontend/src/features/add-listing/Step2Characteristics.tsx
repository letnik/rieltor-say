'use client';

import { useState } from 'react';
import { AddListingData, HeatingType, PropertyCondition, ParkingType } from '../../shared/types';

interface Step2Props {
  data: Partial<AddListingData>;
  onUpdate: (data: Partial<AddListingData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const WALL_MATERIALS = [
  { value: 'brick', label: 'Цегла' },
  { value: 'panel', label: 'Панель' },
  { value: 'monolith', label: 'Моноліт' },
  { value: 'block', label: 'Блок' },
  { value: 'wood', label: 'Дерево' },
];

const HEATING_TYPES: { value: HeatingType; label: string }[] = [
  { value: 'central', label: 'Центральне' },
  { value: 'individual', label: 'Індивідуальне' },
  { value: 'gas', label: 'Газове' },
  { value: 'electric', label: 'Електричне' },
  { value: 'solid_fuel', label: 'Твердопаливне' },
];

const BALCONY_TYPES = [
  { value: 'balcony', label: 'Балкон' },
  { value: 'loggia', label: 'Лоджія' },
  { value: 'terrace', label: 'Тераса' },
  { value: 'none', label: 'Немає' },
];

const CONDITIONS: { value: PropertyCondition; label: string }[] = [
  { value: 'euro_renovation', label: 'Євроремонт' },
  { value: 'good_condition', label: 'Хороший стан' },
  { value: 'needs_renovation', label: 'Потребує ремонту' },
  { value: 'under_construction', label: 'Під будівництвом' },
];

const BATHROOM_TYPES = [
  { value: 'combined', label: 'Суміщений' },
  { value: 'separate', label: 'Роздільний' },
  { value: 'multiple', label: 'Кілька санвузлів' },
];

const PARKING_TYPES: { value: ParkingType; label: string }[] = [
  { value: 'underground', label: 'Підземний паркінг' },
  { value: 'ground', label: 'Наземний паркінг' },
  { value: 'street', label: 'Вуличне паркування' },
  { value: 'none', label: 'Без паркування' },
];

const AMENITIES = [
  { id: 'hasElevator', label: 'Ліфт' },
  { id: 'hasSecurity', label: 'Охорона/консьєрж' },
  { id: 'hasIntercom', label: 'Домофон' },
  { id: 'hasAlarm', label: 'Сигналізація' },
  { id: 'petFriendly', label: 'Можна з тваринами' },
  { id: 'smokingAllowed', label: 'Можна палити' },
  { id: 'childrenFriendly', label: 'Підходить для дітей' },
];

const UTILITIES = [
  { id: 'water', label: 'Водопостачання' },
  { id: 'gas', label: 'Газопостачання' },
  { id: 'electricity', label: 'Електрика' },
  { id: 'sewage', label: 'Каналізація' },
  { id: 'internet', label: 'Інтернет' },
  { id: 'cable_tv', label: 'Кабельне ТБ' },
  { id: 'phone', label: 'Телефон' },
];

const APPLIANCES = [
  { id: 'refrigerator', label: 'Холодильник' },
  { id: 'washing_machine', label: 'Пральна машина' },
  { id: 'dishwasher', label: 'Посудомийна машина' },
  { id: 'microwave', label: 'Мікрохвильовка' },
  { id: 'oven', label: 'Духовка' },
  { id: 'stove', label: 'Плита' },
  { id: 'air_conditioning', label: 'Кондиціонер' },
  { id: 'tv', label: 'Телевізор' },
];

const FURNITURE = [
  { id: 'sofa', label: 'Диван' },
  { id: 'bed', label: 'Ліжко' },
  { id: 'wardrobe', label: 'Шафа' },
  { id: 'table', label: 'Стіл' },
  { id: 'chairs', label: 'Стільці' },
  { id: 'kitchen_set', label: 'Кухонний гарнітур' },
  { id: 'curtains', label: 'Штори' },
];

export default function Step2Characteristics({ data, onUpdate, onNext, onPrev }: Step2Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: keyof AddListingData, value: any) => {
    onUpdate({ [field]: value });
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const updateArrayField = (field: 'utilities' | 'appliances' | 'furniture', itemId: string, checked: boolean) => {
    const currentArray = (data[field] as string[]) || [];
    const newArray = checked 
      ? [...currentArray, itemId]
      : currentArray.filter(id => id !== itemId);
    updateField(field, newArray);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!data.heating) newErrors.heating = 'Виберіть тип опалення';
    if (!data.condition) newErrors.condition = 'Виберіть стан об\'єкта';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Детальні характеристики
        </h2>
        <p className="text-gray-600">
          Вкажіть додаткові характеристики вашого об'єкта
        </p>
      </div>

      <div className="space-y-8">
        {/* Матеріали та будівля */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Матеріал стін
            </label>
            <select
              value={data.wallMaterial || ''}
              onChange={(e) => updateField('wallMaterial', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="">Виберіть матеріал</option>
              {WALL_MATERIALS.map((material) => (
                <option key={material.value} value={material.value}>
                  {material.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Висота стель (м)
            </label>
            <input
              type="number"
              min="2"
              max="6"
              step="0.1"
              value={data.ceilingHeight || ''}
              onChange={(e) => updateField('ceilingHeight', parseFloat(e.target.value) || undefined)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
              placeholder="Наприклад: 2.7"
            />
          </div>
        </div>

        {/* Опалення */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Тип опалення *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {HEATING_TYPES.map((heating) => (
              <div
                key={heating.value}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  data.heating === heating.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => updateField('heating', heating.value)}
              >
                <div className="text-center font-medium text-gray-900">
                  {heating.label}
                </div>
              </div>
            ))}
          </div>
          {errors.heating && <p className="text-red-500 text-sm mt-2">{errors.heating}</p>}
        </div>

        {/* Балкон/Лоджія */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Балкон/Лоджія
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BALCONY_TYPES.map((balcony) => (
              <div
                key={balcony.value}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  data.balconyType === balcony.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => {
                  updateField('balconyType', balcony.value);
                  updateField('hasBalcony', balcony.value !== 'none');
                  updateField('hasLoggia', balcony.value === 'loggia');
                }}
              >
                <div className="text-center font-medium text-gray-900">
                  {balcony.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Стан та ремонт */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Стан об'єкта *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CONDITIONS.map((condition) => (
              <div
                key={condition.value}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  data.condition === condition.value
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => updateField('condition', condition.value)}
              >
                <div className="text-center font-medium text-gray-900">
                  {condition.label}
                </div>
              </div>
            ))}
          </div>
          {errors.condition && <p className="text-red-500 text-sm mt-2">{errors.condition}</p>}
        </div>

        {/* Санвузол та паркування */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Тип санвузла
            </label>
            <select
              value={data.bathroomType || ''}
              onChange={(e) => updateField('bathroomType', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              <option value="">Виберіть тип</option>
              {BATHROOM_TYPES.map((bathroom) => (
                <option key={bathroom.value} value={bathroom.value}>
                  {bathroom.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Паркування
            </label>
            <select
              value={data.parkingType || 'none'}
              onChange={(e) => {
                updateField('parkingType', e.target.value as ParkingType);
                updateField('hasGarage', e.target.value === 'underground' || e.target.value === 'ground');
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              {PARKING_TYPES.map((parking) => (
                <option key={parking.value} value={parking.value}>
                  {parking.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Зручності */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Зручності
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {AMENITIES.map((amenity) => (
              <label
                key={amenity.id}
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={data[amenity.id as keyof AddListingData] as boolean || false}
                  onChange={(e) => updateField(amenity.id as keyof AddListingData, e.target.checked)}
                  className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 rounded focus:ring-brand-500 focus:ring-2"
                />
                <span className="ml-3 text-gray-900">{amenity.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Комунікації */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Комунікації
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {UTILITIES.map((utility) => (
              <label
                key={utility.id}
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={(data.utilities || []).includes(utility.id)}
                  onChange={(e) => updateArrayField('utilities', utility.id, e.target.checked)}
                  className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 rounded focus:ring-brand-500 focus:ring-2"
                />
                <span className="ml-3 text-gray-900">{utility.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Побутова техніка */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Побутова техніка
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {APPLIANCES.map((appliance) => (
              <label
                key={appliance.id}
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={(data.appliances || []).includes(appliance.id)}
                  onChange={(e) => updateArrayField('appliances', appliance.id, e.target.checked)}
                  className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 rounded focus:ring-brand-500 focus:ring-2"
                />
                <span className="ml-3 text-gray-900 text-sm">{appliance.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Меблі */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Меблі
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {FURNITURE.map((item) => (
              <label
                key={item.id}
                className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={(data.furniture || []).includes(item.id)}
                  onChange={(e) => updateArrayField('furniture', item.id, e.target.checked)}
                  className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 rounded focus:ring-brand-500 focus:ring-2"
                />
                <span className="ml-3 text-gray-900">{item.label}</span>
              </label>
            ))}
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