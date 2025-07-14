import { Property } from './index';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="flex bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)] mb-6 overflow-hidden hover:shadow-lg transition-all duration-200">
      <img
        src={property.media.images[0]?.url}
        alt={property.media.images[0]?.alt || property.title}
        className="w-[180px] h-[140px] object-cover rounded-[20px]"
      />
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-semibold text-[18px] leading-[22px] text-[#222] mb-1">
                {property.title}
              </div>
              <div className="text-[#9CA3AF] text-[14px] leading-[18px] mb-2">
                {property.location.city}, {property.location.district}
              </div>
            </div>
            <button className="text-[#FF6B57] hover:text-[#ff3b1f] transition-colors">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M12 21s-6.5-5.2-9-8.7C-1.5 7.2 4.5 2.5 8.5 6.3c1.7 1.6 3.5 1.6 5.1 0C19.5 2.5 25.5 7.2 21 12.3c-2.5 3.5-9 8.7-9 8.7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="flex gap-6 mt-2 mb-3 text-[15px] text-[#374151]">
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
          <div className="flex gap-4 text-[15px] text-[#374151] mb-2">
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
          <div className="font-bold text-[20px] leading-[24px] text-[#222]">
            {property.pricing.price.toLocaleString('uk-UA')} грн
          </div>
          <div className="flex items-center gap-1 text-[#FF6B57] text-[15px]">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 2v20M12 2l7 7M12 2l-7 7" stroke="#FF6B57" strokeWidth="2"/></svg>
            2,0 км
          </div>
        </div>
      </div>
    </div>
  );
} 