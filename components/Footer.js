function Footer() {
  try {
    return (
      <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <div className="icon-qr-code text-white text-base"></div>
                </div>
                <span className="font-bold text-xl tracking-tight">QR Aura</span>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
                Alat bantu digital untuk membuat kode QR dengan desain minimalis dan estetik. Fokus pada privasi dan kecepatan akses.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  <div className="icon-twitter text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  <div className="icon-instagram text-lg"></div>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  <div className="icon-linkedin text-lg"></div>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Navigasi</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-medium">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Beranda</a></li>
                <li><a href="#generator" className="hover:text-indigo-600 transition-colors">Generator QR</a></li>
                <li><a href="#history" className="hover:text-indigo-600 transition-colors">Riwayat Saya</a></li>
                <li><a href="#features" className="hover:text-indigo-600 transition-colors">Tentang Fitur</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Dukungan</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-medium">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Pusat Bantuan</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Kebijakan Privasi</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Syarat & Ketentuan</a></li>
                <li><a href="mailto:support@qraura.id" className="hover:text-indigo-600 transition-colors">Kontak Kami</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-xs font-medium">
              &copy; 2026 QR Aura. Bangga dibuat di Indonesia.
            </p>
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-xs font-bold text-green-500 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                System Operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}