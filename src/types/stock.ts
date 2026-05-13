export interface Stock {
  name: string;
  strategies: string[];
  sourceFiles: string[];
  isin?: string;
  bseCode?: number;
  nseCode?: string;
  sector?: string;
  industry?: string;
  price?: number;
  change1d?: number;
  low52w?: number;
  high52w?: number;
  low3y?: number;
  high3y?: number;
  low5y?: number;
  high5y?: number;
  lowAllTime?: number;
  highAllTime?: number;
  mcap?: number;
  ev?: number;
}

export type Strategy = 'Ben Graham' | 'Joel Greenblatt' | 'John Neff' | 'Peter Lynch' | 'Walter Schloss';
