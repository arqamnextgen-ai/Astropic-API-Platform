import React from 'react';
import { Monogram } from './Monogram';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const linkStyle: React.CSSProperties = {
    fontSize: '13.5px',
    color: 'var(--slate)',
    cursor: 'pointer',
    lineHeight: 2,
    display: 'block',
  };

  const headingStyle: React.CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: 'var(--deep-ink)',
    marginBottom: '12px',
  };

  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid var(--light-border)',
        padding: '56px 0 36px',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '36px',
            marginBottom: '44px',
          }}
        >
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Monogram size={28} />
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '14px', color: 'var(--deep-ink)' }}>
                  ASTROPIC API PLATFORM
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--slate)' }}>
                  ASTROPIC AI
                </div>
              </div>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--slate)', lineHeight: 1.6 }}>
              Intelligence. Integrated. Structured AI API infrastructure, model routing, and cryptographic developer controls.
            </p>
          </div>

          <div>
            <div style={headingStyle}>Platform</div>
            <a href="#/developers" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/developers'); }}>Developers</a>
            <a href="#/models" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/models'); }}>Model Registry</a>
            <a href="#/playground" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/playground'); }}>API Playground</a>
            <a href="#/pricing" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/pricing'); }}>Pricing & Quotas</a>
            <a href="#/console" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/console'); }}>Developer Console</a>
          </div>

          <div>
            <div style={headingStyle}>Documentation</div>
            <a href="#/documentation" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/documentation'); }}>Overview & Guides</a>
            <a href="#/api-reference" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/api-reference'); }}>API Reference</a>
            <a href="#/docs/quickstart" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/docs/quickstart'); }}>Quickstart</a>
            <a href="#/docs/sdks" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/docs/sdks'); }}>SDK Integrations</a>
            <a href="#/changelog" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/changelog'); }}>Changelog</a>
          </div>

          <div>
            <div style={headingStyle}>Trust & Operations</div>
            <a href="#/security" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/security'); }}>Security Architecture</a>
            <a href="#/enterprise" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/enterprise'); }}>Enterprise Controls</a>
            <a href="#/status" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/status'); }}>System Status</a>
            <a href="#/contact" style={linkStyle} onClick={(e) => { e.preventDefault(); navigate('/contact'); }}>Contact Engineering</a>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--light-border)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ fontSize: '12.5px', color: 'var(--slate)' }}>
            © {new Date().getFullYear()} ASTROPIC AI. ASTROPIC API Platform.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--slate)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span className="status-dot operational" />
              Gateway v2026.1
            </span>
            <span>SHA-256 Key Vault</span>
            <a href="#/status" onClick={(e) => { e.preventDefault(); navigate('/status'); }} style={{ color: 'var(--indigo)' }}>
              Service Health →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
