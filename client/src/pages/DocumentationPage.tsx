import React, { useState } from 'react';
import { BookOpen, Key, Cpu, Shield, Zap, Webhook, GitBranch, ArrowRight } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface DocumentationPageProps {
  navigate: (route: string) => void;
}

type DocSection =
  | 'overview'
  | 'authentication'
  | 'models'
  | 'endpoints'
  | 'errors'
  | 'rate-limits'
  | 'sdks'
  | 'webhooks'
  | 'versioning';

export const DocumentationPage: React.FC<DocumentationPageProps> = ({ navigate }) => {
  const [section, setSection] = useState<DocSection>('overview');

  const navItems: Array<{ id: DocSection; label: string; icon: any }> = [
    { id: 'overview', label: 'API Overview', icon: BookOpen },
    { id: 'authentication', label: 'Authentication & Scopes', icon: Key },
    { id: 'models', label: 'Models & Capabilities', icon: Cpu },
    { id: 'endpoints', label: 'Endpoints & Parameters', icon: Zap },
    { id: 'errors', label: 'Error Codes', icon: Shield },
    { id: 'rate-limits', label: 'Rate Limits & Quotas', icon: Zap },
    { id: 'sdks', label: 'SDKs & Examples', icon: BookOpen },
    { id: 'webhooks', label: 'Webhooks', icon: Webhook },
    { id: 'versioning', label: 'Versioning & Changelog', icon: GitBranch },
  ];

  return (
    <div className="container docs-prose" style={{ paddingTop: '36px', paddingBottom: '72px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '36px', alignItems: 'start' }}>
        {/* Left Docs Sidebar */}
        <aside className="card" style={{ padding: '14px', position: 'sticky', top: '84px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 600, color: 'var(--slate)', textTransform: 'uppercase', padding: '6px 10px 10px' }}>
            Documentation
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: active ? 'var(--indigo-soft)' : 'transparent',
                    color: active ? 'var(--indigo)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div style={{ borderTop: '1px solid var(--light-border)', marginTop: '12px', paddingTop: '12px' }}>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={() => navigate('/api-reference')}>
              <span>Full API Reference</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </aside>

        {/* Documentation Content (Manrope Headings + Inter Body + Geist Mono Code) */}
        <article style={{ minWidth: 0 }}>
          {section === 'overview' && (
            <div className="animate-fade-in">
              <span className="dev-badge" style={{ marginBottom: '10px' }}>API v1 • Gateway 2026.1</span>
              <h1 style={{ fontSize: '2.1rem', marginBottom: '12px' }}>ASTROPIC API Documentation</h1>
              <p style={{ marginBottom: '20px' }}>
                The ASTROPIC API Platform exposes a unified HTTP/JSON and Server-Sent Events (SSE) gateway at <code>http://localhost:4000/v1</code> (proxied via <code>/v1</code> in local development). All responses include deterministic request tracing via <code>X-Astropic-Request-ID</code>.
              </p>
              <CodeBlock
                language="bash"
                filename="health-check.sh"
                code={`curl -s http://localhost:4000/v1/health | jq .`}
              />
              <div className="card" style={{ padding: '20px', marginTop: '24px' }}>
                <h3 style={{ marginBottom: '10px' }}>Core Gateway Capabilities</h3>
                <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.9 }}>
                  <li><strong>Chat &amp; Completions:</strong> <code>POST /v1/chat/completions</code> and <code>POST /v1/completions</code> with SSE streaming, tool calling, and <code>json_object</code> mode.</li>
                  <li><strong>Dense Embeddings:</strong> <code>POST /v1/embeddings</code> producing normalized 1,536-dimensional vectors.</li>
                  <li><strong>Autonomous Agents:</strong> <code>POST /v1/agents/tasks</code> with state machine inspection, approval gates, and cancellation.</li>
                  <li><strong>Multimodal Processing:</strong> <code>POST /v1/multimodal/process</code> for image, audio, video, document, and tabular payloads.</li>
                </ul>
              </div>
            </div>
          )}

          {section === 'authentication' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Authentication &amp; Permission Scopes</h1>
              <p style={{ marginBottom: '16px' }}>
                Authenticate all <code>/v1/*</code> requests using an HTTP Bearer token generated in the Developer Console (<code>/console/api-keys</code>). Plaintext secrets are hashed with SHA-256 on issuance and cannot be retrieved afterward.
              </p>
              <CodeBlock
                language="http"
                filename="headers.http"
                code={`Authorization: Bearer sk-astropic-<your-secret-key>\nContent-Type: application/json`}
              />
              <h3 style={{ marginTop: '24px', marginBottom: '10px' }}>Supported Permission Scopes</h3>
              <table className="table-editorial card">
                <thead>
                  <tr><th>Scope</th><th>Permitted Endpoints</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>*</code></td><td>Full project gateway access across all endpoints</td></tr>
                  <tr><td><code>chat:write</code></td><td><code>POST /v1/chat/completions</code>, <code>POST /v1/completions</code></td></tr>
                  <tr><td><code>embeddings:write</code></td><td><code>POST /v1/embeddings</code></td></tr>
                  <tr><td><code>agents:read</code> / <code>agents:write</code></td><td><code>/v1/agents/tasks/*</code></td></tr>
                  <tr><td><code>multimodal:write</code></td><td><code>POST /v1/multimodal/process</code></td></tr>
                  <tr><td><code>models:read</code></td><td><code>GET /v1/models</code></td></tr>
                  <tr><td><code>usage:read</code></td><td><code>GET /v1/usage</code></td></tr>
                </tbody>
              </table>
            </div>
          )}

          {section === 'models' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Models &amp; Registry</h1>
              <p style={{ marginBottom: '16px' }}>
                Query <code>GET /v1/models</code> or <code>GET /v1/models/:model_id</code> to inspect active models, context windows, modalities, and token pricing.
              </p>
              <CodeBlock
                language="bash"
                filename="list-models.sh"
                code={`curl http://localhost:4000/v1/models`}
              />
              <div style={{ marginTop: '16px' }}>
                <button className="btn btn-primary btn-sm" onClick={() => navigate('/models')}>View Interactive Model Registry</button>
              </div>
            </div>
          )}

          {section === 'endpoints' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Verified Endpoints &amp; Parameters</h1>
              <p style={{ marginBottom: '16px' }}>
                Every endpoint documented below corresponds directly to an Express route handler in <code>server/src/routes/</code>.
              </p>
              <CodeBlock
                language="json"
                filename="chat-completion-request.json"
                code={`{\n  "model": "astropic-frontier-1",\n  "messages": [\n    { "role": "system", "content": "Be concise and return verified facts." },\n    { "role": "user", "content": "Explain speculative decoding speedup." }\n  ],\n  "temperature": 0.2,\n  "max_tokens": 2048,\n  "stream": false,\n  "response_format": { "type": "text" }\n}`}
              />
              <div style={{ marginTop: '16px' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/api-reference')}>Open Complete API Reference</button>
              </div>
            </div>
          )}

          {section === 'errors' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Standard Error Codes</h1>
              <p style={{ marginBottom: '16px' }}>
                Gateway errors return structured JSON containing <code>message</code>, <code>type</code>, <code>code</code>, and <code>request_id</code>.
              </p>
              <table className="table-editorial card">
                <thead>
                  <tr><th>HTTP</th><th>Code</th><th>Cause</th></tr>
                </thead>
                <tbody>
                  <tr><td><code>400</code></td><td><code>missing_model</code> / <code>invalid_messages</code></td><td>Required request body parameter missing or malformed</td></tr>
                  <tr><td><code>401</code></td><td><code>missing_api_key</code> / <code>invalid_api_key</code> / <code>revoked_api_key</code> / <code>expired_api_key</code></td><td>Authentication header invalid, revoked, or past expiration</td></tr>
                  <tr><td><code>403</code></td><td><code>insufficient_scope</code></td><td>API key lacks required route permission scope</td></tr>
                  <tr><td><code>404</code></td><td><code>model_not_found</code> / <code>endpoint_not_found</code></td><td>Unknown model ID or route path</td></tr>
                  <tr><td><code>429</code></td><td><code>rate_limit_exceeded</code> / <code>spend_limit_exceeded</code></td><td>RPM quota or project monthly spend cap reached</td></tr>
                </tbody>
              </table>
            </div>
          )}

          {section === 'rate-limits' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Rate Limits &amp; Response Headers</h1>
              <p style={{ marginBottom: '16px' }}>
                The gateway enforces a rolling 60-second token-bucket rate limiter per API key (default 120 RPM or project-configured plan RPM).
              </p>
              <CodeBlock
                language="http"
                filename="ratelimit-headers.http"
                code={`X-Astropic-Request-ID: req_8f102a1b44c9e012\nX-Astropic-Gateway-Version: 2026.1\nX-RateLimit-Limit-Requests: 2500\nX-RateLimit-Remaining-Requests: 2499\nX-RateLimit-Reset: 60\nX-Astropic-Processing-Ms: 14`}
              />
            </div>
          )}

          {section === 'sdks' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>SDKs &amp; Verified Examples</h1>
              <p style={{ marginBottom: '16px' }}>
                Use the official OpenAI Node.js or Python SDKs by overriding <code>baseURL</code> / <code>base_url</code>, or call the REST API directly.
              </p>
              <CodeBlock
                language="typescript"
                filename="sdk-client.ts"
                code={`import OpenAI from 'openai';\n\nconst client = new OpenAI({\n  apiKey: process.env.ASTROPIC_API_KEY,\n  baseURL: 'http://localhost:4000/v1',\n});\n\nconst embedding = await client.embeddings.create({\n  model: 'astropic-embed-dense-v2',\n  input: 'ASTROPIC API Platform',\n});`}
              />
            </div>
          )}

          {section === 'webhooks' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Webhooks</h1>
              <p style={{ marginBottom: '16px' }}>
                Configure webhook endpoints in <code>/console/webhooks</code> or via <code>POST /api/webhooks</code>. Each webhook receives a generated <code>whsec_ast_*</code> signing secret and supports test delivery pings via <code>POST /api/webhooks/test</code>.
              </p>
              <CodeBlock
                language="json"
                filename="webhook-event.json"
                code={`{\n  "id": "evt_ast_92bc18a04d",\n  "event": "agent.task_completed",\n  "created_at": "2026-12-20T14:00:00.000Z",\n  "data": {\n    "task_id": "task_ast_sample_984",\n    "status": "COMPLETED",\n    "verification_score": 0.998\n  }\n}`}
              />
            </div>
          )}

          {section === 'versioning' && (
            <div className="animate-fade-in">
              <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Versioning &amp; Changelog</h1>
              <p style={{ marginBottom: '16px' }}>
                All public gateway endpoints are mounted under <code>/v1/</code> and return <code>X-Astropic-Gateway-Version: 2026.1</code>.
              </p>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/changelog')}>
                View Full Changelog
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
