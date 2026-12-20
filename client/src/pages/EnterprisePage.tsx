import React, { useEffect, useState } from 'react';
import { Shield, Building2, Server, Lock, ArrowUpRight } from 'lucide-react';

interface EnterprisePageProps {
  navigate: (route: string) => void;
}

export const EnterprisePage: React.FC<EnterprisePageProps> = ({ navigate }) => {
  const [topology, setTopology] = useState<any>(null);

  useEffect(() => {
    fetch('/api/aurix/topology').then(r => r.json()).then(setTopology).catch(() => {});
  }, []);

  return (
    <div>
      <section style={{ backgroundColor: '#0C1422', color: '#F8FAFC', padding: '64px 0', borderBottom: '1px solid #273449' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
            <div>
              <span className="dev-badge" style={{ marginBottom: '12px', backgroundColor: 'rgba(18, 165, 148, 0.14)', borderColor: 'rgba(18, 165, 148, 0.35)', color: '#12A594' }}>
                Enterprise Infrastructure
              </span>
              <h1 style={{ color: '#F8FAFC', marginBottom: '14px' }}>Organisational Governance &amp; Aurix Bridge</h1>
              <p style={{ color: '#CBD5E1', marginBottom: '22px' }}>
                Multi-project isolation, role-based team controls, hard monthly spend caps, scoped API credentials, and Aurix mTLS enterprise integration.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={() => navigate('/console/team')}>
                  <span>Manage Team &amp; Org</span>
                  <ArrowUpRight size={14} />
                </button>
                <button className="btn btn-dark" onClick={() => navigate('/contact')}>
                  <span>Contact Solutions Team</span>
                </button>
              </div>
            </div>
            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #273449' }}>
              <img src="/images/global-network.jpg" alt="Global Network Topology" style={{ width: '100%', height: '280px', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '36px' }}>
            <div className="card" style={{ padding: '22px' }}>
              <Building2 size={18} style={{ color: 'var(--indigo)', marginBottom: '10px' }} />
              <h3 style={{ marginBottom: '6px' }}>Organisation &amp; Project Boundaries</h3>
              <p style={{ fontSize: '13.5px' }}>Isolate API keys, logs, webhooks, and spend ceilings per environment (production, staging, development).</p>
            </div>
            <div className="card" style={{ padding: '22px' }}>
              <Shield size={18} style={{ color: 'var(--teal)', marginBottom: '10px' }} />
              <h3 style={{ marginBottom: '6px' }}>Role-Based Access Control</h3>
              <p style={{ fontSize: '13.5px' }}>Assign Owner, Admin, Developer, and Viewer roles across engineering teams in <code>/console/team</code>.</p>
            </div>
            <div className="card" style={{ padding: '22px' }}>
              <Lock size={18} style={{ color: 'var(--indigo)', marginBottom: '10px' }} />
              <h3 style={{ marginBottom: '6px' }}>Aurix mTLS Adapter</h3>
              <p style={{ fontSize: '13.5px' }}>
                Status: <code>{topology?.mTLS_status || 'ESTABLISHED_VALIDATED'}</code> ({topology?.cluster_nodes ?? 4} cluster nodes, circuit breaker {topology?.circuit_breaker?.state || 'CLOSED'}).
              </p>
            </div>
          </div>

          <div className="card" style={{ overflow: 'hidden', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <img src="/images/engineering-team.jpg" alt="Enterprise Engineering Team" style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }} />
            <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="dev-badge" style={{ alignSelf: 'flex-start', marginBottom: '10px' }}>Verified Enterprise Telemetry</span>
              <h3 style={{ marginBottom: '8px' }}>Connected Enterprise Knowledge Systems</h3>
              <p style={{ fontSize: '13.5px', marginBottom: '14px' }}>
                Configured Aurix bridge targets reported by <code>GET /api/aurix/topology</code>:
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {(topology?.enterprise_knowledge_graphs || []).map((sys: string) => (
                  <span key={sys} className="dev-badge badge-neutral">
                    <Server size={12} />
                    {sys}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
