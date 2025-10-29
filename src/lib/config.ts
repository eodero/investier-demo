/**
 * 🎨 INVESTIER CONFIGURATION
 *
 * This file contains all the main settings you can customize without touching other code.
 * Perfect for buyers who want to quickly personalize the template.
 */

export const APP_CONFIG = {
  // 📱 App Information
  app: {
    name: 'inveStier',
    tagline: 'AI-powered trading insights and real-time market analysis',
    description: 'Smart stock trading platform with predictive analytics',
    url: 'https://investier.com', // Change to your domain
    email: 'support@investier.com', // Change to your support email
  },

  // 🎨 Branding & Theme
  branding: {
    logo: {
      text: 'inveStier', // Change this to your brand name
      showIcon: true,
    },
    colors: {
      primary: 'emerald', // Options: emerald, blue, purple, rose, amber
      // These map to Tailwind colors (emerald-500, blue-500, etc.)
    },
  },

  // 💰 Pricing (if selling as SaaS)
  pricing: {
    enabled: false, // Set to true if you want to show pricing
    currency: 'USD',
    plans: [
      { name: 'Basic', price: 29, interval: 'month' },
      { name: 'Pro', price: 99, interval: 'month' },
      { name: 'Enterprise', price: 299, interval: 'month' },
    ],
  },

  // 📊 Features Toggle
  features: {
    authentication: true, // Enable/disable auth modal
    candlestickCharts: true, // Enable/disable interactive charts
    predictiveAnalytics: true, // Enable/disable AI predictions
    portfolioTracking: true, // Enable/disable portfolio features
    alerts: true, // Enable/disable alert system
    scenarios: true, // Enable/disable what-if simulator
    education: true, // Enable/disable learning modules
    realTimeUpdates: true, // Enable/disable live price updates
  },

  // 📈 Trading Settings
  trading: {
    defaultStocks: ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA', 'AMZN'], // Stocks to show
    updateInterval: 3000, // Price update interval in milliseconds (3 seconds)
    chartTimeframes: ['1M', '3M', '6M', '1Y', 'ALL'], // Available timeframes
  },

  // 🔔 Alerts & Notifications
  notifications: {
    enabled: true,
    maxAlerts: 10, // Maximum number of active alerts to show
    urgencyLevels: ['low', 'medium', 'high', 'critical'],
  },

  // 📧 Support & Help
  support: {
    email: 'support@investier.com', // Change to your support email
    discord: '', // Optional: Your Discord invite link
    documentation: '/docs', // Link to documentation
    showIntercom: false, // Enable if you use Intercom
  },

  // 🌐 Social Links (Optional)
  social: {
    twitter: '', // Your Twitter/X handle
    linkedin: '', // Your LinkedIn URL
    github: '', // Your GitHub URL
  },

  // 🔧 API Configuration
  api: {
    useRealData: false, // Set to true when you have API keys configured
    alphaVantage: {
      enabled: false, // Enable when you have API key
      // API key should be in .env.local as NEXT_PUBLIC_ALPHA_VANTAGE_KEY
    },
    rateLimits: {
      enabled: true,
      requestsPerMinute: 5,
    },
  },

  // 📱 UI Settings
  ui: {
    showWelcomeMessage: true,
    showMarketStatus: true,
    showTradingStats: true,
    defaultTab: 'dashboard', // Options: dashboard, trade, learn, settings
    itemsPerPage: 10,
  },

  // 🎓 Educational Content
  education: {
    showForBeginners: true,
    showForAdvanced: true,
    lessonsEnabled: true,
  },

  // 🔒 Security Settings
  security: {
    requireEmailVerification: false, // Enable if using real auth
    passwordMinLength: 8,
    enableMFA: false, // Multi-factor authentication
  },

  // 📊 Analytics (Optional)
  analytics: {
    googleAnalytics: '', // Your GA4 ID (e.g., 'G-XXXXXXXXXX')
    plausible: false, // Set to true if using Plausible
    mixpanel: '', // Your Mixpanel token
  },

  // 🐛 Error Tracking (Optional)
  errorTracking: {
    sentry: {
      enabled: false,
      dsn: '', // Your Sentry DSN
    },
    logRocket: {
      enabled: false,
      appId: '', // Your LogRocket app ID
    },
  },

  // 💳 Payment Integration (if selling as SaaS)
  payments: {
    stripe: {
      enabled: false,
      publishableKey: '', // From .env.local
    },
    paddle: {
      enabled: false,
      vendorId: '',
    },
  },
};

/**
 * 🎯 QUICK CUSTOMIZATION GUIDE
 *
 * Most Common Changes:
 * 1. Change app name: Update APP_CONFIG.app.name
 * 2. Change colors: Update APP_CONFIG.branding.colors.primary
 * 3. Change email: Update APP_CONFIG.app.email
 * 4. Add your stocks: Update APP_CONFIG.trading.defaultStocks
 * 5. Enable real API: Set APP_CONFIG.api.useRealData = true
 *
 * For more advanced customization, see CUSTOMIZATION.md
 */

export default APP_CONFIG;
