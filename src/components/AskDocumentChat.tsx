import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ChatMessage } from '../types';

interface AskDocumentChatProps {
  extractedText: string;
  documentName: string;
}

export const AskDocumentChat: React.FC<AskDocumentChatProps> = ({
  extractedText,
  documentName,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      content: `Hello. I have indexed **${documentName}** in vector memory. Ask any specific inquiry, request structured comparisons, or query data points from this document buffer.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputQuestion, setInputQuestion] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'What are the primary risks & bottlenecks highlighted?',
    'List all key figures, percentages, and financial metrics',
    'What are the concrete next steps and deadlines?',
    'Explain the main conclusion in simple terms',
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (questionToSend?: string) => {
    const query = questionToSend || inputQuestion.trim();
    if (!query || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuestion('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          extractedText,
          documentName,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to answer question');
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.answer || 'No response generated.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ INQUIRY_FAILED: ${err.message}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#0A0A0A] border border-[#222] shadow-2xl overflow-hidden flex flex-col h-[600px]">
      {/* Chat Header */}
      <div className="px-5 py-3.5 border-b border-[#222] bg-[#111] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-white/20 bg-white/5 text-white flex items-center justify-center font-mono text-xs">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-white">
              Document Q&A Terminal
            </h4>
            <p className="text-[10px] font-mono text-white/40 truncate max-w-xs uppercase tracking-wider">
              GROUNDED IN // {documentName}
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono tracking-widest uppercase text-emerald-400 bg-emerald-950/30 px-2 py-0.5 border border-emerald-500/40 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-[#00FF00] rounded-full inline-block" />
          SOURCE GROUNDED
        </span>
      </div>

      {/* Suggested Questions Pills */}
      <div className="px-4 py-2.5 bg-[#111]/60 border-b border-[#222] flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono">
        <span className="text-white/40 font-medium whitespace-nowrap tracking-wider uppercase text-[10px]">
          PRESETS:
        </span>
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(q)}
            className="px-2.5 py-1 bg-[#0A0A0A] hover:bg-white hover:text-black border border-[#222] hover:border-white text-white/70 whitespace-nowrap transition-colors uppercase text-[10px] tracking-wider"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Message Stream */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[#0A0A0A]">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 flex items-center justify-center shrink-0 text-xs font-mono font-bold ${
                  isUser
                    ? 'bg-white text-black'
                    : 'border border-white/20 bg-[#111] text-white'
                }`}
              >
                {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[85%] px-4 py-3 text-xs sm:text-sm ${
                  isUser
                    ? 'bg-white text-black font-medium'
                    : 'bg-[#111] border border-[#222] text-white/90'
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                ) : (
                  <div className="prose prose-invert max-w-none prose-sm prose-p:leading-relaxed prose-headings:font-bold prose-headings:text-white prose-ul:my-1 prose-li:my-0.5">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                )}
                <p
                  className={`text-[9px] font-mono mt-1.5 uppercase tracking-widest ${
                    isUser ? 'text-black/60 text-right' : 'text-white/40'
                  }`}
                >
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 border border-white/20 bg-[#111] text-white flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="bg-[#111] border border-[#222] px-4 py-3 text-xs font-mono text-white/70 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
              <span>INTERROGATING DOCUMENT BUFFER...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 border-t border-[#222] bg-[#111] flex items-center gap-2"
      >
        <input
          type="text"
          value={inputQuestion}
          onChange={(e) => setInputQuestion(e.target.value)}
          placeholder="QUERY DOCUMENT DATA POINTS..."
          className="flex-1 text-xs py-2 px-3 border border-[#222] bg-[#0A0A0A] font-mono text-white placeholder-white/30 focus:outline-none focus:border-white uppercase tracking-wider"
        />
        <button
          type="submit"
          disabled={!inputQuestion.trim() || isLoading}
          className="px-4 py-2 bg-white hover:bg-white/90 disabled:opacity-40 text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors border border-white"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">SEND</span>
        </button>
      </form>
    </div>
  );
};
