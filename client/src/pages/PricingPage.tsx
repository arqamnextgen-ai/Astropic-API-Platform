import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, ArrowUpRight, HelpCircle } from 'lucide-react';

interface PricingPageProps {
  navigate: (route: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ navigate }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      id: 'free',
      name: 'Free / Developer',
      priceMonthly: 0,
      priceAnnual: 0,
      rpm: 20,
      quota: '1M tokens / mo',
      concurrency: 2,
      agiAccess: 'Read-Only Sandbox',
      support: 'Community Forum',
      popular: false,
      features: [
        'Access to Astropic Quantum Flash',
        'Standard rate limits (20 RPM)',
        'Basic API playground',
        'Community forum support',
        'Full public documentation',
      ],
    },
    {
      id: 'student',
      name: 'Student / Education',
      priceMonthly: 15,
      priceAnnual: 12,
      rpm: 60,
      quota: '5M tokens / mo',
      concurrency: 5,
      agiAccess: 'Exploratory Sandbox',
      support: 'Standard Email',
      popular: false,
      features: [
        'Full Quantum family access',
        'Academic grant matching',
        'Standard rate limits (60 RPM)',
        'Embeddings and RAG models',
        'Standard email support',
      ],
    },
    {
      id: 'plus',
      name: 'Plus',
      priceMonthly: 30,
      priceAnnual: 25,
      rpm: 120,
      quota: '15M tokens / mo',
      concurrency: 10,
      agiAccess: 'Standard Access',
      support: 'Standard Email',
      popular: false,
      features: [
        'Frontier Ultra model access',
        'Multimodal studio integration',
        '120 requests per minute',
        'Webhook event delivery',
        'Standard SLA guarantee',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      priceMonthly: 100,
      priceAnnual: 85,
      rpm: 300,
      quota: '50M tokens / mo',
      concurrency: 25,
      agiAccess: 'Priority Research Tier',
      support: 'Dedicated Slack',
      popular: true,
      features: [
        'Deep reasoning model access',
        'Autonomous agent state machine',
        'Model evaluation benchmark suite',
        '300 requests per minute',
        'Dedicated Slack support channel',
      ],
    },
    {
      id: 'ultra',
      name: 'Ultra',
      priceMonthly: 250,
      priceAnnual: 210,
      rpm: 800,
      quota: '150M tokens / mo',
      concurrency: 50,
      agiAccess: 'Deep Reasoning & 4D Visualizer',
      support: '1-Hour SLA',
      popular: false,
      features: [
        '2,000,000 token context window',
        'Interactive 3D & 4D visualizer access',
        '800 requests per minute',
        'High-concurrency thread pool',
        '1-hour SLA emergency response',
      ],
    },
    {
      id: 'ultra-pro',
      name: 'Ultra Pro',
      priceMonthly: 600,
      priceAnnual: 500,
      rpm: 2500,
      quota: '500M tokens / mo',
      concurrency: 100,
      agiAccess: 'Full Autonomous ASI Tier',
      support: '15-Minute Dedicated Channel',
      popular: false,
      features: [
        'Autonomous multi-day agent workflows',
        'Sovereign private cluster failover',
        'Continuous model distillation pipeline',
        '2,500 requests per minute',
        '15-minute dedicated engineer response',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise Sovereign',
      priceMonthly: null,
      priceAnnual: null,
      rpm: 10000,
      quota: 'Custom Metered',
      concurrency: 'Dedicated Fabric',
      agiAccess: 'Sovereign Air-Gapped',
      support: 'Executive TAM & Arch Team',
      popular: false,
      features: [
        'On-premise / VPC air-gapped deployment',
        'Zero-data-retention compliance guarantee',
        'Direct Aurix enterprise mTLS bridge',
        'Bespoke domain fine-tuning pipelines',
        'Dedicated Technical Account Manager',
      ],
    },
  ];

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Transparent Entitlements</span>
          <h1 style={{ marginBottom: '16px' }}>Plans Built for Autonomous Scale</h1>
          <p>
            Choose the subscription tier tailored to your engineering requirements. All plans feature predictable rate limits, double-entry token ledgers, and zero hidden surcharges.
          </p>

          {/* Billing Interval Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: 'var(--bg-subtle)',
            padding: '4px',
            borderRadius: '8px',
            marginTop: '24px',
            border: '1px solid var(--border-silk)',
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                background: billingCycle === 'monthly' ? '#ffffff' : 'transparent',
                color: billingCycle === 'monthly' ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                boxShadow: billingCycle === 'monthly' ? 'var(--shadow-subtle)' : 'none',
              }}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              style={{
                background: billingCycle === 'annual' ? '#ffffff' : 'transparent',
                color: billingCycle === 'annual' ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                boxShadow: billingCycle === 'annual' ? 'var(--shadow-subtle)' : 'none',
              }}
            >
              Annual Billing <span style={{ color: 'var(--accent-crimson)', fontWeight: 600 }}>(Save 15%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px',
          marginBottom: '64px',
        }}>
          {plans.map((p) => {
            const price = billingCycle === 'monthly' ? p.priceMonthly : p.priceAnnual;
            return (
              <div
                key={p.id}
                className={`card ${p.popular ? 'card-luxury' : ''}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: p.popular ? '2px solid var(--accent-crimson)' : '1px solid var(--border-silk)',
                  position: 'relative',
                }}
              >
                {p.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--accent-crimson)',
                    color: '#ffffff',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    padding: '3px 12px',
                    borderRadius: '12px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                  }}>
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '8px' }}>{p.name}</h3>
                  <div style={{ marginBottom: '20px' }}>
                    {price !== null ? (
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.4rem', fontWeight: 600 }}>
                          ${price}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>/ month</span>
                      </div>
                    ) : (
                      <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 600 }}>
                        Custom Contract
                      </div>
                    )}
                  </div>

                  {/* Quota & Limits Bar */}
                  <div style={{
                    backgroundColor: 'var(--bg-subtle)',
                    padding: '12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Rate Limit:</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{p.rpm} RPM</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Monthly Quota:</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{p.quota}</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-muted)' }}>AGI/ASI Access:</span>
                      <strong style={{ color: 'var(--text-primary)' }}>{p.agiAccess}</strong>
                    </div>
                  </div>

                  {/* Features List */}
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', marginBottom: '28px' }}>
                    {p.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <Check size={16} style={{ color: 'var(--text-secondary)', flexShrink: 0, marginTop: '2px' }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  className={`btn ${p.popular ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '100%' }}
                  onClick={() => {
                    if (p.id === 'enterprise') {
                      navigate('/contact');
                    } else {
                      navigate('/console/billing');
                    }
                  }}
                >
                  {p.id === 'enterprise' ? 'Contact Enterprise Sales' : `Subscribe to ${p.name}`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Pay-as-you-go Token Rates Table */}
        <div className="card" style={{ padding: '36px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '14px' }}>Pay-As-You-Go Raw Token Pricing</h2>
          <p style={{ marginBottom: '24px' }}>
            Usage exceeding monthly included plan quotas is metered deterministically per million tokens:
          </p>

          <table className="table-editorial">
            <thead>
              <tr>
                <th>Model Identifier</th>
                <th>Family</th>
                <th>Context Window</th>
                <th>Input / 1M Tokens</th>
                <th>Cached Input / 1M</th>
                <th>Output / 1M Tokens</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>astropic-frontier-1</code></td>
                <td>Frontier</td>
                <td>2,000,000</td>
                <td>$3.00</td>
                <td>$0.75</td>
                <td>$15.00</td>
              </tr>
              <tr>
                <td><code>astropic-frontier-reasoning-1</code></td>
                <td>Frontier</td>
                <td>1,000,000</td>
                <td>$5.00</td>
                <td>$1.25</td>
                <td>$25.00</td>
              </tr>
              <tr>
                <td><code>astropic-quantum-1</code></td>
                <td>Quantum</td>
                <td>256,000</td>
                <td>$0.80</td>
                <td>$0.20</td>
                <td>$3.20</td>
              </tr>
              <tr>
                <td><code>astropic-quantum-flash</code></td>
                <td>Quantum</td>
                <td>128,000</td>
                <td>$0.15</td>
                <td>$0.04</td>
                <td>$0.60</td>
              </tr>
              <tr>
                <td><code>astropic-multimodal-studio</code></td>
                <td>Omnimodal</td>
                <td>512,000</td>
                <td>$2.50</td>
                <td>$0.62</td>
                <td>$10.00</td>
              </tr>
              <tr>
                <td><code>astropic-embed-dense-v2</code></td>
                <td>Embedding</td>
                <td>8,192</td>
                <td>$0.05</td>
                <td>$0.01</td>
                <td>$0.00</td>
              </tr>
              <tr>
                <td><code>astropic-code-synthesizer</code></td>
                <td>Code</td>
                <td>128,000</td>
                <td>$0.75</td>
                <td>$0.18</td>
                <td>$3.00</td>
              </tr>
              <tr>
                <td><code>astropic-aurix-enterprise-v1</code></td>
                <td>Aurix</td>
                <td>256,000</td>
                <td>$4.00</td>
                <td>$1.00</td>
                <td>$16.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
