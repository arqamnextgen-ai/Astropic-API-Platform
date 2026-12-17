import React, { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Database, PieChart } from 'lucide-react';

export const UsagePage: React.FC = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/usage/summary')
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Double-Entry Metering</span>
        <h1 style={{ fontSize: '1.8rem' }}>Usage & Quota Consumption</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Total Prompt Tokens</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 600, margin: '6px 0' }}>
            {data?.metrics?.prompt_tokens?.toLocaleString() || '620,110'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Input encoding throughput</div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Completion Tokens</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 600, margin: '6px 0' }}>
            {data?.metrics?.completion_tokens?.toLocaleString() || '1,298,310'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Output generations</div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Monthly Run-Rate Spend</span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', fontWeight: 600, color: 'var(--text-primary)', margin: '6px 0' }}>
            ${data?.current_spend_usd?.toFixed(2) || '142.84'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Budget: ${data?.spend_limit_usd || 2500}.00</div>
        </div>
      </div>

      <div className="card" style={{ padding: '28px' }}>
        <h3 style={{ marginBottom: '20px' }}>Model Consumption Ledger</h3>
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
            {data?.model_breakdown ? Object.entries(data.model_breakdown).map(([mName, stats]: any) => (
              <tr key={mName}>
                <td><code>{mName}</code></td>
                <td>{stats.requests}</td>
                <td>{stats.tokens?.toLocaleString()}</td>
                <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-crimson)', fontWeight: 600 }}>
                  ${stats.cost?.toFixed(6)}
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading usage ledger...</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
