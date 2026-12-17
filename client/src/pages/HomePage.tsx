import React from 'react';
import { ArrowUpRight, BookOpen, Terminal, Sparkles, Cpu, ShieldCheck, Zap, Layers, Network, ChevronRight } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { TelemetryBar } from '../components/TelemetryBar';

interface HomePageProps {
  navigate: (route: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const curlCode = `curl https://api.astropic.com/v1/chat/completions \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "astropic-frontier-1",
    "messages": [
      { "role": "system", "content": "You are Astropic Sovereign." },
      { "role": "user", "content": "Analyze distributed speculative decoding cluster latency." }
    ],
    "temperature": 0.2
  }'`;

  const pythonCode = `from astropic import AstropicClient

client = AstropicClient(api_key=os.environ.get("ASTROPIC_API_KEY"))

response = client.chat.completions.create(
    model="astropic-frontier-reasoning-1",
    messages=[
        {"role": "user", "content": "Prove invariant convergence across 4D tensor shards."}
    ],
    reasoning_effort="high"
)
print(response.choices[0].message.content)`;

  const tsCode = `import { Astropic } from '@astropic/sdk';

const astropic = new Astropic({ apiKey: process.env.ASTROPIC_API_KEY });

const stream = await astropic.chat.completions.create({
  model: 'astropic-quantum-flash',
  messages: [{ role: 'user', content: 'Stream real-time financial market insights.' }],
  stream: true,
});

for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content || '');
}`;

  return (
    <div>
      {/* Editorial Hero Section */}
      <section className="hero-section">
        {/* Subtle radial burgundy-to-azure color diffusion behind headline */}
        <div className="hero-diffusion" />

        <div className="hero-content">
          <div className="hero-tag">
            <span className="dev-badge">
              <Sparkles size={13} />
              Sovereign Foundation Platform • v1.0
            </span>
          </div>

          <h1 className="hero-title">
            One API. A <em>Universe</em> of AI Capabilities.
          </h1>

          <p className="hero-subtitle">
            Build intelligent applications with unified AI APIs, frontier multimodal models, deep mathematical reasoning, and verifiable autonomous workflows.
          </p>

          {/* Dual Action Buttons (Standardized 36px Height) */}
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => navigate('/console/api-keys')}
            >
              <span>Get API Access</span>
              <ArrowUpRight size={15} />
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => navigate('/docs')}
            >
              <BookOpen size={15} />
              <span>Read the Documentation</span>
            </button>
          </div>
        </div>
      </section>

      {/* Real-time Telemetry Bar */}
      <TelemetryBar />

      {/* Interactive Code & Live Execution Section */}
      <section className="section-py" style={{ borderBottom: '1px solid var(--border-silk)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}>
            <div>
              <div style={{ marginBottom: '16px' }}>
                <span className="dev-badge">Developer Integration</span>
              </div>
              <h2 style={{ marginBottom: '20px' }}>
                Engineered for High-Throughput Sovereign Production
              </h2>
              <p style={{ marginBottom: '24px' }}>
                Interact with state-of-the-art foundation models through unified, provider-independent endpoints. Complete OpenAI SDK drop-in compatibility, native Server-Sent Events (SSE) streaming, deterministic structured JSON outputs, and sandboxed tool calling.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <ShieldCheck size={18} style={{ color: 'var(--accent-crimson)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '14px' }}>Zero Upstream Credential Leakage:</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Keys are hashed with SHA-256; internal provider clusters remain strictly isolated.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Zap size={18} style={{ color: 'var(--accent-azure)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '14px' }}>Sub-Millisecond Dynamic Routing:</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Intelligent capability matching across 2M token context runtimes.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Layers size={18} style={{ color: 'var(--text-primary)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: '14px' }}>Double-Entry Usage Ledger:</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Verifiable prompt, completion, and cached token accounting for every request.</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/playground')}>
                  <Terminal size={14} />
                  <span>Try in Playground</span>
                </button>
                <button className="btn btn-azure-outline" onClick={() => navigate('/docs/quickstart')}>
                  <span>5-Minute Quickstart</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div>
              <CodeBlock
                title="Unified Ingress Dispatch"
                tabs={[
                  { label: 'cURL', language: 'bash', code: curlCode },
                  { label: 'Python SDK', language: 'python', code: pythonCode },
                  { label: 'TypeScript', language: 'typescript', code: tsCode },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Foundation Model Families */}
      <section className="section-py" style={{ borderBottom: '1px solid var(--border-silk)', backgroundColor: 'var(--bg-surface)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px' }}>
            <span className="dev-badge" style={{ marginBottom: '14px' }}>Frontier Model Registry</span>
            <h2 style={{ marginBottom: '16px' }}>The Astropic Model Lineup</h2>
            <p>
              Pre-trained and optimized across specialized architectures: deep reasoning, extreme multimodal comprehension, low-latency edge deployment, and sovereign enterprise orchestration.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}>
            {/* Card 1 */}
            <div className="card card-luxury" onClick={() => navigate('/models')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="dev-badge">Frontier Flagship</span>
                <span className="dev-badge">2M Context</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Astropic Frontier Ultra</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                Our most capable multimodal intelligence model. Master of long-context synthesis, complex autonomous agent orchestration, and deep document processing.
              </p>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-silk)',
                paddingTop: '14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span>$3.00 / 1M In</span>
                <span style={{ color: 'var(--accent-crimson)', fontWeight: 600 }}>$15.00 / 1M Out</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card card-luxury" onClick={() => navigate('/models')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="dev-badge">Deep Reasoning</span>
                <span className="dev-badge">16K Output</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Frontier Reasoning 1</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                Engineered for formal mathematical proofs, competitive coding, and multi-step theorem verification with dynamic internal reflection passes.
              </p>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-silk)',
                paddingTop: '14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span>$5.00 / 1M In</span>
                <span style={{ color: 'var(--accent-crimson)', fontWeight: 600 }}>$25.00 / 1M Out</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="card" onClick={() => navigate('/models')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="dev-badge">Flash Runtime</span>
                <span className="dev-badge">&lt;100ms TTFT</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Astropic Quantum Flash</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                Ultra-low latency micro-runtime engineered for real-time customer-facing assistants, interactive auto-complete, and bulk classification pipelines.
              </p>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-silk)',
                paddingTop: '14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span>$0.15 / 1M In</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>$0.60 / 1M Out</span>
              </div>
            </div>

            {/* Card 4 */}
            <div className="card" onClick={() => navigate('/models')} style={{ cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span className="dev-badge">Enterprise mTLS</span>
                <span className="dev-badge">Sovereign Enclave</span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>Aurix Enterprise Bridge</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                Direct enterprise bridge connecting Astropic with internal corporate ERPs, SAP S/4HANA, and private vector enclaves under zero data retention.
              </p>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-silk)',
                paddingTop: '14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span>$4.00 / 1M In</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>$16.00 / 1M Out</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/models')}>
              <span>View Full Model Catalog & Benchmarks</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Frontier AGI & ASI Track Callout */}
      <section className="section-py" style={{ backgroundColor: '#0d1322', color: '#ffffff' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
          }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '16px', background: 'rgba(255,255,255,0.08)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.15)' }}>
                Advanced Frontier Research Track
              </span>
              <h2 style={{ color: '#ffffff', marginBottom: '20px' }}>
                Artificial General & Superintelligence Research Studio
              </h2>
              <p style={{ color: '#94a3b8', marginBottom: '24px' }}>
                Inspired by frontier environments like Gemini 4 Argon, Google AI Studio, OpenAI, and Meta Muse. Explore our 3D/4D spatiotemporal visualizer, verifiable multi-step thought synthesis, and formal alignment criteria.
              </p>
              <div style={{ display: 'flex', gap: '14px' }}>
                <button className="btn btn-primary" onClick={() => navigate('/studio/agi-asi')}>
                  <Sparkles size={14} />
                  <span>Launch AGI & ASI Studio</span>
                </button>
                <button className="btn btn-secondary" style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.2)' }} onClick={() => navigate('/research')}>
                  <span>Read Scientific Roadmap</span>
                </button>
              </div>
            </div>

            <div style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              padding: '24px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12.5px',
              color: '#94a3b8',
            }}>
              <div style={{ color: '#38bdf8', marginBottom: '12px', fontWeight: 600 }}>
                // RESEARCH EVALUATION HYPOTHESIS
              </div>
              <div style={{ marginBottom: '8px' }}>• Long-Horizon Planning (GAIA / SWE-bench)</div>
              <div style={{ marginBottom: '8px' }}>• Spatiotemporal 4D Tensor Field Convergence</div>
              <div style={{ marginBottom: '8px' }}>• Sandboxed Autonomous Tool Security Checks</div>
              <div style={{ marginBottom: '16px' }}>• Strict Non-Fabrication Benchmark Guarantee</div>
              <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                paddingTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                color: '#e2e8f0',
              }}>
                <span>Tier Entitlement:</span>
                <span style={{ color: '#fca5a5' }}>Pro / Ultra / Ultra Pro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Assurance CTA */}
      <section className="section-py" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <h2 style={{ marginBottom: '16px' }}>Ready to Build with Sovereign Intelligence?</h2>
          <p style={{ marginBottom: '32px' }}>
            Generate your cryptographically hashed API keys in seconds, or contact our engineering architects for dedicated private cluster deployment.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/console/api-keys')}>
              <span>Create Sovereign API Key</span>
              <ArrowUpRight size={14} />
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/contact')}>
              <span>Contact Enterprise Sales</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
