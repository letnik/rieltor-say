import { Property } from '../shared/types';

interface PropertyCharacteristicsProps {
  property: Property;
}

export default function PropertyCharacteristics({ property }: PropertyCharacteristicsProps) {
  const { features, pricing } = property;

  const formatHeating = (heating: string) => {
    const heatingTypes = {
      central: 'Центральне',
      individual: 'Індивідуальне',
      gas: 'Газове',
      electric: 'Електричне',
      solid_fuel: 'Твердопаливне'
    };
    return heatingTypes[heating as keyof typeof heatingTypes] || heating;
  };

  const formatCondition = (condition: string) => {
    const conditions = {
      euro_renovation: 'Євроремонт',
      good_condition: 'Хороший стан',
      needs_renovation: 'Потребує ремонту',
      under_construction: 'Будується'
    };
    return conditions[condition as keyof typeof conditions] || condition;
  };

  const formatBuildingType = (type: string) => {
    const types = {
      new_building: 'Новобудова',
      secondary: 'Вторинний ринок',
      private_house: 'Приватний будинок'
    };
    return types[type as keyof typeof types] || type;
  };

  const formatParking = (parkingType: string) => {
    const types = {
      underground: 'Підземний',
      ground: 'Наземний',
      street: 'Вуличний',
      none: 'Відсутній'
    };
    return types[parkingType as keyof typeof types] || parkingType;
  };

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
      <h3 className="text-[20px] font-semibold text-[#222] mb-6">Характеристики</h3>
      
      <div className="space-y-8">
        {/* Основні характеристики */}
        <div>
          <h4 className="text-[16px] font-medium text-[#222] mb-4">Основні параметри</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Загальна площа</span>
              <span className="font-medium text-[#222]">{features.totalArea} м²</span>
            </div>
            
            {features.livingArea && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Житлова площа</span>
                <span className="font-medium text-[#222]">{features.livingArea} м²</span>
              </div>
            )}
            
            {features.kitchenArea && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Площа кухні</span>
                <span className="font-medium text-[#222]">{features.kitchenArea} м²</span>
              </div>
            )}
            
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Кількість кімнат</span>
              <span className="font-medium text-[#222]">{features.rooms}</span>
            </div>
            
            {features.bedrooms && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Спальні</span>
                <span className="font-medium text-[#222]">{features.bedrooms}</span>
              </div>
            )}
            
            {features.bathrooms && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Санвузли</span>
                <span className="font-medium text-[#222]">{features.bathrooms}</span>
              </div>
            )}
            
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Поверх</span>
              <span className="font-medium text-[#222]">{features.floor} з {features.totalFloors}</span>
            </div>
            
            {features.ceilingHeight && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Висота стелі</span>
                <span className="font-medium text-[#222]">{features.ceilingHeight} м</span>
              </div>
            )}
          </div>
        </div>

        {/* Про будівлю */}
        <div>
          <h4 className="text-[16px] font-medium text-[#222] mb-4">Про будівлю</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Тип будівлі</span>
              <span className="font-medium text-[#222]">{formatBuildingType(features.buildingType)}</span>
            </div>
            
            {features.buildYear && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Рік побудови</span>
                <span className="font-medium text-[#222]">{features.buildYear}</span>
              </div>
            )}
            
            {features.wallMaterial && (
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Матеріал стін</span>
                <span className="font-medium text-[#222]">{features.wallMaterial}</span>
              </div>
            )}
            
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Стан</span>
              <span className="font-medium text-[#222]">{formatCondition(features.condition)}</span>
            </div>
          </div>
        </div>

        {/* Комунікації та опалення */}
        <div>
          <h4 className="text-[16px] font-medium text-[#222] mb-4">Комунікації</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
              <span className="text-[#9CA3AF]">Опалення</span>
              <span className="font-medium text-[#222]">{formatHeating(features.heating)}</span>
            </div>
            
            {features.utilities.length > 0 && (
              <div className="md:col-span-2">
                <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                  <span className="text-[#9CA3AF]">Комунікації</span>
                  <span className="font-medium text-[#222]">{features.utilities.join(', ')}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Зручності */}
        <div>
          <h4 className="text-[16px] font-medium text-[#222] mb-4">Зручності</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {features.hasBalcony && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">
                  Балкон {features.balconyType && `(${features.balconyType})`}
                </span>
              </div>
            )}
            
            {features.hasLoggia && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Лоджія</span>
              </div>
            )}
            
            {features.hasElevator && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Ліфт</span>
              </div>
            )}
            
            {features.hasGarage && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Гараж</span>
              </div>
            )}
            
            {features.parkingType !== 'none' && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Паркінг ({formatParking(features.parkingType)})</span>
              </div>
            )}
            
            {features.hasSecurity && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Охорона</span>
              </div>
            )}
            
            {features.hasIntercom && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Домофон</span>
              </div>
            )}
            
            {features.hasAlarm && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Сигналізація</span>
              </div>
            )}
            
            {features.petFriendly && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Можна з тваринами</span>
              </div>
            )}
            
            {features.childrenFriendly && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Підходить для дітей</span>
              </div>
            )}
            
            {!features.smokingAllowed && (
              <div className="flex items-center gap-2 text-[#22C55E]">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span className="text-[14px]">Некурящим</span>
              </div>
            )}
          </div>
        </div>

        {/* Техніка та меблі */}
        {(features.appliances.length > 0 || features.furniture.length > 0) && (
          <div>
            <h4 className="text-[16px] font-medium text-[#222] mb-4">Техніка та меблі</h4>
            <div className="space-y-3">
              {features.appliances.length > 0 && (
                <div>
                  <div className="text-[14px] text-[#9CA3AF] mb-2">Побутова техніка:</div>
                  <div className="flex flex-wrap gap-2">
                    {features.appliances.map((appliance, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-[#F8FAFC] text-[#374151] text-[14px] rounded-full border border-[#E2E8F0]"
                      >
                        {appliance}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {features.furniture.length > 0 && (
                <div>
                  <div className="text-[14px] text-[#9CA3AF] mb-2">Меблі:</div>
                  <div className="flex flex-wrap gap-2">
                    {features.furniture.map((item, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-[#F8FAFC] text-[#374151] text-[14px] rounded-full border border-[#E2E8F0]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Ціна та умови */}
        {property.category === 'rent' && (
          <div>
            <h4 className="text-[16px] font-medium text-[#222] mb-4">Умови оренди</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pricing.deposit && (
                <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                  <span className="text-[#9CA3AF]">Завдаток</span>
                  <span className="font-medium text-[#222]">{pricing.deposit.toLocaleString('uk-UA')} грн</span>
                </div>
              )}
              
              {pricing.utilities && (
                <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                  <span className="text-[#9CA3AF]">Комунальні послуги</span>
                  <span className="font-medium text-[#222]">{pricing.utilities.toLocaleString('uk-UA')} грн/міс</span>
                </div>
              )}
              
              {pricing.commission && (
                <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                  <span className="text-[#9CA3AF]">Комісія агенту</span>
                  <span className="font-medium text-[#222]">{pricing.commission}%</span>
                </div>
              )}
              
              <div className="flex justify-between py-2 border-b border-[#F1F5F9]">
                <span className="text-[#9CA3AF]">Торг</span>
                <span className="font-medium text-[#222]">
                  {pricing.priceNegotiable ? 'Можливий' : 'Неможливий'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 