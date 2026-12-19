function QRGenerator({ onGenerated }) {
  try {
    const [inputValue, setInputValue] = React.useState('https://trickle.so');
    const [qrSize, setQrSize] = React.useState(256);
    const [colorDark, setColorDark] = React.useState('#000000');
    const [colorLight, setColorLight] = React.useState('#ffffff');
    const qrContainerRef = React.useRef(null);
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [toast, setToast] = React.useState(null);

    const showToast = (message, type = 'success') => {
      setToast({ message, type });
      setTimeout(() => setToast(null), 3000);
    };

    React.useEffect(() => {
      generateQR(false); // Initial generation without saving
    }, []);

    const generateQR = async (shouldSave = true) => {
      if (!inputValue.trim()) {
        showToast('Mohon masukkan konten atau URL', 'error');
        return;
      }
      
      setIsGenerating(true);
      
      try {
        if (qrContainerRef.current) {
          qrContainerRef.current.innerHTML = '';
          new QRCode(qrContainerRef.current, {
            text: inputValue,
            width: qrSize,
            height: qrSize,
            colorDark: colorDark,
            colorLight: colorLight,
            correctLevel: QRCode.CorrectLevel.H
          });
        }

        if (shouldSave) {
          try {
            await trickleCreateObject('qr_history', {
              content: inputValue,
              color_dark: colorDark,
              color_light: colorLight,
              size: qrSize
            }).catch(err => {
              throw new Error('Database connection failed');
            });
            
            if (onGenerated) onGenerated();
            showToast('Kode QR berhasil diperbarui & disimpan');
          } catch (dbError) {
            console.warn('Database save failed, but QR was generated:', dbError);
            showToast('QR berhasil dibuat, namun gagal simpan ke riwayat', 'error');
          }
        }
      } catch (error) {
        console.error('Generation error:', error);
        showToast('Terjadi kesalahan saat membuat QR', 'error');
      } finally {
        setTimeout(() => setIsGenerating(false), 300);
      }
    };

    const downloadQR = () => {
      const img = qrContainerRef.current.querySelector('img');
      if (img) {
        const link = document.createElement('a');
        link.download = `qr-aura-${Date.now()}.png`;
        link.href = img.src;
        link.click();
      }
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start" data-name="qr-generator" data-file="components/QRGenerator.js">
        {/* Configuration Panel */}
        <div className="lg:col-span-3 glass-card p-8 lg:p-10">
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                <div className="icon-settings text-xl"></div>
              </div>
              <h2 className="text-xl font-bold">Kustomisasi QR</h2>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Konten QR (URL/Teks)</label>
                <div className="relative">
                  <input 
                    type="text" 
                    className="input-minimal pr-12" 
                    placeholder="Masukkan link atau teks di sini..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <div className="icon-link text-lg"></div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ColorPicker label="Warna Utama" value={colorDark} onChange={setColorDark} />
                <ColorPicker label="Warna Latar" value={colorLight} onChange={setColorLight} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ukuran (px)</label>
                  <select 
                    className="input-minimal"
                    value={qrSize}
                    onChange={(e) => setQrSize(Number(e.target.value))}
                  >
                    <option value="128">Kecil (128x128)</option>
                    <option value="256">Standar (256x256)</option>
                    <option value="512">Besar (512x512)</option>
                    <option value="1024">HD (1024x1024)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Koreksi Error</label>
                  <div className="px-4 py-3 bg-gray-50 text-gray-400 rounded-2xl text-sm flex items-center gap-2">
                    <div className="icon-shield text-base"></div>
                    Level Tinggi (H) - Tetap bisa discan meski kotor
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => generateQR(true)}
              disabled={isGenerating}
              className="w-full btn-primary justify-center py-4 text-lg shadow-xl shadow-indigo-100 mt-4"
            >
              <div className={`icon-refresh-cw text-xl ${isGenerating ? 'animate-spin' : ''}`}></div>
              {isGenerating ? 'Memproses...' : 'Generate & Simpan'}
            </button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-2 flex flex-col items-center">
          <div className="glass-card p-8 bg-white relative overflow-hidden group">
            <div 
              className={`flex items-center justify-center min-h-[256px] transition-all duration-300 ${isGenerating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
            >
              <div ref={qrContainerRef} className="rounded-xl overflow-hidden shadow-sm"></div>
            </div>
            
            {isGenerating && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px] z-10">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-medium text-indigo-600">Membuat Aura...</span>
                </div>
              </div>
            )}
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={downloadQR}
                className="flex-1 btn-primary justify-center bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-600 hover:text-white"
              >
                <div className="icon-download text-lg"></div>
                Unduh PNG
              </button>
              <button 
                className="w-full sm:w-14 h-14 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-2xl hover:bg-gray-100 transition-all"
                onClick={() => {
                   navigator.clipboard.writeText(inputValue);
                   showToast('Link disalin ke clipboard');
                }}
                title="Salin Link"
              >
                <div className="icon-copy text-xl text-gray-600"></div>
              </button>
            </div>
          </div>
          
          <div className="mt-6 p-4 rounded-2xl bg-indigo-50/50 text-xs text-indigo-500 flex items-start gap-3 max-w-[280px]">
            <div className="icon-info text-base mt-0.5 shrink-0"></div>
            <p>Tips: Gunakan kontras warna yang tinggi antara warna utama dan latar belakang agar mudah discan oleh semua perangkat.</p>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className={`fixed bottom-8 right-8 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 z-[100] animate-bounce-in ${toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-black text-white'}`}>
            <div className={`icon-${toast.type === 'error' ? 'circle-x' : 'circle-check'} text-lg`}></div>
            <span className="font-medium text-sm">{toast.message}</span>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('QRGenerator component error:', error);
    return null;
  }
}

// Add animation keyframes via JS
const style = document.createElement('style');
style.textContent = `
  @keyframes bounce-in {
    0% { transform: translateY(20px); opacity: 0; }
    60% { transform: translateY(-5px); opacity: 1; }
    100% { transform: translateY(0); opacity: 1; }
  }
  .animate-bounce-in {
    animation: bounce-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
`;
document.head.appendChild(style);