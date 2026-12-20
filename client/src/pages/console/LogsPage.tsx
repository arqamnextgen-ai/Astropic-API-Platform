import React, { useEffect, useState } from 'react';
import { RefreshCw, Eye } from 'lucide-react';

interface LogsPageProps {
  selectedProjectId: string;
}

export const LogsPage: React.FC<LogsPageProps> = ({ selectedProjectId }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [selectedLog, setSelectedLog] = useState<any | null>(null);
  const [filterText, setFilterText] = useState('');

  const fetchLogs = () => {
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    fetch(`/api/usage/summary${q}`)
      .then(res => res.json())
      .then(data => setLogs(data.recent_logs || []))
      .catch(() => {});
  };

  useEffect(() => {
    fetchLogs();
  }, [selectedProjectId]);

  const filtered = filterText.trim()
    ? logs.filter(l =>
        l.requestId?.toLowerCase().includes(filterText.toLowerCase()) ||
        l.model?.toLowerCase().includes(filterText.toLowerCase()) ||
        l.endpoint?.toLowerCase().includes(filterText.toLowerCase())
      )
    : logs;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '6px' }}>Observability &amp; Audit</span>
          <h1 style={{ fontSize: '1.75rem' }}>Request Logs</h1>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <input
            className="input"
            style={{ width: '220px' }}
            placeholder="Filter by req_id, model, endpoint..."
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
          />
          <button className="btn btn-secondary btn-sm" onClick={fetchLogs}>
            <RefreshCw size={13} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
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
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '28px', color: 'var(--slate)' }}>
                  No request logs match this filter or project.
                </td>
              </tr>
            ) : (
              filtered.map(l => (
                <tr key={l.id}>
                  <td><code>{l.requestId}</code></td>
                  <td><code>{l.endpoint}</code></td>
                  <td><code>{l.model}</code></td>
                  <td>
                    <span className={`dev-badge ${l.statusCode < 400 ? 'badge-teal' : 'badge-error'}`}>
                      {l.statusCode}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{l.latencyMs}ms</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{l.totalTokens}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${(l.costUsd ?? 0).toFixed(6)}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => setSelectedLog(l)}>
                      <Eye size={12} />
                      <span>Inspect</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedLog && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <div className="card" style={{ maxWidth: '640px', width: '100%', padding: '24px' }}>
            <h3 style={{ marginBottom: '12px' }}>Request Detail: <code>{selectedLog.requestId}</code></h3>
            <pre style={{ backgroundColor: '#0C1422', color: '#E2E8F0', padding: '16px', borderRadius: '6px', fontFamily: 'var(--font-mono)', fontSize: '12px', overflowX: 'auto', maxHeight: '400px' }}>
              {JSON.stringify(selectedLog, null, 2)}
            </pre>
            <div style={{ textAlign: 'right', marginTop: '14px' }}>
              <button className="btn btn-primary btn-sm" onClick={() => setSelectedLog(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
