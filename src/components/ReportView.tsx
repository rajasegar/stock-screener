import type { FC } from 'react';
import { useStockStore } from '../store/useStockStore';
import { Printer } from 'lucide-react';

export const ReportView: FC = () => {
  const { filteredStocks } = useStockStore();

  const formatCurrency = (val?: number) => {
    if (val === undefined) return '-';
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2,
    }).format(val);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-8 max-w-5xl mx-auto bg-white dark:bg-gray-950 min-h-full transition-colors">
      <div className="flex items-center justify-between mb-12 print:hidden">
        <div>
          <h2 className="text-2xl font-bold dark:text-white">Strategy Consensus Report</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Professional summary of filtered stock selections</p>
        </div>
        <button 
          onClick={handlePrint}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
        >
          <Printer className="h-4 w-4" />
          <span>Print Report</span>
        </button>
      </div>

      <div className="space-y-12">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-8">
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border dark:border-gray-800">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Total Stocks</p>
            <p className="text-4xl font-bold dark:text-white">{filteredStocks.length}</p>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border dark:border-gray-800">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Multi-Strategy Hits</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {filteredStocks.filter(s => s.strategies.length > 1).length}
            </p>
          </div>
          <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border dark:border-gray-800">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Avg. Mcap (Cr)</p>
            <p className="text-4xl font-bold dark:text-white">
              {formatCurrency(filteredStocks.reduce((acc, s) => acc + (s.mcap || 0), 0) / (filteredStocks.length || 1))}
            </p>
          </div>
        </div>

        {/* Top Consensus Picks */}
        <div>
          <h3 className="text-lg font-bold dark:text-white mb-6 border-b dark:border-gray-800 pb-2">Top Strategy Consensus Picks</h3>
          <div className="space-y-4">
            {filteredStocks
              .filter(a => a.strategies.length > 1)
              .sort((a, b) => b.strategies.length - a.strategies.length || (b.mcap || 0) - (a.mcap || 0))
              // .slice(0, 10)
              .map((stock, idx) => (
                <div key={stock.isin} className="flex items-center justify-between p-4 bg-white dark:bg-gray-950 border dark:border-gray-800 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl font-bold text-gray-200 dark:text-gray-800 w-8">{idx + 1}</span>
                    <div>
                      <h4 className="font-bold dark:text-white">{stock.name}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{stock.sector} • {stock.industry}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex gap-1 mb-1">
                      {stock.strategies.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-[10px] font-bold uppercase tracking-tight">
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm font-bold text-gray-900 dark:text-gray-200">₹{formatCurrency(stock.price)}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Detailed Table for Print */}
        <div className="hidden print:block">
          <h3 className="text-lg font-bold mb-6 border-b pb-2">Full Screener Results</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b-2 text-left">
                <th className="py-2">Security</th>
                <th className="py-2">Strategies</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Mcap (Cr)</th>
                <th className="py-2">Sector</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredStocks.map(stock => (
                <tr key={stock.isin}>
                  <td className="py-2 font-bold">{stock.name}</td>
                  <td className="py-2">{stock.strategies.join(', ')}</td>
                  <td className="py-2 text-right">₹{formatCurrency(stock.price)}</td>
                  <td className="py-2 text-right">{formatCurrency(stock.mcap)}</td>
                  <td className="py-2">{stock.sector}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
