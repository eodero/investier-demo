'use client';

import { TrendingUp, TrendingDown, Activity, BarChart3 } from 'lucide-react';

export function TradingStats() {
  const stats = [
    {
      label: 'Market Cap',
      value: '$45.2T',
      change: '+2.3%',
      positive: true,
      icon: BarChart3
    },
    {
      label: 'Volume (24h)',
      value: '892B',
      change: '+5.7%',
      positive: true,
      icon: Activity
    },
    {
      label: 'Active Traders',
      value: '2.4M',
      change: '-1.2%',
      positive: false,
      icon: TrendingUp
    },
    {
      label: 'Volatility Index',
      value: '18.5',
      change: '-0.8%',
      positive: true,
      icon: TrendingDown
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <Icon className="h-4 w-4 text-zinc-500" />
              <span className={`text-xs font-medium ${stat.positive ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-zinc-500 mt-1">{stat.label}</p>
          </div>
        );
      })}
    </div>
  );
}
