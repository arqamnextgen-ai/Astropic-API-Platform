import React from 'react';
import { MessageSquare, Braces, Brain, Code2, Search, Wrench, Bot, Image, Mic, Film, FileText, BarChart3, Radio, CheckCircle } from 'lucide-react';

interface CapabilitiesPageProps {
  navigate: (route: string) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ navigate }) => {
  const capabilities = [
    {
      icon: MessageSquare,
      title: 'Conversational Intelligence',
      badge: 'Text & Chat',
      desc: 'Multi-turn context retention across up to 2M tokens. Precise persona preservation, nuanced instruction following, and multilingual fluency across 120+ languages.',
    },
    {
      icon: Braces,
      title: 'Deterministic Structured Outputs',
      badge: 'JSON Schema',
      desc: 'Zero-hallucination JSON schema adherence. Guaranteed syntactic correctness matching your Pydantic or TypeScript interfaces with 100% schema compliance.',
    },
    {
      icon: Brain,
      title: 'Deep Reasoning & Proof Workloads',
      badge: 'Frontier Reasoning',
      desc: 'Extended chain-of-thought exploration with automated verification passes. Solves Olympiad-level mathematics, hardware timing closures, and complex logic puzzles.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Coding & Refactoring',
      badge: 'Code Forge',
      desc: 'Multi-file architectural refactoring, automated test generation, AST syntax tree analysis, vulnerability scanning, and git merge conflict reconciliation.',
    },
    {
      icon: Search,
      title: 'High-Dimensional Embeddings & RAG',
      badge: 'Dense Vectors',
      desc: '1,536-dimensional float32 vector representations. Optimized for cosine similarity, vector database retrieval, semantic clustering, and hybrid keyword re-ranking.',
    },
    {
      icon: Wrench,
      title: 'Sandboxed Tool Calling',
      badge: 'Safe Tooling',
      desc: 'Model-directed tool execution in ephemeral containers. Connect models directly to web search, database query inspectors, custom REST APIs, and calculation engines.',
    },
    {
      icon: Bot,
      title: 'Autonomous Multi-Step Agents',
      badge: 'State Machine',
      desc: 'Deterministic task lifecycle: QUEUED → PLANNING → AWAITING_APPROVAL → RUNNING → VERIFYING → COMPLETED. Includes human-in-the-loop permission gates.',
    },
    {
      icon: Image,
      title: 'Multimodal Vision Understanding',
      badge: 'Vision & OCR',
      desc: 'Spatial visual reasoning, circuit diagram interpretation, medical imaging analysis, UI screenshot-to-code synthesis, and object localization.',
    },
    {
      icon: Mic,
      title: 'Audio Ingestion & Speech Synthesis',
      badge: 'Audio & Speech',
      desc: 'Sub-millisecond speech-to-text transcription with speaker diarization and natural low-latency voice generation with emotional timbre control.',
    },
    {
      icon: Film,
      title: 'Spatiotemporal Video Analysis',
      badge: 'Video Analytics',
      desc: 'Temporal scene deconstruction, frame-by-frame action recognition, video summarization, and event timeline correlation without downsampling artifacts.',
    },
    {
      icon: FileText,
      title: 'Document & PDF Extraction',
      badge: 'Document Parsing',
      desc: 'Deep multi-page PDF ingestion, complex table extraction, legal contract clause parsing, and financial prospectus question-answering.',
    },
    {
      icon: BarChart3,
      title: 'Data & Tabular Intelligence',
      badge: 'Data Intelligence',
      desc: 'Ingests multi-gigabyte CSV, Parquet, and Excel datasets. Performs automated anomaly detection, trend forecasting, and instant statistical profiling.',
    },
  ];

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: '48px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Enterprise Capabilities Matrix</span>
          <h1 style={{ marginBottom: '16px' }}>Supported AI Capabilities</h1>
          <p>
            Astropic API Platform provides an end-to-end foundation for modern AI applications. From instant conversational streaming to autonomous agent orchestration and multimodal ingestion, every capability is backed by real execution infrastructure.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px',
          marginBottom: '56px',
        }}>
          {capabilities.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-medium)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-primary)',
                  }}>
                    <Icon size={20} />
                  </div>
                  <span className="dev-badge" style={{ fontSize: '11px' }}>
                    {c.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{c.title}</h3>
                <p style={{ fontSize: '13.5px', lineHeight: '1.6', marginBottom: '20px', flex: 1 }}>
                  {c.desc}
                </p>

                <div style={{ borderTop: '1px solid var(--border-silk)', paddingTop: '14px' }}>
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => navigate('/playground')}
                  >
                    <span>Test in Playground</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise Bottom Banner */}
        <div className="card card-luxury" style={{ padding: '36px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '14px' }}>Integrate Unified Capabilities Today</h2>
          <p style={{ maxWidth: '640px', margin: '0 auto 28px' }}>
            Switch between frontier reasoning, multimodal vision, and low-latency edge generation with a single parameter in your API payload.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/docs/quickstart')}>
              Explore Documentation & Quickstart
            </button>
            <button className="btn btn-azure-outline" onClick={() => navigate('/studio/agi-asi')}>
              AGI & ASI Research Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
