import React from 'react';
import { Building2, ShieldCheck, Network, Cpu, Lock, ArrowUpRight, CheckCircle } from 'lucide-react';

interface EnterprisePageProps {
  navigate: (route: string) => void;
}

export const EnterprisePage: React.FC<EnterprisePageProps> = ({ navigate }) => {
  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Enterprise Sovereignty</span>
          <h1 style={{ marginBottom: '16px' }}>Enterprise AI Infrastructure</h1>
          <p>
            Deploy Astropic foundation intelligence directly into your sovereign VPC, air-gapped on-premise clusters, or dedicated multi-cloud fabrics with custom SLA commitments.
          </p>
        </div>

        {/* Core Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          <div className="card card-luxury">
            <h3 style={{ marginBottom: '12px' }}>Dedicated Compute Clusters</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '16px' }}>
              Reserved GPU nodes guaranteeing predictable throughput, zero noisy-neighbor degradation, and unthrottled concurrency.
            </p>
            <div className="dev-badge">10,000+ RPM Dedicated</div>
          </div>

          <div className="card card-luxury">
            <h3 style={{ marginBottom: '12px' }}>Aurix Integration Bridge</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '16px' }}>
              Direct mTLS integration linking Astropic foundation models with SAP S/4HANA, Salesforce, and internal corporate databases.
            </p>
            <div className="dev-badge">Zero Data Exposure</div>
          </div>

          <div className="card card-luxury">
            <h3 style={{ marginBottom: '12px' }}>Sovereign Air-Gapped Mode</h3>
            <p style={{ fontSize: '13.5px', marginBottom: '16px' }}>
              Self-hosted weights and local inference deployment for regulated financial, defense, and healthcare institutions.
            </p>
            <div className="dev-badge">Air-Gapped Compliance</div>
          </div>
        </div>

        {/* Enterprise Inquiries Box */}
        <div className="card" style={{ padding: '36px', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '14px' }}>Discuss Your Infrastructure Requirements</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 24px' }}>
            Our solutions architecture team provides bespoke evaluation benchmarks, security architecture reviews, and private deployment blueprints.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/contact')}>
            <span>Contact Enterprise Architecture Team</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
