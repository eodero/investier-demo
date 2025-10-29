/**
 * CUSTOMIZATION CONFIG
 *
 * This file contains all the main settings you can customize without touching the code.
 * Change these values to personalize your trading app!
 */

export const AppConfig = {
  // ========================================
  // BRANDING
  // ========================================
  appName: 'inveStier',
  tagline: 'AI-powered trading insights and real-time market analysis',

  // ========================================
  // COLORS (Tailwind CSS classes)
  // ========================================
  colors: {
    primary: 'emerald', // Options: emerald, blue, purple, rose, orange, etc.
    // Used for: buttons, accents, highlights
    // To change: Replace 'emerald' with any Tailwind color name

    success: 'emerald',
    danger: 'rose',
    warning: 'amber',
    info: 'blue',
  },

  // ========================================
  // FEATURES (Enable/Disable)
  // ========================================
  features: {
    authentication: true,        // Show sign in/sign up
    candlestickCharts: true,     // Interactive charts
    predictiveAnalytics: true,   // AI predictions
    alerts: true,                // Buy/sell alerts
    scenarioSimulator: true,     // What-if simulator
    educationalModule: true,     // Learning content
    riskIndicator: true,         // Risk metrics
    apiIntegration: true,        // Real API support
  },

  // ========================================
  // API SETTINGS
  // ========================================
  api: {
    // Toggle between real API and mock data
    useMockData: true, // Set to false to use real Alpha Vantage API

    // API endpoints (add your own if needed)
    endpoints: {
      alphaVantage: 'https://www.alphavantage.co/query',
      // Add more APIs here as needed
    },
  },

  // ========================================
  // DASHBOARD SETTINGS
  // ========================================
  dashboard: {
    defaultStocks: ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA', 'AMZN'],
    refreshInterval: 3000, // milliseconds (3 seconds)
    maxWatchlistItems: 12,
    showMarketStatus: true,
  },

  // ========================================
  // PORTFOLIO SETTINGS
  // ========================================
  portfolio: {
    defaultCurrency: 'USD',
    showCashBalance: true,
    showRiskScore: true,
    defaultRiskProfile: 'moderate' as const,
  },

  // ========================================
  // CHART SETTINGS
  // ========================================
  charts: {
    defaultTimeframe: '3M' as const,
    availableTimeframes: ['1M', '3M', '6M', '1Y', 'ALL'] as const,
    showVolume: true,
    candlestickColors: {
      up: '#10b981',   // Green
      down: '#f43f5e', // Red
    },
  },

  // ========================================
  // ALERTS SETTINGS
  // ========================================
  alerts: {
    maxActiveAlerts: 10,
    urgencyLevels: ['low', 'medium', 'high', 'critical'] as const,
    autoRefresh: true,
    refreshInterval: 60000, // 1 minute
  },

  // ========================================
  // EDUCATIONAL CONTENT
  // ========================================
  education: {
    showForBeginners: true,
    requiredAuthToAccess: false, // Set true to require login
  },

  // ========================================
  // SUPPORT & LINKS
  // ========================================
  support: {
    email: 'support@investier.com',
    discord: 'https://discord.gg/investier',
    documentation: 'https://docs.investier.com',
    github: 'https://github.com/yourusername/investier',
  },

  // ========================================
  // SEO & META
  // ========================================
  seo: {
    title: 'inveStier - AI-Powered Stock Trading Platform',
    description: 'Make smarter investment decisions with AI-powered predictions, real-time alerts, and advanced analytics.',
    keywords: 'stock trading, AI trading, market analysis, investment platform',
    ogImage: '/og-image.png',
  },
};

/**
 * QUICK CUSTOMIZATION GUIDE:
 *
 * 1. CHANGE COLORS:
 *    - Edit AppConfig.colors.primary to: 'blue', 'purple', 'orange', etc.
 *    - Colors automatically apply throughout the app
 *
 * 2. ENABLE/DISABLE FEATURES:
 *    - Set any feature to false to hide it
 *    - Example: features.authentication = false (removes login)
 *
 * 3. CHANGE BRANDING:
 *    - Update appName and tagline
 *    - Replace logo in /public folder
 *
 * 4. SWITCH TO REAL API:
 *    - Set api.useMockData = false
 *    - Add API key in .env.local
 *
 * 5. CUSTOMIZE STOCKS:
 *    - Edit dashboard.defaultStocks array
 *    - Add/remove stock symbols as needed
 *
 * For more advanced customization, see CUSTOMIZATION.md
 */

// Export individual configs for easy imports
export const { colors, features, api, dashboard, portfolio, charts, alerts, education, support, seo } = AppConfig;
