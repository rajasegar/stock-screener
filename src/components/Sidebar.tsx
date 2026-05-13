import type { FC } from 'react';
import { useStockStore, selectStrategies, selectSectors } from '../store/useStockStore';
import { Filter, X, Info } from 'lucide-react';

export const Sidebar: FC = () => {
  const { 
    stocks,
    meta,
    selectedStrategies, 
    toggleStrategy, 
    selectedSectors, 
    toggleSector, 
    mcapRange,
    setMcapRange,
    priceRange,
    setPriceRange,
    resetFilters 
  } = useStockStore();

  const strategies = selectStrategies();
  const sectors = selectSectors(stocks);

  const maxMcap = Math.max(...stocks.map(s => s.mcap || 0));
  const maxPrice = Math.max(...stocks.map(s => s.price || 0));

  return (
    <aside className="w-80 flex-shrink-0 border-r dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 p-4 hidden lg:flex flex-col overflow-hidden transition-colors">
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <div className="flex items-center space-x-2 font-semibold text-gray-900 dark:text-white">
          <Filter className="h-4 w-4" />
          <span>Advanced Filters</span>
        </div>
        <button 
          onClick={resetFilters}
          className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center transition-colors"
        >
          <X className="h-3 w-3 mr-1" />
          Reset
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
        <div>
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Investment Strategy</h3>
          <div className="space-y-3">
            {strategies.map((strategy) => (
              <div key={strategy} className="group relative">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500"
                    checked={selectedStrategies.includes(strategy)}
                    onChange={() => toggleStrategy(strategy)}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{strategy}</span>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">
                      {meta[strategy]?.description}
                    </p>
                  </div>
                </label>
                <div className="absolute right-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="relative group/info">
                      <Info className="h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
                      <div className="absolute left-full ml-2 top-0 w-64 p-3 bg-gray-900 dark:bg-gray-800 text-white text-[11px] rounded shadow-xl z-50 pointer-events-none opacity-0 group-hover/info:opacity-100 transition-opacity whitespace-normal border dark:border-gray-700">
                        {meta[strategy]?.description}
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Market Cap (Cr)</h3>
          <div className="px-2 space-y-4">
            <input
              type="range"
              min="0"
              max={maxMcap}
              step="100"
              value={mcapRange[1]}
              onChange={(e) => setMcapRange([mcapRange[0], Number(e.target.value)])}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 dark:text-gray-400">
              <span>0</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">{new Intl.NumberFormat('en-IN').format(mcapRange[1])} Cr</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Price (₹)</h3>
          <div className="px-2 space-y-4">
            <input
              type="range"
              min="0"
              max={maxPrice}
              step="10"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 dark:text-gray-400">
              <span>0</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">₹{new Intl.NumberFormat('en-IN').format(priceRange[1])}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Sectors</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {sectors.map((sector) => (
              <label key={sector} className="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500"
                  checked={selectedSectors.includes(sector)}
                  onChange={() => toggleSector(sector)}
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{sector}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
