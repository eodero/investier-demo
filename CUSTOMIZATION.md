# 🎨 Customization Guide

This guide shows you how to customize inveStier to match your brand and needs.

## Quick Start Customization (5 minutes)

### 1. Change App Name & Branding

**File:** `src/lib/config.ts`

```typescript
export const APP_CONFIG = {
  app: {
    name: 'YourBrandName',      // ← Change this
    tagline: 'Your custom tagline',  // ← And this
    email: 'support@yourbrand.com',  // ← Your email
  },
  // ...
}
```

### 2. Change Primary Color

**Option A: Using config.ts (Easy)**

```typescript
branding: {
  colors: {
    primary: 'blue',  // emerald, blue, purple, rose, amber, etc.
  }
}
```

**Option B: Custom color in Tailwind (Advanced)**

**File:** `tailwind.config.ts`

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#your-color-50',
        500: '#your-color-500',
        600: '#your-color-600',
        // ... etc
      }
    }
  }
}
```

### 3. Change Logo

**Replace text logo with image:**

**File:** `src/components/Header.tsx`

```typescript
// Find this:
<h1 className="text-xl font-bold...">inveStier</h1>

// Replace with:
<img src="/logo.png" alt="Your Brand" className="h-8" />
```

Then add `logo.png` to `public/` folder.

---

## Styling Customization

### Change Stock Cards Appearance

**File:** `src/components/StockCard.tsx`

```typescript
// Find the className and modify:
<div className="rounded-xl border bg-gradient-to-br from-zinc-900/50...">
  // Change colors, shadows, borders, etc.
</div>
```

### Change Dashboard Layout

**File:** `src/app/page.tsx`

```typescript
// Change grid columns:
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                                    ↑ Change to 2 or 4
```

### Custom Fonts

**File:** `src/app/layout.tsx`

```typescript
import { Inter, Roboto } from 'next/font/google'

const roboto = Roboto({
  weight: ['400', '700'],
  subsets: ['latin'],
})

// Then use in body: className={roboto.className}
```

---

## Content Customization

### Add Your Own Stocks

**File:** `src/lib/mockData.ts`

```typescript
export const mockStocks: Stock[] = [
  {
    symbol: 'YOUR_STOCK',
    name: 'Your Company Name',
    currentPrice: 150.00,
    previousClose: 148.50,
    change: 1.50,
    changePercent: 1.01,
    volume: 1000000,
    marketCap: 50000000000,
    high52Week: 200.00,
    low52Week: 100.00,
    peRatio: 25.5,
    beta: 1.2,
  },
  // ... add more
];
```

### Customize Alerts

**File:** `src/lib/mockData.ts`

```typescript
export const mockAlerts: Alert[] = [
  {
    id: '1',
    symbol: 'YOUR_STOCK',
    action: 'buy',
    urgency: 'high',
    message: 'Your custom alert message',
    reasoning: [
      'Custom reason 1',
      'Custom reason 2',
    ],
    indicators: {
      rsi: 45.0,
      sentiment: 0.75,
    },
    timestamp: new Date(),
  },
];
```

### Change Educational Content

**File:** `src/components/EducationalModule.tsx`

```typescript
const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Your Custom Lesson',
    level: 'beginner',
    duration: '10 min',
    description: 'Your lesson description',
    keyPoints: [
      'Point 1',
      'Point 2',
    ],
    icon: BookOpen,
  },
  // ... add more lessons
];
```

---

## Feature Toggle

### Disable Features You Don't Need

**File:** `src/lib/config.ts`

```typescript
features: {
  authentication: true,      // Keep auth?
  candlestickCharts: true,   // Keep charts?
  predictiveAnalytics: true, // Keep predictions?
  portfolioTracking: true,   // Keep portfolio?
  alerts: true,              // Keep alerts?
  scenarios: true,           // Keep simulator?
  education: false,          // ← Disable education tab
}
```

### Remove Entire Tabs

**File:** `src/components/Header.tsx`

```typescript
// Remove unwanted tabs:
const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'trade', label: 'Trade', icon: TrendingUp },
  // Remove this line to hide Learn tab:
  // { id: 'learn', label: 'Learn', icon: GraduationCap },
];
```

---

## Advanced Customization

### Add Custom Tab

**Step 1:** Add tab to header

**File:** `src/components/Header.tsx`

```typescript
const tabs = [
  // ... existing tabs
  { id: 'analytics', label: 'Analytics', icon: BarChart },
];
```

**Step 2:** Add tab content

**File:** `src/app/page.tsx`

```typescript
{activeTab === 'analytics' && (
  <div className="space-y-6">
    <h2>Custom Analytics</h2>
    {/* Your custom content */}
  </div>
)}
```

### Change Update Intervals

**File:** `src/lib/config.ts`

```typescript
trading: {
  updateInterval: 5000,  // Change from 3000ms to 5000ms (5 seconds)
}
```

**Or in component:**

**File:** `src/components/StockCard.tsx`

```typescript
// Find setInterval and change 3000 to your desired milliseconds
setInterval(() => {
  // ...
}, 5000); // ← Changed from 3000
```

### Add Your Own API

**File:** `src/lib/marketDataApi.ts`

```typescript
export async function fetchFromYourAPI(symbol: string) {
  try {
    const response = await fetch(`https://your-api.com/stock/${symbol}`);
    const data = await response.json();
    
    return {
      symbol: data.symbol,
      currentPrice: data.price,
      // ... map your API data to Stock type
    };
  } catch (error) {
    console.error('API error:', error);
    return null;
  }
}
```

---

## White Label Customization

### Complete Rebranding

**1. Update all text references:**

```bash
# Find and replace in all files
# Old: inveStier
# New: YourBrand
```

**2. Update metadata:**

**File:** `src/app/layout.tsx`

```typescript
export const metadata = {
  title: 'YourBrand - Trading Platform',
  description: 'Your custom description',
}
```

**3. Update favicon:**

Replace files in `public/`:
- `favicon.ico`
- `apple-touch-icon.png`
- `android-chrome-*.png`

**4. Update manifest:**

**File:** `public/site.webmanifest`

```json
{
  "name": "YourBrand",
  "short_name": "YourBrand",
  "description": "Your description"
}
```

---

## Theme Customization

### Dark/Light Mode

Currently dark mode only. To add light mode:

**File:** `tailwind.config.ts`

```typescript
module.exports = {
  darkMode: 'class', // Enable dark mode
  // ...
}
```

**File:** `src/app/globals.css`

```css
/* Add light mode colors */
@media (prefers-color-scheme: light) {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 0%;
    /* ... etc */
  }
}
```

### Custom Color Scheme

**File:** `src/app/globals.css`

```css
@layer base {
  :root {
    --primary: 142 76% 36%;  /* Change these values */
    --background: 0 0% 0%;
    /* Use https://ui Color Picker to generate */
  }
}
```

---

## Component Customization

### Customize Cards

**File:** `src/components/StockCard.tsx`

Change borders, shadows, gradients:

```typescript
className="rounded-xl border-2 border-purple-500 shadow-2xl..."
```

### Customize Alerts

**File:** `src/components/AlertPanel.tsx`

Change urgency colors, layout, etc.

### Customize Charts

**File:** `src/components/CandlestickChart.tsx`

```typescript
// Change chart colors:
const candlestickSeries = chart.addCandlestickSeries({
  upColor: '#00ff00',    // ← Your green
  downColor: '#ff0000',  // ← Your red
});
```

---

## Performance Optimization

### Reduce Bundle Size

**Disable unused features in config.ts:**

```typescript
features: {
  education: false,  // If not needed
  scenarios: false,  // If not needed
}
```

### Optimize Images

Use Next.js Image component:

```typescript
import Image from 'next/image'

<Image 
  src="/your-image.png" 
  width={500} 
  height={300} 
  alt="Description"
/>
```

### Lazy Load Components

```typescript
import dynamic from 'next/dynamic'

const CandlestickChart = dynamic(() => 
  import('@/components/CandlestickChart'), 
  { ssr: false }
)
```

---

## SEO Customization

**File:** `src/app/layout.tsx`

```typescript
export const metadata = {
  title: 'Your Title',
  description: 'Your description for SEO',
  keywords: 'trading, stocks, investment',
  openGraph: {
    title: 'Your Title',
    description: 'Your description',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Title',
  },
}
```

---

## Database Integration (Advanced)

To store real user data:

**1. Install Prisma or Drizzle:**

```bash
bun add prisma @prisma/client
bunx prisma init
```

**2. Replace localStorage with database:**

```typescript
// Instead of:
localStorage.setItem('user', JSON.stringify(user));

// Use:
await db.user.create({ data: user });
```

---

## Quick Reference

| What to Change | File to Edit |
|----------------|-------------|
| App name | `src/lib/config.ts` |
| Colors | `src/lib/config.ts` or `tailwind.config.ts` |
| Logo | `src/components/Header.tsx` |
| Stocks | `src/lib/mockData.ts` |
| Features | `src/lib/config.ts` |
| Tabs | `src/components/Header.tsx` |
| Update speed | `src/lib/config.ts` |
| SEO | `src/app/layout.tsx` |
| API | `src/lib/marketDataApi.ts` |

---

## Need Help?

- Check `MAINTENANCE_GUIDE.md` for updates
- Check `TROUBLESHOOTING.md` for common issues
- Use ChatGPT with the prompt: "How do I customize X in my Next.js app?"

**Example prompts:**
- "How do I change the color scheme in Tailwind CSS?"
- "How do I add a new tab to my Next.js dashboard?"
- "How do I integrate Stripe payments into Next.js?"
