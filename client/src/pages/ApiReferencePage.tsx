import React, { useState } from 'react';
import { Terminal, ShieldAlert, Layers, CheckCircle } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface ApiReferencePageProps {
  navigate: (route: string) => void;
}

export const ApiReferencePage: React.FC<ApiReferencePageProps> = ({ navigate }) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<'chat' | 'models' | 'embeddings' | 'agents' | 'multimodal'>('chat');

  const endpointDocs = {
    chat: {
      method: 'POST',
      path: '/v1/chat/completions',
      desc: 'Creates a model response for the given chat conversation. Supports non-streaming, SSE streaming, structured outputs, and tool calling.',
      headers: [
        { name: 'Authorization', required: true, desc: "Bearer sk-astropic-<key>" },
        { name: 'Content-Type', required: true, desc: 'application/json' },
      ],
      body: `{
  "model": "astropic-frontier-1",
  "messages": [
    { "role": "system", "content": "You are Astropic Sovereign." },
    { "role": "user", "content": "Analyze system latency." }
  ],
  "temperature": 0.2,
  "max_tokens": 2048,
  "stream": false,
  "response_format": { "type": "text" }
}`,
      response: `{
  "id": "chatcmpl_ast_8f293b14e912",
  "object": "chat.completion",
  "created": 1773587480,
  "model": "astropic-frontier-1",
  "choices": [
    {
      "index": 0,
      "message": { "role": "assistant", "content": "..." },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 168,
    "total_tokens": 210,
    "estimated_cost_usd": 0.002646
  }
}`
    },
    models: {
      method: 'GET',
      path: '/v1/models',
      desc: 'Lists the currently available models, versions, context window limits, modalities, and real-time pricing.',
      headers: [
        { name: 'Authorization', required: false, desc: 'Optional Bearer token' },
      ],
      body: '// No request body required',
      response: `{
  "object": "list",
  "data": [
    {
      "id": "astropic-frontier-1",
      "object": "model",
      "name": "Astropic Frontier Ultra",
      "family": "Frontier",
      "context_window": 2000000,
      "pricing": {
        "inputPerMillionTokensUsd": 3.0,
        "outputPerMillionTokensUsd": 15.0
      }
    }
  ]
}`
    },
    embeddings: {
      method: 'POST',
      path: '/v1/embeddings',
      desc: 'Generates an embedding vector representing the input text for semantic search and retrieval pipelines.',
      headers: [
        { name: 'Authorization', required: true, desc: "Bearer sk-astropic-<key>" },
        { name: 'Content-Type', required: true, desc: 'application/json' },
      ],
      body: `{
  "model": "astropic-embed-dense-v2",
  "input": "The sovereign architecture ensures zero-retention privacy."
}`,
      response: `{
  "object": "list",
  "data": [
    {
      "object": "embedding",
      "index": 0,
      "embedding": [0.0241, -0.0195, 0.0812, "... 1536 float elements ..."]
    }
  ],
  "model": "astropic-embed-dense-v2",
  "usage": { "prompt_tokens": 12, "total_tokens": 12 }
}`
    },
    agents: {
      method: 'POST',
      path: '/v1/agents/tasks',
      desc: 'Submits an autonomous multi-step agent workflow. Manages task state lifecycle from QUEUED through COMPLETED.',
      headers: [
        { name: 'Authorization', required: true, desc: "Bearer sk-astropic-<key>" },
      ],
      body: `{
  "name": "Audit Database Indirection",
  "goal": "Inspect query execution plans and generate B-tree index proposals",
  "model": "astropic-frontier-reasoning-1",
  "allowed_tools": ["code_execution", "web_retrieval"],
  "require_approval": false
}`,
      response: `{
  "task_id": "task_ast_01a9df8812c",
  "status": "PLANNING",
  "steps": [
    { "stepNumber": 1, "description": "Deconstruct goal", "status": "running" },
    { "stepNumber": 2, "description": "Execute sandboxed tools", "status": "pending" },
    { "stepNumber": 3, "description": "Verify invariants", "status": "pending" }
  ]
}`
    },
    multimodal: {
      method: 'POST',
      path: '/v1/multimodal/process',
      desc: 'Unified endpoint for analyzing high-resolution images, audio waveforms, video frames, PDFs, and structured data.',
      headers: [
        { name: 'Authorization', required: true, desc: "Bearer sk-astropic-<key>" },
      ],
      body: `{
  "model": "astropic-multimodal-studio",
  "modality": "image",
  "media_url": "https://example.com/circuit-topology.png",
  "prompt": "Identify component nodes and calculate signal trace inductance."
}`,
      response: `{
  "id": "mm_proc_84a12",
  "object": "multimodal.analysis",
  "modality": "image",
  "analysis": {
    "detected_objects": [
      { "label": "Tensor Acceleration Node", "confidence": 0.985 }
    ]
  }
}`
    }
  };

  const current = endpointDocs[selectedEndpoint];

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '820px', marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>CANONICAL API SPECIFICATION</span>
          <h1 style={{ marginBottom: '16px' }}>Endpoint Reference Contract</h1>
          <p>
            Detailed specifications for all public and authenticated endpoints on the Astropic Gateway.
          </p>
        </div>

        {/* Endpoint Selector Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '32px',
          borderBottom: '1px solid var(--border-silk)',
          paddingBottom: '16px',
        }}>
          {(['chat', 'models', 'embeddings', 'agents', 'multimodal'] as const).map((ep) => (
            <button
              key={ep}
              onClick={() => setSelectedEndpoint(ep)}
              style={{
                background: selectedEndpoint === ep ? 'var(--text-primary)' : 'var(--bg-surface)',
                color: selectedEndpoint === ep ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid ' + (selectedEndpoint === ep ? 'var(--text-primary)' : 'var(--border-medium)'),
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {ep.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Active Endpoint Details */}
        <div className="card" style={{ padding: '36px', marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{
              backgroundColor: 'var(--text-primary)',
              color: '#ffffff',
              fontFamily: 'var(--font-body)',
              fontSize: '11px',
              fontWeight: 600,
              padding: '3px 8px',
              borderRadius: '4px',
              letterSpacing: '0.04em',
            }}>
              {current.method}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 600 }}>
              {current.path}
            </span>
          </div>

          <p style={{ marginBottom: '24px' }}>{current.desc}</p>

          <h4 style={{ marginBottom: '12px', fontSize: '13px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
            Required Headers
          </h4>
          <div style={{ marginBottom: '28px', backgroundColor: 'var(--bg-subtle)', borderRadius: '6px', padding: '12px 16px' }}>
            {current.headers.map(h => (
              <div key={h.name} style={{ display: 'flex', gap: '12px', fontFamily: 'var(--font-mono)', fontSize: '12.5px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{h.name}:</span>
                <span style={{ color: 'var(--text-secondary)' }}>{h.desc}</span>
                {h.required && <span style={{ color: 'var(--accent-crimson)', fontSize: '11px' }}>(Required)</span>}
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            <div>
              <h4 style={{ marginBottom: '10px', fontSize: '13px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Request Body
              </h4>
              <CodeBlock singleCode={current.body} language="json" />
            </div>

            <div>
              <h4 style={{ marginBottom: '10px', fontSize: '13px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Sample Success Response (200 OK)
              </h4>
              <CodeBlock singleCode={current.response} language="json" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
