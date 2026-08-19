import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Copy,
  Check,
  Volume2,
  VolumeX,
  Sparkles,
  RefreshCw,
  FileDown,
  Quote,
  Terminal,
} from 'lucide-react';
import { SummaryLength, SummaryTone, DocumentAnalysisResult } from '../types';

interface SummaryViewerProps {
  result: DocumentAnalysisResult;
  onReSummarize: (length: SummaryLength, tone: SummaryTone) => Promise<void>;
  isReSummarizing: boolean;
  onOpenExport: () => void;
}

export const SummaryViewer: React.FC<SummaryViewerProps> = ({
  result,
  onReSummarize,
  isReSummarizing,
  onOpenExport,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [selectedLength, setSelectedLength] = useState<SummaryLength>(result.summaryLength);
  const [selectedTone, setSelectedTone] = useState<SummaryTone>(result.summaryTone);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeakToggle = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in your browser environment.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const plainText = result.summary.replace(/[#*`_\[\]]/g, '');
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handleLengthChange = async (len: SummaryLength) => {
    setSelectedLength(len);
    await onReSummarize(len, selectedTone);
  };

  const handleToneChange = async (tone: SummaryTone) => {
    setSelectedTone(tone);
    await onReSummarize(selectedLength, tone);
  };

  return (
    <div className="space-y-6">
      {/* Quick TL;DR Card with Geometric Accents */}
      {result.shortTldr && (
        <div className="bg-[#111] border border-[#262626] p-5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-2 bg-white" />
          <div className="flex items-start gap-3.5">
            <div className="w-8 h-8 border border-white/20 bg-white/5 flex items-center justify-center shrink-0 text-white mt-0.5">
              <Quote className="w-4 h-4" />
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-white/50">
                  EXECUTIVE TL;DR // CORE TAKEAWAY
                </span>
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
                  EST ~15s READ
                </span>
              </div>
              <p className="text-xs sm:text-sm font-sans font-medium text-white/90 leading-relaxed">
                {result.shortTldr}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Summary Section */}
      <div className="bg-[#0A0A0A] border border-[#222] shadow-2xl relative">
        {/* Geometric Toolbar Header */}
        <div className="px-5 py-3.5 border-b border-[#222] bg-[#111] flex flex-wrap items-center justify-between gap-3">
          {/* Length Selector */}
          <div className="flex items-center gap-1 bg-[#0A0A0A] p-1 border border-[#222]">
            {(['short', 'medium', 'long'] as SummaryLength[]).map((len) => (
              <button
                key={len}
                type="button"
                id={`btn-len-${len}`}
                disabled={isReSummarizing}
                onClick={() => handleLengthChange(len)}
                className={`py-1.5 px-3 text-xs font-mono uppercase tracking-wider transition-all ${
                  selectedLength === len
                    ? 'bg-white text-black font-bold'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {len === 'short' ? 'Short' : len === 'medium' ? 'Medium' : 'Long'}
              </button>
            ))}
          </div>

          {/* Tone Selector & Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={selectedTone}
              disabled={isReSummarizing}
              onChange={(e) => handleToneChange(e.target.value as SummaryTone)}
              className="text-xs py-1.5 px-2.5 border border-[#222] bg-[#0A0A0A] font-mono uppercase tracking-wider text-white focus:outline-none focus:border-white"
            >
              <option value="executive">Executive</option>
              <option value="actionable">Actionable</option>
              <option value="technical">Technical</option>
              <option value="academic">Academic</option>
              <option value="bullet_points">Bullet Points</option>
            </select>

            {/* Read Aloud */}
            <button
              type="button"
              id="btn-speak-summary"
              onClick={handleSpeakToggle}
              className={`px-3 py-1.5 text-xs font-mono tracking-wider uppercase border transition-colors flex items-center gap-1.5 ${
                isSpeaking
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#111] text-white/70 border-[#222] hover:border-white/40 hover:text-white'
              }`}
              title={isSpeaking ? 'Stop Reading' : 'Read Summary Aloud'}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isSpeaking ? 'Halt' : 'Audio'}</span>
            </button>

            {/* Copy */}
            <button
              type="button"
              id="btn-copy-summary"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider uppercase bg-[#111] text-white/70 border border-[#222] hover:border-white/40 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            {/* Export */}
            <button
              type="button"
              id="btn-export-summary"
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono font-bold tracking-widest uppercase bg-white text-black hover:bg-white/90 transition-colors border border-white"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Summary Content Body */}
        <div className="p-6 sm:p-8 relative min-h-[300px]">
          {isReSummarizing && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-10">
              <div className="flex items-center gap-2 px-4 py-2 border border-white bg-black text-white text-xs font-mono uppercase tracking-widest font-bold">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Regenerating {selectedLength} summary...
              </div>
            </div>
          )}

          <div className="prose prose-invert max-w-none prose-headings:font-light prose-headings:tracking-wide prose-headings:text-white prose-h2:text-base prose-h2:uppercase prose-h2:tracking-widest prose-h2:border-b prose-h2:border-[#222] prose-h2:pb-2 prose-h3:text-sm prose-p:text-xs sm:prose-p:text-sm prose-p:leading-relaxed prose-p:text-white/80 prose-li:text-xs sm:prose-li:text-sm prose-li:text-white/80 prose-strong:text-white prose-strong:font-bold">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {result.summary}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
