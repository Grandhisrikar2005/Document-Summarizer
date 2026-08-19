import React, { useState } from 'react';
import {
  Sparkles,
  FileCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ImprovementSuggestion } from '../types';

interface ImprovementSuggestionsProps {
  suggestions: ImprovementSuggestion[];
  readabilityScore: number;
  readabilityGrade: string;
}

export const ImprovementSuggestions: React.FC<ImprovementSuggestionsProps> = ({
  suggestions,
  readabilityScore,
  readabilityGrade,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    suggestions.length > 0 ? suggestions[0].id : null
  );

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'border-rose-500/50 text-rose-400 bg-rose-950/30';
      case 'medium':
        return 'border-amber-500/50 text-amber-300 bg-amber-950/30';
      case 'low':
        return 'border-sky-500/50 text-sky-300 bg-sky-950/30';
      default:
        return 'border-white/20 text-white/70 bg-white/5';
    }
  };

  return (
    <div className="space-y-6">
      {/* Readability & Quality Score Card */}
      <div className="bg-[#0A0A0A] border border-[#222] p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-white inline-block" />
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">
              Document Readability & Quality Index
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-white/20 bg-white/5 text-white/80">
              {readabilityGrade}
            </span>
          </div>
          <p className="text-[11px] font-mono text-white/50">
            Linguistic clarity, structural coherence, and evidentiary rigor evaluation.
          </p>
        </div>

        {/* Score Ring / Bar */}
        <div className="flex items-center gap-4 bg-[#111] border border-[#222] px-5 py-3">
          <div className="text-right">
            <p className="text-[9px] uppercase font-mono tracking-widest text-white/40">
              CLARITY SCORE
            </p>
            <p className="text-xl font-mono font-light text-white leading-tight">
              {readabilityScore} <span className="text-xs text-white/40">/100</span>
            </p>
          </div>
          <div className="w-10 h-10 border border-white/20 bg-white/5 flex items-center justify-center text-white">
            <FileCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Suggestions List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-[#222] pb-2">
          <h4 className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">
            Author Improvement Directives
          </h4>
          <span className="text-[10px] font-mono text-white/40 uppercase">
            {suggestions.length} ADVISORIES
          </span>
        </div>

        {suggestions.length === 0 ? (
          <div className="bg-[#111] border border-[#222] p-8 text-center text-white/40 text-xs font-mono">
            NO CRITICAL IMPROVEMENTS IDENTIFIED. DOCUMENT EXHIBITS HIGH CLARITY AND RIGOR.
          </div>
        ) : (
          <div className="space-y-2">
            {suggestions.map((item, idx) => {
              const isExpanded = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`bg-[#0A0A0A] border transition-all overflow-hidden ${
                    isExpanded
                      ? 'border-white shadow-md'
                      : 'border-[#222] hover:border-[#333]'
                  }`}
                >
                  {/* Header toggle */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-[11px] font-mono text-white/40 font-bold mt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                            {item.area}
                          </span>
                          <span
                            className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 border ${getImpactBadge(
                              item.impact
                            )}`}
                          >
                            {item.impact} IMPACT
                          </span>
                        </div>
                        <p className="text-xs text-white/70 font-sans">
                          {item.issue}
                        </p>
                      </div>
                    </div>

                    <div className="text-white/40 pt-1">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Body */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#1a1a1a] bg-[#111] space-y-3.5 text-xs">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                          RECOMMENDED FIX:
                        </p>
                        <p className="text-white/90 font-sans leading-relaxed bg-[#0A0A0A] p-3 border border-[#222]">
                          {item.suggestion}
                        </p>
                      </div>

                      {item.exampleFix && (
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-white/50 mb-1">
                            CONCRETE FIX SPEC:
                          </p>
                          <div className="bg-[#0A0A0A] border border-[#222] p-3 text-white/90 font-mono text-[11px] leading-relaxed">
                            {item.exampleFix}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
