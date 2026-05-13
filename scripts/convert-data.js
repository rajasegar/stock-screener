import fs from 'fs';
import path from 'path';
import pkg from 'xlsx';
const { readFile, utils } = pkg;

const DATA_DIR = './data';
const OUTPUT_FILE = './src/data/stocks.json';
const META_FILE = './src/data/meta.json';

const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(DATA_DIR).filter(file => file.endsWith('.xls'));

const stockMap = {}; // Use ISIN or Name+NSE as key for unique stocks
const strategyMeta = {};

const fieldMap = {
    'Value Research': 'name',
    '__EMPTY': 'isin',
    '__EMPTY_1': 'bseCode',
    '__EMPTY_2': 'nseCode',
    '__EMPTY_3': 'sector',
    '__EMPTY_4': 'industry',
    '__EMPTY_6': 'price',
    '__EMPTY_7': 'change1d',
    '__EMPTY_8': 'low52w',
    '__EMPTY_9': 'high52w',
    '__EMPTY_10': 'low3y',
    '__EMPTY_11': 'high3y',
    '__EMPTY_12': 'low5y',
    '__EMPTY_13': 'high5y',
    '__EMPTY_14': 'lowAllTime',
    '__EMPTY_15': 'highAllTime',
    '__EMPTY_16': 'mcap',
    '__EMPTY_17': 'ev'
};

files.forEach(file => {
    const strategy = file.split('-').slice(0, 2).join(' ').replace(/\b\w/g, l => l.toUpperCase());
    const filePath = path.join(DATA_DIR, file);
    
    console.log(`Processing ${file} (Strategy: ${strategy})...`);
    
    try {
        const workbook = readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rawData = utils.sheet_to_json(worksheet);
        
        let foundDesc = false;
        rawData.forEach(row => {
            const name = row['Value Research'];
            if (!name) return;

            if (!foundDesc && (
                name.includes('considered to be the father') || 
                name.includes('adjunct professor') ||
                name.includes('Peter Lynch') ||
                name.includes('John Neff') ||
                name.includes('Walter Schloss')
            )) {
                strategyMeta[strategy] = { description: name };
                foundDesc = true;
                return;
            }

            if (name.startsWith('Generate on:') || name === strategy || name === 'Security') return;

            const stockKey = row['__EMPTY'] || `${name}-${row['__EMPTY_2']}`;
            
            if (!stockMap[stockKey]) {
                stockMap[stockKey] = {
                    strategies: [],
                    sourceFiles: []
                };
                for (const [rawKey, cleanKey] of Object.entries(fieldMap)) {
                    if (row[rawKey] !== undefined) {
                        stockMap[stockKey][cleanKey] = row[rawKey];
                    }
                }
            }
            
            if (!stockMap[stockKey].strategies.includes(strategy)) {
                stockMap[stockKey].strategies.push(strategy);
                stockMap[stockKey].sourceFiles.push(file);
            }
        });
    } catch (error) {
        console.error(`Error processing ${file}:`, error.message);
    }
});

const allStocks = Object.values(stockMap).filter(s => s.name && typeof s.price === 'number');

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allStocks, null, 2));
fs.writeFileSync(META_FILE, JSON.stringify(strategyMeta, null, 2));
console.log(`Successfully converted ${allStocks.length} unique records and metadata.`);
