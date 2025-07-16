export default function NewsPage() {
  const newsItems = [
    {
      id: 1,
      title: 'Зміни в законодавстві про нерухомість 2024',
      excerpt: 'Нові правила оренди та продажу нерухомості, які вступають в силу з наступного місяця.',
      date: '15 грудня 2024',
      category: 'Законодавство'
    },
    {
      id: 2,
      title: 'Тенденції ринку нерухомості в Україні',
      excerpt: 'Аналіз цін та попиту на ринку нерухомості в різних регіонах країни.',
      date: '12 грудня 2024',
      category: 'Аналітика'
    },
    {
      id: 3,
      title: 'Нові можливості на платформі Rieltor Says',
      excerpt: 'Оновлення функціоналу: покращений пошук, нові фільтри та можливості модерації.',
      date: '10 грудня 2024',
      category: 'Платформа'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Новини</h1>
        <p className="text-gray-600">Останні новини ринку нерухомості та платформи</p>
      </div>

      {/* Featured Article */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-8 mb-8 text-white">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium">
            Головна новина
          </span>
        </div>
        <h2 className="text-2xl font-bold mb-4">
          Платформа Rieltor Says офіційно запущена!
        </h2>
        <p className="text-orange-100 mb-6">
          Ми раді представити вам нову ріелторську платформу з унікальними можливостями 
          модерації, об'єднання об'єктів та вибору ріелтора. Приєднуйтесь до спільноти 
          професіональних ріелторів вже сьогодні.
        </p>
        <button className="px-6 py-2 bg-white text-orange-600 rounded-lg font-medium hover:bg-orange-50 transition-colors">
          Дізнатися більше
        </button>
      </div>

      {/* News List */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Останні новини</h2>
        
        {newsItems.map((item) => (
          <article key={item.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-3">
              <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                {item.category}
              </span>
              <span className="text-sm text-gray-500">{item.date}</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-orange-600 cursor-pointer">
              {item.title}
            </h3>
            
            <p className="text-gray-600 mb-4">{item.excerpt}</p>
            
            <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
              Читати далі →
            </button>
          </article>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
          Завантажити більше новин
        </button>
      </div>
    </div>
  );
} 