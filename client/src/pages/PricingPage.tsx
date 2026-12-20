import React, { useEffect, useState } from 'react';
import { Check, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface PricingPageProps {
  navigate: (route: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ navigate }) => {
  const [plans, setPlans] = useState<any[]>([]);
  const [models, setModels] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/billing/plans').then(r => r.json()).then(d => setPlans(d.plans || [])).catch(() => {});
    fetch('/v1/models').then(r => r.json()).then(d => setModels(d.data || [])).catch(() => {});
  }, []);

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '72px' }}>
      <div style={{ maxWidth: '720px', marginBottom: '36px' }}>
        <span className="dev-badge" style={{ marginBottom: '10px' }}>Configured Plan Tiers</span>
        <h1 style={{ marginBottom: '10px' }}>Transparent Infrastructure Pricing</h1>
        <p>
          All plan entitlements below are loaded directly from <code>/api/billing/plans</code> and metered per request against <code>/v1/models</code> token rates.
        </p>
      </div>

      {/* 9 Plan Tiers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '18px', marginBottom: '56px' }}>
        {plans.map((plan) => {
          const isHighlighted = plan.id === 'pro' || plan.id === 'ultra-pro';
          return (
            <div
              key={plan.id}
              className="card"
              style={{
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                borderColor: isHighlighted ? 'var(--indigo)' : 'var(--light-border)',
                borderWidth: isHighlighted ? '1.5px' : '1px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.15rem' }}>{plan.name}</h3>
                <span className={`dev-badge ${plan.availability === 'configured' ? 'badge-teal' : 'badge-amber'}`}>
                  {plan.availability === 'configured' ? 'Configured' : 'Custom Contract'}
                </span>
              </div>

              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.9rem', fontWeight: 700, color: 'var(--deep-ink)' }}>
                {plan.monthlyPriceUsd === null ? (
                  'Custom'
                ) : (
                  <>
                    ${plan.monthlyPriceUsd}
                    <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--slate)' }}> / month</span>
                  </>
                )}
              </div>

              <div style={{ backgroundColor: 'var(--bg-subtle)', borderRadius: '6px', padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--deep-ink)' }}>
                <div>Rate Limit: {plan.rateLimitRpm.toLocaleString()} RPM</div>
                <div>Token Quota: {typeof plan.tokenQuotaPerMonth === 'number' ? plan.tokenQuotaPerMonth.toLocaleString() : plan.tokenQuotaPerMonth}</div>
                <div>Concurrency: {plan.concurrency}</div>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px', flex: 1, fontSize: '13px', color: 'var(--text-secondary)' }}>
                {(plan.features || []).map((f: string) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Check size={14} style={{ color: 'var(--teal)', flexShrink: 0 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn btn-sm ${isHighlighted ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => navigate(plan.id === 'enterprise' ? '/contact' : '/console/billing')}
              >
                <span>{plan.id === 'enterprise' ? 'Contact Engineering' : 'Manage in Console'}</span>
                <ArrowUpRight size={13} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Per-Model Token Pricing Matrix */}
      <div className="card" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <h3>Model Token Metering Rates (USD per 1M Tokens)</h3>
          <span className="dev-badge badge-neutral">
            <ShieldCheck size={12} /> Server-Metered
          </span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table-editorial">
            <thead>
              <tr>
                <th>Model ID</th>
                <th>Family</th>
                <th>Context</th>
                <th>Input / 1M</th>
                <th>Cached Input / 1M</th>
                <th>Output / 1M</th>
              </tr>
            </thead>
            <tbody>
              {models.map(m => (
                <tr key={m.id}>
                  <td><code>{m.id}</code></td>
                  <td>{m.family}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{m.context_window.toLocaleString()}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${m.pricing.inputPerMillionTokensUsd.toFixed(2)}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${m.pricing.cachedInputPerMillionTokensUsd.toFixed(2)}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${m.pricing.outputPerMillionTokensUsd.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
