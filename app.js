class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
          <div className="max-w-md w-full glass-card p-8 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="icon-triangle-alert text-3xl"></div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Waduh, ada masalah</h1>
            <p className="text-gray-600 mb-6">Mohon maaf, terjadi kesalahan teknis saat merender aplikasi.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="btn-primary w-full justify-center"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [refreshHistory, setRefreshHistory] = React.useState(0);

  const handleQRGenerated = () => {
    setRefreshHistory(prev => prev + 1);
  };

  try {
    return (
      <div className="min-h-screen flex flex-col" data-name="app" data-file="app.js">
        <Header />
        <main className="flex-grow pt-24 pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 mb-4 bg-indigo-50 text-indigo-600 text-sm font-bold rounded-full">
                Sederhana • Cepat • Estetik
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                Ubah Link Menjadi <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Aura</span>
              </h1>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
                Buat kode QR yang bersih, minimalis, dan dapat dikustomisasi warnanya dalam hitungan detik. Semua riwayat tersimpan aman untuk Anda.
              </p>
            </div>
            
            <section id="generator" className="mb-24">
              <QRGenerator onGenerated={handleQRGenerated} />
            </section>

            <section id="history" className="mb-24">
              <History refreshTrigger={refreshHistory} />
            </section>
            
            <Features />
          </div>
        </main>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);