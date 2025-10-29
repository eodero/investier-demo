/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType } from 'lightweight-charts';
import type { CandlestickData } from '@/lib/marketDataApi';
import { fetchHistoricalData } from '@/lib/marketDataApi';
import { Maximize2, Minimize2, TrendingUp, BarChart3, Loader2 } from 'lucide-react';

interface CandlestickChartProps {
  symbol: string;
  height?: number;
}

export function CandlestickChart({ symbol, height = 500 }: CandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const candlestickSeriesRef = useRef<any>(null);
  const volumeSeriesRef = useRef<any>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showVolume, setShowVolume] = useState(true);
  const [timeframe, setTimeframe] = useState<'1M' | '3M' | '6M' | '1Y' | 'ALL'>('3M');

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#09090b' },
        textColor: '#a1a1aa',
      },
      grid: {
        vertLines: { color: '#27272a' },
        horzLines: { color: '#27272a' },
      },
      width: chartContainerRef.current.clientWidth,
      height: isFullscreen ? window.innerHeight - 100 : height,
      timeScale: {
        borderColor: '#3f3f46',
        timeVisible: true,
        secondsVisible: false,
      },
      rightPriceScale: {
        borderColor: '#3f3f46',
      },
      crosshair: {
        mode: 1,
        vertLine: {
          color: '#10b981',
          width: 1,
          style: 2,
          labelBackgroundColor: '#10b981',
        },
        horzLine: {
          color: '#10b981',
          width: 1,
          style: 2,
          labelBackgroundColor: '#10b981',
        },
      },
    });

    chartRef.current = chart;

    // Create candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#10b981',
      downColor: '#f43f5e',
      borderUpColor: '#10b981',
      borderDownColor: '#f43f5e',
      wickUpColor: '#10b981',
      wickDownColor: '#f43f5e',
    });

    candlestickSeriesRef.current = candlestickSeries;

    // Create volume series
    const volumeSeries = chart.addHistogramSeries({
      color: '#3f3f46',
      priceFormat: {
        type: 'volume',
      },
      priceScaleId: 'volume',
    });

    volumeSeriesRef.current = volumeSeries;

    chart.priceScale('volume').applyOptions({
      scaleMargins: {
        top: 0.8,
        bottom: 0,
      },
    });

    // Load data
    const days = timeframe === '1M' ? 30 : timeframe === '3M' ? 90 : timeframe === '6M' ? 180 : timeframe === '1Y' ? 365 : 500;

    fetchHistoricalData(symbol, days).then((data) => {
      const candlestickData = data.map(d => ({
        time: d.time,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
      }));

      const volumeData = data.map(d => ({
        time: d.time,
        value: d.volume,
        color: d.close >= d.open ? '#10b98140' : '#f43f5e40',
      }));

      candlestickSeries.setData(candlestickData);
      volumeSeries.setData(volumeData);

      // Fit content
      chart.timeScale().fitContent();
      setIsLoading(false);
    });

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chartRef.current.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: isFullscreen ? window.innerHeight - 100 : height,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [symbol, height, isFullscreen, timeframe]);

  useEffect(() => {
    if (volumeSeriesRef.current) {
      volumeSeriesRef.current.applyOptions({
        visible: showVolume,
      });
    }
  }, [showVolume]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const timeframes: Array<'1M' | '3M' | '6M' | '1Y' | 'ALL'> = ['1M', '3M', '6M', '1Y', 'ALL'];

  return (
    <div className={`rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 ${isFullscreen ? 'fixed inset-4 z-50 bg-black' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-500/10 p-2">
            <BarChart3 className="h-5 w-5 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{symbol} Chart</h3>
            <p className="text-xs text-zinc-500">Interactive candlestick with volume</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-800/30 p-1">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`rounded px-3 py-1 text-xs font-medium transition-all ${
                  timeframe === tf
                    ? 'bg-emerald-500 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowVolume(!showVolume)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
              showVolume
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500'
                : 'border-zinc-800 bg-zinc-800/30 text-zinc-400 hover:text-white'
            }`}
          >
            Volume
          </button>

          <button
            onClick={toggleFullscreen}
            className="rounded-lg border border-zinc-800 bg-zinc-800/30 p-1.5 text-zinc-400 transition-all hover:border-zinc-700 hover:text-white"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-500" />
            <p className="mt-2 text-sm text-zinc-500">Loading chart data...</p>
          </div>
        </div>
      )}

      <div
        ref={chartContainerRef}
        className={`rounded-lg ${isLoading ? 'hidden' : ''}`}
        style={{ position: 'relative' }}
      />

      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="rounded-lg bg-zinc-800/30 p-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <TrendingUp className="h-3 w-3" />
            <span>Controls</span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">Drag to pan, scroll to zoom</p>
        </div>
        <div className="rounded-lg bg-zinc-800/30 p-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <BarChart3 className="h-3 w-3" />
            <span>Candlesticks</span>
          </div>
          <p className="mt-1 text-xs text-emerald-500">Green = Up</p>
        </div>
        <div className="rounded-lg bg-zinc-800/30 p-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <BarChart3 className="h-3 w-3" />
            <span>Candlesticks</span>
          </div>
          <p className="mt-1 text-xs text-rose-500">Red = Down</p>
        </div>
        <div className="rounded-lg bg-zinc-800/30 p-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Maximize2 className="h-3 w-3" />
            <span>Fullscreen</span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">Click icon above</p>
        </div>
      </div>
    </div>
  );
}
