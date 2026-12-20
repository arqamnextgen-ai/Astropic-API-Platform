import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ShieldCheck,
  Key,
  Cpu,
  Terminal,
  BarChart3,
  Webhook,
  Building2,
  CheckCircle2,
  Layers,
  Code2,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { InfrastructureVisualizer } from '../components/InfrastructureVisualizer';

interface HomePageProps {
  navigate: (route: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [models, setModels] = useState<any[]>([]);
  const [statusData, setStatusData] = useState<any>(null);
  const [sdkTab, setSdkTab] = useState<'typescript' | 'python' | 'curl'>('typescript');

  useEffect(() => {
    fetch('/v1/models').then(r => r.json()).then(d => setModels(d.data || [])).catch(() => {});
    fetch('/api/status').then(r => r.json()).then(setStatusData).catch(() => {});
  }, []);

  const sdkSnippets = {
    typescript: `import OpenAI from 'openai';

const astropic = new OpenAI({
  apiKey: process.env.ASTROPIC_API_KEY,
  baseURL: 'http://localhost:4000/v1',
});

const completion = await astropic.chat.completions.create({
  model: 'astropic-frontier-1',
  messages: [{ role: 'user', content: 'Analyze cluster latency invariants.' }],
  stream: true,
});`,
    python: `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["ASTROPIC_API_KEY"],
    base_url="http://localhost:4000/v1",
)

response = client.chat.completions.create(
    model="astropic-frontier-reasoning-1",
    messages=[{"role": "user", "content": "Verify shard distribution bounds."}],
)
print(response.choices[0].message.content)`,
    curl: `curl -X POST http://localhost:4000/v1/chat/completions \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "astropic-quantum-flash",
    "messages": [{"role": "user", "content": "Summarize gateway status."}]
  }'`,
  };

  return (
    <div>
      {/* HERO SECTION (Dark Console Photography Canvas) */}
      <section
        style={{
          position: 'relative',
          backgroundColor: '#0C1422',
          color: '#F8FAFC',
          overflow: 'hidden',
          borderBottom: '1px solid #273449',
        }}
      >
        <img
          src="/images/hero-datacenter.jpg"
          alt="ASTROPIC AI Sovereign Data Centre Infrastructure"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.24,
            filter: 'contrast(1.08) saturate(0.8)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(12, 20, 34, 0.78) 0%, rgba(12, 20, 34, 0.92) 70%, #0C1422 100%)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '88px 24px 76px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    backgroundColor: 'rgba(99, 91, 255, 0.16)',
                    border: '1px solid rgba(99, 91, 255, 0.4)',
                    color: '#A5B4FC',
                  }}
                >
                  ASTROPIC AI • INTELLIGENCE. INTEGRATED.
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    color: '#12A594',
                  }}
                >
                  <span className="status-dot operational" />
                  {statusData ? `${statusData.active_models_count} Models Operational` : 'Gateway Online'}
                </span>
              </div>

              <h1 style={{ color: '#F8FAFC', marginBottom: '20px', fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)' }}>
                Build with Intelligence. Integrate with Confidence.
              </h1>

              <p style={{ color: '#CBD5E1', fontSize: '1.08rem', maxWidth: '580px', marginBottom: '28px' }}>
                ASTROPIC API Platform provides developers and enterprises with a structured gateway to ASTROPIC AI models, cryptographic key management, real-time usage metering, autonomous agent state machines, and webhook delivery.
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/console/api-keys')}>
                  <span>Get API Access</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  className="btn btn-dark btn-lg"
                  onClick={() => navigate('/documentation')}
                >
                  <BookOpen size={16} />
                  <span>Read Documentation</span>
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '24px',
                  flexWrap: 'wrap',
                  paddingTop: '20px',
                  borderTop: '1px solid #273449',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: '#94A3B8',
                }}
              >
                <div>
                  <span className="tech-didot-mark" style={{ fontSize: '1.15rem', color: '#F8FAFC', marginRight: '6px' }}>
                    01
                  </span>
                  SHA-256 Key Vault
                </div>
                <div>
                  <span className="tech-didot-mark" style={{ fontSize: '1.15rem', color: '#F8FAFC', marginRight: '6px' }}>
                    02
                  </span>
                  OpenAI SDK Compatible
                </div>
                <div>
                  <span className="tech-didot-mark" style={{ fontSize: '1.15rem', color: '#F8FAFC', marginRight: '6px' }}>
                    03
                  </span>
                  Server-Side Token Metering
                </div>
              </div>
            </div>

            <div>
              <CodeBlock code={sdkSnippets.typescript} language="typescript" filename="quickstart.ts" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: API PLATFORM OVERVIEW */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '12px' }}>01 / Platform Overview</span>
              <h2 style={{ marginBottom: '14px' }}>Structured Infrastructure for Production AI Systems</h2>
              <p style={{ marginBottom: '20px' }}>
                Every request entering the ASTROPIC Gateway passes through deterministic authentication, scope validation, rolling-window rate limiting, and per-project spend enforcement before reaching model execution.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { icon: Key, title: 'Scoped API Keys', desc: 'SHA-256 hashed secrets with one-time reveal and instant rotation.' },
                  { icon: BarChart3, title: 'Exact Metering', desc: 'Per-request prompt/completion token tracking and USD cost ledger.' },
                  { icon: Webhook, title: 'Event Webhooks', desc: 'Signed HMAC payloads for agent completions and quota alerts.' },
                  { icon: Building2, title: 'Org & Projects', desc: 'Multi-environment isolation across production, staging, and dev.' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="card" style={{ padding: '14px' }}>
                      <Icon size={16} style={{ color: 'var(--indigo)', marginBottom: '8px' }} />
                      <div style={{ fontWeight: 600, fontSize: '13.5px', marginBottom: '4px' }}>{item.title}</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--slate)' }}>{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden' }}>
              <img
                src="/images/cloud-infrastructure.jpg"
                alt="Cloud Server Infrastructure"
                style={{ width: '100%', height: '320px', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--slate)' }}>
                <span>INFRASTRUCTURE: SOVEREIGN API GATEWAY</span>
                <span style={{ color: 'var(--teal)' }}>VERIFIED ENDPOINTS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MODEL ACCESS */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid var(--light-border)', borderBottom: '1px solid var(--light-border)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>02 / Model Access</span>
              <h2>Live Model Registry</h2>
              <p style={{ maxWidth: '620px' }}>
                Direct access to {models.length || 8} registered ASTROPIC models served via <code>/v1/models</code> with transparent context windows and per-million-token rates.
              </p>
            </div>
            <button className="btn btn-secondary" onClick={() => navigate('/models')}>
              <span>Explore Full Registry</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {models.slice(0, 6).map((m) => (
              <div key={m.id} className="card card-interactive" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="dev-badge">{m.family}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--teal)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <span className="status-dot operational" />
                    {m.status}
                  </span>
                </div>
                <div>
                  <h4 style={{ marginBottom: '2px' }}>{m.name}</h4>
                  <code style={{ fontSize: '11.5px', color: 'var(--slate)' }}>{m.id}</code>
                </div>
                <p style={{ fontSize: '13px', flex: 1 }}>{m.description}</p>
                <div style={{ borderTop: '1px solid var(--light-border)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--slate)' }}>
                  <span>{(m.context_window / 1000).toLocaleString()}k ctx</span>
                  <span>${m.pricing.inputPerMillionTokensUsd.toFixed(2)} / 1M in</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: DEVELOPER TOOLS */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div className="card" style={{ overflow: 'hidden' }}>
              <img
                src="/images/developer-workspace.jpg"
                alt="Developer Engineering Workstation"
                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>03 / Developer Tools</span>
              <h2 style={{ marginBottom: '12px' }}>Built for Everyday Engineering Workflows</h2>
              <p style={{ marginBottom: '18px' }}>
                Inspect real HTTP headers, debug request latency in the interactive 3-column API Playground, track per-project token utilization, and automate autonomous agent tasks with human-in-the-loop approval gates.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => navigate('/playground')}>
                  <Terminal size={14} />
                  <span>Open API Playground</span>
                </button>
                <button className="btn btn-secondary" onClick={() => navigate('/developers')}>
                  <span>Developer Overview</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: API ARCHITECTURE & INTERACTIVE REQUEST LIFECYCLE */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ marginBottom: '20px' }}>
            <span className="dev-badge" style={{ marginBottom: '10px' }}>04 / API Architecture</span>
            <h2>Interactive Request Lifecycle &amp; Infrastructure Topology</h2>
          </div>
          <InfrastructureVisualizer />
        </div>
      </section>

      {/* SECTION 5: SDKs */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid var(--light-border)', borderBottom: '1px solid var(--light-border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>05 / SDKs &amp; Compatibility</span>
              <h2 style={{ marginBottom: '12px' }}>Drop-In OpenAI SDK &amp; Direct REST Compatibility</h2>
              <p style={{ marginBottom: '18px' }}>
                Point any OpenAI-compatible TypeScript or Python client to the ASTROPIC base URL, or call native REST endpoints for autonomous agents, multimodal processing, and dense vector embeddings.
              </p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                {(['typescript', 'python', 'curl'] as const).map(lang => (
                  <button
                    key={lang}
                    className={`btn btn-sm ${sdkTab === lang ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setSdkTab(lang)}
                  >
                    <Code2 size={13} />
                    <span>{lang === 'curl' ? 'cURL' : lang.charAt(0).toUpperCase() + lang.slice(1)}</span>
                  </button>
                ))}
              </div>
              <button className="btn btn-secondary" onClick={() => navigate('/docs/sdks')}>
                <span>View All SDK Guides</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div>
              <CodeBlock code={sdkSnippets[sdkTab]} language={sdkTab === 'curl' ? 'bash' : sdkTab} filename={`example.${sdkTab === 'python' ? 'py' : sdkTab === 'typescript' ? 'ts' : 'sh'}`} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: USAGE AND BILLING */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>06 / Usage &amp; Billing</span>
              <h2 style={{ marginBottom: '12px' }}>Transparent Metering &amp; Project Spend Guardrails</h2>
              <p style={{ marginBottom: '16px' }}>
                Every gateway call records exact prompt tokens, completion tokens, latency, and USD cost against your active project. Configure monthly spend caps, rate limits, and 80% threshold alerts without surprise overages.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} style={{ color: 'var(--teal)' }} /> 9 plan tiers from Free &amp; Student to Ultra Pro &amp; Enterprise</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} style={{ color: 'var(--teal)' }} /> Server-enforced monthly spend ceilings on every gateway request</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={15} style={{ color: 'var(--teal)' }} /> Auditable per-request ledger exportable from Developer Console</li>
              </ul>
              <button className="btn btn-secondary" onClick={() => navigate('/pricing')}>
                <span>Compare Plans &amp; Token Rates</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--slate)', textTransform: 'uppercase', marginBottom: '14px' }}>
                Configured Plan Categories
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['Free', 'Developer', 'Student', 'Education', 'Plus', 'Pro', 'Ultra', 'Ultra Pro', 'Enterprise'].map(tier => (
                  <div
                    key={tier}
                    style={{
                      padding: '10px',
                      borderRadius: '6px',
                      border: '1px solid var(--light-border)',
                      backgroundColor: 'var(--cloud-white)',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      textAlign: 'center',
                    }}
                  >
                    {tier}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SECURITY */}
      <section className="section" style={{ backgroundColor: '#0C1422', color: '#F8FAFC' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #273449' }}>
              <img
                src="/images/server-architecture.jpg"
                alt="Enterprise Server Security Architecture"
                style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block', opacity: 0.9 }}
              />
            </div>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px', backgroundColor: 'rgba(18, 165, 148, 0.14)', borderColor: 'rgba(18, 165, 148, 0.35)', color: '#12A594' }}>
                07 / Security Engineering
              </span>
              <h2 style={{ color: '#F8FAFC', marginBottom: '12px' }}>Zero-Trust Cryptographic Key Vault</h2>
              <p style={{ color: '#CBD5E1', marginBottom: '18px' }}>
                Plaintext API keys are never persisted or logged. The gateway stores only SHA-256 digests, enforces route-level permission scopes, validates key expiration timestamps, and supports immediate revocation or zero-downtime key rotation.
              </p>
              <button className="btn btn-teal" onClick={() => navigate('/security')}>
                <ShieldCheck size={15} />
                <span>Review Security Architecture</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: ENTERPRISE INTEGRATIONS */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>08 / Enterprise Integrations</span>
              <h2 style={{ marginBottom: '12px' }}>Organisations, RBAC &amp; Aurix mTLS Bridge</h2>
              <p style={{ marginBottom: '18px' }}>
                Manage multiple projects under an organisation boundary with role-based access control (Owner, Admin, Developer, Viewer) and integrate with corporate systems via the Aurix enterprise adapter.
              </p>
              <button className="btn btn-secondary" onClick={() => navigate('/enterprise')}>
                <span>Explore Enterprise Controls</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <img
                src="/images/global-network.jpg"
                alt="Global Network Infrastructure"
                style={{ width: '100%', height: '210px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--light-border)' }}
              />
              <img
                src="/images/engineering-team.jpg"
                alt="Engineering Team Collaboration"
                style={{ width: '100%', height: '210px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--light-border)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: DOCUMENTATION */}
      <section className="section" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid var(--light-border)', borderBottom: '1px solid var(--light-border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div className="card" style={{ overflow: 'hidden' }}>
              <img
                src="/images/technology-research.jpg"
                alt="ASTROPIC AI Technology Research Lab"
                style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div>
              <span className="dev-badge" style={{ marginBottom: '10px' }}>09 / Documentation</span>
              <h2 style={{ marginBottom: '12px' }}>Verified API Specifications &amp; Reference Guides</h2>
              <p style={{ marginBottom: '18px' }}>
                Every documented endpoint, header, error code, and payload in our developer portal is checked directly against the running Express gateway routes.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => navigate('/documentation')}>
                  <span>Browse Documentation</span>
                </button>
                <button className="btn btn-secondary" onClick={() => navigate('/api-reference')}>
                  <span>API Reference</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="section">
        <div className="container">
          <div
            className="dark-panel"
            style={{
              padding: '48px 36px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
            }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#12A594', marginBottom: '8px', textTransform: 'uppercase' }}>
                Ready for Production Integration
              </div>
              <h2 style={{ color: '#F8FAFC', marginBottom: '8px' }}>Start Building on ASTROPIC API Platform</h2>
              <p style={{ color: '#CBD5E1', maxWidth: '580px', margin: 0 }}>
                Generate a scoped API key in seconds, test live endpoints in the interactive playground, and monitor real-time token telemetry from the Developer Console.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/console/api-keys')}>
                <span>Get API Access</span>
                <ArrowUpRight size={16} />
              </button>
              <button className="btn btn-dark btn-lg" onClick={() => navigate('/console')}>
                <span>Open Console</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
