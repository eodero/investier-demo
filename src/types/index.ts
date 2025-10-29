export type RiskProfile = 'conservative' | 'moderate' | 'aggressive';

export type TradeAction = 'buy' | 'sell' | 'hold' | 'short';

export interface Stock {
  symbol: string;
  name: string;
  currentPrice: number;
  previousClose: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high52Week: number;
  low52Week: number;
  peRatio?: number;
  beta?: number;
  dividend?: number;
}

export interface PricePoint {
  time: string;
  price: number;
  volume?: number;
}

export interface Prediction {
  symbol: string;
  currentPrice: number;
  predictedPrice: number;
  confidence: number;
  timeframe: '1D' | '1W' | '1M' | '3M' | '1Y';
  trend: 'bullish' | 'bearish' | 'neutral';
  factors: string[];
}

export interface Alert {
  id: string;
  symbol: string;
  action: TradeAction;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  reasoning: string[];
  indicators: {
    rsi?: number;
    macd?: number;
    sentiment?: number;
    volatility?: number;
  };
  timestamp: Date;
}

export interface Position {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  totalValue: number;
  totalCost: number;
  gainLoss: number;
  gainLossPercent: number;
}

export interface Portfolio {
  totalValue: number;
  cashBalance: number;
  todayChange: number;
  todayChangePercent: number;
  allTimeGainLoss: number;
  allTimeGainLossPercent: number;
  positions: Position[];
}

export interface Recommendation {
  symbol: string;
  action: TradeAction;
  confidence: number;
  targetPrice?: number;
  stopLoss?: number;
  reasoning: string;
  indicators: {
    name: string;
    value: string | number;
    signal: 'positive' | 'negative' | 'neutral';
  }[];
  newsSentiment: number;
  technicalScore: number;
  fundamentalScore: number;
}

export interface ScenarioResult {
  action: string;
  expectedReturn: number;
  risk: number;
  probability: number;
  timeframe: string;
  breakdown: {
    bestCase: number;
    worstCase: number;
    mostLikely: number;
  };
}

export interface UserSettings {
  riskProfile: RiskProfile;
  alertPreferences: {
    email: boolean;
    push: boolean;
    minUrgency: Alert['urgency'];
  };
  tradingPreferences: {
    autoRebalance: boolean;
    stopLossDefault: number;
    takeProfitDefault: number;
  };
}
