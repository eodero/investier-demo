'use client';

import type { Portfolio } from '@/types';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';

interface PortfolioOverviewProps {
  portfolio: Portfolio;
}

export function PortfolioOverview({ portfolio }: PortfolioOverviewProps) {
  const isPositiveToday = portfolio.todayChangePercent > 0;
  const isPositiveAllTime = portfolio.allTimeGainLossPercent > 0;

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 via-zinc-900/50 to-zinc-900/50 p-6 backdrop-blur-sm border border-emerald-500/20">
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <Wallet className="h-4 w-4" />
          Total Portfolio Value
        </div>
        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-4xl font-bold text-white">
            ${portfolio.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className={`flex items-center gap-1 rounded-full px-3 py-1 ${isPositiveToday ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
            {isPositiveToday ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span className="text-sm font-medium">
              ${Math.abs(portfolio.todayChange).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            <span className="text-xs">
              ({isPositiveToday ? '+' : ''}{portfolio.todayChangePercent.toFixed(2)}%)
            </span>
          </div>
          <span className="text-xs text-zinc-500">Today</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <DollarSign className="h-3 w-3" />
            All-Time Gain/Loss
          </div>
          <div className={`mt-2 text-2xl font-bold ${isPositiveAllTime ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isPositiveAllTime ? '+' : ''}${Math.abs(portfolio.allTimeGainLoss).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className={`mt-1 text-sm ${isPositiveAllTime ? 'text-emerald-500' : 'text-rose-500'}`}>
            {isPositiveAllTime ? '+' : ''}{portfolio.allTimeGainLossPercent.toFixed(2)}%
          </div>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Wallet className="h-3 w-3" />
            Cash Balance
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            ${portfolio.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="mt-1 text-sm text-zinc-500">
            Available to trade
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-400">Positions</h3>
        <div className="space-y-2">
          {portfolio.positions.map((position) => {
            const isPositive = position.gainLossPercent > 0;
            return (
              <div
                key={position.symbol}
                className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/30 p-3 hover:border-zinc-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{position.symbol}</span>
                    <span className="text-xs text-zinc-500">
                      {position.shares} shares @ ${position.avgCost.toFixed(2)}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">
                    ${position.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isPositive ? '+' : ''}${Math.abs(position.gainLoss).toFixed(2)}
                  </div>
                  <div className={`text-xs ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isPositive ? '+' : ''}{position.gainLossPercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
