import React from 'react';
import { Terminal, Key, Cpu, Webhook, ShieldCheck, BookOpen, ArrowUpRight, Layers } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface DevelopersPageProps {
  navigate: (route: string) => void;
}

export const DevelopersPage: React.FC<DevelopersPageProps> = ({ navigate }) => {
  const workflowCode = `// 1. Export your scoped API key from /console/api-keys
// export ASTROPIC_API_KEY="sk-astropic-..."

const response = await fetch('http://localhost:4000/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${process.env.ASTROPIC_API_KEY}\`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'astropic-frontier-1',
    messages: [{ role: 'user', content: 'Generate structured JSON telemetry summary.' }],
    response_format: { type: 'json_object' },
  }),
});

const payload = await response.json();
console.log(payload.usage);`;

  return (
    <div>
      <section style={{ backgroundColor: '#0C1422', color: '#F8FAFC', borderBottom: '1px solid #273449', padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '12px', backgroundColor: 'rgba(99, 91, 255, 0.16)', color: '#A5B4FC' }}>
                Developer Ecosystem
              </span>
              <h1 style={{ color: '#F8FAFC', marginBottom: '14px' }}>Engineered for Predictable API Integration</h1>
              <p style={{ color: '#CBD5E1', marginBottom: '22px' }}>
                Build with OpenAI-compatible chat and embeddings endpoints, deterministic autonomous agent state machines, scoped API keys, and live webhook event testing.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => navigate('/playground')}>
                  <Terminal size={14} />
                  <span>Launch API Playground</span>
                </button>
                <button className="btn btn-dark" onClick={() => navigate('/documentation')}>
                  <BookOpen size={14} />
                  <span>Read Documentation</span>
                </button>
              </div>
            </div>
            <div>
              <CodeBlock code={workflowCode} language="typescript" filename="gateway-fetch.ts" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '48px' }}>
            {[
              { icon: Key, title: 'Cryptographic Key Management', desc: 'Create project-scoped keys with optional expiration, environment tags, and instant rotation.', route: '/console/api-keys' },
              { icon: Cpu, title: 'Model Registry API', desc: 'Inspect context windows, token pricing, and supported modalities programmatically via /v1/models.', route: '/models' },
              { icon: Layers, title: 'Autonomous Agent Tasks', desc: 'Dispatch multi-step tasks with QUEUED -> PLANNING -> APPROVAL -> COMPLETED lifecycle tracking.', route: '/console/agents' },
              { icon: Webhook, title: 'Webhook Delivery', desc: 'Register HTTPS endpoints with generated signing secrets and dispatch verified test events.', route: '/console/webhooks' },
            ].map(card => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="card card-interactive"
                  style={{ padding: '22px', cursor: 'pointer' }}
                  onClick={() => navigate(card.route)}
                >
                  <Icon size={18} style={{ color: 'var(--indigo)', marginBottom: '12px' }} />
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '6px' }}>{card.title}</h3>
                  <p style={{ fontSize: '13.5px', marginBottom: '12px' }}>{card.desc}</p>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--indigo)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    Open <ArrowUpRight size={12} />
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            <div className="card" style={{ overflow: 'hidden' }}>
              <img src="/images/developer-workspace.jpg" alt="Developer Workspace" style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '20px' }}>
                <h4 style={{ marginBottom: '6px' }}>Interactive 3-Column Playground</h4>
                <p style={{ fontSize: '13.5px', marginBottom: '12px' }}>Test payloads, inspect HTTP headers, and measure latency against live models.</p>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/playground')}>Open Playground</button>
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden' }}>
              <img src="/images/ai-compute-environment.jpg" alt="AI Compute Environment" style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '20px' }}>
                <h4 style={{ marginBottom: '6px' }}>Verified Security &amp; Scope Controls</h4>
                <p style={{ fontSize: '13.5px', marginBottom: '12px' }}>Restrict keys to read-only or write scopes and enforce project monthly spend caps.</p>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/security')}>Security Guidelines</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
