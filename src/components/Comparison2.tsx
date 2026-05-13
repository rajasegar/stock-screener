import type { FC } from 'react';
import { useStockStore } from '../store/useStockStore';
import { X, ArrowLeftRight } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Stock } from '../types/stock';

export const Comparison: FC = () => {
  const { comparisonList, toggleComparison, clearComparison } = useStockStore();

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

  const metrics: { label: string; key: keyof Stock; isCurrency?: boolean; isPercent?: boolean }[] = [
    { label: 'Price (₹)', key: 'price', isCurrency: true },
    { label: '1D Change (%)', key: 'change1d', isPercent: true },
    { label: 'Market Cap (Cr)', key: 'mcap', isCurrency: true },
    { label: 'Enterprise Value', key: 'ev', isCurrency: true },
    { label: '52W High (₹)', key: 'high52w', isCurrency: true },
    { label: '52W Low (₹)', key: 'low52w', isCurrency: true },
    { label: '3Y High (₹)', key: 'high3y', isCurrency: true },
    { label: '3Y Low (₹)', key: 'low3y', isCurrency: true },
    { label: 'Sector', key: 'sector' },
    { label: 'Industry', key: 'industry' },
    { label: 'ISIN', key: 'isin' },
  ];

  if (comparisonList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400 p-8 text-center">
        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-full mb-4">
          <ArrowLeftRight className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Comparison List is Empty</h3>
        <p className="max-w-xs">
          Select up to 4 stocks from the table to compare them side-by-side.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 h-full overflow-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold dark:text-white">Stock Comparison 2</h2>
        <button 
          onClick={clearComparison}
          className="text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400"
        >
          Clear All
        </button>
      </div>

      <table className="table-auto border-separate border-spacing-2">
        <thead>
        {/* Header Row */}
          <tr>
        <th className="sticky bg-white dark:bg-gray-950 z-10 font-bold text-xs uppercase tracking-wider text-gray-400 pt-16">
          Metric
        </th>
        {comparisonList.map((stock) => (
          <th key={stock.isin} className="relative bg-blue-50/30 dark:bg-blue-900/10 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30">
            <button 
              onClick={() => toggleComparison(stock)}
              className="absolute -top-2 -right-2 p-1.5 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-full text-gray-400 hover:text-red-500 shadow-sm transition-all"
            >
              <X className="h-3 w-3" />
            </button>
            <div className="flex flex-wrap gap-1 mb-1">
               {stock.strategies.map(s => (
                  <span key={s} className="text-[8px] font-bold text-blue-600 dark:text-blue-400 uppercase bg-blue-50 dark:bg-blue-900/30 px-1 rounded">
                    {s}
                  </span>
               ))}
            </div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 h-10 leading-tight">
              {stock.name}
            </h4>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 font-mono">{stock.nseCode || stock.isin}</p>
          </th>
        ))}
          </tr>

        </thead>
        <tbody>

        {/* Metric Rows */}
{metrics.map((metric) => (
          <tr>
            <td className="sticky bg-white dark:bg-gray-950 z-10 py-4 border-b dark:border-gray-800 text-sm font-medium text-gray-500 dark:text-gray-400">
              {metric.label}
            </td>
            {comparisonList.map((stock) => {
              const value = stock[metric.key];
              const isNumeric = typeof value === 'number';
              
              return (
                <td key={`${stock.isin}-${metric.key}`} className="py-4 border-b dark:border-gray-800 text-sm dark:text-gray-300">
                  {metric.isPercent ? (
                    <span className={cn(
                      "font-mono font-medium",
                      (Number(value) || 0) > 0 ? "text-green-600 dark:text-green-400" : (Number(value) || 0) < 0 ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400"
                    )}>
                      {formatPercent(Number(value))}
                    </span>
                  ) : metric.isCurrency ? (
                    <span className="font-mono font-medium text-gray-900 dark:text-white">
                      {isNumeric ? formatCurrency(Number(value)) : '-'}
                    </span>
                  ) : (
                    <span className="text-gray-900 dark:text-gray-300">{value?.toString() || '-'}</span>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
        </tbody>
        </table>


        
    </div>
  );
};
