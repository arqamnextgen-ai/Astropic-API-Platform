import React from 'react';
import { Network, ShieldCheck, Zap, Server, Activity, ArrowUpRight, Cpu } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface ApiPageProps {
  navigate: (route: string) => void;
}

export const ApiPage: React.FC<ApiPageProps> = ({ navigate }) => {
  const gatewayFlow = `[Client Application]
         │  HTTPS / WSS (Bearer sk-astropic-...)
         ▼
[Edge CDN & TLS Terminator]
         │
         ▼
[Astropic API Gateway Core]
   ├── 1. Cryptographic Key Hashing (SHA-256)
   ├── 2. Tenant Isolation & Project Boundary Enforcement
   ├── 3. Token-Bucket Rate Limiter & Concurrency Guards
   ├── 4. Intelligent Router (Latency, Cost, Context, Modality)
   ├── 5. Double-Entry Metering & Usage Ledger
   └── 6. Real-time Audit & Telemetry Logger
         │
    ┌────┴───────────────────────────┐
    ▼                                ▼
[Sovereign GPU Cluster]     [Aurix Enterprise mTLS Bridge]
 (vLLM / TensorRT-LLM)       (Zero-Retention Corporate Enclave)`;

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '820px', marginBottom: '48px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>SOVEREIGN GATEWAY ARCHITECTURE</span>
          <h1 style={{ marginBottom: '16px' }}>Astropic API Gateway</h1>
          <p>
            A high-performance, provider-independent gateway engineered for enterprise fault-tolerance, cryptographic zero-trust key security, sub-millisecond routing, and real-time token metering.
          </p>
        </div>

        {/* Diagram & Core Tenets */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center',
          marginBottom: '56px',
        }}>
          <div>
            <h2 style={{ marginBottom: '20px' }}>Provider-Decoupled Reliability</h2>
            <p style={{ marginBottom: '20px' }}>
              Clients communicate strictly with Astropic endpoints. The gateway guarantees complete abstraction from underlying compute hardware, node topologies, and upstream model adapters.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <ShieldCheck size={18} style={{ color: 'var(--accent-crimson)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>No Plaintext Key Storage:</strong>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Keys are verified strictly via SHA-256 cryptographic digests against tenant records.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Zap size={18} style={{ color: 'var(--accent-azure)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Circuit Breaker & Automatic Failover:</strong>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Traffic auto-routes to healthy secondary nodes within 50ms upon upstream degradation.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <Activity size={18} style={{ color: '#16a34a', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Deterministic Header Protocol:</strong>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Every egress transaction emits canonical latency, model, request ID, and token telemetry headers.</div>
                </div>
              </div>
            </div>

            <button className="btn btn-primary" onClick={() => navigate('/docs/api-reference')}>
              <span>View API Reference Specification</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div>
            <CodeBlock title="Gateway Topology & Dispatch Pipeline" singleCode={gatewayFlow} language="text" />
          </div>
        </div>

        {/* Standard Headers Reference */}
        <div className="card" style={{ padding: '32px', marginBottom: '48px' }}>
          <h3 style={{ marginBottom: '16px' }}>Canonical Gateway Egress Headers</h3>
          <p style={{ marginBottom: '24px' }}>
            All responses from the Astropic Gateway include deterministic diagnostic and telemetry headers:
          </p>

          <table className="table-editorial">
            <thead>
              <tr>
                <th>Header Name</th>
                <th>Type</th>
                <th>Description</th>
                <th>Example Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>X-Astropic-Request-ID</code></td>
                <td>UUIDv4</td>
                <td>Global immutable transaction identifier for audit correlation</td>
                <td><code>req_8f102a1b94c2</code></td>
              </tr>
              <tr>
                <td><code>X-Astropic-Model</code></td>
                <td>String</td>
                <td>Canonical resolved model and runtime version</td>
                <td><code>astropic-frontier-1</code></td>
              </tr>
              <tr>
                <td><code>X-Astropic-Processing-Ms</code></td>
                <td>Integer</td>
                <td>Execution duration through the gateway in milliseconds</td>
                <td><code>184</code></td>
              </tr>
              <tr>
                <td><code>X-Astropic-Tokens-Prompt</code></td>
                <td>Integer</td>
                <td>Verified input prompt tokens accounted to billing ledger</td>
                <td><code>342</code></td>
              </tr>
              <tr>
                <td><code>X-Astropic-Tokens-Completion</code></td>
                <td>Integer</td>
                <td>Generated output tokens accounted to billing ledger</td>
                <td><code>890</code></td>
              </tr>
              <tr>
                <td><code>X-RateLimit-Remaining-Requests</code></td>
                <td>Integer</td>
                <td>Remaining requests allowed in the current rolling 60s window</td>
                <td><code>118</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
