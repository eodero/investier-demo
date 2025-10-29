'use client';

import { useState, useEffect } from 'react';
import type { Stock } from '@/types';
import { getRealtimePrice } from '@/lib/mockData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StockCardProps {
  stock: Stock;
  onSelect?: () => void;
}

export function StockCard({ stock, onSelect }: StockCardProps) {
  const [currentPrice, setCurrentPrice] = useState(stock.currentPrice);
  const [priceChange, setPriceChange] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = getRealtimePrice(stock);
      setPriceChange(newPrice - currentPrice);
      setCurrentPrice(newPrice);
    }, 3000);

    return () => clearInterval(interval);
  }, [stock, currentPrice]);

  const isPositive = stock.changePercent > 0;
  const isNegative = stock.changePercent < 0;

  return (
    <div
      onClick={onSelect}
      className="group relative cursor-pointer rounded-xl border bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 p-4 backdrop-blur-sm transition-all hover:border-zinc-700 hover:shadow-lg hover:shadow-zinc-900/50"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">{stock.symbol}</h3>
          <p className="text-xs text-zinc-400">{stock.name}</p>
        </div>
        <div className="flex items-center gap-1">
          {isPositive && <TrendingUp className="h-4 w-4 text-emerald-500" />}
          {isNegative && <TrendingDown className="h-4 w-4 text-rose-500" />}
          {!isPositive && !isNegative && <Minus className="h-4 w-4 text-zinc-500" />}
        </div>
      </div>

      <div className="mt-3">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-white">
            ${currentPrice.toFixed(2)}
          </span>
          {priceChange !== 0 && (
            <span className={`text-xs ${priceChange > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {priceChange > 0 ? '↑' : '↓'} {Math.abs(priceChange).toFixed(2)}
            </span>
          )}
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className={`text-sm font-medium ${isPositive ? 'text-emerald-500' : isNegative ? 'text-rose-500' : 'text-zinc-500'}`}>
            {isPositive && '+'}
            {stock.change.toFixed(2)}
          </span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${isPositive ? 'bg-emerald-500/10 text-emerald-500' : isNegative ? 'bg-rose-500/10 text-rose-500' : 'bg-zinc-500/10 text-zinc-500'}`}>
            {isPositive && '+'}
            {stock.changePercent.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-zinc-800 pt-3 text-xs">
        <div>
          <p className="text-zinc-500">Volume</p>
          <p className="font-medium text-zinc-300">
            {(stock.volume / 1000000).toFixed(1)}M
          </p>
        </div>
        <div>
          <p className="text-zinc-500">P/E Ratio</p>
          <p className="font-medium text-zinc-300">
            {stock.peRatio?.toFixed(1) || 'N/A'}
          </p>
        </div>
      </div>

      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
