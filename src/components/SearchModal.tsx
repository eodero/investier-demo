'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Search, TrendingUp, TrendingDown } from 'lucide-react';
import { mockStocks } from '@/lib/mockData';
import type { Stock } from '@/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStock: (stock: Stock) => void;
}

export function SearchModal({ isOpen, onClose, onSelectStock }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [filteredStocks, setFilteredStocks] = useState<Stock[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setFilteredStocks(mockStocks);
      return;
    }

    const searchQuery = query.toLowerCase();
    const filtered = mockStocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(searchQuery) ||
        stock.name.toLowerCase().includes(searchQuery)
    );
    setFilteredStocks(filtered);
  }, [query]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/90 backdrop-blur-sm pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-zinc-800 p-4">
          <Search className="h-5 w-5 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stocks by symbol or name..."
            className="flex-1 bg-transparent text-white placeholder-zinc-500 outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden sm:block rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-500">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredStocks.length > 0 ? (
            <div className="p-2">
              {filteredStocks.map((stock) => {
                const isPositive = stock.changePercent > 0;
                return (
                  <button
                    key={stock.symbol}
                    onClick={() => {
                      onSelectStock(stock);
                      onClose();
                      setQuery('');
                    }}
                    className="flex w-full items-center justify-between rounded-lg p-3 text-left transition-all hover:bg-zinc-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/10 to-emerald-500/5">
                        {isPositive ? (
                          <TrendingUp className="h-5 w-5 text-emerald-500" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-rose-500" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{stock.symbol}</span>
                          <span className="text-xs text-zinc-500">•</span>
                          <span className="text-sm text-zinc-400">{stock.name}</span>
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-500">
                          Vol: {(stock.volume / 1000000).toFixed(1)}M
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-white">
                        ${stock.currentPrice.toFixed(2)}
                      </div>
                      <div
                        className={`text-sm font-medium ${
                          isPositive ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <Search className="mx-auto h-12 w-12 text-zinc-700" />
              <p className="mt-3 text-sm text-zinc-500">No stocks found</p>
              <p className="mt-1 text-xs text-zinc-600">
                Try searching for AAPL, MSFT, GOOGL, etc.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-zinc-800 p-3">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>
              {filteredStocks.length} stock{filteredStocks.length !== 1 ? 's' : ''} found
            </span>
            <div className="flex items-center gap-2">
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5">↑↓</kbd>
              <span>Navigate</span>
              <kbd className="rounded bg-zinc-800 px-1.5 py-0.5">Enter</kbd>
              <span>Select</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
