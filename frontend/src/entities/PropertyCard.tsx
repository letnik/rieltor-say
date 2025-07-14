import { Property } from './index';

interface PropertyCardProps {
  property: Property & { distance?: number };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const formatDistance = (distance?: number) => {
    if (!distance) return '2,0 км'; // Fallback
    if (distance < 1) {
      return `${Math.round(distance * 1000)} м`;
    }
    return `${distance.toFixed(1)} км`;
  };

  return (
    <a 
      href={`/property/${property.id}`}
      className="flex bg-white shadow-lg rounded-2xl mb-6 overflow-hidden hover:shadow-xl transition-all duration-200 block"
    >
      <img
        src={property.media.images[0]?.url}
        alt={property.media.images[0]?.alt || property.title}
        className="w-44 h-36 object-cover rounded-2xl"
      />
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-semibold text-lg text-gray-900 mb-1">
                {property.title}
              </div>
              <div className="text-gray-400 text-sm mb-2">
                {property.location.city}, {property.location.district}
              </div>
            </div>
            <button 
              className="text-brand-500 hover:text-brand-600 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // TODO: додати в улюблені
                console.log('Added to favorites:', property.id);
              }}
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M12 21s-6.5-5.2-9-8.7C-1.5 7.2 4.5 2.5 8.5 6.3c1.7 1.6 3.5 1.6 5.1 0C19.5 2.5 25.5 7.2 21 12.3c-2.5 3.5-9 8.7-9 8.7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="flex gap-6 mt-2 mb-3 text-sm text-gray-700">
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M4 21V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.features.rooms} кім.
            </div>
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/><path d="M3 11h18" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.features.totalArea} м²
            </div>
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M8 21V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.features.floor}/{property.features.totalFloors} п
            </div>
          </div>
          <div className="flex gap-4 text-sm text-gray-700 mb-2">
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M3 12l9-9 9 9" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.type === 'house' ? 'Будинок' : 'Квартира'}
            </div>
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.features.buildingType === 'secondary' ? 'Австрійський' : 'Новобудова'}
            </div>
            <div className="flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/></svg>
              {property.features.wallMaterial || 'Цегла'}
            </div>
          </div>
        </div>
        <div className="flex items-end justify-between mt-2">
          <div className="font-bold text-xl text-gray-900">
            {property.pricing.price.toLocaleString('uk-UA')} грн
          </div>
          <div className="flex items-center gap-1 text-brand-500 text-sm">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 2v20M12 2l7 7M12 2l-7 7" stroke="#FF6B57" strokeWidth="2"/></svg>
            {formatDistance(property.distance)}
          </div>
        </div>
      </div>
    </a>
  );
} 