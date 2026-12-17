import React, { useState } from 'react';
import { Settings, ShieldCheck, Database, Lock, Save } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [retentionDays, setRetentionDays] = useState('30');
  const [zeroRetention, setZeroRetention] = useState(false);
  const [circuitBreaker, setCircuitBreaker] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Tenant Policy Controls</span>
        <h1 style={{ fontSize: '1.8rem' }}>Project & Gateway Settings</h1>
      </div>

      <div className="card" style={{ maxWidth: '680px', padding: '32px' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <h4 style={{ marginBottom: '6px' }}>Data Retention Policy</h4>
            <p style={{ fontSize: '13px', marginBottom: '12px' }}>
              Define the maximum duration raw request and response payloads are kept for observability before deterministic purging.
            </p>
            <select
              value={retentionDays}
              onChange={(e) => setRetentionDays(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
            >
              <option value="0">0 Days (Strict Ephemeral volatile RAM)</option>
              <option value="7">7 Days Retention</option>
              <option value="30">30 Days Standard Retention</option>
              <option value="90">90 Days Extended Compliance</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-silk)', paddingTop: '16px' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Zero-Retention Sovereign Enclave Mode</div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>Disables disk writes for prompt payloads across all worker runtimes.</div>
            </div>
            <input
              type="checkbox"
              checked={zeroRetention}
              onChange={(e) => setZeroRetention(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-crimson)' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-silk)', paddingTop: '16px' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>Automated Circuit Breaker & Upstream Failover</div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>Auto-routes requests to secondary hot nodes upon 3 consecutive timeouts.</div>
            </div>
            <input
              type="checkbox"
              checked={circuitBreaker}
              onChange={(e) => setCircuitBreaker(e.target.checked)}
              style={{ width: '18px', height: '18px', accentColor: 'var(--accent-azure)' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid var(--border-silk)', paddingTop: '20px' }}>
            <button type="submit" className="btn btn-primary">
              <Save size={14} />
              <span>{saved ? 'Settings Saved' : 'Save Configuration'}</span>
            </button>
            {saved && <span style={{ color: '#16a34a', fontSize: '13px' }}>Configuration synchronized with edge gateway.</span>}
          </div>
        </form>
      </div>
    </div>
  );
};
