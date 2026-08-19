import React, { useState } from 'react';
import { Search, Copy, Check, Download, FileText } from 'lucide-react';

interface ExtractedTextViewerProps {
  text: string;
  documentName: string;
  wordCount: number;
}

export const ExtractedTextViewer: React.FC<ExtractedTextViewerProps> = ({
  text,
  documentName,
  wordCount,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentName.replace(/\.[^/.]+$/, '')}_extracted_text.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Highlight search term in text
  const renderHighlightedText = () => {
    if (!searchTerm.trim()) {
      return text;
    }

    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-white text-black font-bold px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  return (
    <div className="bg-[#0A0A0A] border border-[#222] shadow-2xl overflow-hidden flex flex-col h-full">
      {/* Top Bar */}
      <div className="p-4 border-b border-[#222] bg-[#111] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-white/20 bg-white/5 text-white flex items-center justify-center font-mono text-xs">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">
              Raw Extracted Text Stream & OCR
            </h4>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
              {wordCount.toLocaleString()} WORDS // {text.length.toLocaleString()} BYTES
            </p>
          </div>
        </div>

        {/* Search input & actions */}
        <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="SEARCH STREAM..."
              className="w-full text-xs py-1.5 pl-8 pr-3 border border-[#222] bg-[#0A0A0A] font-mono text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors uppercase tracking-wider"
            />
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 px-2.5 text-xs font-mono tracking-wider uppercase bg-[#111] text-white/80 border border-[#222] hover:border-white/40 hover:text-white transition-colors flex items-center gap-1.5 shrink-0"
            title="Copy Text Stream"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="p-1.5 px-2.5 text-xs font-mono tracking-wider uppercase bg-[#111] text-white/80 border border-[#222] hover:border-white/40 hover:text-white transition-colors flex items-center gap-1.5 shrink-0"
            title="Download TXT Stream"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">TXT</span>
          </button>
        </div>
      </div>

      {/* Text Container */}
      <div className="p-6 overflow-y-auto max-h-[550px] font-mono text-xs text-white/80 leading-relaxed whitespace-pre-wrap selection:bg-white selection:text-black bg-[#0A0A0A]">
        {renderHighlightedText()}
      </div>
    </div>
  );
};
