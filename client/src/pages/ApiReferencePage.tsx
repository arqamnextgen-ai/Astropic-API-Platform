import React from 'react';
import { CodeBlock } from '../components/CodeBlock';

export const ApiReferencePage: React.FC = () => {
  const endpoints = [
    {
      method: 'POST',
      path: '/v1/chat/completions',
      auth: 'Bearer API Key (chat:write)',
      summary: 'Generate chat completions with optional SSE streaming, tool calling, or JSON object output.',
      request: `curl -X POST http://localhost:4000/v1/chat/completions \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "astropic-frontier-1",
    "messages": [{"role": "user", "content": "Summarize gateway status."}],
    "temperature": 0.2,
    "stream": false
  }'`,
      response: `{
  "id": "chatcmpl_ast_a1b2c3d4",
  "object": "chat.completion",
  "model": "astropic-frontier-1",
  "choices": [{ "index": 0, "message": { "role": "assistant", "content": "..." }, "finish_reason": "stop" }],
  "usage": { "prompt_tokens": 12, "completion_tokens": 58, "total_tokens": 70, "estimated_cost_usd": 0.000906 }
}`,
    },
    {
      method: 'GET',
      path: '/v1/models',
      auth: 'Public / Gateway',
      summary: 'List all active models in the ASTROPIC Model Registry with context limits and pricing.',
      request: `curl -s http://localhost:4000/v1/models`,
      response: `{
  "object": "list",
  "data": [{ "id": "astropic-frontier-1", "family": "Frontier", "context_window": 2000000, "status": "operational" }]
}`,
    },
    {
      method: 'POST',
      path: '/v1/embeddings',
      auth: 'Bearer API Key (embeddings:write)',
      summary: 'Compute normalized 1,536-dimensional embedding vectors for text strings or string arrays.',
      request: `curl -X POST http://localhost:4000/v1/embeddings \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "model": "astropic-embed-dense-v2", "input": "Astropic Sovereign Gateway" }'`,
      response: `{
  "object": "list",
  "model": "astropic-embed-dense-v2",
  "data": [{ "object": "embedding", "index": 0, "embedding": [0.124, -0.491, "..."] }],
  "usage": { "prompt_tokens": 7, "total_tokens": 7, "estimated_cost_usd": 0 }
}`,
    },
    {
      method: 'POST',
      path: '/v1/agents/tasks',
      auth: 'Bearer API Key (agents:write)',
      summary: 'Create an autonomous multi-step agent workflow with optional human-in-the-loop approval.',
      request: `curl -X POST http://localhost:4000/v1/agents/tasks \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "name": "Index Audit", "goal": "Verify shard invariants", "require_approval": false }'`,
      response: `{
  "task_id": "task_ast_4e99c102",
  "status": "PLANNING",
  "steps": [{ "stepNumber": 1, "status": "running" }]
}`,
    },
    {
      method: 'POST',
      path: '/v1/multimodal/process',
      auth: 'Bearer API Key (multimodal:write)',
      summary: 'Run multimodal inspection for image, audio, video, document, or structured data payloads.',
      request: `curl -X POST http://localhost:4000/v1/multimodal/process \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "model": "astropic-multimodal-studio", "modality": "document", "prompt": "Extract SLA terms" }'`,
      response: `{
  "id": "mm_proc_8a7c12fe",
  "object": "multimodal.analysis",
  "modality": "document",
  "analysis": { "pages_processed": 6, "table_extractions": 2 }
}`,
    },
    {
      method: 'GET',
      path: '/v1/usage',
      auth: 'Bearer API Key (usage:read)',
      summary: 'Retrieve real-time token consumption, spend totals, and recent request logs for the key project.',
      request: `curl -s http://localhost:4000/v1/usage -H "Authorization: Bearer $ASTROPIC_API_KEY"`,
      response: `{
  "project_id": "proj_astropic_default_01",
  "metrics": { "total_requests": 3, "total_tokens": 1918, "avg_latency_ms": 368 }
}`,
    },
  ];

  return (
    <div className="container docs-prose" style={{ paddingTop: '44px', paddingBottom: '72px' }}>
      <span className="dev-badge" style={{ marginBottom: '10px' }}>Verified OpenAPI Surface</span>
      <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>API Reference</h1>
      <p style={{ maxWidth: '700px', marginBottom: '36px' }}>
        Every endpoint specification below is verified directly against <code>server/src/index.ts</code> and <code>server/src/routes/</code>. Never hardcode secret keys in client source code; always inject <code>ASTROPIC_API_KEY</code> via environment variables.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        {endpoints.map((ep) => (
          <div key={ep.path} className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  className={ep.method === 'GET' ? 'dev-badge badge-teal' : 'dev-badge'}
                  style={{ fontWeight: 700 }}
                >
                  {ep.method}
                </span>
                <code style={{ fontSize: '15px', fontWeight: 600, color: 'var(--deep-ink)' }}>{ep.path}</code>
              </div>
              <span className="dev-badge badge-neutral">{ep.auth}</span>
            </div>

            <p style={{ marginBottom: '16px', fontSize: '14px' }}>{ep.summary}</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
              <CodeBlock code={ep.request} language="bash" filename="Request" />
              <CodeBlock code={ep.response} language="json" filename="200 OK Response" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
