function ColorPicker({ label, value, onChange }) {
  try {
    const presets = ['#000000', '#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
    
    return (
      <div className="space-y-2" data-name="color-picker" data-file="components/ColorPicker.js">
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input 
              type="color" 
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-10 h-10 rounded-xl cursor-pointer border-none bg-transparent"
            />
            <div 
              className="absolute inset-0 rounded-xl border border-gray-200 pointer-events-none"
              style={{ backgroundColor: value }}
            ></div>
          </div>
          <div className="flex gap-1.5">
            {presets.map(color => (
              <button
                key={color}
                onClick={() => onChange(color)}
                className={`w-6 h-6 rounded-full border border-gray-100 transition-transform hover:scale-110 ${value === color ? 'ring-2 ring-offset-2 ring-indigo-500' : ''}`}
                style={{ backgroundColor: color }}
              ></button>
            ))}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ColorPicker component error:', error);
    return null;
  }
}