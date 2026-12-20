import React from 'react';
import { ShieldCheck, Key, Lock, RefreshCw, AlertTriangle, ArrowUpRight } from 'lucide-react';

interface SecurityPageProps {
  navigate: (route: string) => void;
}

export const SecurityPage: React.FC<SecurityPageProps> = ({ navigate }) => {
  const controls = [
    { icon: Key, title: 'SHA-256 Key Vault', detail: 'Plaintext API keys are generated using 24 bytes of CSPRNG entropy, revealed once upon creation, and stored exclusively as 64-character SHA-256 hex digests.' },
    { icon: Lock, title: 'Route-Level Scope Enforcement', detail: 'Gateway middleware verifies scoped permissions (chat:write, embeddings:write, agents:write, models:read, usage:read) and rejects unauthorized routes with HTTP 403.' },
    { icon: RefreshCw, title: 'Expiration & Instant Rotation', detail: 'Keys support configurable expiration timestamps and single-action rotation (POST /api/keys/:id/rotate) that immediately revokes the prior key.' },
    { icon: AlertTriangle, title: 'Spend & Rate Guardrails', detail: 'Every authenticated request validates rolling 60-second token-bucket RPM limits and enforces project monthly spend ceilings server-side.' },
  ];

  return (
    <div>
      <section style={{ backgroundColor: '#0C1422', color: '#F8FAFC', padding: '64px 0', borderBottom: '1px solid #273449' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '12px', backgroundColor: 'rgba(18, 165, 148, 0.14)', borderColor: 'rgba(18, 165, 148, 0.35)', color: '#12A594' }}>
                Security Architecture
              </span>
              <h1 style={{ color: '#F8FAFC', marginBottom: '14px' }}>Cryptographic Trust at Every Request Boundary</h1>
              <p style={{ color: '#CBD5E1', marginBottom: '22px' }}>
                No secret keys are persisted in plaintext, exposed in browser source code, or printed to gateway logs.
              </p>
              <button className="btn btn-primary" onClick={() => navigate('/console/api-keys')}>
                <ShieldCheck size={15} />
                <span>Manage API Keys</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #273449' }}>
              <img src="/images/server-architecture.jpg" alt="Hardware Security Infrastructure" style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {controls.map(c => {
              const Icon = c.icon;
              return (
                <div key={c.title} className="card" style={{ padding: '24px' }}>
                  <Icon size={20} style={{ color: 'var(--teal)', marginBottom: '12px' }} />
                  <h3 style={{ marginBottom: '8px' }}>{c.title}</h3>
                  <p style={{ fontSize: '13.5px' }}>{c.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
