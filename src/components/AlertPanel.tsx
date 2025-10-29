'use client';

import type { Alert } from '@/types';
import { AlertTriangle, TrendingUp, TrendingDown, MinusCircle, Clock } from 'lucide-react';

interface AlertPanelProps {
  alerts: Alert[];
}

const urgencyConfig = {
  critical: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/50',
    text: 'text-rose-500',
    icon: 'bg-rose-500'
  },
  high: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/50',
    text: 'text-orange-500',
    icon: 'bg-orange-500'
  },
  medium: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/50',
    text: 'text-amber-500',
    icon: 'bg-amber-500'
  },
  low: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/50',
    text: 'text-blue-500',
    icon: 'bg-blue-500'
  }
};

const actionIcons = {
  buy: TrendingUp,
  sell: TrendingDown,
  hold: MinusCircle,
  short: TrendingDown
};

const actionColors = {
  buy: 'text-emerald-500',
  sell: 'text-rose-500',
  hold: 'text-blue-500',
  short: 'text-purple-500'
};

export function AlertPanel({ alerts }: AlertPanelProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Active Alerts</h2>
        <div className="flex items-center gap-1 text-xs text-zinc-500">
          <Clock className="h-3 w-3" />
          Real-time
        </div>
      </div>

      <div className="space-y-2">
        {alerts.map((alert) => {
          const config = urgencyConfig[alert.urgency];
          const ActionIcon = actionIcons[alert.action];

          return (
            <div
              key={alert.id}
              className={`group relative overflow-hidden rounded-lg border ${config.border} ${config.bg} p-4 transition-all hover:shadow-lg`}
            >
              <div className={`absolute left-0 top-0 h-full w-1 ${config.icon}`} />

              <div className="ml-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-white">
                        {alert.symbol}
                      </span>
                      <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold uppercase ${actionColors[alert.action]} bg-zinc-900/50`}>
                        <ActionIcon className="h-3 w-3" />
                        {alert.action}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium uppercase ${config.text}`}>
                        {alert.urgency}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-300">{alert.message}</p>
                  </div>
                  <AlertTriangle className={`h-5 w-5 ${config.text}`} />
                </div>

                <div className="mt-3 space-y-1.5">
                  <p className="text-xs font-medium text-zinc-400">Key Indicators:</p>
                  {alert.reasoning.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-500">
                      <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-4 gap-2 rounded-md bg-zinc-900/50 p-2">
                  {alert.indicators.rsi && (
                    <div>
                      <p className="text-[10px] text-zinc-500">RSI</p>
                      <p className="font-mono text-xs font-medium text-white">
                        {alert.indicators.rsi.toFixed(1)}
                      </p>
                    </div>
                  )}
                  {alert.indicators.sentiment && (
                    <div>
                      <p className="text-[10px] text-zinc-500">Sentiment</p>
                      <p className={`font-mono text-xs font-medium ${alert.indicators.sentiment > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {(alert.indicators.sentiment * 100).toFixed(0)}%
                      </p>
                    </div>
                  )}
                  {alert.indicators.volatility && (
                    <div>
                      <p className="text-[10px] text-zinc-500">Volatility</p>
                      <p className="font-mono text-xs font-medium text-white">
                        {(alert.indicators.volatility * 100).toFixed(0)}%
                      </p>
                    </div>
                  )}
                  {alert.indicators.macd && (
                    <div>
                      <p className="text-[10px] text-zinc-500">MACD</p>
                      <p className={`font-mono text-xs font-medium ${alert.indicators.macd > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {alert.indicators.macd.toFixed(2)}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-2 text-right text-[10px] text-zinc-600" suppressHydrationWarning>
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
