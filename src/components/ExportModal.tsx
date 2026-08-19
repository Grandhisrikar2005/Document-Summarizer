import React, { useState } from 'react';
import { X, FileText, Download, Copy, Check, Printer } from 'lucide-react';
import { DocumentAnalysisResult } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: DocumentAnalysisResult;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  result,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const [includeSections, setIncludeSections] = useState<{
    summary: boolean;
    keyPoints: boolean;
    suggestions: boolean;
    actionItems: boolean;
    metrics: boolean;
    rawText: boolean;
  }>({
    summary: true,
    keyPoints: true,
    suggestions: true,
    actionItems: true,
    metrics: true,
    rawText: false,
  });

  if (!isOpen) return null;

  const generateMarkdown = () => {
    let md = `# Document Summary Report: ${result.documentName}\n`;
    md += `**Document Type:** ${result.documentType} | **Analyzed On:** ${new Date(result.processedAt).toLocaleString()}\n`;
    md += `**Word Count:** ${result.textWordCount} | **Readability Score:** ${result.readabilityScore}/100 (${result.readabilityGrade})\n\n`;

    if (includeSections.summary) {
      md += `## 1. Executive Summary (${result.summaryLength.toUpperCase()} - ${result.summaryTone.toUpperCase()})\n`;
      md += `> **TL;DR:** ${result.shortTldr}\n\n`;
      md += `${result.summary}\n\n`;
    }

    if (includeSections.keyPoints && result.keyPoints.length > 0) {
      md += `## 2. Key Highlights & Essential Points\n`;
      result.keyPoints.forEach((kp, i) => {
        md += `### ${i + 1}. [${kp.category.toUpperCase()}] ${kp.title}\n`;
        md += `${kp.description}\n\n`;
      });
    }

    if (includeSections.metrics && result.entitiesAndMetrics.length > 0) {
      md += `## 3. Key Metrics & Financial/Entity Facts\n`;
      result.entitiesAndMetrics.forEach((m) => {
        md += `- **${m.label}:** ${m.value} *(${m.category})*\n`;
      });
      md += `\n`;
    }

    if (includeSections.suggestions && result.improvementSuggestions.length > 0) {
      md += `## 4. Author Improvement Suggestions\n`;
      result.improvementSuggestions.forEach((sug, i) => {
        md += `### ${i + 1}. [${sug.impact.toUpperCase()} IMPACT] ${sug.area}\n`;
        md += `**Issue:** ${sug.issue}\n\n`;
        md += `**Recommendation:** ${sug.suggestion}\n\n`;
        if (sug.exampleFix) {
          md += `**Example Fix:** \`${sug.exampleFix}\`\n\n`;
        }
      });
    }

    if (includeSections.actionItems && result.actionItems.length > 0) {
      md += `## 5. Action Items & Next Steps\n`;
      result.actionItems.forEach((ai) => {
        md += `- [${ai.completed ? 'x' : ' '}] ${ai.task} *(Priority: ${ai.priority}${ai.owner ? `, Owner: ${ai.owner}` : ''})*\n`;
      });
      md += `\n`;
    }

    if (includeSections.rawText) {
      md += `## 6. Extracted Raw OCR / Document Text\n\`\`\`\n${result.extractedText}\n\`\`\`\n`;
    }

    return md;
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.documentName.replace(/\.[^/.]+$/, '')}_summary_report.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadText = () => {
    const md = generateMarkdown();
    const plain = md.replace(/[#*`>]/g, '');
    const blob = new Blob([plain], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.documentName.replace(/\.[^/.]+$/, '')}_summary_report.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = () => {
    const md = generateMarkdown();
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-lg bg-[#0A0A0A] text-[#F0F0F0] border border-[#262626] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Top Geometric Corner Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 bg-white" />
        <div className="absolute top-0 right-0 w-2 h-2 bg-white" />
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-white" />
        <div className="absolute bottom-0 right-0 w-2 h-2 bg-white" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#222] bg-[#111] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border border-white rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white" />
            </div>
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] font-bold text-white">
              Export Analysis Report
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white p-1 border border-transparent hover:border-[#333] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 text-xs text-white/80 font-mono">
          <div>
            <label className="font-bold text-white/60 uppercase tracking-[0.2em] text-[10px] block mb-2">
              Select Output Modules:
            </label>
            <div className="grid grid-cols-2 gap-2 bg-[#111] p-3 border border-[#222]">
              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.summary}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, summary: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">Summary & TL;DR</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.keyPoints}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, keyPoints: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">Key Highlights</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.suggestions}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, suggestions: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">Improvement Fixes</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.actionItems}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, actionItems: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">Action Items</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.metrics}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, metrics: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">Metrics & Facts</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-white/80 hover:text-white">
                <input
                  type="checkbox"
                  checked={includeSections.rawText}
                  onChange={(e) =>
                    setIncludeSections({ ...includeSections, rawText: e.target.checked })
                  }
                  className="rounded-none bg-[#0A0A0A] border-[#333] text-white focus:ring-0"
                />
                <span className="text-[11px] uppercase">OCR / Raw Stream</span>
              </label>
            </div>
          </div>

          {/* Export Formats */}
          <div className="space-y-2 pt-2">
            <p className="font-bold text-white/60 uppercase tracking-[0.2em] text-[10px]">
              Target Format Specification:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleDownloadMarkdown}
                className="p-3 border border-[#222] hover:border-white bg-[#111] hover:bg-[#161616] text-center transition-all flex flex-col items-center gap-1.5"
              >
                <Download className="w-4 h-4 text-white" />
                <span className="font-bold text-white text-[11px] uppercase">Markdown (.md)</span>
                <span className="text-[9px] text-white/40 uppercase">Formatted</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadText}
                className="p-3 border border-[#222] hover:border-white bg-[#111] hover:bg-[#161616] text-center transition-all flex flex-col items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-white" />
                <span className="font-bold text-white text-[11px] uppercase">Text (.txt)</span>
                <span className="text-[9px] text-white/40 uppercase">Plain Text</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="p-3 border border-[#222] hover:border-white bg-[#111] hover:bg-[#161616] text-center transition-all flex flex-col items-center gap-1.5"
              >
                <Printer className="w-4 h-4 text-white" />
                <span className="font-bold text-white text-[11px] uppercase">Print / PDF</span>
                <span className="text-[9px] text-white/40 uppercase">System Print</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#111] border-t border-[#222] flex items-center justify-between">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono uppercase tracking-wider bg-[#0A0A0A] border border-[#222] hover:border-white/40 text-white transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Markdown'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-white hover:bg-white/90 text-black text-xs font-mono font-bold uppercase tracking-widest transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
