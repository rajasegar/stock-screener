import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { StockTable } from './components/StockTable';
import { Analytics } from './components/Analytics';
import { Comparison } from './components/Comparison2';
import { ReportView } from './components/ReportView';
import { StockDetails } from './components/StockDetails';
import { LayoutGrid, Table, GitCompare, FileText } from 'lucide-react';
import { cn } from './lib/utils';
import { useStockStore } from './store/useStockStore';

function App() {
  const [activeTab, setActiveTab] = useState<'table' | 'analytics' | 'compare' | 'report'>('table');
  const { filteredStocks, darkMode, comparisonList } = useStockStore();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex h-screen flex-col bg-white dark:bg-gray-950 transition-colors">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex flex-1 flex-col">
          <div className="flex items-center justify-between border-b dark:border-gray-800 px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Market Screener</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Viewing {filteredStocks.length} stocks across multiple strategies
              </p>
            </div>
            
            <div className="flex rounded-lg border dark:border-gray-800 bg-gray-50 dark:bg-gray-900 p-1">
              <button
                onClick={() => setActiveTab('table')}
                className={cn(
                  "flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                  activeTab === 'table' ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                )}
              >
                <Table className="h-4 w-4" />
                <span>Table</span>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={cn(
                  "flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                  activeTab === 'analytics' ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
                <span>Analytics</span>
              </button>
              <button
                onClick={() => setActiveTab('compare')}
                className={cn(
                  "flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all relative",
                  activeTab === 'compare' ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                )}
              >
                <GitCompare className="h-4 w-4" />
                <span>Compare</span>
                {comparisonList.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                    {comparisonList.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('report')}
                className={cn(
                  "flex items-center space-x-2 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
                  activeTab === 'report' ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm" : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                )}
              >
                <FileText className="h-4 w-4" />
                <span>Report</span>
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-auto">
            {activeTab === 'table' && <StockTable />}
            {activeTab === 'analytics' && <Analytics />}
            {activeTab === 'compare' && <Comparison />}
            {activeTab === 'report' && <ReportView />}
          </div>
        </main>
      </div>
      <StockDetails />
    </div>
  );
}

export default App;
