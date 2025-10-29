'use client';

import { useState } from 'react';
import type { ScenarioResult } from '@/types';
import { generateScenarioResults } from '@/lib/mockData';
import { Sparkles, TrendingUp, AlertTriangle, Clock, DollarSign } from 'lucide-react';

export function ScenarioSimulator() {
  const [symbol, setSymbol] = useState('AAPL');
  const [investment, setInvestment] = useState(10000);
  const [scenarios, setScenarios] = useState<ScenarioResult[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setScenarios(generateScenarioResults(symbol, investment));
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-gradient-to-br from-purple-500/5 via-zinc-900/50 to-zinc-900/50 p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="rounded-lg bg-purple-500/10 p-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">What-If Scenario Simulator</h2>
          <p className="text-sm text-zinc-400">AI-powered portfolio outcome analysis</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-zinc-400">Stock Symbol</label>
            <input
              type="text"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              placeholder="e.g. AAPL"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-zinc-400">Investment Amount</label>
            <div className="relative mt-1">
              <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="number"
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 pl-9 pr-4 py-2 text-white placeholder-zinc-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                placeholder="10000"
              />
            </div>
          </div>
        </div>

        <button
          onClick={runSimulation}
          disabled={isSimulating}
          className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-3 font-medium text-white transition-all hover:from-purple-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSimulating ? (
            <span className="flex items-center justify-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Running AI Simulation...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Sparkles className="h-4 w-4" />
              Run Simulation
            </span>
          )}
        </button>

        {scenarios.length > 0 && (
          <div className="space-y-3 mt-6">
            <h3 className="text-sm font-medium text-zinc-400">Scenario Results</h3>
            {scenarios.map((scenario, idx) => {
              const roi = (scenario.expectedReturn / investment) * 100;
              const isPositive = scenario.expectedReturn > 0;

              return (
                <div
                  key={idx}
                  className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 transition-all hover:border-zinc-700"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{scenario.action}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                        <Clock className="h-3 w-3" />
                        {scenario.timeframe}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-lg font-bold ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isPositive ? '+' : ''}${scenario.expectedReturn.toFixed(2)}
                      </div>
                      <div className={`text-xs ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {isPositive ? '+' : ''}{roi.toFixed(2)}% ROI
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-md bg-emerald-500/10 p-2">
                      <p className="text-[10px] text-emerald-500">Best Case</p>
                      <p className="mt-0.5 text-sm font-bold text-emerald-500">
                        +${scenario.breakdown.bestCase.toFixed(0)}
                      </p>
                    </div>
                    <div className="rounded-md bg-blue-500/10 p-2">
                      <p className="text-[10px] text-blue-500">Most Likely</p>
                      <p className="mt-0.5 text-sm font-bold text-blue-500">
                        {scenario.breakdown.mostLikely > 0 ? '+' : ''}${scenario.breakdown.mostLikely.toFixed(0)}
                      </p>
                    </div>
                    <div className="rounded-md bg-rose-500/10 p-2">
                      <p className="text-[10px] text-rose-500">Worst Case</p>
                      <p className="mt-0.5 text-sm font-bold text-rose-500">
                        ${scenario.breakdown.worstCase.toFixed(0)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="h-3 w-3 text-zinc-500" />
                      <span className="text-zinc-500">Probability:</span>
                      <span className="font-medium text-white">
                        {(scenario.probability * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle className="h-3 w-3 text-zinc-500" />
                      <span className="text-zinc-500">Risk Level:</span>
                      <span className={`font-medium ${scenario.risk > 0.5 ? 'text-rose-500' : scenario.risk > 0.3 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {scenario.risk > 0.5 ? 'High' : scenario.risk > 0.3 ? 'Medium' : 'Low'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {scenarios.length === 0 && (
          <div className="rounded-lg border border-dashed border-zinc-700 bg-zinc-800/30 p-8 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-zinc-600" />
            <p className="mt-2 text-sm text-zinc-500">
              Enter a stock symbol and investment amount, then run the AI simulation to see potential outcomes
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
