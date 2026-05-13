# Stock Screener Application

A robust stock screener built with React, TypeScript, and Tailwind CSS, featuring advanced filtering, analytics, and reporting.

## Features
- **Advanced Filtering**: Filter by investment strategy and industry sectors.
- **Analytics**: Visualizations for strategy distribution, sector concentration, and market cap leaders.
- **Reporting**: Export filtered stock lists to CSV.
- **Search**: Fast search across names, ISINs, and NSE codes.

## Tech Stack
- **Framework**: React (Vite)
- **State Management**: Zustand
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Data Parsing**: SheetJS (XLS parsing)

## Data Management
The application uses pre-converted JSON data for performance. To update the stock data:
1. Place the new `.xls` files in the `data/` directory.
2. Run the conversion script:
   ```bash
   node scripts/convert-data.js
   ```
3. Restart the development server or rebuild the application.

## Development
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm run preview
```
