'use client';

import { useEffect, useRef } from 'react';
import type { Stock, Prediction } from '@/types';
import { generatePriceHistory } from '@/lib/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface PredictiveChartProps {
  stock: Stock;
  prediction: Prediction;
}

export function PredictiveChart({ stock, prediction }: PredictiveChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    const width = rect.width;
    const height = rect.height;
    const padding = 40;

    // Generate historical data
    const historicalData = generatePriceHistory(stock.currentPrice, 30);

    // Add prediction points
    const predictionDays = prediction.timeframe === '1D' ? 1 :
                          prediction.timeframe === '1W' ? 7 :
                          prediction.timeframe === '1M' ? 30 :
                          prediction.timeframe === '3M' ? 90 : 365;

    const predictionData = [];
    const step = (prediction.predictedPrice - stock.currentPrice) / predictionDays;
    for (let i = 1; i <= predictionDays; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      predictionData.push({
        time: date.toISOString(),
        price: stock.currentPrice + (step * i)
      });
    }

    const allData = [...historicalData, ...predictionData];
    const prices = allData.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = 'rgba(63, 63, 70, 0.3)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = padding + (height - padding * 2) * (i / 4);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw historical line
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();

    historicalData.forEach((point, i) => {
      const x = padding + (width - padding * 2) * (i / (allData.length - 1));
      const y = height - padding - (height - padding * 2) * ((point.price - minPrice) / (maxPrice - minPrice));

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw gradient under historical line
    const gradientHistorical = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradientHistorical.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
    gradientHistorical.addColorStop(1, 'rgba(16, 185, 129, 0)');

    ctx.fillStyle = gradientHistorical;
    ctx.beginPath();
    historicalData.forEach((point, i) => {
      const x = padding + (width - padding * 2) * (i / (allData.length - 1));
      const y = height - padding - (height - padding * 2) * ((point.price - minPrice) / (maxPrice - minPrice));

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(padding + (width - padding * 2) * ((historicalData.length - 1) / (allData.length - 1)), height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fill();

    // Draw prediction line
    ctx.strokeStyle = prediction.trend === 'bullish' ? 'rgba(52, 211, 153, 0.6)' : 'rgba(248, 113, 113, 0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();

    const startIdx = historicalData.length - 1;
    predictionData.forEach((point, i) => {
      const x = padding + (width - padding * 2) * ((startIdx + i) / (allData.length - 1));
      const y = height - padding - (height - padding * 2) * ((point.price - minPrice) / (maxPrice - minPrice));

      if (i === 0) {
        const prevX = padding + (width - padding * 2) * (startIdx / (allData.length - 1));
        const prevY = height - padding - (height - padding * 2) * ((historicalData[startIdx].price - minPrice) / (maxPrice - minPrice));
        ctx.moveTo(prevX, prevY);
      }
      ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Y-axis labels
    ctx.fillStyle = 'rgba(161, 161, 170, 0.8)';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    for (let i = 0; i < 5; i++) {
      const price = minPrice + (maxPrice - minPrice) * (i / 4);
      const y = height - padding - (height - padding * 2) * (i / 4);
      ctx.fillText(`$${price.toFixed(2)}`, padding - 5, y + 3);
    }

  }, [stock, prediction]);

  const isPositive = prediction.trend === 'bullish';
  const priceChange = prediction.predictedPrice - prediction.currentPrice;
  const percentChange = (priceChange / prediction.currentPrice) * 100;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white">Predictive Analytics</h3>
          <p className="text-sm text-zinc-400">AI-powered price forecast</p>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1.5">
            {isPositive ? <TrendingUp className="h-4 w-4 text-emerald-500" /> : <TrendingDown className="h-4 w-4 text-rose-500" />}
            <span className={`text-lg font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
              {isPositive ? '+' : ''}{percentChange.toFixed(2)}%
            </span>
          </div>
          <p className="text-xs text-zinc-500">{prediction.timeframe} forecast</p>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-64 rounded-lg"
        style={{ display: 'block' }}
      />

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="rounded-lg bg-zinc-800/50 p-3">
          <p className="text-xs text-zinc-500">Current Price</p>
          <p className="mt-1 text-lg font-bold text-white">
            ${prediction.currentPrice.toFixed(2)}
          </p>
        </div>
        <div className="rounded-lg bg-zinc-800/50 p-3">
          <p className="text-xs text-zinc-500">Predicted Price</p>
          <p className={`mt-1 text-lg font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
            ${prediction.predictedPrice.toFixed(2)}
          </p>
        </div>
        <div className="rounded-lg bg-zinc-800/50 p-3">
          <p className="text-xs text-zinc-500">Confidence</p>
          <div className="mt-1 flex items-center gap-2">
            <div className="flex-1 h-2 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                style={{ width: `${prediction.confidence}%` }}
              />
            </div>
            <span className="text-sm font-bold text-white">{prediction.confidence}%</span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-xs font-medium text-zinc-400">Key Factors:</p>
        <div className="grid grid-cols-2 gap-2">
          {prediction.factors.map((factor, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-zinc-500">
              <div className="h-1 w-1 rounded-full bg-emerald-500" />
              <span>{factor}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
