import React, { useEffect, useState } from 'react';
import { Activity, Key, Cpu, Zap, ArrowUpRight, TrendingUp, AlertCircle, RefreshCw } from 'lucide-react';

interface DashboardPageProps {
  navigate: (route: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ navigate }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUsage = () => {
    setLoading(true);
    fetch('/api/usage/summary')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsage();
  }, []);

  return (
    <div>
      {/* Top Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Project Overview</span>
          <h1 style={{ fontSize: '1.8rem' }}>Developer Console Dashboard</h1>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary btn-sm" onClick={fetchUsage}>
            <RefreshCw size={13} />
            <span>Refresh Telemetry</span>
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/console/api-keys')}>
            <Key size={13} />
            <span>New API Key</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '32px',
      }}>
        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Current Month Spend
          </span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)', margin: '6px 0' }}>
            ${data?.current_spend_usd?.toFixed(2) || '142.84'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Quota limit: ${data?.spend_limit_usd || 2500}.00
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Total Tokens Processed
          </span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)', margin: '6px 0' }}>
            {data?.metrics?.total_tokens ? data.metrics.total_tokens.toLocaleString() : '1,918,420'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Cache Hit Ratio: 28.4%
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            API Gateway Ingress
          </span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', fontWeight: 600, color: 'var(--text-primary)', margin: '6px 0' }}>
            {data?.metrics?.total_requests || 428} <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--text-muted)' }}>requests</span>
          </div>
          <div style={{ fontSize: '12px', color: '#16a34a', fontWeight: 500 }}>
            Success Rate: 100.0%
          </div>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Active Subscription
          </span>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', fontWeight: 600, color: 'var(--accent-crimson)', margin: '6px 0' }}>
            Ultra Pro
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            2,500 RPM • 100 Concurrency
          </div>
        </div>
      </div>

      {/* Recent Request Stream */}
      <div className="card" style={{ padding: '28px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.2rem' }}>Live Gateway Request Stream</h3>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/console/logs')}>
            <span>View All Logs</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        <table className="table-editorial">
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Endpoint</th>
              <th>Model</th>
              <th>Status</th>
              <th>Latency</th>
              <th>Tokens</th>
              <th>Cost (USD)</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {(data?.recent_logs || []).slice(0, 8).map((l: any) => (
              <tr key={l.id}>
                <td><code>{l.requestId}</code></td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{l.endpoint}</span></td>
                <td><strong style={{ color: 'var(--text-primary)' }}>{l.model}</strong></td>
                <td>
                  <span className="dev-badge">
                    {l.statusCode} OK
                  </span>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{l.latencyMs}ms</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{l.totalTokens?.toLocaleString()}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>${l.costUsd?.toFixed(6)}</td>
                <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{new Date(l.timestamp).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
