import React, { useState } from 'react';
import { BookOpen, ExternalLink, FileCheck2, GitCompareArrows, SearchCheck } from 'lucide-react';

type Mode = 'rag' | 'compare' | 'gaps';

const MODES: Record<
  Mode,
  {
    label: string;
    subtitle: string;
    badge: string;
    title: string;
    summary: string;
    details: { label: string; value: string }[];
    citation: string;
  }
> = {
  rag: {
    label: 'Multi-Doc RAG',
    subtitle: 'ChromaDB + all-MiniLM-L6-v2 + Gemini',
    badge: 'Grounded Citations',
    title: 'How do lightweight embeddings compare for multi-document synthesis?',
    summary:
      'all-MiniLM-L6-v2 produces 384-dimensional embeddings with low memory overhead in ChromaDB, enabling sub-second cross-paper retrieval before Gemini synthesizes grounded answers.',
    details: [
      { label: 'Vector Store', value: 'ChromaDB (per-project)' },
      { label: 'Chunking', value: 'PyMuPDF sliding window' },
      { label: 'Export', value: 'DOCX & PDF ready' }
    ],
    citation: '[lightweight_embeddings_evaluation.pdf, p. 4]'
  },
  compare: {
    label: '9-Axis Matrix',
    subtitle: 'Cross-paper methodological alignment',
    badge: '9 Dimensions',
    title: 'Aligned comparison across objectives, models, benchmarks & limitations',
    summary:
      'Cross-evaluates 2+ selected papers across 9 structured academic axes (Objectives, Methodologies, Algorithms, Datasets, Metrics, Findings, Strengths, Limitations, Future Work).',
    details: [
      { label: 'Axes Evaluated', value: '9 Academic Dimensions' },
      { label: 'Synthesis', value: 'Executive trade-off brief' },
      { label: 'Persistence', value: 'Saved comparison history' }
    ],
    citation: '[multi_doc_rag_synthesis.pdf, p. 7]'
  },
  gaps: {
    label: 'Gap Analyzer',
    subtitle: 'Explicit limitations vs. AI-inferred blind spots',
    badge: '8-Section Review',
    title: 'Recurring corpus constraints & actionable future directions',
    summary:
      'Separates explicit author-stated limitations from AI-inferred methodological blind spots, then feeds an editable 8-section APA literature review exported to Word (.docx) or PDF.',
    details: [
      { label: 'Filter Modes', value: 'Explicit vs. AI-Inferred' },
      { label: 'Review Output', value: '8 APA-referenced sections' },
      { label: 'Exporters', value: 'python-docx & ReportLab' }
    ],
    citation: '[multiagent_literature_review.pdf, p. 9]'
  }
};

export const ResearchMateAISimulator: React.FC = () => {
  const [mode, setMode] = useState<Mode>('rag');
  const current = MODES[mode];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-cyan-300">
            <BookOpen className="h-4 w-4" />
            <span className="text-xs font-mono uppercase tracking-wider">ResearchMate AI · Workflow Preview</span>
          </div>
          <h4 className="mt-2 text-lg font-bold text-slate-100">Explore academic research modes</h4>
          <p className="mt-1 text-xs text-slate-400">{current.subtitle}</p>
        </div>

        <a
          href="https://researchmate-ai-dusky.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
        >
          <span>Open Live App</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="ResearchMate workflow mode">
        {(Object.keys(MODES) as Mode[]).map((key) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
              mode === key
                ? 'border-[#f3e600] bg-[#f3e600] font-semibold text-slate-950'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            {MODES[key].label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#10121a] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            {mode === 'rag' && <SearchCheck className="h-4 w-4 text-cyan-400" />}
            {mode === 'compare' && <GitCompareArrows className="h-4 w-4 text-[#f3e600]" />}
            {mode === 'gaps' && <FileCheck2 className="h-4 w-4 text-emerald-400" />}
            <span>{current.title}</span>
          </div>
          <span className="rounded border border-cyan-800/40 bg-cyan-950/30 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
            {current.badge}
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-300">{current.summary}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {current.details.map((item) => (
            <div key={item.label} className="rounded-lg border border-slate-800 bg-slate-950/80 p-3">
              <span className="block text-[10px] font-mono uppercase text-slate-500">{item.label}</span>
              <span className="mt-1 block text-xs font-semibold text-slate-200">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-950 px-3 py-2 text-[11px] font-mono">
          <span className="text-slate-400">Sample Grounded Citation:</span>
          <span className="text-cyan-300">{current.citation}</span>
        </div>
      </div>
    </div>
  );
};
