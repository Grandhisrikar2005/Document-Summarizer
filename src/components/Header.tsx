import React from 'react';
import { BookOpen, Layers, Sparkles, Terminal } from 'lucide-react';

interface HeaderProps {
  onOpenApproachModal: () => void;
  hasDocument: boolean;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenApproachModal,
  hasDocument,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#222] bg-[#0A0A0A]/95 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo & Geometric Branding */}
          <div
            className="flex items-center gap-4 cursor-pointer group"
            onClick={onReset}
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white rotate-45 group-hover:bg-white transition-all duration-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-white group-hover:bg-black transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-base sm:text-lg font-bold tracking-[0.25em] uppercase text-[#F0F0F0]">
                  Docu<span className="text-white/40">OCR</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase border border-[#333] bg-[#111] text-white/70">
                  <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full inline-block animate-pulse" />
                  System Operational
                </span>
              </div>
              <p className="text-[10px] uppercase font-mono tracking-widest text-white/40 hidden md:block">
                Multimodal Neural OCR & Document Synthesis
              </p>
            </div>
          </div>

          {/* Action Navigation */}
          <div className="flex items-center h-full gap-2 sm:gap-3">
            {hasDocument && (
              <button
                id="btn-upload-another"
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono tracking-wider uppercase text-white/70 hover:text-white border border-[#2a2a2a] hover:border-white/40 bg-[#111] transition-all"
              >
                <Layers className="w-3.5 h-3.5 text-white/60" />
                <span className="hidden sm:inline">New Document</span>
              </button>
            )}

            <button
              id="btn-view-approach"
              type="button"
              onClick={onOpenApproachModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold tracking-widest uppercase bg-white text-black hover:bg-white/90 transition-all border border-white shadow-xs"
              title="View Assessment Architecture & 200-Word Approach Write-Up"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Architecture</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
