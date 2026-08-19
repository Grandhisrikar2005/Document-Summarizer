import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Layers,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  ListTodo,
  MessageSquareText,
  FileCode,
  ArrowLeft,
  Share2,
  Clock,
  BookOpen,
  BarChart2,
  TrendingUp,
} from 'lucide-react';
import { Header } from './components/Header';
import { ApproachModal } from './components/ApproachModal';
import { DocumentUploader } from './components/DocumentUploader';
import { SummaryViewer } from './components/SummaryViewer';
import { KeyPointsViewer } from './components/KeyPointsViewer';
import { ImprovementSuggestions } from './components/ImprovementSuggestions';
import { ActionItemsList } from './components/ActionItemsList';
import { ExtractedTextViewer } from './components/ExtractedTextViewer';
import { AskDocumentChat } from './components/AskDocumentChat';
import { ExportModal } from './components/ExportModal';
import {
  DocumentAnalysisResult,
  SummaryLength,
  SummaryTone,
} from './types';

export default function App() {
  const [analysisResult, setAnalysisResult] = useState<DocumentAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStage, setLoadingStage] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  // Active View Tab when document is loaded
  const [activeTab, setActiveTab] = useState<
    'summary' | 'keypoints' | 'suggestions' | 'actions' | 'ocr_text' | 'chat'
  >('summary');

  // Modals
  const [isApproachModalOpen, setIsApproachModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isReSummarizing, setIsReSummarizing] = useState<boolean>(false);

  // Handle Document Processing
  const handleProcessDocument = async (params: {
    file?: { base64: string; mimeType: string; fileName: string; fileSize: number };
    rawText?: string;
    summaryLength: SummaryLength;
    summaryTone: SummaryTone;
    customFocus?: string;
  }) => {
    setIsLoading(true);
    setError(null);
    setLoadingStage(1);

    // Simulate staged progress steps for visual feedback
    const stageTimer1 = setTimeout(() => setLoadingStage(2), 1200);
    const stageTimer2 = setTimeout(() => setLoadingStage(3), 2600);
    const stageTimer3 = setTimeout(() => setLoadingStage(4), 4200);

    try {
      const response = await fetch('/api/process-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to process and summarize document.');
      }

      setAnalysisResult(data.data);
      setActiveTab('summary');
    } catch (err: any) {
      console.error('Process error:', err);
      setError(err.message || 'An error occurred during OCR and summarization.');
    } finally {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      clearTimeout(stageTimer3);
      setIsLoading(false);
    }
  };

  // Re-summarize existing document with new length/tone
  const handleReSummarize = async (length: SummaryLength, tone: SummaryTone) => {
    if (!analysisResult) return;
    setIsReSummarizing(true);
    try {
      const response = await fetch('/api/re-summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          extractedText: analysisResult.extractedText,
          summaryLength: length,
          summaryTone: tone,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to re-summarize.');
      }

      setAnalysisResult((prev) =>
        prev
          ? {
              ...prev,
              summaryLength: length,
              summaryTone: tone,
              summary: data.summary,
              shortTldr: data.shortTldr || prev.shortTldr,
            }
          : null
      );
    } catch (err: any) {
      alert(`Could not re-summarize: ${err.message}`);
    } finally {
      setIsReSummarizing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Top Header */}
      <Header
        onOpenApproachModal={() => setIsApproachModalOpen(true)}
        hasDocument={!!analysisResult}
        onReset={handleReset}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!analysisResult ? (
          /* Document Upload & OCR Ingestion View */
          <DocumentUploader
            onProcess={handleProcessDocument}
            isLoading={isLoading}
            loadingStage={loadingStage}
            error={error}
          />
        ) : (
          /* Document Analysis & Summary Dashboard */
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Document Metadata Banner */}
            <div className="bg-[#111] border border-[#222] p-5 sm:p-6 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-white/50 hover:text-white mr-1"
                    title="Upload Another Document"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    [New Buffer]
                  </button>

                  <span className="w-1 h-1 bg-white/40" />

                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider uppercase border border-white/20 bg-white/5 text-white">
                    {analysisResult.documentType}
                  </span>

                  <span className="px-2 py-0.5 text-[10px] font-mono tracking-wider uppercase bg-[#181818] border border-[#262626] text-white/60">
                    {analysisResult.language}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-mono font-bold text-white tracking-wide uppercase">
                  {analysisResult.documentName}
                </h2>
              </div>

              {/* Quick Metrics Badges */}
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-mono">
                <div className="bg-[#0A0A0A] border border-[#222] px-3.5 py-2 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-white/60" />
                  <span className="text-white/80 uppercase">
                    <strong className="text-white font-bold">{analysisResult.textWordCount.toLocaleString()}</strong> WORDS
                  </span>
                </div>

                <div className="bg-[#0A0A0A] border border-[#222] px-3.5 py-2 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-white/60" />
                  <span className="text-white/80 uppercase">
                    ~<strong className="text-white font-bold">{analysisResult.estimatedReadingTimeMinutes}</strong> MIN READ
                  </span>
                </div>

                <div className="bg-[#0A0A0A] border border-[#222] px-3.5 py-2 flex items-center gap-2">
                  <BarChart2 className="w-3.5 h-3.5 text-white/60" />
                  <span className="text-white/80 uppercase">
                    CLARITY: <strong className="text-white font-bold">{analysisResult.readabilityScore}</strong>/100
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation Tabs with Geometric Balance */}
            <div className="border-b border-[#222] bg-[#111] flex gap-1 overflow-x-auto text-xs font-mono uppercase tracking-wider">
              <button
                type="button"
                id="tab-view-summary"
                onClick={() => setActiveTab('summary')}
                className={`py-3.5 px-5 transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'summary'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                01 // Summary
              </button>

              <button
                type="button"
                id="tab-view-keypoints"
                onClick={() => setActiveTab('keypoints')}
                className={`py-3.5 px-5 border-l border-[#222] transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'keypoints'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                02 // Highlights ({analysisResult.keyPoints.length})
              </button>

              <button
                type="button"
                id="tab-view-suggestions"
                onClick={() => setActiveTab('suggestions')}
                className={`py-3.5 px-5 border-l border-[#222] transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'suggestions'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                03 // Author Fixes ({analysisResult.improvementSuggestions.length})
              </button>

              <button
                type="button"
                id="tab-view-actions"
                onClick={() => setActiveTab('actions')}
                className={`py-3.5 px-5 border-l border-[#222] transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'actions'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <ListTodo className="w-3.5 h-3.5" />
                04 // Action Items ({analysisResult.actionItems.length})
              </button>

              <button
                type="button"
                id="tab-view-ocr-text"
                onClick={() => setActiveTab('ocr_text')}
                className={`py-3.5 px-5 border-l border-[#222] transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'ocr_text'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                05 // OCR Stream
              </button>

              <button
                type="button"
                id="tab-view-chat"
                onClick={() => setActiveTab('chat')}
                className={`py-3.5 px-5 border-l border-[#222] transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'chat'
                    ? 'bg-white text-black font-bold'
                    : 'text-white/60 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                06 // Query (Q&A)
              </button>
            </div>

            {/* Active Tab Panel */}
            <div className="min-h-[450px]">
              {activeTab === 'summary' && (
                <SummaryViewer
                  result={analysisResult}
                  onReSummarize={handleReSummarize}
                  isReSummarizing={isReSummarizing}
                  onOpenExport={() => setIsExportModalOpen(true)}
                />
              )}

              {activeTab === 'keypoints' && (
                <KeyPointsViewer keyPoints={analysisResult.keyPoints} />
              )}

              {activeTab === 'suggestions' && (
                <ImprovementSuggestions
                  suggestions={analysisResult.improvementSuggestions}
                  readabilityScore={analysisResult.readabilityScore}
                  readabilityGrade={analysisResult.readabilityGrade}
                />
              )}

              {activeTab === 'actions' && (
                <ActionItemsList initialActionItems={analysisResult.actionItems} />
              )}

              {activeTab === 'ocr_text' && (
                <ExtractedTextViewer
                  text={analysisResult.extractedText}
                  documentName={analysisResult.documentName}
                  wordCount={analysisResult.textWordCount}
                />
              )}

              {activeTab === 'chat' && (
                <AskDocumentChat
                  extractedText={analysisResult.extractedText}
                  documentName={analysisResult.documentName}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Assessment Approach Write-up & Architecture Modal */}
      <ApproachModal
        isOpen={isApproachModalOpen}
        onClose={() => setIsApproachModalOpen(false)}
      />

      {/* Export Report Modal */}
      {analysisResult && (
        <ExportModal
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          result={analysisResult}
        />
      )}
    </div>
  );
}
