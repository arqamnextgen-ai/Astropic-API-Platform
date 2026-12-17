import React, { useEffect, useState } from 'react';
import { FileText, Search, RefreshCw, Filter, Eye } from 'lucide-react';

export const LogsPage: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  const fetchLogs = () => {
    fetch('/api/usage/summary')
      .then(res => res.json())
      .then(data => setLogs(data.recent_logs || []))
      .catch(console.error);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Observability & Audit</span>
          <h1 style={{ fontSize: '1.8rem' }}>Request Logs & Telemetry</h1>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={fetchLogs}>
          <RefreshCw size={13} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="card" style={{ padding: '24px' }}>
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
              <th>Inspect</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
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
                <td style={{ fontFamily: 'var(--font-mono)' }}>{l.totalTokens}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>${l.costUsd?.toFixed(6)}</td>
                <td>
                  <button className="btn btn-secondary btn-sm" onClick={() => setSelectedLog(l)}>
                    <Eye size={12} />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedLog && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15,23,42,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '24px',
        }}>
          <div className="card" style={{ maxWidth: '640px', width: '100%', padding: '28px' }}>
            <h3 style={{ marginBottom: '14px' }}>Log Detail: <code>{selectedLog.requestId}</code></h3>
            <pre style={{
              backgroundColor: '#0d1117',
              color: '#e6edf3',
              padding: '16px',
              borderRadius: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              overflowX: 'auto',
              maxHeight: '400px',
            }}>
              {JSON.stringify(selectedLog, null, 2)}
            </pre>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button className="btn btn-primary" onClick={() => setSelectedLog(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
