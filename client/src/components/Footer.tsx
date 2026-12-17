import React from 'react';
import { Monogram } from './Monogram';
import { ShieldCheck, Lock, Activity, ExternalLink } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer style={{
      backgroundColor: '#f5f5f0',
      borderTop: '1px solid var(--border-silk)',
      padding: '64px 24px 36px',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '40px',
          marginBottom: '56px',
        }}>
          {/* Brand Info */}
          <div style={{ gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Monogram size={30} />
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  letterSpacing: '0.04em',
                  lineHeight: 1,
                }}>
                  ASTROPIC
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '9px',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginTop: '3px',
                  lineHeight: 1,
                }}>
                  API PLATFORM
                </span>
              </div>
            </div>
            <p style={{ maxWidth: '340px', fontSize: '0.95rem', marginBottom: '16px' }}>
              Independent sovereign foundation model infrastructure, multimodal intelligence, and autonomous AI application fabric.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={12} />
                99.994% SLA
              </span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={12} />
                Zero-Retention Mode
              </span>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div>
            <h4 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Platform & Models
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Frontier Ultra 2M</a></li>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Frontier Reasoning 1</a></li>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Quantum Standard</a></li>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Quantum Flash Edge</a></li>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Dense Embeddings v2</a></li>
              <li><a href="#/models" onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Omnimodal Studio</a></li>
            </ul>
          </div>

          {/* Column 2: Capabilities */}
          <div>
            <h4 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Capabilities
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><a href="#/capabilities" onClick={(e) => { e.preventDefault(); navigate('/capabilities'); }}>Conversational AI</a></li>
              <li><a href="#/capabilities" onClick={(e) => { e.preventDefault(); navigate('/capabilities'); }}>Structured Outputs</a></li>
              <li><a href="#/capabilities" onClick={(e) => { e.preventDefault(); navigate('/capabilities'); }}>Tool Calling Sandbox</a></li>
              <li><a href="#/capabilities" onClick={(e) => { e.preventDefault(); navigate('/capabilities'); }}>Autonomous Agent Engine</a></li>
              <li><a href="#/studio/agi-asi" onClick={(e) => { e.preventDefault(); navigate('/studio/agi-asi'); }}>AGI & ASI Studio</a></li>
              <li><a href="#/enterprise" onClick={(e) => { e.preventDefault(); navigate('/enterprise'); }}>Aurix Bridge</a></li>
            </ul>
          </div>

          {/* Column 3: Developers */}
          <div>
            <h4 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Developer Portal
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><a href="#/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Documentation</a></li>
              <li><a href="#/docs/quickstart" onClick={(e) => { e.preventDefault(); navigate('/docs/quickstart'); }}>Quickstart Guide</a></li>
              <li><a href="#/docs/api-reference" onClick={(e) => { e.preventDefault(); navigate('/docs/api-reference'); }}>API Reference</a></li>
              <li><a href="#/docs/sdks" onClick={(e) => { e.preventDefault(); navigate('/docs/sdks'); }}>Official SDKs</a></li>
              <li><a href="#/playground" onClick={(e) => { e.preventDefault(); navigate('/playground'); }}>API Playground</a></li>
              <li><a href="#/console" onClick={(e) => { e.preventDefault(); navigate('/console'); }}>Developer Console</a></li>
            </ul>
          </div>

          {/* Column 4: Trust & Assurance */}
          <div>
            <h4 style={{ fontSize: '12.5px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Trust & Security
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><a href="#/security" onClick={(e) => { e.preventDefault(); navigate('/security'); }}>Security Architecture</a></li>
              <li><a href="#/security" onClick={(e) => { e.preventDefault(); navigate('/security'); }}>SHA-256 Key Vault</a></li>
              <li><a href="#/status" onClick={(e) => { e.preventDefault(); navigate('/status'); }}>System Status</a></li>
              <li><a href="#/pricing" onClick={(e) => { e.preventDefault(); navigate('/pricing'); }}>Pricing & Quotas</a></li>
              <li><a href="#/contact" onClick={(e) => { e.preventDefault(); navigate('/contact'); }}>Enterprise Sales</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Baseline Bar */}
        <div style={{
          borderTop: '1px solid var(--border-silk)',
          paddingTop: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '12.5px',
          color: 'var(--text-muted)',
        }}>
          <div>
            © 2026 Astropic API Platform. Sovereign AI Architecture. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>One API. A Universe of AI Capabilities.</span>
            <span>•</span>
            <a href="#/status" onClick={(e) => { e.preventDefault(); navigate('/status'); }} style={{ color: 'var(--accent-azure)' }}>
              Operational Health Verified
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
