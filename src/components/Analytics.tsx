import { useMemo, type FC } from 'react';
import { useStockStore } from '../store/useStockStore';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export const Analytics: FC = () => {
  const { filteredStocks } = useStockStore();

  const strategyData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredStocks.forEach(s => {
      s.strategies.forEach(strategy => {
        counts[strategy] = (counts[strategy] || 0) + 1;
      });
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [filteredStocks]);

  const sectorData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredStocks.forEach(s => {
      if (s.sector) {
        counts[s.sector] = (counts[s.sector] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [filteredStocks]);

const industryData = useMemo(() => {
    const counts: Record<string, number> = {};
    filteredStocks.forEach(s => {
      if (s.industry) {
        counts[s.industry] = (counts[s.industry] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [filteredStocks]);



  const topMcapData = useMemo(() => {
    return [...filteredStocks]
      .sort((a, b) => (b.mcap || 0) - (a.mcap || 0))
      .slice(0, 10)
      .map(s => ({ 
        name: s.name.length > 20 ? s.name.substring(0, 20) + '...' : s.name, 
        mcap: s.mcap 
      }));
  }, [filteredStocks]);

  const McapData = useMemo(() => {
    const largeCap = filteredStocks.filter(s => s.mcap ? s.mcap > 20000 : false).length
    const midCap = filteredStocks.filter(s => s.mcap ? s.mcap >= 5000 && s.mcap < 20000 : false).length
    const smallCap = filteredStocks.filter(s => s.mcap ? s.mcap < 5000 : false ).length
    return [
      {name: 'Large-Cap', value: largeCap},
      {name: 'Mid-Cap', value: midCap},
      {name: 'Small-Cap', value: smallCap},
    ]
  }, [filteredStocks])

  return (
    <div className="p-6 space-y-8 h-full overflow-y-auto bg-white dark:bg-gray-950 transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Strategy Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={strategyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {strategyData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Top Sectors (by count)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectorData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} stroke="#374151" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" width={100} fontSize={12} stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Market Cap Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={McapData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {strategyData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border dark:border-gray-800 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 dark:text-white">Top Industries (by count)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} stroke="#374151" />
                <XAxis type="number" stroke="#9ca3af" />
                <YAxis dataKey="name" type="category" width={100} fontSize={12} stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>


      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border dark:border-gray-800 shadow-sm">
        <h3 className="text-lg font-semibold mb-6 dark:text-white">Top 10 Stocks by Market Cap (Cr)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topMcapData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={10} stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                formatter={(value: any) => new Intl.NumberFormat('en-IN').format(Number(value))}
                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
              />
              <Bar dataKey="mcap" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
