import React, { useEffect, useState } from 'react';

interface UsagePageProps {
  selectedProjectId: string;
}

export const UsagePage: React.FC<UsagePageProps> = ({ selectedProjectId }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    fetch(`/api/usage/summary${q}`)
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedProjectId]);

  const metrics = data?.metrics || {};
  const modelEntries = Object.entries(data?.model_breakdown || {}) as Array<[string, any]>;

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <span className="dev-badge" style={{ marginBottom: '6px' }}>Metered Telemetry</span>
        <h1 style={{ fontSize: '1.75rem' }}>Usage &amp; Token Consumption</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>PROMPT TOKENS</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, margin: '4px 0' }}>
            {(metrics.prompt_tokens ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Input encoding tokens</div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>COMPLETION TOKENS</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, margin: '4px 0' }}>
            {(metrics.completion_tokens ?? 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Generated output tokens</div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>METERED SPEND</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, margin: '4px 0' }}>
            ${(data?.current_spend_usd ?? 0).toFixed(6)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Monthly limit: ${data?.spend_limit_usd ?? 0}</div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>AVG LATENCY</div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, margin: '4px 0' }}>
            {metrics.avg_latency_ms ?? 0} ms
          </div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>p95: {metrics.p95_latency_ms ?? 0} ms</div>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--light-border)' }}>
          <h3 style={{ fontSize: '1.05rem' }}>Model Consumption Ledger</h3>
        </div>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Model Identifier</th>
              <th>Requests Dispatched</th>
              <th>Total Tokens</th>
              <th>Ledger Expense (USD)</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--slate)' }}>Loading usage ledger...</td></tr>
            ) : modelEntries.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '28px', color: 'var(--slate)' }}>
                  No model usage recorded for this project yet.
                </td>
              </tr>
            ) : (
              modelEntries.map(([mName, stats]) => (
                <tr key={mName}>
                  <td><code>{mName}</code></td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{stats.requests}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{stats.tokens.toLocaleString()}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--indigo)', fontWeight: 600 }}>
                    ${stats.cost.toFixed(6)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
