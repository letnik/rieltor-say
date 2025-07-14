'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { Property } from '../../../entities';
import PhotoGrid from '../../../entities/PhotoGrid';
import LocationMap from '../../../entities/LocationMap';
import { mockProperties } from '../../../entities/mockProperties';

interface PropertyDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);
  const [activeTab, setActiveTab] = useState('photos');

  useEffect(() => {
    const resolveParams = async () => {
      const resolved = await params;
      setResolvedParams(resolved);
    };
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!resolvedParams) return;

    // Симуляція завантаження з API
    const loadProperty = async () => {
      setLoading(true);
      
      // Імітація запиту до API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const foundProperty = mockProperties.find(p => p.id === resolvedParams.id);
      
      if (!foundProperty) {
        notFound();
        return;
      }
      
      setProperty(foundProperty);
      setLoading(false);
    };

    loadProperty();
  }, [resolvedParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700">Завантаження...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    notFound();
    return null;
  }

  return (
    <div className="flex-1 w-full h-[100vh] flex flex-row overflow-hidden">
      {/* Ліва частина - інформація про об'єкт та ріелторів */}
      <div className="w-1/2 max-w-none flex flex-col overflow-y-auto h-full">
        <div className="p-6 space-y-6">
          {/* Навігаційні хлібні крошки */}
          <nav>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <a href="/" className="hover:text-brand-500 transition-colors">
                Головна
              </a>
              <span>/</span>
              <a href="/search" className="hover:text-brand-500 transition-colors">
                Пошук
              </a>
              <span>/</span>
              <span className="text-gray-900">{property.title}</span>
            </div>
          </nav>

          {/* Основна інформація про об'єкт */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-gray-500 mb-4">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  {property.location.address}, {property.location.district}
                </div>
              </div>
              <button className="text-brand-500 hover:text-brand-600 transition-colors p-2">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path d="M12 21s-6.5-5.2-9-8.7C-1.5 7.2 4.5 2.5 8.5 6.3c1.7 1.6 3.5 1.6 5.1 0C19.5 2.5 25.5 7.2 21 12.3c-2.5 3.5-9 8.7-9 8.7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            
            {/* Ціна */}
            <div className="mb-6">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {property.pricing.price.toLocaleString('uk-UA')} грн
                {property.category === 'rent' && <span className="text-lg text-gray-500">/міс</span>}
              </div>
              {property.pricing.pricePerSqm && (
                <div className="text-gray-500">
                  {property.pricing.pricePerSqm.toLocaleString('uk-UA')} грн/м²
                </div>
              )}
            </div>

            {/* Основні характеристики в рядок */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-gray-900">{property.features.rooms}</div>
                <div className="text-xs text-gray-500">кімнат</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-gray-900">{property.features.totalArea}</div>
                <div className="text-xs text-gray-500">м²</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-gray-900">{property.features.floor}</div>
                <div className="text-xs text-gray-500">поверх</div>
              </div>
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <div className="text-lg font-bold text-gray-900">{property.features.buildYear}</div>
                <div className="text-xs text-gray-500">рік</div>
              </div>
            </div>

            {/* Опис */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Опис</h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                {property.description}
              </p>
            </div>
          </div>

          {/* Компактний блок з ріелтором */}
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ріелтор</h3>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={property.realtor.avatar} 
                alt={property.realtor.username}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">{property.realtor.username}</h4>
                <p className="text-gray-600 text-xs">{property.realtor.agencyName}</p>
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-gray-700">{property.realtor.rating}</span>
                  <span className="text-gray-500">({property.realtor.reviewsCount})</span>
                </div>
              </div>
            </div>
            
            {/* Кнопки контакту */}
            <div className="space-y-2">
              <button className="w-full bg-brand-500 hover:bg-brand-600 text-white py-2.5 rounded-lg font-medium transition-colors text-sm">
                📞 {property.realtor.phone}
              </button>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 py-2.5 rounded-lg font-medium transition-colors text-sm">
                💬 Написати повідомлення
              </button>
            </div>
          </div>

          {/* Детальні характеристики */}
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Характеристики</h3>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Поверх:</span>
                <span className="font-medium">{property.features.floor} з {property.features.totalFloors}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Житлова площа:</span>
                <span className="font-medium">{property.features.livingArea} м²</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Площа кухні:</span>
                <span className="font-medium">{property.features.kitchenArea} м²</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Рік будівництва:</span>
                <span className="font-medium">{property.features.buildYear}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Стан:</span>
                <span className="font-medium">{property.features.condition}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Опалення:</span>
                <span className="font-medium">{property.features.heating}</span>
              </div>
            </div>
          </div>

          {/* Розташування */}
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Розташування</h3>
            <p className="text-gray-600 text-sm">{property.location.address}, {property.location.district}</p>
          </div>

          {/* Схожі оголошення */}
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Схожі оголошення</h3>
            <p className="text-gray-600 text-sm">Схожі оголошення будуть додані пізніше</p>
          </div>
        </div>
      </div>

      {/* Права частина - вкладки з фото та картою */}
      <div className="w-1/2 h-full overflow-hidden bg-gray-900">
        <div className="h-full flex flex-col">
          {/* Навігація вкладок */}
          <div className="flex bg-white border-b flex-shrink-0">
            <button 
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'photos' 
                  ? 'text-brand-500 border-b-2 border-brand-500 bg-white' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50'
              }`}
              onClick={() => setActiveTab('photos')}
            >
              📷 Фото ({property.media.images.length})
            </button>
            <button 
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === 'map' 
                  ? 'text-brand-500 border-b-2 border-brand-500 bg-white' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50'
              }`}
              onClick={() => setActiveTab('map')}
            >
              🗺️ Карта
            </button>
          </div>

          {/* Контент вкладок */}
          <div className="flex-1 overflow-hidden h-full">
            {activeTab === 'photos' ? (
              <PhotoGrid images={property.media.images} />
            ) : (
              <LocationMap 
                coordinates={property.location.coordinates}
                address={property.location.address}
                title={property.title}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 