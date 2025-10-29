'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { StockCard } from '@/components/StockCard';
import { AlertPanel } from '@/components/AlertPanel';
import { PortfolioOverview } from '@/components/PortfolioOverview';
import { PredictiveChart } from '@/components/PredictiveChart';
import { RecommendationsPanel } from '@/components/RecommendationsPanel';
import { ScenarioSimulator } from '@/components/ScenarioSimulator';
import { EducationalModule } from '@/components/EducationalModule';
import { TradingStats } from '@/components/TradingStats';
import { RiskIndicator } from '@/components/RiskIndicator';
import { CandlestickChart } from '@/components/CandlestickChart';
import { AuthModal } from '@/components/AuthModal';
import { SearchModal } from '@/components/SearchModal';
import { mockStocks, mockAlerts, mockPortfolio, mockRecommendations, mockPredictions } from '@/lib/mockData';
import { isMarketOpen, getMarketStatusText, getCurrentETTime } from '@/lib/marketHours';
import type { Stock } from '@/types';
import { BarChart3, X } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedStock, setSelectedStock] = useState<Stock>(mockStocks[0]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState(() => isMarketOpen());
  const [marketStatusText, setMarketStatusText] = useState(() => getMarketStatusText());
  const [etTime, setEtTime] = useState(() => getCurrentETTime());
  const [showCandlestickChart, setShowCandlestickChart] = useState(false);
  const [chartSymbol, setChartSymbol] = useState('AAPL');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Update time and market status every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setMarketStatus(isMarketOpen());
      setMarketStatusText(getMarketStatusText());
      setEtTime(getCurrentETTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // ESC key to close chart modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showCandlestickChart) {
        setShowCandlestickChart(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [showCandlestickChart]);

  // CMD/CTRL + K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearchModal(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectedPrediction = mockPredictions.find(p => p.symbol === selectedStock.symbol) || mockPredictions[0];

  const openChart = (symbol: string) => {
    setChartSymbol(symbol);
    setShowCandlestickChart(true);
  };

  const handleAuth = (email: string, name?: string) => {
    // Here you would integrate with your auth provider
    // For demo purposes, we'll just set the user
    setUser({
      name: name || email.split('@')[0],
      email: email
    });
    // Save to localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify({ name: name || email.split('@')[0], email }));
    }
  };

  const handleSignOut = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  };

  // Load user from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={user}
        onAuthClick={() => setShowAuthModal(true)}
        onSignOut={handleSignOut}
        onSearchClick={() => setShowSearchModal(true)}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuth={handleAuth}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        onSelectStock={(stock) => {
          setSelectedStock(stock);
          setActiveTab('dashboard');
        }}
      />

      {/* Candlestick Chart Modal */}
      {showCandlestickChart && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setShowCandlestickChart(false)}
        >
          <div className="relative w-full max-w-7xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-emerald-500" />
                {chartSymbol} - Candlestick Chart
              </h2>
              <button
                onClick={() => setShowCandlestickChart(false)}
                className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-zinc-800 hover:border-zinc-600"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>
            <CandlestickChart symbol={chartSymbol} height={600} />
            <div className="mt-3 text-center text-xs text-zinc-500">
              Click outside the chart or press ESC to close
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Hero Section */}
            <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/50 to-purple-500/10 border border-zinc-800 p-6 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-white">Welcome to inveStier</h1>
                  <p className="mt-2 text-zinc-400">
                    AI-powered trading insights and real-time market analysis
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-zinc-500">Market Status</div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${marketStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                    <span className={`text-sm font-medium ${marketStatus.isOpen ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {marketStatus.isOpen ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-zinc-500" suppressHydrationWarning>
                    {etTime} ET
                  </div>
                  {marketStatus.reason && !marketStatus.isOpen && (
                    <div className="mt-1 text-xs text-zinc-600" suppressHydrationWarning>
                      {marketStatus.reason}
                    </div>
                  )}
                </div>
              </div>
              <TradingStats />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Portfolio & Alerts */}
              <div className="space-y-6">
                <PortfolioOverview portfolio={mockPortfolio} />
                <RiskIndicator riskScore={42} riskProfile="moderate" />
                <AlertPanel alerts={mockAlerts} />
              </div>

              {/* Middle Column - Charts & Predictions */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">Price Analysis</h2>
                    <p className="text-sm text-zinc-400">AI-powered forecasting for {selectedStock.symbol}</p>
                  </div>
                  <button
                    onClick={() => openChart(selectedStock.symbol)}
                    className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-500 transition-all hover:bg-emerald-500/20"
                  >
                    <BarChart3 className="h-4 w-4" />
                    Candlestick Chart
                  </button>
                </div>
                <PredictiveChart stock={selectedStock} prediction={selectedPrediction} />

                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Watchlist</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockStocks.slice(0, 6).map((stock) => (
                      <div key={stock.symbol} className="relative group">
                        <StockCard
                          stock={stock}
                          onSelect={() => setSelectedStock(stock)}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openChart(stock.symbol);
                          }}
                          className="absolute top-3 right-3 rounded-lg bg-zinc-900/90 p-2 opacity-0 transition-all hover:bg-emerald-500/20 group-hover:opacity-100"
                          title="View candlestick chart"
                        >
                          <BarChart3 className="h-4 w-4 text-emerald-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations Section */}
            <div className="mt-6">
              <RecommendationsPanel recommendations={mockRecommendations} />
            </div>
          </div>
        )}

        {activeTab === 'trade' && (
          <div className="space-y-6">
            <CandlestickChart symbol={selectedStock.symbol} height={400} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Quick Trade</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-zinc-400">Stock Symbol</label>
                    <input
                      type="text"
                      className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      placeholder="e.g. AAPL"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-zinc-400">Quantity</label>
                      <input
                        type="number"
                        className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        placeholder="100"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-zinc-400">Order Type</label>
                      <select className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
                        <option>Market</option>
                        <option>Limit</option>
                        <option>Stop Loss</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-3 font-medium text-white transition-all hover:from-emerald-600 hover:to-emerald-700">
                      Buy
                    </button>
                    <button className="rounded-lg bg-gradient-to-r from-rose-500 to-rose-600 px-6 py-3 font-medium text-white transition-all hover:from-rose-600 hover:to-rose-700">
                      Sell
                    </button>
                  </div>
                </div>
              </div>

              <RecommendationsPanel recommendations={mockRecommendations} />
            </div>

            <ScenarioSimulator />
            </div>
          </div>
        )}

        {activeTab === 'learn' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EducationalModule />
            <div className="space-y-6">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                <h2 className="text-xl font-bold text-white mb-4">Market Insights</h2>
                <div className="space-y-4">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-blue-500/10 p-2">
                        <span className="text-lg">📊</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Understanding RSI</h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          The Relative Strength Index (RSI) measures momentum. Values below 30 indicate oversold conditions, while above 70 suggests overbought.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-purple-500/10 p-2">
                        <span className="text-lg">🎯</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Risk Management</h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          Never risk more than 1-2% of your portfolio on a single trade. Use stop-losses to protect your capital.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-emerald-500/10 p-2">
                        <span className="text-lg">💡</span>
                      </div>
                      <div>
                        <h3 className="font-medium text-white">Diversification</h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          Spread your investments across different sectors and asset classes to reduce overall portfolio risk.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <AlertPanel alerts={mockAlerts} />
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-3xl">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Settings</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Risk Profile</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {['Conservative', 'Moderate', 'Aggressive'].map((profile) => (
                      <button
                        key={profile}
                        className={`rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                          profile === 'Moderate'
                            ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500'
                            : 'border-zinc-800 bg-zinc-800/30 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        {profile}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Alert Preferences</h3>
                  <div className="space-y-3">
                    {[
                      { label: 'Email Notifications', enabled: true },
                      { label: 'Push Notifications', enabled: true },
                      { label: 'SMS Alerts', enabled: false }
                    ].map((pref) => (
                      <div key={pref.label} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/30 p-4">
                        <span className="text-sm text-zinc-300">{pref.label}</span>
                        <button
                          className={`relative h-6 w-11 rounded-full transition-colors ${
                            pref.enabled ? 'bg-emerald-500' : 'bg-zinc-700'
                          }`}
                        >
                          <span
                            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                              pref.enabled ? 'left-6' : 'left-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-white mb-3">Trading Preferences</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-zinc-400">Default Stop Loss %</label>
                      <input
                        type="number"
                        defaultValue="5"
                        className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400">Default Take Profit %</label>
                      <input
                        type="number"
                        defaultValue="10"
                        className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>

                <button className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-3 font-medium text-white transition-all hover:from-emerald-600 hover:to-emerald-700">
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
