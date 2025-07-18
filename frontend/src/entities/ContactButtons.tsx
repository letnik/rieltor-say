import { Realtor, Property } from '../shared/types';

interface ContactButtonsProps {
  realtor: Realtor;
  property: Property;
}

export default function ContactButtons({ realtor, property }: ContactButtonsProps) {
  const handlePhoneCall = () => {
    if (realtor.phone) {
      window.location.href = `tel:${realtor.phone}`;
    }
  };

  const handleSendMessage = () => {
    // TODO: Відкрити модальне вікно чату або перейти на сторінку повідомлень
    console.log('Send message to realtor:', realtor.id);
  };

  const handleShowPhone = () => {
    // Показати номер телефону (для аналітики)
    console.log('Phone number shown for property:', property.id);
  };

  const formatPhoneDisplay = (phone: string) => {
    // Форматування номера телефону для відображення
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('380')) {
      return `+380 (${cleaned.slice(3, 5)}) ${cleaned.slice(5, 8)}-${cleaned.slice(8, 10)}-${cleaned.slice(10, 12)}`;
    }
    return phone;
  };

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sticky top-[calc(100vh-200px)]">
      <h3 className="text-[18px] font-semibold text-[#222] mb-4">Зв'язатися з ріелтором</h3>

      <div className="space-y-3">
        {/* Кнопка телефону */}
        {realtor.phone && (
          <button
            onClick={handlePhoneCall}
            onMouseEnter={handleShowPhone}
            className="w-full h-[52px] bg-[#FF6B57] hover:bg-[#ff3b1f] text-white rounded-[16px] flex items-center justify-center gap-3 transition-colors font-medium text-[16px]"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {formatPhoneDisplay(realtor.phone)}
          </button>
        )}

        {/* Кнопка повідомлення */}
        <button
          onClick={handleSendMessage}
          className="w-full h-[52px] bg-white hover:bg-[#F8FAFC] text-[#FF6B57] border-2 border-[#FF6B57] rounded-[16px] flex items-center justify-center gap-3 transition-colors font-medium text-[16px]"
        >
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <path
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Написати повідомлення
        </button>

        {/* Додаткові способи зв'язку */}
        {realtor.socialMedia && (
          <div className="pt-4 border-t border-[#F1F5F9]">
            <div className="text-[14px] text-[#9CA3AF] mb-3">Інші способи зв'язку</div>
            <div className="flex gap-2">
              {realtor.socialMedia.telegram && (
                <a
                  href={`https://t.me/${realtor.socialMedia.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-[44px] bg-[#0088CC] hover:bg-[#0077B3] text-white rounded-[12px] flex items-center justify-center gap-2 transition-colors text-[14px] font-medium"
                >
                  <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                  </svg>
                  Telegram
                </a>
              )}

              {realtor.socialMedia.viber && (
                <a
                  href={`viber://chat?number=${realtor.socialMedia.viber}`}
                  className="flex-1 h-[44px] bg-[#665CAC] hover:bg-[#5A4F9D] text-white rounded-[12px] flex items-center justify-center gap-2 transition-colors text-[14px] font-medium"
                >
                  <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                    <path d="M12 2C6.486 2 2 6.486 2 12c0 5.514 4.486 10 10 10s10-4.486 10-10c0-5.514-4.486-10-10-10zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                    <path d="M16.7 13.3c-.4.4-1 .4-1.4 0l-1.6-1.6c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l1.6 1.6c.4.4.4 1 0 1.4z" />
                  </svg>
                  Viber
                </a>
              )}
            </div>
          </div>
        )}

        {/* Інформація про робочі години */}
        {realtor.workingHours && (
          <div className="pt-4 border-t border-[#F1F5F9]">
            <div className="flex items-center gap-2 text-[#9CA3AF] text-[12px]">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <polyline
                  points="12,6 12,12 16,14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Приймає дзвінки: {realtor.workingHours.start}-{realtor.workingHours.end}
            </div>
          </div>
        )}

        {/* Статистика активності */}
        <div className="pt-4 border-t border-[#F1F5F9]">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-[18px] font-bold text-[#222]">{property.views}</div>
              <div className="text-[12px] text-[#9CA3AF]">переглядів</div>
            </div>
            <div>
              <div className="text-[18px] font-bold text-[#222]">{property.contacts}</div>
              <div className="text-[12px] text-[#9CA3AF]">контактів</div>
            </div>
            <div>
              <div className="text-[18px] font-bold text-[#222]">{property.favorites}</div>
              <div className="text-[12px] text-[#9CA3AF]">збережень</div>
            </div>
          </div>
        </div>
      </div>

      {/* Застереження */}
      <div className="mt-4 p-3 bg-[#FEF3F2] border border-[#FECACA] rounded-[12px]">
        <div className="flex items-start gap-2">
          <svg
            width="16"
            height="16"
            fill="#DC2626"
            viewBox="0 0 24 24"
            className="mt-0.5 flex-shrink-0"
          >
            <path
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="text-[12px] text-[#B91C1C]">
            Будьте обережні з передоплатами. Зустрічайтеся з ріелтором особисто та перевіряйте
            документи.
          </div>
        </div>
      </div>
    </div>
  );
}
