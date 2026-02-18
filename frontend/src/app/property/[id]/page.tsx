'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Property } from '../../../shared/types';

// Dynamic imports для компонентів, що використовують browser APIs
const PhotoGallery = dynamic(() => import('../../../entities/PhotoGallery'), { ssr: false });
const PropertyCharacteristics = dynamic(() => import('../../../entities/PropertyCharacteristics'), {
  ssr: false,
});
const LocationMap = dynamic(() => import('../../../entities/LocationMap'), { ssr: false });
const ContactButtons = dynamic(() => import('../../../entities/ContactButtons'), { ssr: false });
const SimilarProperties = dynamic(() => import('../../../entities/SimilarProperties'), {
  ssr: false,
});
const RealtorInfo = dynamic(() => import('../../../entities/RealtorInfo'), { ssr: false });

// API call function
async function fetchListing(id: string) {
  try {
    const response = await fetch(`/api/listings/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

export default function PropertyPage() {
  const params = useParams();
  const propertyId = params?.id as string;
  console.log('PropertyPage mounted', propertyId);
  const [loading, setLoading] = useState(true);
  const [apiData, setApiData] = useState<any>(null);
  const [useApi, setUseApi] = useState(true); // Використовуємо API за замовчуванням
  const [activeTab, setActiveTab] = useState('photos'); // 'photos' or 'map'

  // Mock data в форматі Property type
  const mockData: Property = {
    id: propertyId,
    title: 'Сучасний будинок з садом',
    description:
      "Сучасний будинок з садом та гаражем у тихому районі. Ідеальне місце для сім'ї з дітьми.",
    category: 'житлова',
    dealType: 'sale',
    type: 'будинок',
    pricing: {
      price: 250000,
      currency: 'USD',
      priceNegotiable: false,
    },
    features: {
      totalArea: 150,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 2,
      floor: 1,
      totalFloors: 2,
      buildingType: 'secondary',
      buildYear: 2020,
      condition: 'good_condition',
      heating: 'gas',
      utilities: ['water', 'electricity', 'gas', 'sewage'],
      hasBalcony: false,
      hasLoggia: false,
      hasElevator: false,
      hasGarage: true,
      parkingType: 'none',
      hasSecurity: true,
      hasIntercom: true,
      hasAlarm: true,
      appliances: ['refrigerator', 'washing_machine'],
      furniture: [],
      petFriendly: true,
      smokingAllowed: false,
      childrenFriendly: true,
    },
    location: {
      address: 'вул. Квіткова, 15, Львів',
      city: 'Львів',
      district: 'Сихівський',
      region: 'Львівська область',
      coordinates: {
        lat: 49.8397,
        lng: 24.0297,
      },
      nearbyTransport: ['bus_stop', 'metro'],
      nearbyInfrastructure: ['school', 'kindergarten', 'supermarket', 'park'],
    },
    media: {
      images: [
        {
          id: '1',
          url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
          alt: 'Фасад будинку',
          order: 1,
        },
        {
          id: '2',
          url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
          alt: 'Вітальня',
          order: 2,
        },
        {
          id: '3',
          url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
          alt: 'Кухня',
          order: 3,
        },
        {
          id: '4',
          url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
          alt: 'Спальня',
          order: 4,
        },
        {
          id: '5',
          url: 'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=400&h=300&fit=crop',
          alt: 'Ванна кімната',
          order: 5,
        },
        {
          id: '6',
          url: 'https://images.unsplash.com/photo-1540518614846-7eded1ee7d44?w=800&h=600&fit=crop',
          thumbnail:
            'https://images.unsplash.com/photo-1540518614846-7eded1ee7d44?w=400&h=300&fit=crop',
          alt: 'Спальня',
          order: 6,
        },
      ],
      videos: [],
    },
    realtor: {
      id: 'realtor-1',
      username: 'ivan_petrenko',
      email: 'realtor@test.com',
      phone: '+380123456789',
      role: 'realtor',
      isVerified: true,
      rating: 4.8,
      reviewsCount: 25,
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
      agencyName: 'Петренко Нерухомість',
      workExperience: 5,
      specializations: ['house', 'apartment'],
    },
    status: 'active',
    isPromoted: false,
    isFeatured: false,
    views: 5,
    contacts: 0,
    favorites: 0,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);

      if (useApi) {
        try {
          console.log('🔄 Завантажуємо з API...');
          const data = (await fetchListing(propertyId)).data;
          console.log('✅ Отримано з API:', data);
          // Transform API data to Property format
          const transformedData: Property = {
            ...mockData,
            id: data.id,
            title: `${data.propertyType === 'HOUSE' ? 'Будинок' : data.propertyType} - ${data.dealType === 'SALE' ? 'Продаж' : data.dealType}`,
            description: data.description,
            category: 'житлова',
            dealType: data.dealType === 'SALE' ? 'sale' : 'rent',
            type: data.propertyType?.toLowerCase() || 'house',
            pricing: {
              ...mockData.pricing,
              ...(typeof data.priceInfo === 'string'
                ? JSON.parse(data.priceInfo)
                : data.priceInfo || {}),
            },
            features: {
              ...mockData.features,
              ...(typeof data.basicInfo === 'string'
                ? JSON.parse(data.basicInfo)
                : data.basicInfo || {}),
            },
            views: data.viewsCount || 0,
            favorites: data.favoritesCount || 0,
            realtor: {
              ...mockData.realtor,
              id: data.realtor?.id || mockData.realtor.id,
              username:
                `${data.realtor?.profile?.firstName || 'Unknown'}_${data.realtor?.profile?.lastName || 'User'}`.toLowerCase(),
              email: data.realtor?.email || mockData.realtor.email,
              agencyName: data.realtor?.profile?.agencyName || mockData.realtor.agencyName,
              rating: data.realtor?.profile?.rating || mockData.realtor.rating,
              workExperience:
                data.realtor?.profile?.experienceYears || mockData.realtor.workExperience,
              isVerified: data.realtor?.profile?.verificationStatus === 'VERIFIED',
            },
            media: {
              images:
                data.media?.map((media: any, index: number) => ({
                  id: media.id,
                  url: media.fileUrl,
                  thumbnail: media.fileUrl,
                  alt: media.altText || `Property image ${index + 1}`,
                  order: media.sortOrder || index + 1,
                })) || mockData.media.images,
              videos: [],
            },
          };

          setApiData(transformedData);
        } catch (error) {
          console.error('❌ Помилка API, використовуємо mock дані');
          setApiData(null);
        }
      }

      setTimeout(() => setLoading(false), 500);
    };

    loadData();
  }, [propertyId, useApi]);

  const data = useApi && apiData ? apiData : mockData;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p>Завантажуємо оголошення...</p>
          <p className="text-sm text-gray-500">ID: {propertyId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <div style={{ background: '#ffeeba', color: '#333', padding: 8, marginBottom: 8 }}>
        DEBUG: propertyId = {propertyId}
      </div>
      {/* Header з breadcrumbs та toggle */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <nav className="text-sm text-gray-500 mb-1">
              <span>Головна</span> / <span>Пошук</span> /{' '}
              <span className="text-gray-900">Оголошення</span>
            </nav>
            <h1 className="text-xl font-bold text-gray-900">
              {data.title} • {data.location.address}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Toggle для тестування */}
            <button
              onClick={() => setUseApi(!useApi)}
              className={`px-3 py-1 rounded text-sm ${useApi ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-700'}`}
            >
              {useApi ? 'API' : 'Mock'}
            </button>
            <div className="text-sm text-gray-500">
              👁️ {data.views} • ❤️ {data.favorites}
            </div>
          </div>
        </div>
      </div>

      {/* Main content - Scrollable content left + Tabbed gallery/map right */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left side - Scrollable content */}
        <div className="w-1/2 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            {/* Property Characteristics */}
            <div className="p-6 border-b border-gray-200">
              <PropertyCharacteristics property={data} />
            </div>

            {/* Realtor Info */}
            <div className="p-6 border-b border-gray-200">
              <RealtorInfo realtor={data.realtor} />
            </div>

            {/* Contact Buttons */}
            <div className="p-6 border-b border-gray-200">
              <ContactButtons realtor={data.realtor} property={data} />
            </div>

            {/* Similar Properties */}
            <div className="p-6">
              <SimilarProperties currentProperty={data} />
            </div>
          </div>
        </div>

        {/* Right side - Photo Gallery or Map (full height, no padding) */}
        <div className="w-1/2 flex flex-col border-l border-gray-200">
          {/* Content based on active tab */}
          {activeTab === 'photos' ? (
            <PhotoGallery
              images={data.media.images}
              showTabs={true}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          ) : (
            <div className="h-full relative">
              {/* Tab buttons overlay for map */}
              <div className="absolute top-4 right-4 z-10 flex bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === 'photos'
                      ? 'bg-orange-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Фото ({data.media.images.length})
                </button>
                <button
                  onClick={() => setActiveTab('map')}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === 'map'
                      ? 'bg-orange-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Карта
                </button>
              </div>

              <LocationMap
                coordinates={data.location.coordinates}
                address={data.location.address}
                title={data.title}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
