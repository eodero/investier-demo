'use client';

import { useState } from 'react';
import { BookOpen, ChevronRight, GraduationCap, TrendingUp, Shield, Target } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  description: string;
  keyPoints: string[];
  icon: typeof BookOpen;
}

const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Understanding Stock Market Basics',
    level: 'beginner',
    duration: '10 min',
    description: 'Learn the fundamentals of stock trading, including what stocks are, how markets work, and basic terminology.',
    keyPoints: [
      'What are stocks and how do they work?',
      'Understanding market orders vs limit orders',
      'Reading stock tickers and charts',
      'Market hours and trading sessions'
    ],
    icon: BookOpen
  },
  {
    id: '2',
    title: 'Risk Management Strategies',
    level: 'beginner',
    duration: '15 min',
    description: 'Discover how to protect your investments through proper risk management, stop-losses, and position sizing.',
    keyPoints: [
      'Setting stop-loss orders',
      'Position sizing and diversification',
      'Understanding risk/reward ratios',
      'Managing emotional trading'
    ],
    icon: Shield
  },
  {
    id: '3',
    title: 'Technical Analysis Fundamentals',
    level: 'intermediate',
    duration: '20 min',
    description: 'Master chart patterns, indicators, and technical analysis techniques used by professional traders.',
    keyPoints: [
      'Reading candlestick patterns',
      'Understanding RSI, MACD, and moving averages',
      'Support and resistance levels',
      'Volume analysis and trends'
    ],
    icon: TrendingUp
  },
  {
    id: '4',
    title: 'Options Trading Introduction',
    level: 'advanced',
    duration: '25 min',
    description: 'Learn advanced strategies including calls, puts, and complex options strategies for experienced traders.',
    keyPoints: [
      'Understanding calls and puts',
      'Options Greeks (Delta, Theta, Gamma)',
      'Covered calls and protective puts',
      'Advanced strategies: spreads and straddles'
    ],
    icon: Target
  }
];

const levelColors = {
  beginner: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  intermediate: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  advanced: 'bg-rose-500/10 text-rose-500 border-rose-500/20'
};

export function EducationalModule() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="rounded-lg bg-blue-500/10 p-2">
          <GraduationCap className="h-5 w-5 text-blue-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Trading Academy</h2>
          <p className="text-sm text-zinc-400">Learn at your own pace</p>
        </div>
      </div>

      {!selectedLesson ? (
        <div className="space-y-3">
          {lessons.map((lesson) => {
            const Icon = lesson.icon;
            return (
              <button
                key={lesson.id}
                onClick={() => setSelectedLesson(lesson)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-800/30 p-4 text-left transition-all hover:border-zinc-700 hover:bg-zinc-800/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2">
                      <Icon className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-white">{lesson.title}</h3>
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase ${levelColors[lesson.level]}`}>
                          {lesson.level}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-zinc-400">{lesson.description}</p>
                      <p className="mt-2 text-xs text-zinc-500">{lesson.duration} read</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-zinc-600" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <button
            onClick={() => setSelectedLesson(null)}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            ← Back to lessons
          </button>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className={`rounded-full border px-2 py-0.5 text-xs font-medium uppercase ${levelColors[selectedLesson.level]}`}>
                {selectedLesson.level}
              </span>
              <span className="text-xs text-zinc-500">{selectedLesson.duration}</span>
            </div>
            <h3 className="text-2xl font-bold text-white">{selectedLesson.title}</h3>
            <p className="mt-2 text-zinc-300">{selectedLesson.description}</p>
          </div>

          <div className="rounded-lg bg-zinc-800/50 p-4">
            <h4 className="text-sm font-medium text-white mb-3">What you'll learn:</h4>
            <ul className="space-y-2">
              {selectedLesson.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-zinc-400">
                  <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <button className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 font-medium text-white transition-all hover:from-blue-600 hover:to-blue-700">
            Start Learning
          </button>
        </div>
      )}
    </div>
  );
}
