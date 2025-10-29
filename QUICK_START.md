# 🚀 InveStier - Quick Start Guide

Get your stock trading platform up and running in 5 minutes!

## 📦 What You Got

- **Full-featured stock trading platform** built with Next.js 15
- **Interactive candlestick charts** with zoom and pan
- **AI-powered predictions** and recommendations
- **Real-time price updates** (simulated)
- **Complete authentication system**
- **Fully responsive design** (mobile, tablet, desktop)
- **Production-ready code**

## ⚡ Quick Setup (Windows)

### 1. Install Bun (Recommended)
Open PowerShell as Administrator:
```powershell
powershell -c "irm bun.sh/install.ps1|iex"
```

Or use Node.js: Download from https://nodejs.org/

### 2. Install Dependencies
```powershell
cd C:\path\to\investier
bun install
```

### 3. Start Development Server
```powershell
bun run dev
```

### 4. Open in Browser
Visit: http://localhost:3000

**That's it!** 🎉 Your trading platform is running!

## 🎮 Try These Features

1. **Search Stocks** - Press `Ctrl + K` or click search box
   - Type "AAPL" to find Apple
   - Select a stock to view details

2. **View Charts** - Click "Candlestick Chart" button
   - Scroll to zoom
   - Click and drag to pan
   - Toggle volume histogram

3. **Sign In** - Click "Sign In" in header
   - Create account with any email
   - User profile appears in header

4. **Navigate Tabs**
   - **Dashboard** - Portfolio overview
   - **Trade** - Trading interface
   - **Learn** - Educational modules
   - **Settings** - Customize preferences

## 🎨 Customize Your Brand

### Change App Name
Edit `src/lib/config.ts`:
```typescript
app: {
  name: 'YourAppName',  // Change this!
  tagline: 'Your tagline here',
}
```

### Change Colors
```typescript
branding: {
  colors: {
    primary: 'blue', // Options: emerald, blue, purple, rose, amber
  },
}
```

### Change Default Stocks
```typescript
trading: {
  defaultStocks: ['AAPL', 'MSFT', 'GOOGL'], // Add your stocks
}
```

Save and refresh browser - changes appear instantly!

## 🌐 Deploy to Production

### Option 1: Vercel (Easiest)
```bash
# Install Vercel CLI
bun install -g vercel

# Deploy
vercel
```

### Option 2: Netlify
1. Build: `bun run build`
2. Upload `.next` folder to Netlify
3. Done!

## 📚 Full Documentation

- **CUSTOMIZATION.md** - Complete customization guide
- **MAINTENANCE_GUIDE.md** - How to maintain and update
- **README_API_SETUP.md** - Connect to real stock APIs
- **BUSINESS_MODELS.md** - Monetization strategies
- **WINDOWS_TESTING_GUIDE.md** - Comprehensive testing

## 🆘 Need Help?

### Common Issues

**"bun: command not found"**
- Use npm instead: `npm install && npm run dev`

**Port 3000 already in use**
- Use different port: `bun run dev -- -p 3001`

**Build fails**
- Delete `.next` folder
- Run `bun install` again
- Try `bun run build`

### Support Options

Based on your license:
- **Regular License** - Check documentation
- **Extended License** - Email support (if included)
- **Custom License** - Priority support

## ✅ Production Checklist

Before going live:

- [ ] Change app name in `config.ts`
- [ ] Update branding colors
- [ ] Add your logo (optional)
- [ ] Connect real API (see README_API_SETUP.md)
- [ ] Test on mobile devices
- [ ] Run `bun run build`
- [ ] Deploy to hosting platform
- [ ] Set up custom domain
- [ ] Add analytics (optional)

## 🎯 What's Next?

1. **Customize branding** - Make it yours!
2. **Connect real API** - Get live market data
3. **Add your features** - Extend functionality
4. **Deploy and launch** - Go live!

## 💡 Pro Tips

1. **Use search shortcuts** - `Ctrl/⌘ + K` opens search anywhere
2. **Test on mobile** - Responsive design works great
3. **Check console** - F12 to see any errors
4. **Read CUSTOMIZATION.md** - Tons of config options
5. **Join communities** - Get help from other developers

## 🚀 Ready to Build!

You now have a professional stock trading platform. Customize it, deploy it, and launch your product!

**Questions?** Check the documentation files or contact support.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
