import type { FC } from 'react';
import { useStockStore } from '../store/useStockStore';
import type { Stock } from '../types/stock';
import { ChevronUp, ChevronDown, ArrowUpDown, Download } from 'lucide-react';
import { cn } from '../lib/utils';

export const StockTable: FC = () => {
  const { filteredStocks, sortBy, sortOrder, setSort, setSelectedStock, comparisonList, toggleComparison } = useStockStore();

  const columns: { label: string; key: keyof Stock; numeric?: boolean }[] = [
    { label: 'Security', key: 'name' },
    { label: 'Strategies', key: 'strategies' },
    { label: 'Sector', key: 'sector' },
    { label: 'Price', key: 'price', numeric: true },
    { label: '1D Change (%)', key: 'change1d', numeric: true },
    { label: 'Mcap (Cr)', key: 'mcap', numeric: true },
    { label: 'EV (Cr)', key: 'ev', numeric: true },
  ];

  const exportToCSV = () => {
    const headers = columns.map(c => c.label).join(',');
    const rows = filteredStocks.map(stock => 
      columns.map(c => {
        const val = stock[c.key];
        return typeof val === 'string' ? `"${val}"` : val;
      }).join(',')
    );
    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'stock_report.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center justify-end px-6 py-2 bg-gray-50 dark:bg-gray-900 border-b dark:border-gray-800">
        <button
          onClick={exportToCSV}
          className="inline-flex items-center space-x-2 rounded-md bg-white dark:bg-gray-800 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-300 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export CSV</span>
        </button>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse text-left text-sm">
        <thead className="sticky top-0 z-10 bg-gray-50 dark:bg-gray-900 border-b dark:border-gray-800">
          <tr>
            <th className="p-4 w-12"><span className="sr-only">Compare</span></th>
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "p-4 font-medium text-gray-600 dark:text-gray-400 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
                  col.numeric && "text-right"
                )}
                onClick={() => setSort(col.key)}
              >
                <div className={cn("flex items-center space-x-1", col.numeric && "justify-end")}>
                  <span>{col.label}</span>
                  {sortBy === col.key ? (
                    sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ArrowUpDown className="h-3 w-3 text-gray-400 opacity-0 group-hover:opacity-100" />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-gray-800">
          {filteredStocks.map((stock, idx) => {
            const isCompared = comparisonList.some(s => s.isin === stock.isin);
            return (
              <tr 
                key={`${stock.isin}-${idx}`} 
                className={cn(
                  "hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors cursor-pointer group/row",
                  isCompared && "bg-blue-50/30 dark:bg-blue-900/10"
                )}
                onClick={() => setSelectedStock(stock)}
              >
                <td className="p-4 w-12" onClick={(e) => e.stopPropagation()}>
                   <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    checked={isCompared}
                    onChange={() => toggleComparison(stock)}
                  />
                </td>
                <td className="p-4 font-medium text-gray-900 dark:text-white group-hover/row:text-blue-600 dark:group-hover/row:text-blue-400 transition-colors">{stock.name}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {stock.strategies.map(s => (
                      <span key={s} className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-700/10 dark:ring-blue-400/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-gray-500 dark:text-gray-400">{stock.sector || '-'}</td>
                <td className="p-4 text-right font-mono dark:text-gray-300">{formatCurrency(stock.price)}</td>
                <td className={cn(
                  "p-4 text-right font-mono font-medium",
                  (stock.change1d || 0) > 0 ? "text-green-600 dark:text-green-400" : (stock.change1d || 0) < 0 ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400"
                )}>
                  {formatPercent(stock.change1d)}
                </td>
                <td className="p-4 text-right font-mono dark:text-gray-300">{formatCurrency(stock.mcap)}</td>
                <td className="p-4 text-right font-mono dark:text-gray-300">{formatCurrency(stock.ev)}</td>
              </tr>
            );
          })}
          {filteredStocks.length === 0 && (
            <tr>
              <td colSpan={columns.length + 1} className="p-12 text-center text-gray-500 dark:text-gray-400">
                No stocks found matching your criteria.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
  );
};
