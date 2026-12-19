function History({ refreshTrigger }) {
  try {
    const [items, setItems] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    const [hasError, setHasError] = React.useState(false);

    const loadHistory = async (retryCount = 0) => {
      setLoading(true);
      setHasError(false);
      try {
        const result = await trickleListObjects('qr_history', 8, true);
        setItems(result.items || []);
      } catch (error) {
        console.error('Fetch operation failed:', error);
        
        // Coba lagi sekali jika gagal karena network issue
        if (retryCount < 1) {
          setTimeout(() => loadHistory(retryCount + 1), 1000);
          return;
        }
        
        setHasError(true);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    React.useEffect(() => {
      loadHistory();
    }, [refreshTrigger]);

    const deleteItem = async (id) => {
      try {
        await trickleDeleteObject('qr_history', id);
        setItems(prev => prev.filter(item => item.objectId !== id));
      } catch (error) {
        console.error('Delete error:', error);
      }
    };

    if (loading && items.length === 0) {
      return (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>
      );
    }

    if (hasError) {
      return (
        <div className="text-center py-16 bg-red-50/50 rounded-3xl border border-red-100" data-name="history-error">
          <div className="icon-circle-alert text-4xl text-red-400 mb-4 mx-auto"></div>
          <p className="text-red-800 font-medium mb-4">Gagal memuat riwayat</p>
          <button 
            onClick={() => loadHistory()}
            className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors"
          >
            Coba Lagi
          </button>
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200" data-name="history-empty">
          <div className="icon-clock text-4xl text-gray-300 mb-4 mx-auto"></div>
          <p className="text-gray-400 font-medium">Belum ada riwayat pembuatan QR.</p>
        </div>
      );
    }

    return (
      <div className="space-y-8" data-name="history" data-file="components/History.js">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-600 flex items-center justify-center">
              <div className="icon-clock text-xl"></div>
            </div>
            <h2 className="text-2xl font-bold">Riwayat Terakhir</h2>
          </div>
          <button 
            onClick={loadHistory}
            className="text-sm text-indigo-600 font-semibold hover:underline"
          >
            Segarkan
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.objectId} className="glass-card p-5 group hover:border-indigo-200 transition-all">
              <div className="aspect-square bg-gray-50 rounded-2xl mb-4 flex items-center justify-center p-4 relative overflow-hidden">
                <div className="w-full h-full opacity-40 blur-[1px] group-hover:blur-0 group-hover:opacity-100 transition-all">
                   {/* We can't easily re-render the QR here without a library instance per item, 
                       so we show a placeholder or the content info */}
                   <div className="icon-qr-code text-5xl text-gray-300"></div>
                </div>
                <div className="absolute top-2 right-2">
                  <button 
                    onClick={() => deleteItem(item.objectId)}
                    className="w-8 h-8 rounded-full bg-white/80 text-gray-400 hover:text-red-500 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="icon-trash text-sm"></div>
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Konten</p>
                <p className="text-sm font-medium truncate text-gray-800" title={item.objectData.content}>
                  {item.objectData.content}
                </p>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.objectData.color_dark }}></div>
                  <span className="text-[10px] text-gray-400 font-mono">{item.objectData.color_dark}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('History component error:', error);
    return null;
  }
}