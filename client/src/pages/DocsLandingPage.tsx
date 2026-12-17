import React from 'react';
import { BookOpen, Terminal, Code2, ShieldCheck, Zap, ArrowUpRight, Cpu, Layers } from 'lucide-react';

interface DocsLandingPageProps {
  navigate: (route: string) => void;
}

export const DocsLandingPage: React.FC<DocsLandingPageProps> = ({ navigate }) => {
  const sections = [
    {
      title: 'Quickstart Guide',
      desc: 'Send your first conversational or reasoning request in under 5 minutes with cURL, Python, or TypeScript.',
      path: '/docs/quickstart',
      icon: Zap,
    },
    {
      title: 'API Reference',
      desc: 'Complete endpoint schemas, parameter specifications, error code mappings, and egress telemetry headers.',
      path: '/docs/api-reference',
      icon: Terminal,
    },
    {
      title: 'Official SDKs',
      desc: 'Type-safe SDK libraries for Node.js/TypeScript, Python 3.10+, and OpenAI SDK compatibility drops.',
      path: '/docs/sdks',
      icon: Code2,
    },
    {
      title: 'Interactive Playground',
      desc: 'Test real API requests directly in your browser with parameter tuning, latency profiling, and token meters.',
      path: '/playground',
      icon: Cpu,
    },
    {
      title: 'Security & Key Vault',
      desc: 'Zero-trust architecture, SHA-256 cryptographic key hashing, zero-retention mode, and container isolation.',
      path: '/security',
      icon: ShieldCheck,
    },
    {
      title: 'AGI & ASI Research Studio',
      desc: 'Frontier scientific roadmap, 3D/4D spatiotemporal visualization, and multi-step theorem verification.',
      path: '/studio/agi-asi',
      icon: Layers,
    },
  ];

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '780px', marginBottom: '48px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Developer Documentation</span>
          <h1 style={{ marginBottom: '16px' }}>Astropic Platform Documentation</h1>
          <p>
            Comprehensive technical guides, endpoint contracts, and architectural specifications for integrating Astropic sovereign foundation models and autonomous agent infrastructure.
          </p>
        </div>

        {/* Documentation Sections Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          marginBottom: '56px',
        }}>
          {sections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.title}
                className="card"
                onClick={() => navigate(sec.path)}
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--accent-crimson-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-crimson)',
                    marginBottom: '16px',
                  }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{sec.title}</h3>
                  <p style={{ fontSize: '13.5px', lineHeight: '1.6', marginBottom: '20px' }}>
                    {sec.desc}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-primary)',
                  fontSize: '13px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                }}>
                  <span>Explore Documentation</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
