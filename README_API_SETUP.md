# inveStier - API Setup & Interactive Charts

## 🚀 Quick Start

### Using Demo Mode (Default)
The app works out of the box with simulated market data. Just run:
```bash
bun install
bun run dev
```

### Enabling Real Market Data

#### 1. Get Alpha Vantage API Key (Free)
- Visit: https://www.alphavantage.co/support/#api-key
- Sign up for a free API key
- Free tier includes: 5 calls/minute, 500 calls/day

#### 2. Configure Environment
Create `.env.local` in project root:
```bash
NEXT_PUBLIC_USE_REAL_API=true
NEXT_PUBLIC_ALPHA_VANTAGE_KEY=your_api_key_here
```

#### 3. Restart Server
```bash
bun run dev
```

## 📊 Interactive Candlestick Charts

### Features
- **Zoom & Pan**: Scroll to zoom, drag to pan
- **Timeframes**: 1M, 3M, 6M, 1Y, ALL
- **Volume Display**: Toggle volume histogram
- **Fullscreen Mode**: Maximize for detailed analysis
- **Real-time Data**: Updates from API or simulated
- **Professional Design**: TradingView lightweight-charts

### How to Use
1. Click "Candlestick Chart" button on dashboard
2. Or click chart icon on any stock card
3. Scroll to zoom in/out
4. Click and drag to pan
5. Hover for exact values
6. Toggle volume on/off
7. Switch timeframes
8. Click fullscreen for expanded view

## 🔌 API Integration

### Connection Status
Check header for API status:
- 🟢 Connected to live data
- ⚫ Using simulated data

### Supported Features
- Real-time stock quotes
- Historical OHLCV data
- Multiple stock fetching
- Automatic fallback to mock data

### Rate Limits (Free Tier)
- 5 API calls per minute
- 500 API calls per day
- Auto-throttling enabled

## 📁 Project Structure

```
investier/
 src/
   ├── lib/
   │   ├── marketDataApi.ts    # API integration
   │   └── mockData.ts         # Fallback data
   ├── components/
   │   ├── CandlestickChart.tsx  # Interactive charts
   │   ├── ApiStatus.tsx         # Connection indicator
   │   └── ...                   # Other components
   └── app/
       └── page.tsx              # Main dashboard
 .env.local.example          # Environment template
 .same/
    ├── api-integration-guide.md    # API documentation
    └── candlestick-chart-guide.md  # Chart documentation
```

## 🛠️ Technical Stack

- **Framework**: Next.js 15
- **Charts**: lightweight-charts 5.0.9
- **API**: Alpha Vantage
- **HTTP**: Axios
- **Styling**: Tailwind CSS

## 📖 Documentation

See `.same/` directory for detailed guides:
- `api-integration-guide.md` - API setup and usage
- `candlestick-chart-guide.md` - Chart features and controls
- `project-overview.md` - Complete feature list

## 🐛 Troubleshooting

### Charts Not Loading
- Check API key in `.env.local`
- Verify internet connection
- Check browser console for errors
- Try refreshing the page

### API Rate Limit Exceeded
- Wait 1 minute for rate limit reset
- Reduce polling frequency
- Consider caching responses
- Upgrade to paid API tier

### Environment Variables Not Working
- File must be named `.env.local` exactly
- Restart dev server after changes
- Clear browser cache
- Check for typos in variable names

## 🎯 Key Features

### Dashboard
- Portfolio overview with real-time values
- Active alerts with urgency indicators
- Predictive analytics with AI forecasts
- Interactive stock watchlist
- Trading statistics

### Charts
- Professional candlestick visualization
- Volume histogram overlay
- Multiple timeframe support
- Zoom and pan controls
- Fullscreen mode
- Modal view for detailed analysis

### API Integration
- Real market data from Alpha Vantage
- Automatic fallback to simulated data
- Rate limit handling
- Error recovery
- Connection status indicator

## 🔐 Security Notes

- Never commit `.env.local` to Git
- Keep API keys private
- Frontend API keys are visible to users
- For production, use backend proxy

## 📞 Support

For issues or questions:
- Check documentation in `.same/` directory
- Review troubleshooting section
- Verify environment configuration
- Test with demo mode first

## 🚀 Next Steps

1. Try the demo mode first
2. Get API key when ready
3. Configure `.env.local`
4. Explore interactive charts
5. Test different timeframes
6. Enable real market data
7. Monitor API usage

Enjoy trading with inveStier! 📈
