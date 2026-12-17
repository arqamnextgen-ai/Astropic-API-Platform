import React from 'react';
import { ShieldCheck, Lock, Key, Server, FileCheck, CheckCircle } from 'lucide-react';

interface SecurityPageProps {
  navigate: (route: string) => void;
}

export const SecurityPage: React.FC<SecurityPageProps> = ({ navigate }) => {
  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Enterprise Assurance</span>
          <h1 style={{ marginBottom: '16px' }}>Security & Tenant Isolation Architecture</h1>
          <p>
            Astropic is architected under zero-trust enterprise security invariants. We guarantee deterministic tenant isolation, cryptographic key hashing, containerized tool sandboxing, and verifiable zero-data retention policies.
          </p>
        </div>

        {/* Security Controls Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Key size={20} style={{ color: 'var(--text-secondary)' }} />
              <h4>SHA-256 Key Vault</h4>
            </div>
            <p style={{ fontSize: '13.5px' }}>
              Plaintext API secrets are presented exactly once upon creation. Astropic databases store only a 256-bit cryptographic digest. Compromised keys can be revoked instantly within 50ms.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Lock size={20} style={{ color: 'var(--text-secondary)' }} />
              <h4>Zero-Data Retention Mode</h4>
            </div>
            <p style={{ fontSize: '13.5px' }}>
              Enterprise tenants can enable strict volatile memory execution. Ingress prompts and model generations are processed in RAM and discarded immediately without persistent logging.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <Server size={20} style={{ color: 'var(--text-secondary)' }} />
              <h4>Isolated Tool Containers</h4>
            </div>
            <p style={{ fontSize: '13.5px' }}>
              Model-directed Python code execution, file parsers, and web tools run in unprivileged containers with hard 5-second timeouts, restricted network egress, and 512MB memory limits.
            </p>
          </div>
        </div>

        {/* Verification Checkpoints */}
        <div className="card" style={{ padding: '32px', marginBottom: '40px' }}>
          <h3 style={{ marginBottom: '20px' }}>Verified Implementation Controls</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              'Tenant isolation enforced at gateway ingress by Project ID boundary',
              'Cryptographic entropy generation (32-byte pseudo-random numbers)',
              'TLS 1.3 enforced across all public endpoints with HSTS preloading',
              'mTLS mutual certificate authentication for Aurix enterprise bridges',
              'Fine-grained API key scopes (models:read, chat:write, agents:write)',
              'Real-time token-bucket rate limiting with automated abuse mitigation',
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px' }}>
                <CheckCircle size={16} style={{ color: '#16a34a', flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
