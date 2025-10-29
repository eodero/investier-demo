# 🪟 InveStier - Windows Testing Guide

Complete guide for testing InveStier on Windows before selling.

## 📋 Prerequisites

### 1. Install Required Software

#### Option A: Bun (Recommended - Faster)
1. Open PowerShell as Administrator
2. Run:
   ```powershell
   powershell -c "irm bun.sh/install.ps1|iex"
   ```
3. Restart PowerShell
4. Verify: `bun --version`

#### Option B: Node.js (Alternative)
1. Download from https://nodejs.org/
2. Install LTS version (20.x or higher)
3. Restart terminal
4. Verify: `node --version` and `npm --version`

### 2. Optional Tools
- **Git for Windows**: https://git-scm.com/
- **VS Code**: https://code.visualstudio.com/
- **Windows Terminal**: From Microsoft Store (better than CMD)

## 🧪 Testing Steps

### Step 1: Clean the Project

```powershell
# Navigate to project folder
cd C:\path\to\investier

# Run cleanup script
powershell -ExecutionPolicy Bypass -File clean-for-sale.ps1
```

Or manually delete:
- `.same` folder
- `.next` folder
- `node_modules` folder
- `.env.local` file
- `tsconfig.tsbuildinfo` file

### Step 2: Install Dependencies

Using Bun:
```powershell
bun install
```

Using npm:
```powershell
npm install
```

**Expected time:** 30-60 seconds

**What to check:**
- No error messages
- `node_modules` folder created
- Lock file generated

### Step 3: Start Development Server

Using Bun:
```powershell
bun run dev
```

Using npm:
```powershell
npm run dev
```

**Expected output:**
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- Ready in 2.1s
```

### Step 4: Test in Browser

1. Open: http://localhost:3000
2. Wait for page to load (should be instant)

**What to verify:**
- Page loads without errors
- Logo and branding visible
- Navigation tabs work
- No console errors (F12 → Console)

### Step 5: Test Search Functionality

1. **Click search box** in header
   - Should open search modal

2. **Try keyboard shortcut:**
   - Press `Ctrl + K`
   - Search modal should open

3. **Search for stocks:**
   - Type "AAPL" → Should show Apple Inc.
   - Type "Tesla" → Should show TSLA
   - Type "Microsoft" → Should show MSFT
   - Clear search → Should show all stocks

4. **Select a stock:**
   - Click on a stock from results
   - Should close modal
   - Should navigate to dashboard
   - Selected stock should be highlighted

### Step 6: Test Stock Features

#### A. Stock Cards
- [ ] Real-time price updates (every 3 seconds)
- [ ] Green/red color indicators
- [ ] Percentage changes display
- [ ] Volume and P/E ratio shown
- [ ] Hover effects work

#### B. Candlestick Charts
1. **Click "Candlestick Chart" button**
   - Chart should load
   - No errors in console

2. **Test interactions:**
   - Scroll to zoom in/out
   - Click and drag to pan
   - Hover to see crosshair
   - Change timeframe (1M, 3M, 6M, 1Y, ALL)

3. **Toggle volume:**
   - Click "Volume" button
   - Volume histogram should appear/disappear

4. **Fullscreen mode:**
   - Click maximize button
   - Chart should expand
   - Click minimize to return

5. **Close chart:**
   - Click X button
   - Press ESC key
   - Click outside chart area

#### C. Stock Selection
- [ ] Click different stock cards
- [ ] Charts update to show selected stock
- [ ] Predictions change for selected stock
- [ ] No lag or freezing

### Step 7: Test Authentication

1. **Click "Sign In" button**
   - Auth modal opens

2. **Try sign up:**
   - Enter name, email, password
   - Click "Create Account"
   - Should show user profile in header

3. **User menu:**
   - Click user avatar
   - Dropdown should show
   - Can sign out

4. **Sign in again:**
   - Should remember user (localStorage)
   - Refresh page → User still logged in

### Step 8: Test All Tabs

#### Dashboard Tab
- [ ] Portfolio overview loads
- [ ] Stock watchlist shows 6 stocks
- [ ] Alerts panel displays
- [ ] Predictive chart renders
- [ ] Trading stats visible
- [ ] Risk indicator shows

#### Trade Tab
- [ ] Candlestick chart displays
- [ ] Quick trade form works
- [ ] Buy/Sell buttons present
- [ ] Recommendations show
- [ ] Scenario simulator loads

#### Learn Tab
- [ ] Educational modules list
- [ ] Can select and view lessons
- [ ] Back button works
- [ ] Market insights display

#### Settings Tab
- [ ] Risk profile options show
- [ ] Alert toggles work
- [ ] Trading preferences editable
- [ ] Save button present

### Step 9: Test Responsive Design

1. **Resize browser window:**
   - Shrink to tablet size (~768px)
   - Shrink to mobile size (~375px)

2. **Check mobile menu:**
   - Hamburger icon appears
   - Click to open menu
   - Navigation works

3. **Test touch events:**
   - If you have touchscreen
   - Tap interactions work
   - Swipe/scroll works

### Step 10: Build for Production

```powershell
# Build the app
bun run build
```

Or with npm:
```powershell
npm run build
```

**Expected time:** 30-90 seconds

**What to check:**
- Build completes successfully
- No TypeScript errors
- No linting errors
- Build size shown

**Start production server:**
```powershell
bun run start
```

**Test:**
- Visit http://localhost:3000
- Everything should work same as dev mode
- Faster page loads
- No console warnings

### Step 11: Check Browser Compatibility

Test on multiple browsers installed on Windows:

- [ ] **Chrome** (Latest)
- [ ] **Edge** (Latest)
- [ ] **Firefox** (Latest)
- [ ] **Opera** (Optional)

**What to test:**
- Page loads correctly
- Search works (Ctrl+K)
- Charts render properly
- No console errors

### Step 12: Performance Check

1. **Open DevTools** (F12)
2. **Go to Network tab**
3. **Refresh page**
4. **Check:**
   - Total page size < 2MB
   - Load time < 3 seconds
   - No failed requests

5. **Go to Performance tab**
6. **Record and interact with app**
7. **Check:**
   - No janky animations
   - Smooth scrolling
   - Chart interactions responsive

## ✅ Feature Verification Checklist

### Core Features
- [ ] Real-time stock price updates
- [ ] Search functionality (button + Ctrl+K)
- [ ] Stock selection and switching
- [ ] Interactive candlestick charts
- [ ] Authentication modal
- [ ] User profile management
- [ ] Portfolio tracking
- [ ] Alert system
- [ ] Predictive analytics
- [ ] Risk indicators
- [ ] Trading interface
- [ ] Scenario simulator
- [ ] Educational modules
- [ ] Settings management

### UI/UX
- [ ] Dark theme consistent
- [ ] Emerald accent colors
- [ ] Smooth animations
- [ ] Hover states work
- [ ] Loading states show
- [ ] Error states handled
- [ ] Responsive on all sizes
- [ ] Touch-friendly on tablets

### Technical
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Fast load times
- [ ] Memory usage normal (< 100MB)
- [ ] No memory leaks
- [ ] Clean code structure

## 🐛 Common Issues & Solutions

### Issue: "bun: command not found"
**Solution:**
```powershell
# Reinstall Bun
powershell -c "irm bun.sh/install.ps1|iex"
# Restart PowerShell
```

Or use npm:
```powershell
npm install
npm run dev
```

### Issue: Port 3000 already in use
**Solution:**
```powershell
# Use different port
bun run dev -- -p 3001

# Or kill process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Permission denied
**Solution:**
```powershell
# Run as Administrator
# Right-click PowerShell → Run as Administrator

# Or check folder permissions
icacls . /grant Users:F /T
```

### Issue: Charts not loading
**Solution:**
1. Check browser console for errors
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try incognito mode
4. Verify lightweight-charts installed:
   ```powershell
   bun install lightweight-charts
   ```

### Issue: Build fails
**Solution:**
```powershell
# Clean and rebuild
Remove-Item -Recurse -Force .next
bun install
bun run build
```

### Issue: Slow performance
**Solution:**
1. Close other apps/tabs
2. Check Task Manager for high CPU
3. Build for production (faster than dev)
4. Disable browser extensions

## 📊 Performance Benchmarks

**Expected metrics on average Windows PC:**

| Metric | Target | Good | Excellent |
|--------|--------|------|-----------|
| Initial Load | < 3s | < 2s | < 1s |
| Page Size | < 2MB | < 1MB | < 500KB |
| Memory Usage | < 150MB | < 100MB | < 75MB |
| Chart Render | < 1s | < 500ms | < 250ms |
| Search Response | < 200ms | < 100ms | Instant |

## 🎯 Final Checklist Before Packaging

- [ ] All features tested and working
- [ ] No console errors in any browser
- [ ] Production build succeeds
- [ ] All documentation reviewed
- [ ] API keys removed from code
- [ ] .env.local.example present
- [ ] Clean code (no TODOs or debug logs)
- [ ] README.md has clear instructions
- [ ] License file included
- [ ] Version number set (1.0.0)

## 📦 Creating Windows Package

After testing, create the distribution package:

```powershell
# 1. Clean project
.\clean-for-sale.ps1

# 2. Create ZIP
Compress-Archive -Path .\* -DestinationPath ..\investier-v1.0.zip

# 3. Test ZIP
# Extract to new folder and test again
Expand-Archive ..\investier-v1.0.zip -DestinationPath C:\temp\investier-test
cd C:\temp\investier-test
bun install
bun run dev
```

## 📝 Testing Documentation

After packaging, verify the buyer experience:

1. **Extract package** to fresh folder
2. **Read README.md** - Is it clear?
3. **Follow installation steps** - Any missing info?
4. **Check all documentation files** - Complete?
5. **Test on clean Windows PC** (friend's computer)

## ✅ Ready to Sell!

Once all tests pass:
- ✅ All features working perfectly
- ✅ No errors or warnings
- ✅ Fast and responsive
- ✅ Documentation complete
- ✅ Clean package created
- ✅ Tested on fresh Windows install

**You're ready to list on marketplaces!** 🚀

---

**Questions?** Check PACKAGING_GUIDE.md for next steps.
