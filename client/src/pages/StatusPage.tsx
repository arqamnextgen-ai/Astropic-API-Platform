import React, { useEffect, useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';

export const StatusPage: React.FC = () => {
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadStatus = () => {
    setLoading(true);
    fetch('/api/status')
      .then(r => r.json())
      .then(d => {
        setStatus(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadStatus();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '72px', maxWidth: '980px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <div>
          <span className="dev-badge badge-teal" style={{ marginBottom: '8px' }}>
            <span className="status-dot operational" />
            GET /api/status
          </span>
          <h1>System &amp; Gateway Health</h1>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={loadStatus} disabled={loading}>
          <RefreshCw size={13} />
          <span>{loading ? 'Refreshing...' : 'Refresh Telemetry'}</span>
        </button>
      </div>

      {/* Live Summary Banner */}
      <div className="dark-panel" style={{ padding: '24px', marginBottom: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8' }}>GATEWAY STATUS</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: '#12A594', fontWeight: 600, marginTop: '4px' }}>
            {status?.system_status === 'all_systems_operational' ? 'OPERATIONAL' : 'CHECKING'}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8' }}>ACTIVE MODELS</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: '#F8FAFC', fontWeight: 600, marginTop: '4px' }}>
            {status?.active_models_count ?? 0}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8' }}>LOGGED REQUESTS</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: '#F8FAFC', fontWeight: 600, marginTop: '4px' }}>
            {status?.total_logged_requests ?? 0}
          </div>
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8' }}>AVG LATENCY</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: '#F8FAFC', fontWeight: 600, marginTop: '4px' }}>
            {status?.avg_gateway_latency_ms ?? 0} ms
          </div>
        </div>
      </div>

      {/* Subsystems Table */}
      <div className="card" style={{ overflow: 'hidden', marginBottom: '24px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Subsystem</th>
              <th>Scope / Capacity</th>
              <th>Observed Latency</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {(status?.subsystems || []).map((sub: any) => (
              <tr key={sub.name}>
                <td style={{ fontWeight: 500 }}>{sub.name}</td>
                <td><code>{sub.scope}</code></td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{sub.latency_ms} ms</td>
                <td>
                  <span className="dev-badge badge-teal">
                    <CheckCircle2 size={12} />
                    {sub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Gateway Regions */}
      <div className="card" style={{ padding: '20px' }}>
        <h3 style={{ marginBottom: '12px' }}>Configured Gateway Regions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          {(status?.regions || []).map((r: any) => (
            <div key={r.id} style={{ padding: '12px', border: '1px solid var(--light-border)', borderRadius: '6px', backgroundColor: 'var(--cloud-white)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600 }}>{r.id}</div>
              <div style={{ fontSize: '13px', color: 'var(--slate)', margin: '2px 0 6px' }}>{r.name}</div>
              <span className="dev-badge badge-teal">{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
