export default function AboutPage() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: 'Верифіковані ріелтори',
      description: 'Всі ріелтори проходять перевірку документів та підтвердження кваліфікації.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      title: 'Точна геолокація',
      description: "Інтерактивні карти з точним розташуванням об'єктів та зручним пошуком.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
      ),
      title: 'Безпека угод',
      description: 'Система рейтингів, відгуків та рекомендацій для безпечного вибору ріелтора.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: 'Швидкий пошук',
      description: 'Розумні фільтри та швидкий пошук за всіма параметрами нерухомості.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Верифікованих ріелторів' },
    { number: '10,000+', label: 'Активних оголошень' },
    { number: '25', label: 'Міст України' },
    { number: '4.8', label: 'Середній рейтинг' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Про Rieltor Says</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Ми створили сучасну платформу для ріелторів, яка об'єднує професіоналів та допомагає
          клієнтам знайти ідеальну нерухомість з найкращим сервісом.
        </p>
      </div>

      {/* Mission */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-8 text-white mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Наша місія</h2>
          <p className="text-lg text-orange-100">
            Зробити ринок нерухомості прозорим, безпечним та ефективним через інновації,
            професіоналізм та довіру між усіма учасниками процесу.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Чому обирають нас</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gray-50 rounded-lg p-8 mb-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Наші досягнення</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Наша команда</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Олексій Петренко',
              role: 'CEO & Засновник',
              experience: '15+ років в нерухомості',
            },
            { name: 'Марія Коваленко', role: 'CTO', experience: 'Експерт з IT-рішень' },
            {
              name: 'Андрій Сидоренко',
              role: 'Head of Operations',
              experience: '10+ років операційного досвіду',
            },
          ].map((member, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-orange-600 font-medium mb-2">{member.role}</p>
              <p className="text-sm text-gray-600">{member.experience}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Готові приєднатися?</h2>
        <p className="text-gray-600 mb-6">
          Станьте частиною спільноти професійних ріелторів вже сьогодні
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
            Зареєструватися як ріелтор
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
            Знайти нерухомість
          </button>
        </div>
      </div>
    </div>
  );
}
