import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

// Allow large base64 payload for PDFs and high-res scanned images
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Lazy get Gemini client
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not configured');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Primary Endpoint: Process Document (PDF, Image, Scanned Doc, or Raw Text)
app.post('/api/process-document', async (req, res) => {
  try {
    const { file, rawText, summaryLength = 'medium', summaryTone = 'executive', customFocus } = req.body;

    if (!file && !rawText) {
      return res.status(400).json({ error: 'Please provide a file (PDF/Image) or raw text.' });
    }

    const ai = getGeminiClient();

    // Prepare prompt
    const lengthInstructions = {
      short: 'Generate a very concise TL;DR summary (1-2 clear paragraphs) focusing strictly on the critical takeaways.',
      medium: 'Generate a balanced, comprehensive executive summary (3-4 paragraphs) covering context, core findings, decisions, and outcomes.',
      long: 'Generate an in-depth, thorough summary with detailed section breakdowns, technical/financial depth, nuances, and strategic implications.',
    }[summaryLength as 'short' | 'medium' | 'long'] || 'Generate a comprehensive executive summary.';

    const toneInstructions = {
      executive: 'Professional executive tone, business-oriented, focused on strategic impact, revenue, and decisions.',
      academic: 'Scholarly, objective tone, highlighting methodology, findings, theoretical context, and data validity.',
      actionable: 'Direct, action-driven tone, emphasizing next steps, tasks, owners, bottlenecks, and timeline milestones.',
      technical: 'Technical and architectural depth, focusing on engineering specifications, metrics, algorithms, and system design.',
      bullet_points: 'Crisp bulleted format with high scannability, bold lead-ins, and concise bullet points.',
    }[summaryTone as 'executive' | 'academic' | 'actionable' | 'technical' | 'bullet_points'] || 'Balanced professional tone.';

    const systemPrompt = `You are an expert Document Analysis and OCR Summarization AI.
You excel at parsing PDFs, scanned document images (OCR), letters, reports, specs, and raw text.

Perform the following tasks meticulously:
1. EXTRACT ALL TEXT: Perform high-fidelity text extraction / OCR of the document, maintaining readable layout, paragraphs, headings, and lists.
2. ANALYZE METADATA: Detect document type (e.g. Technical Spec, Financial Report, Contract, Invoice, Academic Paper, Meeting Notes, Memo, etc.), language, estimated reading time, word count, readability score (0-100), and readability grade.
3. WRITE SMART SUMMARY:
   - Length requirement: ${lengthInstructions}
   - Tone requirement: ${toneInstructions}
   ${customFocus ? `- Specific User Focus: ${customFocus}` : ''}
   - Format the summary using rich Markdown (headings ##, bullet points, bold key terms, blockquotes where suitable).
4. GENERATE 1-2 SENTENCE TLDR: A quick 2-sentence punchy summary.
5. EXTRACT CATEGORIZED KEY POINTS: 4 to 8 essential takeaways categorized into finding, metric, decision, action_item, or risk.
6. IMPROVEMENT SUGGESTIONS: 3 to 6 constructive, concrete improvement suggestions for the document author (e.g., clarity, missing information, structure, evidence, tone, actionability) with actionable advice and examples.
7. ACTION ITEMS: Specific to-do items with priority and owner (if mentioned or inferred).
8. KEY METRICS & ENTITIES: Extract 4 to 10 significant numbers, dates, organizations, amounts, or metrics.

Respond strictly in JSON matching the requested schema.`;

    let contentParts: any[] = [];

    if (file && file.base64) {
      const cleanBase64 = file.base64.replace(/^data:[^;]+;base64,/, '');
      const mimeType = file.mimeType || (file.fileName?.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');

      contentParts.push({
        inlineData: {
          mimeType,
          data: cleanBase64,
        },
      });

      contentParts.push({
        text: `Analyze this uploaded document file "${file.fileName || 'document'}". Extract all visible text through PDF parsing / OCR, summarize it, and provide structured insights according to instructions.`,
      });
    } else {
      contentParts.push({
        text: `Analyze and summarize the following document content:\n\n${rawText}`,
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: {
        parts: contentParts,
      },
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            documentType: { type: Type.STRING, description: 'Type of document (e.g., Tech Spec, Invoice, Legal Contract, Research Paper)' },
            extractedText: { type: Type.STRING, description: 'Full extracted OCR / parsed text of the document' },
            language: { type: Type.STRING, description: 'Language of document, e.g. English' },
            sentiment: { type: Type.STRING, description: 'Overall sentiment or tone, e.g. Formal, Neutral, Optimistic, Critical' },
            readabilityScore: { type: Type.NUMBER, description: 'Readability index score from 0 to 100' },
            readabilityGrade: { type: Type.STRING, description: 'Readability grade level, e.g. College Level, Plain English, Executive' },
            shortTldr: { type: Type.STRING, description: 'Concise 1-2 sentence TL;DR summary' },
            summary: { type: Type.STRING, description: 'Full markdown formatted summary tailored to requested length & tone' },
            keyPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  category: { type: Type.STRING, description: 'finding | metric | decision | action_item | risk | general' },
                  importance: { type: Type.STRING, description: 'high | medium | low' },
                },
                required: ['title', 'description', 'category', 'importance'],
              },
            },
            improvementSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  area: { type: Type.STRING, description: 'Clarity & Readability | Structure & Flow | Missing Information | Tone & Audience | Data & Evidence | Actionability' },
                  issue: { type: Type.STRING, description: 'What is lacking or could be improved' },
                  suggestion: { type: Type.STRING, description: 'Actionable advice on how to improve it' },
                  impact: { type: Type.STRING, description: 'high | medium | low' },
                  exampleFix: { type: Type.STRING, description: 'Concrete wording or structure example' },
                },
                required: ['area', 'issue', 'suggestion', 'impact'],
              },
            },
            actionItems: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  task: { type: Type.STRING },
                  owner: { type: Type.STRING },
                  priority: { type: Type.STRING, description: 'high | medium | low' },
                  completed: { type: Type.BOOLEAN },
                },
                required: ['task', 'priority'],
              },
            },
            entitiesAndMetrics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  value: { type: Type.STRING },
                  category: { type: Type.STRING, description: 'financial | date | person | organization | metric | other' },
                },
                required: ['label', 'value', 'category'],
              },
            },
          },
          required: ['documentType', 'extractedText', 'shortTldr', 'summary', 'keyPoints', 'improvementSuggestions'],
        },
      },
    });

    const parsedJson = JSON.parse(response.text || '{}');

    // Calculate text stats
    const rawContent = parsedJson.extractedText || rawText || '';
    const words = rawContent.trim().split(/\s+/).filter(Boolean).length;
    const estimatedReadingTimeMinutes = Math.max(1, Math.ceil(words / 200));

    // Ensure IDs exist for list items
    const keyPoints = (parsedJson.keyPoints || []).map((kp: any, idx: number) => ({
      ...kp,
      id: kp.id || `kp-${idx + 1}`,
      category: ['finding', 'metric', 'decision', 'action_item', 'risk', 'general'].includes(kp.category) ? kp.category : 'general',
      importance: ['high', 'medium', 'low'].includes(kp.importance) ? kp.importance : 'medium',
    }));

    const improvementSuggestions = (parsedJson.improvementSuggestions || []).map((sug: any, idx: number) => ({
      ...sug,
      id: sug.id || `sug-${idx + 1}`,
      impact: ['high', 'medium', 'low'].includes(sug.impact) ? sug.impact : 'medium',
    }));

    const actionItems = (parsedJson.actionItems || []).map((aiItem: any, idx: number) => ({
      ...aiItem,
      id: aiItem.id || `ai-${idx + 1}`,
      completed: false,
      priority: ['high', 'medium', 'low'].includes(aiItem.priority) ? aiItem.priority : 'medium',
    }));

    const result = {
      documentName: file?.fileName || 'Pasted Document',
      documentType: parsedJson.documentType || 'Document',
      fileSizeFormatted: file?.fileSize ? formatBytes(file.fileSize) : undefined,
      mimeType: file?.mimeType || 'text/plain',
      extractedText: rawContent,
      textWordCount: words,
      estimatedReadingTimeMinutes,
      language: parsedJson.language || 'English',
      sentiment: parsedJson.sentiment || 'Professional / Informative',
      readabilityScore: parsedJson.readabilityScore || 78,
      readabilityGrade: parsedJson.readabilityGrade || 'Standard Professional',
      summaryLength,
      summaryTone,
      summary: parsedJson.summary || parsedJson.shortTldr || 'Summary generated.',
      shortTldr: parsedJson.shortTldr || 'No short summary available.',
      keyPoints,
      improvementSuggestions,
      actionItems,
      entitiesAndMetrics: parsedJson.entitiesAndMetrics || [],
      processedAt: new Date().toISOString(),
    };

    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error processing document:', error);
    return res.status(500).json({
      error: error.message || 'Failed to process document and generate summary',
    });
  }
});

// Fast Re-summarize endpoint (change length, tone, focus on existing extracted text)
app.post('/api/re-summarize', async (req, res) => {
  try {
    const { extractedText, summaryLength = 'medium', summaryTone = 'executive', customFocus } = req.body;

    if (!extractedText) {
      return res.status(400).json({ error: 'Extracted text is required.' });
    }

    const ai = getGeminiClient();

    const lengthInstructions = {
      short: 'Generate a very brief, punchy TL;DR summary in 1-2 short paragraphs or key bullets.',
      medium: 'Generate a balanced executive summary in 3-4 structured paragraphs.',
      long: 'Generate an extensive, deep dive summary with detailed section breakdowns and full context.',
    }[summaryLength as 'short' | 'medium' | 'long'] || 'Generate an executive summary.';

    const toneInstructions = {
      executive: 'Executive & strategic business tone focused on high-level impact.',
      academic: 'Academic, rigorous tone highlighting methodology, facts, and citations.',
      actionable: 'Action-oriented tone focusing on practical steps, deliverables, and assignments.',
      technical: 'Deep technical tone emphasizing architecture, specifications, and data.',
      bullet_points: 'Crisp bulleted format with bold headings and high scannability.',
    }[summaryTone as 'executive' | 'academic' | 'actionable' | 'technical' | 'bullet_points'] || 'Balanced tone.';

    const prompt = `You are a Document Summarization AI.
Summarize the following extracted document text:
- Target Length: ${lengthInstructions}
- Target Tone: ${toneInstructions}
${customFocus ? `- Specific User Focus: ${customFocus}` : ''}

Provide a Markdown summary with headings, bullet points, and bolded terms where appropriate.
Also provide a 1-sentence TL;DR.

Document text:
${extractedText.slice(0, 40000)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            shortTldr: { type: Type.STRING },
          },
          required: ['summary', 'shortTldr'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');

    return res.json({
      success: true,
      summaryLength,
      summaryTone,
      summary: parsed.summary,
      shortTldr: parsed.shortTldr,
    });
  } catch (error: any) {
    console.error('Error re-summarizing:', error);
    return res.status(500).json({ error: error.message || 'Failed to re-summarize' });
  }
});

// Interactive Ask-Document Q&A endpoint
app.post('/api/ask-document', async (req, res) => {
  try {
    const { question, extractedText, documentName = 'document', history = [] } = req.body;

    if (!question || !extractedText) {
      return res.status(400).json({ error: 'Question and document context are required.' });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are a helpful and precise Document Assistant.
You answer user questions strictly based on the provided document "${documentName}".
- If the answer is in the document, explain it clearly with citations or quotes when helpful.
- If the document does not contain enough information to answer, state so honestly and offer relevant related context that IS in the document.
- Format responses clearly using Markdown.`;

    const chatPrompt = `Document Content:
"""
${extractedText.slice(0, 35000)}
"""

User Question: ${question}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: chatPrompt,
      config: {
        systemInstruction,
      },
    });

    return res.json({
      success: true,
      answer: response.text || 'Could not generate an answer.',
    });
  } catch (error: any) {
    console.error('Error answering document question:', error);
    return res.status(500).json({ error: error.message || 'Failed to answer question' });
  }
});

function formatBytes(bytes: number, decimals = 1) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

async function startServer() {
  // Vite dev server or static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Document Summary Assistant server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
