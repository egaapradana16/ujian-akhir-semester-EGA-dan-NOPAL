function Header() {
  try {
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
      const handleScroll = () => setIsScrolled(window.scrollY > 20);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100 py-3 shadow-sm' : 'bg-transparent py-6'}`}
        data-name="header" 
        data-file="components/Header.js"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-10 h-10 bg-[var(--primary)] rounded-xl flex items-center justify-center shadow-lg shadow-black/10">
              <div className="icon-qr-code text-white text-xl"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight leading-none">QR Aura</span>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">Minimalist</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            <button onClick={() => scrollTo('generator')} className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">Generator</button>
            <button onClick={() => scrollTo('history')} className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">Riwayat</button>
            <button onClick={() => scrollTo('features')} className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">Keunggulan</button>
          </nav>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" className="hidden sm:flex w-10 h-10 items-center justify-center rounded-xl border border-gray-100 hover:bg-gray-50 transition-all">
              <div className="icon-github text-xl"></div>
            </a>
            <button className="btn-primary py-2.5 px-5 text-sm rounded-xl">
              Mulai Buat
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}