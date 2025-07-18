import { Property } from '../shared/types';
import PropertyCard from './PropertyCard';
import Link from 'next/link';

interface SimilarPropertiesProps {
  currentProperty: Property;
}

export default function SimilarProperties({ currentProperty }: SimilarPropertiesProps) {
  // Mock data для схожих оголошень
  const similarProperties: Property[] = [
    {
      id: '2',
      title: '3-кімнатна квартира біля парку Шевченка',
      description: 'Простора квартира в елітному районі з видом на парк.',
      category: 'rent' as const,
      type: 'apartment' as const,
      rentType: 'long_term' as const,
      location: {
        address: 'вул. Шевченка, 28',
        city: 'Львів',
        district: 'Галицький',
        region: 'Львівська',
        coordinates: { lat: 49.8445, lng: 24.0165 },
      },
      features: {
        totalArea: 85,
        livingArea: 60,
        kitchenArea: 15,
        rooms: 3,
        bedrooms: 2,
        bathrooms: 2,
        floor: 2,
        totalFloors: 4,
        buildingType: 'secondary' as const,
        buildYear: 1910,
        wallMaterial: 'Цегла',
        condition: 'euro_renovation' as const,
        heating: 'central' as const,
        utilities: ['Газ', 'Електрика', 'Вода', 'Каналізація'],
        hasBalcony: true,
        hasLoggia: false,
        hasElevator: false,
        hasGarage: false,
        parkingType: 'street' as const,
        hasSecurity: false,
        hasIntercom: true,
        hasAlarm: false,
        appliances: ['Холодильник', 'Посудомийна машина'],
        furniture: ['Диван', 'Ліжко'],
        petFriendly: false,
        smokingAllowed: false,
        childrenFriendly: true,
      },
      pricing: {
        price: 15000,
        currency: 'UAH' as const,
        pricePerSqm: 176,
        priceNegotiable: false,
      },
      media: {
        images: [
          {
            id: '1',
            url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            thumbnail:
              'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            alt: 'Вітальня',
            order: 1,
          },
        ],
      },
      realtor: {
        id: 'realtor-2',
        username: 'mikhail_expert',
        email: 'mikhail@realestate.ua',
        role: 'verified_realtor' as const,
        isVerified: true,
        rating: 4.6,
        reviewsCount: 89,
        specializations: ['apartment' as const, 'house' as const],
        createdAt: '2023-02-20T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
      },
      status: 'active' as const,
      isPromoted: false,
      isFeatured: false,
      views: 867,
      contacts: 45,
      favorites: 23,
      createdAt: '2024-01-08T15:30:00Z',
      updatedAt: '2024-01-14T09:15:00Z',
    },
    {
      id: '3',
      title: '2-кімнатна в новобудові з паркінгом',
      description: 'Сучасна квартира в новобудові з усіма зручностями.',
      category: 'rent' as const,
      type: 'apartment' as const,
      rentType: 'long_term' as const,
      location: {
        address: 'вул. Богдана Хмельницького, 12',
        city: 'Львів',
        district: 'Франківський',
        region: 'Львівська',
        coordinates: { lat: 49.8321, lng: 24.0156 },
      },
      features: {
        totalArea: 68,
        livingArea: 48,
        kitchenArea: 14,
        rooms: 2,
        bedrooms: 1,
        bathrooms: 1,
        floor: 7,
        totalFloors: 12,
        buildingType: 'new_building' as const,
        buildYear: 2022,
        wallMaterial: 'Моноліт',
        condition: 'euro_renovation' as const,
        heating: 'individual' as const,
        utilities: ['Газ', 'Електрика', 'Вода', 'Каналізація', 'Інтернет'],
        hasBalcony: true,
        hasLoggia: false,
        hasElevator: true,
        hasGarage: true,
        parkingType: 'underground' as const,
        hasSecurity: true,
        hasIntercom: true,
        hasAlarm: true,
        appliances: ['Холодильник', 'Пральна машина', 'Кондиціонер'],
        furniture: ['Диван', 'Ліжко', 'Шафа'],
        petFriendly: true,
        smokingAllowed: false,
        childrenFriendly: true,
      },
      pricing: {
        price: 14000,
        currency: 'UAH' as const,
        pricePerSqm: 206,
        priceNegotiable: true,
      },
      media: {
        images: [
          {
            id: '1',
            url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            thumbnail:
              'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            alt: 'Вітальня',
            order: 1,
          },
        ],
      },
      realtor: {
        id: 'realtor-3',
        username: 'olena_newbuildings',
        email: 'olena@realestate.ua',
        role: 'realtor' as const,
        isVerified: false,
        rating: 4.2,
        reviewsCount: 34,
        specializations: ['apartment' as const],
        createdAt: '2023-06-10T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
      },
      status: 'active' as const,
      isPromoted: true,
      isFeatured: false,
      views: 542,
      contacts: 28,
      favorites: 19,
      createdAt: '2024-01-12T11:45:00Z',
      updatedAt: '2024-01-15T16:20:00Z',
    },
    {
      id: '4',
      title: '1-кімнатна студія в центрі',
      description: 'Компактна студія для молодої пари або студента.',
      category: 'rent' as const,
      type: 'apartment' as const,
      rentType: 'long_term' as const,
      location: {
        address: 'пл. Ринок, 8',
        city: 'Львів',
        district: 'Галицький',
        region: 'Львівська',
        coordinates: { lat: 49.8413, lng: 24.0319 },
      },
      features: {
        totalArea: 38,
        livingArea: 28,
        kitchenArea: 8,
        rooms: 1,
        bedrooms: 1,
        bathrooms: 1,
        floor: 4,
        totalFloors: 5,
        buildingType: 'secondary' as const,
        buildYear: 1880,
        wallMaterial: 'Цегла',
        condition: 'good_condition' as const,
        heating: 'central' as const,
        utilities: ['Газ', 'Електрика', 'Вода', 'Каналізація'],
        hasBalcony: false,
        hasLoggia: false,
        hasElevator: false,
        hasGarage: false,
        parkingType: 'street' as const,
        hasSecurity: false,
        hasIntercom: false,
        hasAlarm: false,
        appliances: ['Холодильник', 'Мікрохвильовка'],
        furniture: ['Ліжко', 'Стіл'],
        petFriendly: false,
        smokingAllowed: false,
        childrenFriendly: false,
      },
      pricing: {
        price: 8500,
        currency: 'UAH' as const,
        pricePerSqm: 224,
        priceNegotiable: true,
      },
      media: {
        images: [
          {
            id: '1',
            url: 'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            thumbnail:
              'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            alt: 'Студія',
            order: 1,
          },
        ],
      },
      realtor: {
        id: 'realtor-4',
        username: 'ivan_center_expert',
        email: 'ivan@realestate.ua',
        role: 'verified_realtor' as const,
        isVerified: true,
        rating: 4.9,
        reviewsCount: 156,
        specializations: ['apartment' as const, 'room' as const],
        createdAt: '2022-11-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
      },
      status: 'active' as const,
      isPromoted: false,
      isFeatured: true,
      views: 1876,
      contacts: 112,
      favorites: 67,
      createdAt: '2024-01-05T08:20:00Z',
      updatedAt: '2024-01-13T14:35:00Z',
    },
    {
      id: '5',
      title: '2-кімнатна квартира в спальному районі',
      description: 'Затишна квартира в тихому районі з добрим транспортним сполученням.',
      category: 'rent' as const,
      type: 'apartment' as const,
      rentType: 'long_term' as const,
      location: {
        address: 'вул. Наукова, 45',
        city: 'Львів',
        district: 'Сихівський',
        region: 'Львівська',
        coordinates: { lat: 49.8156, lng: 23.9856 },
      },
      features: {
        totalArea: 58,
        livingArea: 42,
        kitchenArea: 10,
        rooms: 2,
        bedrooms: 1,
        bathrooms: 1,
        floor: 6,
        totalFloors: 9,
        buildingType: 'secondary' as const,
        buildYear: 1985,
        wallMaterial: 'Панель',
        condition: 'good_condition' as const,
        heating: 'central' as const,
        utilities: ['Газ', 'Електрика', 'Вода', 'Каналізація'],
        hasBalcony: true,
        hasLoggia: true,
        hasElevator: true,
        hasGarage: false,
        parkingType: 'street' as const,
        hasSecurity: false,
        hasIntercom: true,
        hasAlarm: false,
        appliances: ['Холодильник', 'Пральна машина'],
        furniture: ['Диван', 'Ліжко', 'Шафа'],
        petFriendly: true,
        smokingAllowed: false,
        childrenFriendly: true,
      },
      pricing: {
        price: 9500,
        currency: 'UAH' as const,
        pricePerSqm: 164,
        priceNegotiable: false,
      },
      media: {
        images: [
          {
            id: '1',
            url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            thumbnail:
              'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
            alt: 'Вітальня',
            order: 1,
          },
        ],
      },
      realtor: {
        id: 'realtor-5',
        username: 'maria_sykhiv',
        email: 'maria@realestate.ua',
        role: 'realtor' as const,
        isVerified: false,
        rating: 4.1,
        reviewsCount: 22,
        specializations: ['apartment' as const],
        createdAt: '2023-09-20T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
      },
      status: 'active' as const,
      isPromoted: false,
      isFeatured: false,
      views: 398,
      contacts: 21,
      favorites: 12,
      createdAt: '2024-01-11T13:50:00Z',
      updatedAt: '2024-01-14T17:25:00Z',
    },
  ];

  // Фільтруємо схожі оголошення (той же тип, категорія, приблизно така ж ціна)
  const filteredSimilarProperties = similarProperties
    .filter((property) => {
      return (
        property.category === currentProperty.category &&
        property.type === currentProperty.type &&
        property.id !== currentProperty.id &&
        Math.abs(property.pricing.price - currentProperty.pricing.price) <=
          currentProperty.pricing.price * 0.5
      );
    })
    .slice(0, 4);

  if (filteredSimilarProperties.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[20px] font-semibold text-[#222]">Схожі оголошення</h3>
        <a
          href="/search"
          className="text-[#FF6B57] hover:text-[#ff3b1f] transition-colors text-[14px] font-medium"
        >
          Дивитися всі
        </a>
      </div>

      <div className="space-y-0">
        {filteredSimilarProperties.map((property) => (
          <div key={property.id} className="border-b border-[#F1F5F9] last:border-b-0">
            <div className="py-4 first:pt-0 last:pb-0">
              <Link
                href={`/property/${property.id}`}
                className="block hover:bg-[#F8FAFC] -mx-2 px-2 rounded-[12px] transition-colors"
              >
                <div className="flex gap-4">
                  <img
                    src={property.media.images[0]?.url}
                    alt={property.media.images[0]?.alt || property.title}
                    className="w-24 h-20 object-cover rounded-[12px] flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-[16px] text-[#222] mb-1 line-clamp-1">
                      {property.title}
                    </div>

                    <div className="text-[#9CA3AF] text-[14px] mb-2">
                      {property.location.district}
                    </div>

                    <div className="flex items-center gap-4 text-[13px] text-[#374151] mb-2">
                      <span>{property.features.rooms} кім.</span>
                      <span>{property.features.totalArea} м²</span>
                      <span>
                        {property.features.floor}/{property.features.totalFloors} п
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="font-bold text-[18px] text-[#222]">
                        {property.pricing.price.toLocaleString('uk-UA')} грн
                        {property.category === 'rent' && (
                          <span className="text-[14px] text-[#9CA3AF]">/міс</span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {property.realtor.isVerified && (
                          <div className="w-4 h-4 bg-[#22C55E] rounded-full flex items-center justify-center">
                            <svg width="10" height="10" fill="white" viewBox="0 0 24 24">
                              <path d="M9 12l2 2 4-4" />
                            </svg>
                          </div>
                        )}
                        {property.isPromoted && (
                          <div className="text-[#FF6B57] text-[12px] font-medium">ТОП</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка переходу до всіх результатів */}
      <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
        <a
          href={`/search?category=${currentProperty.category}&type=${currentProperty.type}&priceFrom=${Math.floor(currentProperty.pricing.price * 0.7)}&priceTo=${Math.ceil(currentProperty.pricing.price * 1.3)}&district=${currentProperty.location.district}`}
          className="w-full h-[48px] bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#374151] rounded-[16px] flex items-center justify-center gap-2 transition-colors font-medium text-[16px] border border-[#E2E8F0]"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Знайти більше схожих оголошень
        </a>
      </div>
    </div>
  );
}
