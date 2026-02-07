export function Brands() {
  const brandCategories = [
    {
      title: 'Металлообработка / станки',
      brands: [
        'Trumpf', 'Haas', 'DMG Mori', 'Mazak', 'Okuma', 'Hermle',
        'Doosan', 'Makino', 'Hurco', 'Fanuc', 'Siemens (CNC)', 'Heidenhain'
      ]
    },
    {
      title: 'Листообработка',
      brands: [
        'Amada', 'Bystronic', 'Salvagnini', 'Prima Power', 'LVD'
      ]
    },
    {
      title: 'Гидравлика и компоненты',
      brands: [
        'Bosch Rexroth', 'Parker', 'Eaton', 'Hydac', 'Festo'
      ]
    },
    {
      title: 'Погрузочная и спецтехника',
      brands: [
        'Bobcat', 'Caterpillar', 'JCB', 'Komatsu', 'Volvo CE'
      ]
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-slate-900 mb-4 text-center">
          Оборудование и бренды, с которыми мы работаем
        </h2>
        
        <p className="text-slate-600 mb-12 max-w-4xl mx-auto text-center leading-relaxed">
          TECHNIXA поставляет запчасти, узлы и комплектующие для широкого спектра промышленного оборудования: 
          от станков с ЧПУ до спецтехники. Мы работаем с металлообрабатывающим, листообрабатывающим, токарным 
          и фрезерным оборудованием, промышленной гидравликой, электроникой и компонентами для погрузочной техники. 
          Подбираем оригинальные запчасти и проверенные аналоги с учётом технической совместимости и сжатых сроков поставки.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {brandCategories.map((category, idx) => (
            <div key={idx}>
              <h3 className="text-xl text-slate-900 mb-4 pb-2 border-b border-slate-200">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.brands.map((brand, brandIdx) => (
                  <li key={brandIdx} className="text-slate-700 flex items-start">
                    <span className="text-slate-400 mr-2">•</span>
                    {brand}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}