import type { FC } from 'react';
import { useStockStore } from '../store/useStockStore';
import { X, TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

export const StockDetails: FC = () => {
  const { selectedStock, setSelectedStock } = useStockStore();

  if (!selectedStock) return null;

  const formatCurrency = (val?: number) => {
    if (val === undefined) return '-';
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2,
    }).format(val);
  };

  const formatPercent = (val?: number) => {
    if (val === undefined) return '-';
    return `${val > 0 ? '+' : ''}${val.toFixed(2)}%`;
  };

  const sections = [
    {
      title: '52 Week Range',
      low: selectedStock.low52w,
      high: selectedStock.high52w,
    },
    {
      title: '3 Year Range',
      low: selectedStock.low3y,
      high: selectedStock.high3y,
    },
    {
      title: '5 Year Range',
      low: selectedStock.low5y,
      high: selectedStock.high5y,
    },
    {
      title: 'All Time Range',
      low: selectedStock.lowAllTime,
      high: selectedStock.highAllTime,
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/40 backdrop-blur-sm transition-opacity">
      <div 
        className="w-full max-w-lg bg-white dark:bg-gray-900 h-screen shadow-2xl flex flex-col animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b dark:border-gray-800 flex-shrink-0">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedStock.name}</h2>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                {selectedStock.nseCode || selectedStock.bseCode}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">{selectedStock.sector}</span>
            </div>
          </div>
          <button 
            onClick={() => setSelectedStock(null)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {/* Main Price Info */}
          <div className="flex items-end space-x-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Current Price</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">₹{formatCurrency(selectedStock.price)}</p>
            </div>
            <div className={cn(
              "flex items-center space-x-1 mb-1 font-medium",
              (selectedStock.change1d || 0) > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
            )}>
              {(selectedStock.change1d || 0) > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span>{formatPercent(selectedStock.change1d)}</span>
            </div>
          </div>

          {/* Valuation */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border dark:border-gray-800">
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Market Cap</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(selectedStock.mcap)} Cr</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border dark:border-gray-800">
              <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Enterprise Value</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(selectedStock.ev)} Cr</p>
            </div>
          </div>

          {/* Historical Ranges */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white border-b dark:border-gray-800 pb-2">Historical Performance</h3>
            <div className="space-y-4">
              {sections.map((section) => (
                <div key={section.title} className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-gray-500 dark:text-gray-400">{section.title}</span>
                    <span className="text-gray-900 dark:text-gray-200">₹{formatCurrency(section.low)} - ₹{formatCurrency(section.high)}</span>
                  </div>
                  <div className="relative h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    {section.low && section.high && selectedStock.price && (
                      <div 
                        className="absolute top-0 h-full bg-blue-500/20 dark:bg-blue-400/20"
                        style={{
                          left: `${Math.max(0, Math.min(100, ((selectedStock.price - section.low) / (section.high - section.low)) * 100))}%`,
                          width: '2px'
                        }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white border-b dark:border-gray-800 pb-2">Details</h3>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-0.5">ISIN</p>
                <p className="font-mono font-medium dark:text-gray-300">{selectedStock.isin || '-'}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-0.5">NSE Code</p>
                <p className="font-mono font-medium dark:text-gray-300">{selectedStock.nseCode || '-'}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-0.5">BSE Code</p>
                <p className="font-mono font-medium dark:text-gray-300">{selectedStock.bseCode || '-'}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-0.5">Strategy Sources</p>
                <div className="flex flex-wrap gap-1 mt-1">
                   {selectedStock.strategies.map(s => (
                      <span key={s} className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {s}
                      </span>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex-shrink-0">
          <a 
            href={`https://www.google.com/search?q=${encodeURIComponent(selectedStock.name + ' share price')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            <span>View Market Data</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
      
      {/* Backdrop overlay listener */}
      <div 
        className="absolute inset-0 -z-10" 
        onClick={() => setSelectedStock(null)}
      />
    </div>
  );
};
