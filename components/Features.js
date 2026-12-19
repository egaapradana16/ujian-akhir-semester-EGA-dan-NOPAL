function Features() {
  try {
    const items = [
      {
        icon: 'icon-zap',
        title: 'Cepat & Ringan',
        desc: 'Proses generate instan tanpa delay yang mengganggu kenyamanan Anda.',
        color: 'bg-yellow-100 text-yellow-600'
      },
      {
        icon: 'icon-shield-check',
        title: 'Privasi Terjaga',
        desc: 'Semua proses dilakukan di browser Anda. Kami tidak menyimpan data input.',
        color: 'bg-green-100 text-green-600'
      },
      {
        icon: 'icon-palette',
        title: 'Desain Minimalis',
        desc: 'Antarmuka yang bersih membantu Anda fokus pada apa yang penting.',
        color: 'bg-indigo-100 text-indigo-600'
      }
    ];

    return (
      <section id="features" className="py-20" data-name="features" data-file="components/Features.js">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
              <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                <div className={`${item.icon} text-2xl`}></div>
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}