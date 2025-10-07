interface PropertyToggleProps {
  activeTab: 'recent' | 'featured';
  onTabChange: (tab: 'recent' | 'featured') => void;
}

export function PropertyToggle({ activeTab, onTabChange }: PropertyToggleProps) {
  return (
    <div className="flex justify-center mb-8">
      <div className="bg-black/40 backdrop-blur-sm border border-[#d4af37]/20 rounded-lg p-1 flex">
        <button
          onClick={() => onTabChange('recent')}
          className={`px-6 py-2 rounded-md font-semibold text-sm transition-all duration-300 ${
            activeTab === 'recent'
              ? 'bg-gradient-to-r from-[#d4af37] to-[#f7e98e] text-black shadow-lg'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          Recent Sales
        </button>
        <button
          onClick={() => onTabChange('featured')}
          className={`px-6 py-2 rounded-md font-semibold text-sm transition-all duration-300 ${
            activeTab === 'featured'
              ? 'bg-gradient-to-r from-[#d4af37] to-[#f7e98e] text-black shadow-lg'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          Featured Listing
        </button>
      </div>
    </div>
  );
}