'use client';

import { Shield, AlertTriangle, Activity } from 'lucide-react';

interface RiskIndicatorProps {
  riskScore: number; // 0-100
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
}

export function RiskIndicator({ riskScore, riskProfile }: RiskIndicatorProps) {
  const getRiskLevel = () => {
    if (riskScore < 30) return { level: 'Low', color: 'emerald', icon: Shield };
    if (riskScore < 60) return { level: 'Medium', color: 'amber', icon: Activity };
    return { level: 'High', color: 'rose', icon: AlertTriangle };
  };

  const risk = getRiskLevel();
  const Icon = risk.icon;

  const profileColors = {
    conservative: 'from-blue-500 to-blue-600',
    moderate: 'from-amber-500 to-amber-600',
    aggressive: 'from-rose-500 to-rose-600'
  };

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`rounded-lg bg-${risk.color}-500/10 p-2`}>
            <Icon className={`h-5 w-5 text-${risk.color}-500`} />
          </div>
          <div>
            <p className="text-xs text-zinc-500">Portfolio Risk</p>
            <p className={`text-lg font-bold text-${risk.color}-500`}>{risk.level}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">Profile</p>
          <span className={`inline-block rounded-full bg-gradient-to-r ${profileColors[riskProfile]} px-3 py-1 text-xs font-medium text-white capitalize`}>
            {riskProfile}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-1">
          <span>Risk Score</span>
          <span>{riskScore}/100</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full bg-gradient-to-r from-${risk.color}-500 to-${risk.color}-400 transition-all duration-500`}
            style={{ width: `${riskScore}%` }}
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded bg-zinc-800/50 py-1">
          <p className="text-zinc-500">Volatility</p>
          <p className="font-medium text-white">{(riskScore * 0.4).toFixed(0)}%</p>
        </div>
        <div className="rounded bg-zinc-800/50 py-1">
          <p className="text-zinc-500">Beta</p>
          <p className="font-medium text-white">{(1 + riskScore / 100).toFixed(2)}</p>
        </div>
        <div className="rounded bg-zinc-800/50 py-1">
          <p className="text-zinc-500">VaR</p>
          <p className="font-medium text-white">{(riskScore * 0.15).toFixed(1)}%</p>
        </div>
      </div>
    </div>
  );
}
