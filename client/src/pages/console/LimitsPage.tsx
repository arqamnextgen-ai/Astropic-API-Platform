import React, { useEffect, useState } from 'react';
import { Sliders, CheckCircle2 } from 'lucide-react';

interface LimitsPageProps {
  selectedProjectId: string;
}

export const LimitsPage: React.FC<LimitsPageProps> = ({ selectedProjectId }) => {
  const [limits, setLimits] = useState<any>(null);
  const [spendLimit, setSpendLimit] = useState<number>(2500);
  const [rateLimitRpm, setRateLimitRpm] = useState<number>(2500);
  const [alertPct, setAlertPct] = useState<number>(80);
  const [saved, setSaved] = useState(false);

  const loadLimits = () => {
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    fetch(`/api/org/limits${q}`)
      .then(r => r.json())
      .then(d => {
        setLimits(d);
        setSpendLimit(d.monthly_spend_limit_usd ?? 2500);
        setRateLimitRpm(d.rate_limit_rpm ?? 120);
        setAlertPct(d.alert_threshold_pct ?? 80);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadLimits();
  }, [selectedProjectId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/org/limits', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projectId: selectedProjectId,
        monthlySpendLimitUsd: spendLimit,
        rateLimitRpm,
        alertThresholdPct: alertPct,
      }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    loadLimits();
  };

  const spendRatio = limits?.monthly_spend_limit_usd > 0
    ? Math.min(100, Math.round((limits.current_spend_usd / limits.monthly_spend_limit_usd) * 100))
    : 0;

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <span className="dev-badge" style={{ marginBottom: '6px' }}>Quota &amp; Guardrail Enforcement</span>
        <h1 style={{ fontSize: '1.75rem' }}>Rate Limits &amp; Usage Alerts</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>ACTIVE PLAN</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '4px' }}>{limits?.plan || 'Pro'}</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Max plan RPM: {limits?.plan_max_rpm ?? 120}</div>
        </div>
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>CONFIGURED RPM CAP</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '4px' }}>{limits?.rate_limit_rpm ?? 120} RPM</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Enforced per API key</div>
        </div>
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>SPEND UTILIZATION</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '4px' }}>${(limits?.current_spend_usd ?? 0).toFixed(4)}</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>{spendRatio}% of ${limits?.monthly_spend_limit_usd ?? 0}</div>
        </div>
      </div>

      <form onSubmit={handleSave} className="card" style={{ padding: '24px', maxWidth: '620px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={16} style={{ color: 'var(--indigo)' }} />
          <h3>Configure Project Limits</h3>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>
            Monthly Spend Ceiling (USD)
          </label>
          <input type="number" step="10" min="0" className="input" value={spendLimit} onChange={e => setSpendLimit(Number(e.target.value))} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>
            Enforced Requests Per Minute (RPM)
          </label>
          <input type="number" min="1" className="input" value={rateLimitRpm} onChange={e => setRateLimitRpm(Number(e.target.value))} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>
            Usage Alert Threshold (%)
          </label>
          <input type="number" min="10" max="100" className="input" value={alertPct} onChange={e => setAlertPct(Number(e.target.value))} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button type="submit" className="btn btn-primary btn-sm">Save Guardrails</button>
          {saved && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', color: 'var(--teal)' }}>
              <CheckCircle2 size={14} /> Saved and enforced on gateway
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
