import type { Stock, Alert, Position, Portfolio, Recommendation, Prediction, PricePoint, ScenarioResult } from '@/types';

// Generate realistic stock data
export const mockStocks: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    currentPrice: 178.45,
    previousClose: 175.20,
    change: 3.25,
    changePercent: 1.86,
    volume: 52340000,
    marketCap: 2800000000000,
    high52Week: 199.62,
    low52Week: 164.08,
    peRatio: 29.5,
    beta: 1.24,
    dividend: 0.96
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    currentPrice: 412.80,
    previousClose: 408.15,
    change: 4.65,
    changePercent: 1.14,
    volume: 21450000,
    marketCap: 3070000000000,
    high52Week: 430.82,
    low52Week: 309.45,
    peRatio: 36.8,
    beta: 0.91
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    currentPrice: 141.25,
    previousClose: 143.60,
    change: -2.35,
    changePercent: -1.64,
    volume: 18920000,
    marketCap: 1780000000000,
    high52Week: 155.33,
    low52Week: 121.46,
    peRatio: 27.2,
    beta: 1.05
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    currentPrice: 242.84,
    previousClose: 238.72,
    change: 4.12,
    changePercent: 1.73,
    volume: 98760000,
    marketCap: 771000000000,
    high52Week: 299.29,
    low52Week: 138.80,
    peRatio: 75.4,
    beta: 2.01
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    currentPrice: 495.22,
    previousClose: 501.30,
    change: -6.08,
    changePercent: -1.21,
    volume: 35680000,
    marketCap: 1220000000000,
    high52Week: 502.66,
    low52Week: 108.13,
    peRatio: 89.7,
    beta: 1.68
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    currentPrice: 178.35,
    previousClose: 176.12,
    change: 2.23,
    changePercent: 1.27,
    volume: 42310000,
    marketCap: 1840000000000,
    high52Week: 191.70,
    low52Week: 118.35,
    peRatio: 68.9,
    beta: 1.15
  }
];

export function generatePriceHistory(basePrice: number, days: number = 30): PricePoint[] {
  const points: PricePoint[] = [];
  let price = basePrice;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Random walk with slight upward bias
    const change = (Math.random() - 0.48) * (basePrice * 0.02);
    price = Math.max(price + change, basePrice * 0.8);

    points.push({
      time: date.toISOString(),
      price: Number.parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 10000000
    });
  }

  return points;
}

export const mockAlerts: Alert[] = [
  {
    id: '1',
    symbol: 'TSLA',
    action: 'buy',
    urgency: 'high',
    message: 'Strong buy signal detected for Tesla',
    reasoning: [
      'RSI indicates oversold condition (28.5)',
      'Positive earnings surprise expected',
      'Breaking above 200-day MA',
      'Institutional buying pressure increased 15%'
    ],
    indicators: {
      rsi: 28.5,
      macd: 2.34,
      sentiment: 0.72,
      volatility: 0.45
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 15)
  },
  {
    id: '2',
    symbol: 'NVDA',
    action: 'hold',
    urgency: 'medium',
    message: 'Consider holding NVIDIA position',
    reasoning: [
      'Approaching resistance at $500',
      'Mixed signals from volume analysis',
      'Sector rotation may impact short-term',
      'Strong fundamentals support long-term hold'
    ],
    indicators: {
      rsi: 62.3,
      macd: -0.87,
      sentiment: 0.58,
      volatility: 0.38
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 45)
  },
  {
    id: '3',
    symbol: 'GOOGL',
    action: 'sell',
    urgency: 'critical',
    message: 'Exit recommendation for Alphabet',
    reasoning: [
      'Breaking below key support level',
      'Negative news sentiment (-0.65)',
      'Decreasing volume indicates weak demand',
      'Technical indicators show bearish divergence'
    ],
    indicators: {
      rsi: 72.8,
      macd: -1.52,
      sentiment: -0.65,
      volatility: 0.52
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 5)
  }
];

export const mockPortfolio: Portfolio = {
  totalValue: 127845.32,
  cashBalance: 12450.00,
  todayChange: 1876.45,
  todayChangePercent: 1.49,
  allTimeGainLoss: 23456.78,
  allTimeGainLossPercent: 22.47,
  positions: [
    {
      symbol: 'AAPL',
      shares: 100,
      avgCost: 165.30,
      currentPrice: 178.45,
      totalValue: 17845.00,
      totalCost: 16530.00,
      gainLoss: 1315.00,
      gainLossPercent: 7.96
    },
    {
      symbol: 'MSFT',
      shares: 50,
      avgCost: 385.20,
      currentPrice: 412.80,
      totalValue: 20640.00,
      totalCost: 19260.00,
      gainLoss: 1380.00,
      gainLossPercent: 7.17
    },
    {
      symbol: 'TSLA',
      shares: 75,
      avgCost: 215.40,
      currentPrice: 242.84,
      totalValue: 18213.00,
      totalCost: 16155.00,
      gainLoss: 2058.00,
      gainLossPercent: 12.74
    },
    {
      symbol: 'NVDA',
      shares: 40,
      avgCost: 445.60,
      currentPrice: 495.22,
      totalValue: 19808.80,
      totalCost: 17824.00,
      gainLoss: 1984.80,
      gainLossPercent: 11.14
    }
  ]
};

export const mockRecommendations: Recommendation[] = [
  {
    symbol: 'AAPL',
    action: 'buy',
    confidence: 85,
    targetPrice: 195.00,
    stopLoss: 172.00,
    reasoning: 'Strong technical setup with positive fundamentals. Recent product launches showing strong demand. AI initiatives gaining traction.',
    indicators: [
      { name: 'RSI (14)', value: 45.2, signal: 'positive' },
      { name: 'MACD', value: '1.34 (Bullish)', signal: 'positive' },
      { name: 'P/E Ratio', value: 29.5, signal: 'neutral' },
      { name: 'Revenue Growth', value: '8.2% YoY', signal: 'positive' }
    ],
    newsSentiment: 0.78,
    technicalScore: 82,
    fundamentalScore: 88
  },
  {
    symbol: 'AMZN',
    action: 'buy',
    confidence: 78,
    targetPrice: 192.00,
    stopLoss: 170.00,
    reasoning: 'AWS growth accelerating, e-commerce margins improving. Cloud AI services gaining market share.',
    indicators: [
      { name: 'RSI (14)', value: 52.8, signal: 'neutral' },
      { name: 'Volume Trend', value: '+12% above avg', signal: 'positive' },
      { name: 'Operating Margin', value: '5.8%', signal: 'positive' },
      { name: 'Cloud Market Share', value: '32%', signal: 'positive' }
    ],
    newsSentiment: 0.65,
    technicalScore: 75,
    fundamentalScore: 81
  }
];

export const mockPredictions: Prediction[] = [
  {
    symbol: 'AAPL',
    currentPrice: 178.45,
    predictedPrice: 195.30,
    confidence: 76,
    timeframe: '3M',
    trend: 'bullish',
    factors: ['Seasonal demand pattern', 'AI features adoption', 'Services revenue growth', 'Market sentiment']
  },
  {
    symbol: 'TSLA',
    currentPrice: 242.84,
    predictedPrice: 285.60,
    confidence: 68,
    timeframe: '3M',
    trend: 'bullish',
    factors: ['Production ramp-up', 'Energy storage demand', 'Autonomous driving progress', 'China market recovery']
  },
  {
    symbol: 'GOOGL',
    currentPrice: 141.25,
    predictedPrice: 135.40,
    confidence: 71,
    timeframe: '1M',
    trend: 'bearish',
    factors: ['Regulatory headwinds', 'AI competition', 'Ad spending slowdown', 'Technical breakdown']
  }
];

export function generateScenarioResults(symbol: string, investment: number): ScenarioResult[] {
  return [
    {
      action: `Buy ${symbol} and hold for 3 months`,
      expectedReturn: investment * 0.12,
      risk: 0.35,
      probability: 0.68,
      timeframe: '3 months',
      breakdown: {
        bestCase: investment * 0.28,
        worstCase: investment * -0.08,
        mostLikely: investment * 0.12
      }
    },
    {
      action: `Buy ${symbol} with stop-loss at -5%`,
      expectedReturn: investment * 0.08,
      risk: 0.15,
      probability: 0.72,
      timeframe: '3 months',
      breakdown: {
        bestCase: investment * 0.22,
        worstCase: investment * -0.05,
        mostLikely: investment * 0.08
      }
    },
    {
      action: `Sell covered calls on ${symbol}`,
      expectedReturn: investment * 0.15,
      risk: 0.25,
      probability: 0.75,
      timeframe: '3 months',
      breakdown: {
        bestCase: investment * 0.18,
        worstCase: investment * 0.05,
        mostLikely: investment * 0.15
      }
    },
    {
      action: 'Hold cash and wait for better entry',
      expectedReturn: investment * 0.01,
      risk: 0.05,
      probability: 0.95,
      timeframe: '3 months',
      breakdown: {
        bestCase: investment * 0.015,
        worstCase: investment * 0.005,
        mostLikely: investment * 0.01
      }
    }
  ];
}

// Simulate real-time price updates
export function getRealtimePrice(stock: Stock): number {
  const volatility = stock.beta || 1;
  const maxChange = stock.currentPrice * 0.002 * volatility; // 0.2% max change
  const change = (Math.random() - 0.5) * maxChange;
  return Number.parseFloat((stock.currentPrice + change).toFixed(2));
}
