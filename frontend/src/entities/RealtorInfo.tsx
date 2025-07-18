import { Realtor } from '../shared/types';

interface RealtorInfoProps {
  realtor: Realtor;
}

export default function RealtorInfo({ realtor }: RealtorInfoProps) {
  const formatWorkingHours = () => {
    if (!realtor.workingHours) return null;

    const daysUkr = {
      Понеділок: 'Пн',
      Вівторок: 'Вт',
      Середа: 'Ср',
      Четвер: 'Чт',
      "П'ятниця": 'Пт',
      Субота: 'Сб',
      Неділя: 'Нд',
    };

    const shortDays = realtor.workingHours.days
      .map((day) => daysUkr[day as keyof typeof daysUkr] || day)
      .join(', ');

    return `${shortDays} ${realtor.workingHours.start}-${realtor.workingHours.end}`;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} width="16" height="16" fill="#FFD700" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>,
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" width="16" height="16" viewBox="0 0 24 24">
          <defs>
            <linearGradient id="half-fill">
              <stop offset="50%" stopColor="#FFD700" />
              <stop offset="50%" stopColor="#E5E7EB" />
            </linearGradient>
          </defs>
          <path
            fill="url(#half-fill)"
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          />
        </svg>,
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} width="16" height="16" fill="#E5E7EB" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>,
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] sticky top-4">
      {/* Заголовок */}
      <h3 className="text-[20px] font-semibold text-[#222] mb-6">Ріелтор</h3>

      {/* Інформація про ріелтора */}
      <div className="flex items-start gap-4 mb-6">
        <div className="relative">
          <img
            src={
              realtor.avatar ||
              'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
            }
            alt={realtor.username}
            className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
          />
          {realtor.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#22C55E] rounded-full flex items-center justify-center">
              <svg width="14" height="14" fill="white" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="font-semibold text-[16px] text-[#222] mb-1">{realtor.username}</div>
          <div className="text-[14px] text-[#9CA3AF] mb-2">{realtor.agencyName}</div>

          {/* Рейтинг */}
          {realtor.rating && (
            <div className="flex items-center gap-2 mb-1">
              <div className="flex items-center gap-1">{renderStars(realtor.rating)}</div>
              <span className="text-[14px] font-medium text-[#222]">
                {realtor.rating.toFixed(1)}
              </span>
              <span className="text-[12px] text-[#9CA3AF]">({realtor.reviewsCount} відгуків)</span>
            </div>
          )}

          {realtor.isVerified && (
            <div className="flex items-center gap-1">
              <svg width="14" height="14" fill="#22C55E" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[12px] text-[#22C55E] font-medium">Верифікований ріелтор</span>
            </div>
          )}
        </div>
      </div>

      {/* Детальна інформація */}
      <div className="space-y-4 mb-6">
        {realtor.workExperience && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F8FAFC] rounded-full flex items-center justify-center">
              <svg width="16" height="16" fill="#9CA3AF" viewBox="0 0 24 24">
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-[14px] text-[#9CA3AF]">Досвід роботи</div>
              <div className="text-[14px] font-medium text-[#222]">
                {realtor.workExperience}{' '}
                {realtor.workExperience === 1
                  ? 'рік'
                  : realtor.workExperience < 5
                    ? 'роки'
                    : 'років'}
              </div>
            </div>
          </div>
        )}

        {realtor.licenseNumber && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F8FAFC] rounded-full flex items-center justify-center">
              <svg width="16" height="16" fill="#9CA3AF" viewBox="0 0 24 24">
                <path
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-[14px] text-[#9CA3AF]">Ліцензія</div>
              <div className="text-[14px] font-medium text-[#222]">{realtor.licenseNumber}</div>
            </div>
          </div>
        )}

        {realtor.workingHours && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F8FAFC] rounded-full flex items-center justify-center">
              <svg width="16" height="16" fill="#9CA3AF" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <polyline
                  points="12,6 12,12 16,14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="text-[14px] text-[#9CA3AF]">Робочі години</div>
              <div className="text-[14px] font-medium text-[#222]">{formatWorkingHours()}</div>
            </div>
          </div>
        )}

        {realtor.specializations && realtor.specializations.length > 0 && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-[#F8FAFC] rounded-full flex items-center justify-center mt-1">
              <svg width="16" height="16" fill="#9CA3AF" viewBox="0 0 24 24">
                <path
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M8 21V5a2 2 0 012-2h4a2 2 0 012 2v16"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <div className="text-[14px] text-[#9CA3AF]">Спеціалізація</div>
              <div className="text-[14px] font-medium text-[#222]">
                {realtor.specializations
                  .map((spec) => {
                    const specNames = {
                      apartment: 'Квартири',
                      house: 'Будинки',
                      room: 'Кімнати',
                      commercial: 'Комерція',
                      land: 'Земельні ділянки',
                    };
                    return specNames[spec] || spec;
                  })
                  .join(', ')}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Соціальні мережі */}
      {realtor.socialMedia && (
        <div className="border-t border-[#F1F5F9] pt-4">
          <div className="text-[14px] text-[#9CA3AF] mb-3">Контакти в соцмережах</div>
          <div className="flex gap-2">
            {realtor.socialMedia.telegram && (
              <a
                href={`https://t.me/${realtor.socialMedia.telegram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#0088CC] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                </svg>
              </a>
            )}

            {realtor.socialMedia.viber && (
              <a
                href={`viber://chat?number=${realtor.socialMedia.viber}`}
                className="w-8 h-8 bg-[#665CAC] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2C6.486 2 2 6.486 2 12c0 5.514 4.486 10 10 10s10-4.486 10-10c0-5.514-4.486-10-10-10zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                  <path d="M16.7 13.3c-.4.4-1 .4-1.4 0l-1.6-1.6c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l1.6 1.6c.4.4.4 1 0 1.4z" />
                </svg>
              </a>
            )}

            {realtor.socialMedia.facebook && (
              <a
                href={realtor.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#1877F2] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            )}

            {realtor.socialMedia.instagram && (
              <a
                href={realtor.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
