import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  FileType,
  Sparkles,
  Sliders,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Terminal,
  Grid,
} from 'lucide-react';
import { SummaryLength, SummaryTone, SampleDocument } from '../types';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments';

interface DocumentUploaderProps {
  onProcess: (params: {
    file?: { base64: string; mimeType: string; fileName: string; fileSize: number };
    rawText?: string;
    summaryLength: SummaryLength;
    summaryTone: SummaryTone;
    customFocus?: string;
  }) => Promise<void>;
  isLoading: boolean;
  loadingStage: number; // 1 to 4
  error: string | null;
}

export const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  onProcess,
  isLoading,
  loadingStage,
  error,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string | null>(null);
  const [pastedText, setPastedText] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Customization options
  const [summaryLength, setSummaryLength] = useState<SummaryLength>('medium');
  const [summaryTone, setSummaryTone] = useState<SummaryTone>('executive');
  const [customFocus, setCustomFocus] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    const validMimes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/webp',
      'text/plain',
      'text/markdown',
    ];
    const isExtensionValid = /\.(pdf|png|jpe?g|webp|txt|md)$/i.test(file.name);

    if (!validMimes.includes(file.type) && !isExtensionValid) {
      alert('Please upload a PDF, image (PNG, JPG, WEBP), or plain text file.');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      alert('File size exceeds 25MB limit.');
      return;
    }

    setSelectedFile(file);

    const reader = new FileReader();
    reader.onload = () => {
      setFileBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleSampleSelect = (sample: SampleDocument) => {
    setSelectedFile(null);
    setFileBase64(null);
    setActiveTab('paste');
    setPastedText(sample.content);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (activeTab === 'upload') {
      if (!selectedFile || !fileBase64) return;
      await onProcess({
        file: {
          base64: fileBase64,
          mimeType: selectedFile.type || (selectedFile.name.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
        },
        summaryLength,
        summaryTone,
        customFocus: customFocus.trim() || undefined,
      });
    } else {
      if (!pastedText.trim()) return;
      await onProcess({
        rawText: pastedText.trim(),
        summaryLength,
        summaryTone,
        customFocus: customFocus.trim() || undefined,
      });
    }
  };

  const stages = [
    'INGESTION // VALIDATING DATA STREAM',
    'OCR EXTRACTION // PARSING MULTIMODAL VECTORS',
    'SEMANTIC ANALYSIS // STRUCTURAL & SENTIMENT GRADES',
    'SYNTHESIS // COMPILING MULTI-TIER SUMMARIES',
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Hero Header with Geometric Accents */}
      <div className="border-b border-[#222] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-white inline-block" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/50">
              Module Ingestion Terminal
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-wide text-white uppercase">
            Document Ingestion & OCR
          </h2>
          <p className="text-xs text-white/60 mt-1 max-w-xl font-mono">
            Execute high-fidelity OCR on PDFs and scanned images. Generate multi-tiered summaries with structured author recommendations.
          </p>
        </div>

        <div className="flex items-center gap-4 text-[10px] font-mono tracking-widest text-white/40 border border-[#222] p-3 bg-[#111]">
          <div>
            <span className="text-white/30 block">PRECISION</span>
            <span className="text-white">0.9984</span>
          </div>
          <div className="w-px h-6 bg-[#222]" />
          <div>
            <span className="text-white/30 block">LATENCY</span>
            <span className="text-white">&lt; 1.4s</span>
          </div>
          <div className="w-px h-6 bg-[#222]" />
          <div>
            <span className="text-white/30 block">ENGINE</span>
            <span className="text-white">GEMINI-3.7</span>
          </div>
        </div>
      </div>

      {/* Main Upload Box */}
      <div className="bg-[#0A0A0A] border border-[#222] shadow-2xl relative overflow-hidden">
        {/* Decorative Grid Corner Points */}
        <div className="absolute top-0 left-0 w-2 h-2 bg-white z-10" />
        <div className="absolute top-0 right-0 w-2 h-2 bg-white z-10" />
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-white z-10" />
        <div className="absolute bottom-0 right-0 w-2 h-2 bg-white z-10" />

        {/* Tab Navigation */}
        <div className="flex border-b border-[#222] bg-[#111]">
          <button
            type="button"
            id="tab-upload-file"
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 px-6 text-xs font-mono tracking-widest uppercase transition-all flex items-center justify-center gap-2.5 ${
              activeTab === 'upload'
                ? 'bg-white text-black font-bold'
                : 'text-white/60 hover:text-white hover:bg-[#161616]'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            01 // Upload File (PDF / Image)
          </button>
          <button
            type="button"
            id="tab-paste-text"
            onClick={() => setActiveTab('paste')}
            className={`flex-1 py-3 px-6 text-xs font-mono tracking-widest uppercase border-l border-[#222] transition-all flex items-center justify-center gap-2.5 ${
              activeTab === 'paste'
                ? 'bg-white text-black font-bold'
                : 'text-white/60 hover:text-white hover:bg-[#161616]'
            }`}
          >
            <FileType className="w-4 h-4" />
            02 // Paste Raw Text
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-4 border border-rose-900/60 bg-rose-950/30 text-rose-300 text-xs font-mono flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-bold tracking-wider uppercase">INGESTION_ERROR</p>
                <p className="mt-1 text-white/70">{error}</p>
              </div>
            </div>
          )}

          {activeTab === 'upload' ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,image/png,image/jpeg,image/jpg,image/webp,.txt,.md"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                className="hidden"
              />

              {!selectedFile ? (
                <div
                  id="dropzone-area"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border border-dashed p-10 sm:p-14 text-center cursor-pointer transition-all duration-150 flex flex-col items-center justify-center gap-4 relative ${
                    isDragging
                      ? 'border-white bg-white/10'
                      : 'border-[#333] hover:border-white/60 bg-[#111]/60 hover:bg-[#141414]'
                  }`}
                >
                  {/* Geometric Wireframe Marker in Center */}
                  <div className="relative w-16 h-16 border border-white/20 flex items-center justify-center">
                    <div className="absolute inset-2 border border-white/10" />
                    <div className="w-6 h-6 border-2 border-white rotate-45 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white" />
                    </div>
                  </div>

                  <div>
                    <p className="text-xs sm:text-sm font-mono tracking-widest text-white uppercase">
                      Drag & drop document or <span className="text-white underline decoration-white/40 underline-offset-4">browse files</span>
                    </p>
                    <p className="text-[11px] font-mono text-white/40 mt-1 uppercase tracking-wider">
                      PDF, Scanned Image (PNG, JPG, WEBP), TXT // MAX 25MB
                    </p>
                  </div>

                  <div className="flex items-center gap-6 mt-2 text-[10px] font-mono tracking-widest text-white/40 uppercase">
                    <span>[PDF PARSING]</span>
                    <span>[VISION OCR]</span>
                    <span>[STRUCTURED SUMMARY]</span>
                  </div>

                  <div className="absolute bottom-2 right-3 text-[9px] font-mono text-white/20 uppercase tracking-[0.2em]">
                    COORDINATE_LAYER_001
                  </div>
                </div>
              ) : (
                <div className="border border-[#333] p-5 bg-[#111] flex items-center justify-between">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="w-12 h-12 border border-white/20 bg-white/5 flex items-center justify-center shrink-0">
                      {selectedFile.type.includes('image') ? (
                        <ImageIcon className="w-5 h-5 text-white/80" />
                      ) : (
                        <FileText className="w-5 h-5 text-white/80" />
                      )}
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-mono font-bold text-white uppercase tracking-wider truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] font-mono text-white/40 mt-0.5">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB // {selectedFile.type || 'DOCUMENT'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFile(null);
                      setFileBase64(null);
                    }}
                    className="text-xs font-mono uppercase tracking-wider text-white/60 hover:text-white px-3 py-1.5 border border-[#333] hover:border-white transition-colors"
                  >
                    Replace File
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/50 uppercase tracking-wider">
                <span>Input Buffer:</span>
                <span>
                  {pastedText.trim().split(/\s+/).filter(Boolean).length} WORDS // {pastedText.length} CHARS
                </span>
              </div>
              <textarea
                id="pasted-content"
                rows={7}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste raw text, meeting transcript, or research notes into the memory buffer..."
                className="w-full text-xs p-4 border border-[#333] focus:border-white bg-[#111] font-mono text-white/90 leading-relaxed resize-y focus:outline-none transition-colors"
              />
            </div>
          )}

          {/* Quick Presets & Test Samples */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-3 border-b border-[#222] pb-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">
                Preset Test Samples
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SAMPLE_DOCUMENTS.map((sample, idx) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSampleSelect(sample)}
                  className="text-left p-3.5 border border-[#222] hover:border-white/40 bg-[#111] hover:bg-[#161616] transition-all group flex items-start justify-between"
                >
                  <div className="pr-2 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-white/40 font-bold">
                        0{idx + 1}
                      </span>
                      <p className="text-xs font-mono font-bold text-white group-hover:text-white/90 uppercase tracking-wide">
                        {sample.title}
                      </p>
                    </div>
                    <p className="text-[10px] font-mono text-white/40 line-clamp-1">
                      {sample.category} // {sample.fileName}
                    </p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>

          {/* Configuration Matrix */}
          <div className="border-t border-[#222] pt-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/40 flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-white/60" />
                Parameter Configuration
              </span>
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-[10px] font-mono uppercase tracking-widest text-white/60 hover:text-white underline decoration-white/30 underline-offset-2"
              >
                {showAdvanced ? '[-] Standard Parameters' : '[+] Custom Focus Parameter'}
              </button>
            </div>

            {/* Length & Tone row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Length */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-white/60 mb-2">
                  Summary Length Tier
                </label>
                <div className="grid grid-cols-3 gap-1 bg-[#111] p-1 border border-[#222]">
                  {(['short', 'medium', 'long'] as SummaryLength[]).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setSummaryLength(len)}
                      className={`py-2 px-2 text-xs font-mono uppercase tracking-wider transition-all ${
                        summaryLength === len
                          ? 'bg-white text-black font-bold'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      {len === 'short' ? 'Short' : len === 'medium' ? 'Medium' : 'Long'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-white/60 mb-2">
                  Synthesis Style / Tone
                </label>
                <select
                  value={summaryTone}
                  onChange={(e) => setSummaryTone(e.target.value as SummaryTone)}
                  className="w-full text-xs py-2 px-3 border border-[#222] bg-[#111] font-mono text-white uppercase tracking-wider focus:outline-none focus:border-white transition-colors"
                >
                  <option value="executive">Executive & Strategic</option>
                  <option value="actionable">Actionable & Tasks</option>
                  <option value="technical">Technical & Architecture</option>
                  <option value="academic">Academic & Methodology</option>
                  <option value="bullet_points">Bulleted Highlights Only</option>
                </select>
              </div>
            </div>

            {/* Custom Focus */}
            {showAdvanced && (
              <div className="space-y-1.5 pt-1 animate-in fade-in duration-150">
                <label htmlFor="custom-focus-input" className="block text-[10px] font-mono uppercase tracking-wider text-white/60">
                  User Focus Directive (Optional):
                </label>
                <input
                  id="custom-focus-input"
                  type="text"
                  value={customFocus}
                  onChange={(e) => setCustomFocus(e.target.value)}
                  placeholder="e.g. Highlight financial statistics, security risks, or delivery milestones..."
                  className="w-full text-xs py-2.5 px-3 border border-[#222] bg-[#111] font-mono text-white focus:outline-none focus:border-white transition-colors"
                />
              </div>
            )}
          </div>

          {/* Action Launch Button */}
          <div className="pt-2">
            <button
              id="btn-process-document"
              type="button"
              disabled={isLoading || (activeTab === 'upload' ? !selectedFile : !pastedText.trim())}
              onClick={() => handleSubmit()}
              className="w-full py-4 px-6 bg-white hover:bg-white/90 text-black font-mono font-bold text-xs uppercase tracking-[0.25em] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3 transition-all border border-white shadow-md"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Data Stream...</span>
                </>
              ) : (
                <>
                  <span>Extract OCR & Synthesize Summary</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Progress Terminal */}
      {isLoading && (
        <div className="bg-[#0A0A0A] border border-[#222] p-6 shadow-2xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-[#222] pb-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#00FF00] rounded-full animate-ping" />
              <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                {stages[loadingStage - 1] || 'PROCESSING // IN_PROGRESS'}
              </span>
            </div>
            <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">
              PHASE 0{loadingStage} / 04
            </span>
          </div>

          {/* Geometric progress bar */}
          <div className="w-full h-1 bg-[#1a1a1a] relative overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-500"
              style={{ width: `${(loadingStage / 4) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
            {stages.map((stageName, index) => {
              const isCompleted = index + 1 < loadingStage;
              const isCurrent = index + 1 === loadingStage;
              return (
                <div
                  key={index}
                  className={`p-2.5 border flex items-center gap-2.5 ${
                    isCompleted
                      ? 'border-[#222] bg-[#111] text-white/40'
                      : isCurrent
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-[#1a1a1a] text-white/20'
                  }`}
                >
                  <span className="text-[10px]">0{index + 1}</span>
                  <span className="truncate">{stageName}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
