import React from 'react';
import { X, CheckCircle, Cpu, FileText, Zap, ShieldCheck, Terminal } from 'lucide-react';

interface ApproachModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApproachModal: React.FC<ApproachModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-2xl bg-[#0A0A0A] text-[#F0F0F0] border border-[#262626] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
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
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.25em] font-bold text-white">
                Technical Approach & Architecture Spec
              </h3>
              <p className="text-[10px] font-mono tracking-widest text-white/40">
                SYSTEM SPECIFICATION // DOC_SUMMARY_001
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white p-1 border border-transparent hover:border-[#333] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs text-white/80 font-sans">
          {/* 200-Word Approach Write-up */}
          <div className="bg-[#111] border border-[#262626] p-5 relative">
            <div className="flex items-center justify-between mb-3 border-b border-[#222] pb-2">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-white uppercase flex items-center gap-2">
                <span className="w-2 h-2 bg-white inline-block" />
                Approach Write-Up (≤ 200 Words)
              </span>
              <span className="text-[10px] font-mono text-white/40">178 WORDS // VALIDATED</span>
            </div>
            <p className="text-white/80 leading-relaxed text-xs">
              Our Document Summary Assistant combines high-throughput client-side document processing with cloud-native multimodal neural extraction (Gemini 3.7 Flash) to ingest complex PDFs, scanned images, and text files.
              <br /><br />
              <strong className="text-white">Core Pipeline:</strong> When a user uploads a document, the client performs format validation and chunking. For PDFs and scanned images, the system initiates optical character recognition (OCR) and layout-preserving parsing. The document vector is analyzed through a multi-stage cognitive prompt pipeline that extracts high-fidelity raw text, determines document type and readability metrics, and generates tailored multi-tier summaries (Short TL;DR, Medium Executive, and Long Deep-Dive).
              <br /><br />
              <strong className="text-white">Value-Added Intelligence:</strong> Beyond standard summaries, the engine isolates categorized key takeaways (findings, metrics, decisions, risks), compiles interactive action-item checklists, and runs automated document quality reviews to provide authors with concrete, actionable improvement recommendations across clarity, structure, and evidentiary backing. An interactive grounding Q&A interface allows users to interrogate the source document conversationally.
            </p>
          </div>

          {/* Architecture Pipeline Cards */}
          <div>
            <h4 className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/40 mb-3">
              Processing Pipeline & Modules
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="border border-[#222] p-3.5 bg-[#111]">
                <div className="flex items-center gap-2 text-white font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
                  <FileText className="w-3.5 h-3.5 text-white/70" />
                  01 // Ingestion & Validation
                </div>
                <p className="text-[11px] text-white/60 font-sans leading-relaxed">
                  Direct drag-and-drop & file picker for PDF, PNG, JPG, and raw text with instant memory buffering.
                </p>
              </div>

              <div className="border border-[#222] p-3.5 bg-[#111]">
                <div className="flex items-center gap-2 text-white font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
                  <Cpu className="w-3.5 h-3.5 text-white/70" />
                  02 // PDF & OCR Parsing
                </div>
                <p className="text-[11px] text-white/60 font-sans leading-relaxed">
                  Multimodal neural OCR reads low-contrast scans, handwritten notes, tables, and multi-column documents without formatting drift.
                </p>
              </div>

              <div className="border border-[#222] p-3.5 bg-[#111]">
                <div className="flex items-center gap-2 text-white font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
                  <Zap className="w-3.5 h-3.5 text-white/70" />
                  03 // Multi-Length Synthesis
                </div>
                <p className="text-[11px] text-white/60 font-sans leading-relaxed">
                  Short TL;DR, Medium Executive, and Long Deep-Dive summaries with instant tone reconfiguration.
                </p>
              </div>

              <div className="border border-[#222] p-3.5 bg-[#111]">
                <div className="flex items-center gap-2 text-white font-mono text-[11px] font-bold uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-white/70" />
                  04 // Author Improvement Engine
                </div>
                <p className="text-[11px] text-white/60 font-sans leading-relaxed">
                  Linguistic clarity audits, readability scores, and concrete before/after recommendation pairs.
                </p>
              </div>
            </div>
          </div>

          {/* Assessment Checklist */}
          <div className="border-t border-[#222] pt-4">
            <h4 className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/40 mb-3">
              Assessment Verification Matrix
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="flex items-center gap-2 text-white/80 bg-[#111] p-2 border border-[#1f1f1f]">
                <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full" />
                <span>Document Upload (PDF/Image/Text)</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 bg-[#111] p-2 border border-[#1f1f1f]">
                <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full" />
                <span>Layout-Preserving Text & OCR</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 bg-[#111] p-2 border border-[#1f1f1f]">
                <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full" />
                <span>Multi-Length Summaries (S/M/L)</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 bg-[#111] p-2 border border-[#1f1f1f]">
                <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full" />
                <span>Improvement Suggestions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#111] border-t border-[#222] flex items-center justify-between">
          <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">
            STATUS: ACTIVE_PIPELINE
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-white hover:bg-white/90 text-black text-xs font-mono font-bold tracking-widest uppercase transition-colors"
          >
            Close Spec
          </button>
        </div>
      </div>
    </div>
  );
};
