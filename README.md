# FinBoard - Customizable Finance Dashboard

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zustand-5-orange?style=for-the-badge" alt="Zustand" />
</div>

## 📋 Overview

FinBoard is a **customizable finance dashboard** that allows users to build their own real-time finance monitoring interface by connecting to various financial APIs. Create widgets to track stocks, crypto, forex, and economic indicators - all with drag-and-drop functionality.

## ✨ Features

### Widget Management System
- **Add Widgets**: Create new finance data widgets by connecting to any REST API
- **Widget Types**: 
  - 📊 **Card**: Display key metrics in a clean card format
  - 📋 **Table**: Paginated data tables with search and sorting
  - 📈 **Chart**: Line and area charts for time-series data
- **Remove Widgets**: Easy deletion with confirmation
- **Rearrange Layout**: Drag-and-drop to reorganize widget positions
- **Widget Configuration**: Edit widget names, refresh intervals, and field formatting

### API Integration & Data Handling
- **Dynamic Data Mapping**: Explore API responses and select specific fields to display
- **Real-time Updates**: Automatic data refresh with configurable intervals (5s+)
- **Intelligent Caching**: Built-in cache layer to reduce redundant API calls
- **Error Handling**: Comprehensive error states with retry functionality
- **Rate Limit Awareness**: Graceful handling of API rate limits
- **API Key Management**: Securely store and manage API keys for premium data sources

### API Key Management
- **Secure Storage**: API keys stored locally in browser (never sent to third parties)
- **Multiple Providers**: Support for Alpha Vantage, Finnhub, Twelve Data, and custom APIs
- **Rate Limiting**: Built-in rate limit tracking to prevent quota exhaustion
- **Easy Setup**: Quick links to get API keys from popular providers

### User Interface & Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Dark/Light Theme**: Toggle between dark and light modes
- **Loading States**: Smooth loading animations for better UX
- **Empty States**: Helpful guidance for new users

### Data Persistence
- **LocalStorage Integration**: All configurations persist across sessions
- **State Recovery**: Dashboard fully restores on page refresh
- **Export/Import**: Backup and restore dashboard configurations as JSON

### Advanced Features
- **Field Selection Interface**: Interactive JSON path explorer
- **Custom Formatting**: Support for currency, percentage, and number formats
- **Dashboard Templates**: Pre-built templates to get started quickly
- **Keyboard Accessible**: Full keyboard navigation support

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd finboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
finboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout with metadata
│   │   └── page.tsx            # Main dashboard page
│   │
│   ├── components/             # React components
│   │   ├── widgets/            # Widget type components
│   │   │   ├── CardWidget.tsx  # Card display widget
│   │   │   ├── TableWidget.tsx # Table display widget
│   │   │   ├── ChartWidget.tsx # Chart display widget
│   │   │   └── index.ts        # Widget exports
│   │   ├── AddWidgetCard.tsx   # Add widget placeholder
│   │   ├── AddWidgetModal.tsx  # Widget creation modal
│   │   ├── DashboardGrid.tsx   # Grid layout container
│   │   ├── EditWidgetModal.tsx # Widget editing modal
│   │   ├── EmptyState.tsx      # Empty dashboard state
│   │   ├── Header.tsx          # App header with actions
│   │   └── TemplateSelector.tsx# Template selection modal
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── useWidgetData.ts    # Widget data fetching hook
│   │
│   ├── lib/                    # Utility functions
│   │   ├── api.ts              # API utilities and caching
│   │   └── templates.ts        # Dashboard templates
│   │
│   ├── store/                  # State management
│   │   └── dashboardStore.ts   # Zustand store
│   │
│   └── types/                  # TypeScript definitions
│       └── index.ts            # Type exports
│
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🛠 Technologies Used

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| State Management | Zustand |
| Charts | Recharts |
| Layout | react-grid-layout |
| Icons | Heroicons |
| Date Utilities | date-fns |

## 🔌 API Integration

### Free APIs (No Key Required)
The dashboard works with any REST API that returns JSON. These free APIs require no authentication:

| API | Description | Example Endpoint |
|-----|-------------|------------------|
| Coinbase | Crypto exchange rates | `https://api.coinbase.com/v2/exchange-rates?currency=BTC` |
| CoinGecko | Crypto market data | `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd` |
| Exchange Rates | Currency exchange rates | `https://open.er-api.com/v6/latest/USD` |

### Premium APIs (API Key Required)
For real-time stock data and advanced features, you can configure API keys:

| Provider | Rate Limit (Free) | Best For |
|----------|-------------------|----------|
| Alpha Vantage | 5 req/min, 500/day | Stocks, Forex, Crypto |
| Finnhub | 60 req/min | Real-time stocks, News |
| Twelve Data | 8 req/min, 800/day | Technical indicators |

### Setting Up API Keys
1. Click the 🔑 (Key) icon in the header
2. Select your API provider
3. Get a free API key from the provider's website
4. Paste your key and save
5. The key will be securely stored in your browser

### Adding a Widget
1. Click "Add Widget" button
2. Enter widget name
3. Paste API URL and click "Test"
4. Select display mode (Card/Table/Chart)
5. Choose fields to display
6. Set refresh interval
7. Click "Add Widget"

## 🎨 Theme Support

Toggle between dark and light modes using the sun/moon icon in the header. Theme preference is persisted in localStorage.

## 💾 Data Persistence

### Export Dashboard
Click the download icon in the header to export your dashboard configuration as a JSON file.

### Import Dashboard
Click the upload icon and select a previously exported JSON file to restore a dashboard configuration.

## 📱 Responsive Design

The dashboard is fully responsive:
- **Desktop**: 12-column grid layout
- **Tablet**: 6-column grid layout  
- **Mobile**: 2-column grid layout

## ⚡ Performance Optimizations

- **Component Lazy Loading**: Modals are conditionally rendered
- **Memoization**: Heavy computations are cached using useMemo
- **Efficient Re-renders**: Zustand selectors prevent unnecessary updates
- **API Caching**: Reduces redundant network requests
- **Code Splitting**: Next.js automatic code splitting

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl + N` | Add new widget |
| `Ctrl + T` | Open templates |
| `Ctrl + Shift + D` | Toggle dark/light theme |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## 📄 License

This project is open source and available under the MIT License.

---

<div align="center">
  <strong>Created with ❤️ by Tanushree Mishra</strong>
  <br>
  <em>Groww SDE Intern Assignment</em>
</div>
