'use client';

import type { Recommendation } from '@/types';
import { TrendingUp, TrendingDown, Target, AlertOctagon, Check, X, Minus } from 'lucide-react';

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
}

const actionConfig = {
  buy: { color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: TrendingUp },
  sell: { color: 'text-rose-500', bg: 'bg-rose-500/10', icon: TrendingDown },
  hold: { color: 'text-blue-500', bg: 'bg-blue-500/10', icon: Minus },
  short: { color: 'text-purple-500', bg: 'bg-purple-500/10', icon: TrendingDown }
};

const signalIcons = {
  positive: Check,
  negative: X,
  neutral: Minus
};

const signalColors = {
  positive: 'text-emerald-500',
  negative: 'text-rose-500',
  neutral: 'text-zinc-500'
};

export function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white">AI Recommendations</h2>

      <div className="space-y-4">
        {recommendations.map((rec, idx) => {
          const config = actionConfig[rec.action];
          const ActionIcon = config.icon;

          return (
            <div
              key={idx}
              className="rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 p-6 backdrop-blur-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg ${config.bg} p-3`}>
                    <ActionIcon className={`h-6 w-6 ${config.color}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{rec.symbol}</h3>
                    <p className={`text-sm font-medium uppercase ${config.color}`}>
                      {rec.action}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-zinc-500">Confidence</span>
                    <span className="text-2xl font-bold text-white">{rec.confidence}%</span>
                  </div>
                  <div className="mt-1 h-2 w-24 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full ${config.bg.replace('/10', '')}`}
                      style={{ width: `${rec.confidence}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-zinc-800/50 p-4">
                <p className="text-sm text-zinc-300">{rec.reasoning}</p>
              </div>

              {rec.targetPrice && (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-4 py-2">
                    <Target className="h-4 w-4 text-emerald-500" />
                    <div>
                      <p className="text-xs text-emerald-500">Target Price</p>
                      <p className="font-bold text-white">${rec.targetPrice.toFixed(2)}</p>
                    </div>
                  </div>
                  {rec.stopLoss && (
                    <div className="flex items-center gap-2 rounded-lg bg-rose-500/10 px-4 py-2">
                      <AlertOctagon className="h-4 w-4 text-rose-500" />
                      <div>
                        <p className="text-xs text-rose-500">Stop Loss</p>
                        <p className="font-bold text-white">${rec.stopLoss.toFixed(2)}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 space-y-3">
                <p className="text-xs font-medium text-zinc-400">Technical Indicators</p>
                <div className="space-y-2">
                  {rec.indicators.map((indicator, i) => {
                    const SignalIcon = signalIcons[indicator.signal];
                    const signalColor = signalColors[indicator.signal];

                    return (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-lg bg-zinc-800/30 px-3 py-2"
                      >
                        <div className="flex items-center gap-2">
                          <SignalIcon className={`h-3.5 w-3.5 ${signalColor}`} />
                          <span className="text-sm text-zinc-300">{indicator.name}</span>
                        </div>
                        <span className="font-mono text-sm font-medium text-white">
                          {indicator.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-zinc-800/30 p-3 text-center">
                  <p className="text-xs text-zinc-500">News Sentiment</p>
                  <p className={`mt-1 text-lg font-bold ${rec.newsSentiment > 0.5 ? 'text-emerald-500' : rec.newsSentiment < 0.3 ? 'text-rose-500' : 'text-zinc-400'}`}>
                    {(rec.newsSentiment * 100).toFixed(0)}%
                  </p>
                </div>
                <div className="rounded-lg bg-zinc-800/30 p-3 text-center">
                  <p className="text-xs text-zinc-500">Technical Score</p>
                  <p className="mt-1 text-lg font-bold text-white">{rec.technicalScore}</p>
                </div>
                <div className="rounded-lg bg-zinc-800/30 p-3 text-center">
                  <p className="text-xs text-zinc-500">Fundamental Score</p>
                  <p className="mt-1 text-lg font-bold text-white">{rec.fundamentalScore}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
