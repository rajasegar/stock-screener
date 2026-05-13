import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Stock, Strategy } from '../types/stock';
import stockData from '../data/stocks.json';
import metaData from '../data/meta.json';

interface StockState {
  stocks: Stock[];
  meta: Record<string, { description: string }>;
  filteredStocks: Stock[];
  searchQuery: string;
  selectedStrategies: Strategy[];
  selectedSectors: string[];
  mcapRange: [number, number];
  priceRange: [number, number];
  sortBy: keyof Stock | null;
  sortOrder: 'asc' | 'desc';
  selectedStock: Stock | null;
  comparisonList: Stock[];
  darkMode: boolean;
  
  // Actions
  setSearchQuery: (query: string) => void;
  toggleStrategy: (strategy: Strategy) => void;
  toggleSector: (sector: string) => void;
  setMcapRange: (range: [number, number]) => void;
  setPriceRange: (range: [number, number]) => void;
  setSort: (field: keyof Stock) => void;
  setSelectedStock: (stock: Stock | null) => void;
  toggleComparison: (stock: Stock) => void;
  clearComparison: () => void;
  toggleDarkMode: () => void;
  resetFilters: () => void;
}

const initialMcap: [number, number] = [0, Math.max(...(stockData as Stock[]).map(s => s.mcap || 0))];
const initialPrice: [number, number] = [0, Math.max(...(stockData as Stock[]).map(s => s.price || 0))];

export const useStockStore = create<StockState>()(
  persist(
    (set) => ({
      stocks: stockData as Stock[],
      meta: metaData as Record<string, { description: string }>,
      filteredStocks: [...(stockData as Stock[])].sort((a, b) => (b.mcap || 0) - (a.mcap || 0)),
      searchQuery: '',
      selectedStrategies: [],
      selectedSectors: [],
      mcapRange: initialMcap,
      priceRange: initialPrice,
      sortBy: 'mcap',
      sortOrder: 'desc',
      selectedStock: null,
      comparisonList: [],
      darkMode: false,

      setSearchQuery: (query) => set((state) => {
        const nextState = { ...state, searchQuery: query };
        return {
          searchQuery: query,
          filteredStocks: filterStocks(state.stocks, nextState)
        };
      }),

      toggleStrategy: (strategy) => set((state) => {
        const nextStrategies = state.selectedStrategies.includes(strategy)
          ? state.selectedStrategies.filter((s) => s !== strategy)
          : [...state.selectedStrategies, strategy];
        const nextState = { ...state, selectedStrategies: nextStrategies };
        return {
          selectedStrategies: nextStrategies,
          filteredStocks: filterStocks(state.stocks, nextState)
        };
      }),

      toggleSector: (sector) => set((state) => {
        const nextSectors = state.selectedSectors.includes(sector)
          ? state.selectedSectors.filter((s) => s !== sector)
          : [...state.selectedSectors, sector];
        const nextState = { ...state, selectedSectors: nextSectors };
        return {
          selectedSectors: nextSectors,
          filteredStocks: filterStocks(state.stocks, nextState)
        };
      }),

      setMcapRange: (range) => set((state) => {
        const nextState = { ...state, mcapRange: range };
        return {
          mcapRange: range,
          filteredStocks: filterStocks(state.stocks, nextState)
        };
      }),

      setPriceRange: (range) => set((state) => {
        const nextState = { ...state, priceRange: range };
        return {
          priceRange: range,
          filteredStocks: filterStocks(state.stocks, nextState)
        };
      }),

      setSort: (field) => set((state) => {
        const nextOrder = state.sortBy === field && state.sortOrder === 'desc' ? 'asc' : 'desc';
        const nextStocks = [...state.filteredStocks].sort((a, b) => {
          const valA = a[field];
          const valB = b[field];
          
          if (valA === undefined) return 1;
          if (valB === undefined) return -1;
          
          if (typeof valA === 'string' && typeof valB === 'string') {
            return nextOrder === 'asc' 
              ? valA.localeCompare(valB)
              : valB.localeCompare(valA);
          }
          
          return nextOrder === 'asc'
            ? (valA as number) - (valB as number)
            : (valB as number) - (valA as number);
        });

        return {
          sortBy: field,
          sortOrder: nextOrder,
          filteredStocks: nextStocks
        };
      }),

      setSelectedStock: (stock) => set({ selectedStock: stock }),

      toggleComparison: (stock) => set((state) => {
        const exists = state.comparisonList.some(s => s.isin === stock.isin);
        return {
          comparisonList: exists
            ? state.comparisonList.filter(s => s.isin !== stock.isin)
            : [...state.comparisonList, stock].slice(-4) // Max 4 for comparison
        };
      }),

      clearComparison: () => set({ comparisonList: [] }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      resetFilters: () => set((state) => ({
        searchQuery: '',
        selectedStrategies: [],
        selectedSectors: [],
        mcapRange: initialMcap,
        priceRange: initialPrice,
        sortBy: 'mcap',
        sortOrder: 'desc',
        selectedStock: null,
        filteredStocks: [...state.stocks].sort((a, b) => (b.mcap || 0) - (a.mcap || 0))
      }))
    }),
    {
      name: 'stock-screener-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        selectedStrategies: state.selectedStrategies,
        selectedSectors: state.selectedSectors,
        mcapRange: state.mcapRange,
        priceRange: state.priceRange,
      }),
    }
  )
);

export const selectStrategies = (): Strategy[] => 
  ['Ben Graham', 'Joel Greenblatt', 'John Neff', 'Peter Lynch', 'Walter Schloss'];

export const selectSectors = (stocks: Stock[]): string[] => {
  const sectors = new Set<string>();
  stocks.forEach(stock => {
    if (stock.sector) sectors.add(stock.sector);
  });
  return Array.from(sectors).sort();
};

function filterStocks(stocks: Stock[], filters: Partial<StockState>): Stock[] {
  const { 
    searchQuery, 
    selectedStrategies, 
    selectedSectors, 
    mcapRange, 
    priceRange, 
    sortBy, 
    sortOrder 
  } = filters;
  
  let result = stocks.filter((stock) => {
    const matchesSearch = !searchQuery || 
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.nseCode?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.isin?.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStrategy = !selectedStrategies?.length || 
      selectedStrategies.some(s => stock.strategies.includes(s));
      
    const matchesSector = !selectedSectors?.length || 
      (stock.sector && selectedSectors.includes(stock.sector));
      
    const matchesMcap = !mcapRange || 
      ((stock.mcap || 0) >= mcapRange[0] && (stock.mcap || 0) <= mcapRange[1]);

    const matchesPrice = !priceRange || 
      ((stock.price || 0) >= priceRange[0] && (stock.price || 0) <= priceRange[1]);

    return matchesSearch && matchesStrategy && matchesSector && matchesMcap && matchesPrice;
  });

  if (sortBy) {
    result.sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      
      if (valA === undefined) return 1;
      if (valB === undefined) return -1;
      
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortOrder === 'asc' 
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      
      return sortOrder === 'asc'
        ? (valA as number) - (valB as number)
        : (valB as number) - (valA as number);
    });
  }

  return result;
}
