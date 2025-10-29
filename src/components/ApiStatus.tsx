'use client';

import { useState, useEffect } from 'react';
import { checkApiHealth, getApiStatusMessage } from '@/lib/marketDataApi';
import { Wifi, WifiOff, Info } from 'lucide-react';

export function ApiStatus() {
  const [isHealthy, setIsHealthy] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const checkStatus = async () => {
      setIsChecking(true);
      const healthy = await checkApiHealth();
      setIsHealthy(healthy);
      setMessage(getApiStatusMessage());
      setIsChecking(false);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2">
      {isChecking ? (
        <div className="h-2 w-2 animate-pulse rounded-full bg-zinc-500" />
      ) : isHealthy ? (
        <Wifi className="h-4 w-4 text-emerald-500" />
      ) : (
        <WifiOff className="h-4 w-4 text-zinc-500" />
      )}
      <div className="flex items-center gap-1.5">
        <span className="text-xs text-zinc-400">{message}</span>
        <div className="group relative">
          <Info className="h-3 w-3 text-zinc-600 cursor-help" />
          <div className="absolute bottom-full right-0 mb-2 hidden w-64 rounded-lg border border-zinc-800 bg-zinc-900 p-3 text-xs text-zinc-300 shadow-lg group-hover:block">
            <p className="font-medium text-white mb-1">Market Data Source</p>
            <p className="mb-2">
              This app can connect to real financial APIs like Alpha Vantage for live market data.
            </p>
            <p className="text-zinc-500">
              To enable: Set NEXT_PUBLIC_USE_REAL_API=true and add your API key in .env.local
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
