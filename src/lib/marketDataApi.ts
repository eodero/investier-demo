import axios from 'axios';
import type { Stock, PricePoint } from '@/types';
import { mockStocks, generatePriceHistory } from './mockData';

// API Configuration
const ALPHA_VANTAGE_KEY = process.env.NEXT_PUBLIC_ALPHA_VANTAGE_KEY || 'demo';
const USE_REAL_API = process.env.NEXT_PUBLIC_USE_REAL_API === 'true';

interface AlphaVantageQuote {
  'Global Quote': {
    '01. symbol': string;
    '02. open': string;
    '03. high': string;
    '04. low': string;
    '05. price': string;
    '06. volume': string;
    '07. latest trading day': string;
    '08. previous close': string;
    '09. change': string;
    '10. change percent': string;
  };
}

interface AlphaVantageTimeSeries {
  'Time Series (Daily)': {
    [date: string]: {
      '1. open': string;
      '2. high': string;
      '3. low': string;
      '4. close': string;
      '5. volume': string;
    };
  };
  'Meta Data': {
    '2. Symbol': string;
  };
}

export interface CandlestickData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Fetch real-time quote from Alpha Vantage
export async function fetchRealTimeQuote(symbol: string): Promise<Stock | null> {
  if (!USE_REAL_API) {
    return null;
  }

  try {
    const response = await axios.get<AlphaVantageQuote>(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`
    );

    const quote = response.data['Global Quote'];

    if (!quote || !quote['05. price']) {
      return null;
    }

    const currentPrice = Number.parseFloat(quote['05. price']);
    const previousClose = Number.parseFloat(quote['08. previous close']);
    const change = Number.parseFloat(quote['09. change']);
    const changePercent = Number.parseFloat(quote['10. change percent'].replace('%', ''));

    return {
      symbol: quote['01. symbol'],
      name: symbol, // We'd need another API call for the full name
      currentPrice,
      previousClose,
      change,
      changePercent,
      volume: Number.parseInt(quote['06. volume']),
      marketCap: 0, // Not available in this endpoint
      high52Week: 0,
      low52Week: 0
    };
  } catch (error) {
    console.error(`Error fetching quote for ${symbol}:`, error);
    return null;
  }
}

// Fetch historical data for candlestick chart
export async function fetchHistoricalData(
  symbol: string,
  days: number = 100
): Promise<CandlestickData[]> {
  if (!USE_REAL_API) {
    return generateMockCandlestickData(symbol, days);
  }

  try {
    const response = await axios.get<AlphaVantageTimeSeries>(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${ALPHA_VANTAGE_KEY}`
    );

    const timeSeries = response.data['Time Series (Daily)'];

    if (!timeSeries) {
      return generateMockCandlestickData(symbol, days);
    }

    const candlesticks: CandlestickData[] = [];
    const dates = Object.keys(timeSeries).slice(0, days);

    for (const date of dates.reverse()) {
      const data = timeSeries[date];
      candlesticks.push({
        time: date,
        open: Number.parseFloat(data['1. open']),
        high: Number.parseFloat(data['2. high']),
        low: Number.parseFloat(data['3. low']),
        close: Number.parseFloat(data['4. close']),
        volume: Number.parseFloat(data['5. volume'])
      });
    }

    return candlesticks;
  } catch (error) {
    console.error(`Error fetching historical data for ${symbol}:`, error);
    return generateMockCandlestickData(symbol, days);
  }
}

// Generate mock candlestick data
function generateMockCandlestickData(symbol: string, days: number): CandlestickData[] {
  const stock = mockStocks.find(s => s.symbol === symbol) || mockStocks[0];
  const basePrice = stock.currentPrice;
  const candlesticks: CandlestickData[] = [];

  let currentPrice = basePrice * 0.9; // Start 10% lower
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Generate OHLC data
    const open = currentPrice;
    const change = (Math.random() - 0.48) * (basePrice * 0.03); // Slight upward bias
    const close = Math.max(open + change, basePrice * 0.5);
    const high = Math.max(open, close) * (1 + Math.random() * 0.02);
    const low = Math.min(open, close) * (1 - Math.random() * 0.02);

    candlesticks.push({
      time: date.toISOString().split('T')[0],
      open: Number.parseFloat(open.toFixed(2)),
      high: Number.parseFloat(high.toFixed(2)),
      low: Number.parseFloat(low.toFixed(2)),
      close: Number.parseFloat(close.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 10000000
    });

    currentPrice = close;
  }

  return candlesticks;
}

// Fetch multiple stocks at once
export async function fetchMultipleQuotes(symbols: string[]): Promise<Map<string, Stock>> {
  const quotes = new Map<string, Stock>();

  for (const symbol of symbols) {
    const quote = await fetchRealTimeQuote(symbol);
    if (quote) {
      quotes.set(symbol, quote);
    } else {
      // Fallback to mock data
      const mockStock = mockStocks.find(s => s.symbol === symbol);
      if (mockStock) {
        quotes.set(symbol, mockStock);
      }
    }
  }

  return quotes;
}

// Get stock with fallback to mock data
export async function getStock(symbol: string): Promise<Stock> {
  const realQuote = await fetchRealTimeQuote(symbol);
  if (realQuote) {
    return realQuote;
  }

  // Fallback to mock data
  const mockStock = mockStocks.find(s => s.symbol === symbol);
  return mockStock || mockStocks[0];
}

// Check API health
export async function checkApiHealth(): Promise<boolean> {
  if (!USE_REAL_API) {
    return false;
  }

  try {
    const quote = await fetchRealTimeQuote('AAPL');
    return quote !== null;
  } catch {
    return false;
  }
}

// Get API status message
export function getApiStatusMessage(): string {
  if (!USE_REAL_API) {
    return 'Using simulated market data (Demo Mode)';
  }

  if (ALPHA_VANTAGE_KEY === 'demo') {
    return 'Using demo API key - limited to 5 requests per minute';
  }

  return 'Connected to live market data';
}
