import React, { useState } from 'react';
import {
  Lightbulb,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Bookmark,
  Filter,
  Check,
  Copy,
} from 'lucide-react';
import { KeyPoint } from '../types';

interface KeyPointsViewerProps {
  keyPoints: KeyPoint[];
}

export const KeyPointsViewer: React.FC<KeyPointsViewerProps> = ({ keyPoints }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Points' },
    { id: 'finding', label: 'Findings' },
    { id: 'metric', label: 'Metrics' },
    { id: 'decision', label: 'Decisions' },
    { id: 'risk', label: 'Risks' },
    { id: 'action_item', label: 'Action Items' },
  ];

  const filteredPoints = selectedCategory === 'all'
    ? keyPoints
    : keyPoints.filter((kp) => kp.category === selectedCategory);

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'finding':
        return {
          label: 'FINDING',
          className: 'border-white/40 text-white bg-white/5',
        };
      case 'metric':
        return {
          label: 'METRIC',
          className: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/30',
        };
      case 'decision':
        return {
          label: 'DECISION',
          className: 'border-sky-500/40 text-sky-400 bg-sky-950/30',
        };
      case 'risk':
        return {
          label: 'RISK // CAUTION',
          className: 'border-rose-500/50 text-rose-400 bg-rose-950/30',
        };
      case 'action_item':
        return {
          label: 'ACTION ITEM',
          className: 'border-purple-500/40 text-purple-400 bg-purple-950/30',
        };
      default:
        return {
          label: 'KEY POINT',
          className: 'border-white/20 text-white/70 bg-white/5',
        };
    }
  };

  const handleCopyPoint = (kp: KeyPoint) => {
    navigator.clipboard.writeText(`${kp.title}\n${kp.description}`);
    setCopiedId(kp.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Category filter pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-mono uppercase">
        <span className="text-white/40 flex items-center gap-1 font-medium pr-1 tracking-widest text-[10px]">
          <Filter className="w-3 h-3" />
          FILTER:
        </span>
        {categories.map((cat) => {
          const count = cat.id === 'all'
            ? keyPoints.length
            : keyPoints.filter((kp) => kp.category === cat.id).length;
          
          if (count === 0 && cat.id !== 'all') return null;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 border transition-all text-xs tracking-wider ${
                selectedCategory === cat.id
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#111] text-white/60 border-[#222] hover:border-white/40 hover:text-white'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid of Key Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredPoints.map((kp, idx) => {
          const badge = getCategoryBadge(kp.category);
          return (
            <div
              key={kp.id}
              className="bg-[#0A0A0A] border border-[#222] hover:border-white/40 p-4 shadow-sm transition-all flex flex-col justify-between group relative"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#1a1a1a] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-white/30">0{idx + 1}</span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 border ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {kp.importance === 'high' && (
                      <span className="text-[9px] font-mono uppercase tracking-widest text-amber-300 border border-amber-500/40 px-1.5 py-0.5 bg-amber-950/30">
                        HIGH_PRIORITY
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopyPoint(kp)}
                      className="text-white/40 hover:text-white p-1 transition-colors"
                      title="Copy Key Point"
                    >
                      {copiedId === kp.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <h4 className="text-xs sm:text-sm font-mono font-bold text-white leading-snug">
                  {kp.title}
                </h4>
                <p className="text-xs text-white/70 font-sans leading-relaxed">
                  {kp.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
