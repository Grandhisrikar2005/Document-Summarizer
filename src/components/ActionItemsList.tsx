import React, { useState } from 'react';
import { CheckSquare, Square, Copy, Check, User, Clock, CheckCircle } from 'lucide-react';
import { ActionItem } from '../types';

interface ActionItemsListProps {
  initialActionItems: ActionItem[];
}

export const ActionItemsList: React.FC<ActionItemsListProps> = ({ initialActionItems }) => {
  const [items, setItems] = useState<ActionItem[]>(initialActionItems);
  const [copied, setCopied] = useState<boolean>(false);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleCopyAll = () => {
    const text = items
      .map(
        (i) =>
          `[${i.completed ? 'x' : ' '}] ${i.task}${i.owner ? ` (Owner: ${i.owner})` : ''} - Priority: ${i.priority}`
      )
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const completedCount = items.filter((i) => i.completed).length;

  if (items.length === 0) {
    return (
      <div className="bg-[#0A0A0A] border border-[#222] p-8 text-center text-white/40 text-xs font-mono">
        NO EXPLICIT ACTION ITEMS DETECTED IN THIS DOCUMENT BUFFER.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with progress & copy */}
      <div className="bg-[#0A0A0A] border border-[#222] p-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-white/20 bg-white/5 text-white flex items-center justify-center font-mono text-xs">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">
              Action Items & Deliverables
            </h4>
            <p className="text-[10px] font-mono text-white/40 uppercase">
              {completedCount} OF {items.length} RESOLVED
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider uppercase bg-[#111] text-white/80 hover:text-white border border-[#222] hover:border-white/40 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy All'}</span>
        </button>
      </div>

      {/* Items list */}
      <div className="space-y-2">
        {items.map((item, idx) => {
          return (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-3.5 border transition-all cursor-pointer flex items-start gap-3.5 bg-[#0A0A0A] ${
                item.completed
                  ? 'border-[#1a1a1a] opacity-50 bg-[#080808]'
                  : 'border-[#222] hover:border-white/40'
              }`}
            >
              <button
                type="button"
                className="text-white mt-0.5 shrink-0"
              >
                {item.completed ? (
                  <CheckSquare className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Square className="w-4 h-4 text-white/40" />
                )}
              </button>

              <div className="flex-1 space-y-1.5">
                <p
                  className={`text-xs font-sans leading-relaxed ${
                    item.completed ? 'line-through text-white/40' : 'text-white/90'
                  }`}
                >
                  {item.task}
                </p>

                <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-white/40">
                  {item.owner && (
                    <span className="inline-flex items-center gap-1 text-white/70">
                      <User className="w-3 h-3 text-white/40" />
                      OWNER: {item.owner}
                    </span>
                  )}
                  <span
                    className={`px-1.5 py-0.2 border ${
                      item.priority === 'high'
                        ? 'border-rose-500/50 text-rose-400 bg-rose-950/20'
                        : item.priority === 'medium'
                        ? 'border-amber-500/50 text-amber-300 bg-amber-950/20'
                        : 'border-white/20 text-white/60'
                    }`}
                  >
                    PRIORITY // {item.priority}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
