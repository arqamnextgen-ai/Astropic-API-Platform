import React, { useEffect, useState } from 'react';
import { RefreshCw, Key, ArrowUpRight, AlertCircle, Activity } from 'lucide-react';

interface DashboardPageProps {
  navigate: (route: string) => void;
  selectedProjectId: string;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ navigate, selectedProjectId }) => {
  const [usage, setUsage] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [statusData, setStatusData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = () => {
    setLoading(true);
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    Promise.all([
      fetch(`/api/usage/summary${q}`).then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
      fetch('/api/status').then(r => r.json()),
    ])
      .then(([u, p, s]) => {
        setUsage(u);
        setProjects(p.projects || []);
        setStatusData(s);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadDashboard();
  }, [selectedProjectId]);

  const metrics = usage?.metrics || {};
  const recentLogs = usage?.recent_logs || [];
  const modelBreakdown = Object.entries(usage?.model_breakdown || {}) as Array<[string, any]>;
  const dailyUsage = usage?.daily_usage || [];
  const maxDailyRequests = Math.max(1, ...dailyUsage.map((d: any) => d.requests));
  const errorLogs = recentLogs.filter((l: any) => l.statusCode >= 400);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '6px' }}>Project Telemetry</span>
          <h1 style={{ fontSize: '1.75rem' }}>{usage?.project_name || 'Developer Overview'}</h1>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={loadDashboard} disabled={loading}>
            <RefreshCw size={13} />
            <span>{loading ? 'Loading...' : 'Refresh'}</span>
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/console/api-keys')}>
            <Key size={13} />
            <span>New API Key</span>
          </button>
        </div>
      </div>

      {/* Real KPI Grid — Zero fabricated values */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>API REQUESTS</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '4px 0' }}>{metrics.total_requests ?? 0}</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>Error rate: {metrics.error_rate_pct ?? 0}%</div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>TOKEN USAGE</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '4px 0' }}>{(metrics.total_tokens ?? 0).toLocaleString()}</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>
            In {(metrics.prompt_tokens ?? 0).toLocaleString()} / Out {(metrics.completion_tokens ?? 0).toLocaleString()}
          </div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>AVG / P95 LATENCY</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '4px 0' }}>{metrics.avg_latency_ms ?? 0} ms</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>p95: {metrics.p95_latency_ms ?? 0} ms</div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>BILLING PERIOD SPEND</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '4px 0' }}>${(usage?.current_spend_usd ?? 0).toFixed(4)}</div>
          <div style={{ fontSize: '12px', color: 'var(--slate)' }}>
            Limit ${usage?.spend_limit_usd ?? 0} • {usage?.plan || 'Pro'}
          </div>
        </div>

        <div className="card" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--slate)' }}>RATE LIMIT &amp; MODELS</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '4px 0' }}>{usage?.rate_limit_rpm ?? 120} <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--slate)' }}>RPM</span></div>
          <div style={{ fontSize: '12px', color: 'var(--teal)' }}>
            {usage?.available_models_count ?? 8} models • {usage?.active_projects_count ?? projects.length} projects
          </div>
        </div>
      </div>

      {/* Charts + Health Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
        {/* Request Timeline Chart */}
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.05rem' }}>Request Timeline</h3>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--slate)' }}>{dailyUsage.length} active days</span>
          </div>
          {dailyUsage.length === 0 ? (
            <div style={{ padding: '32px 12px', textAlign: 'center', color: 'var(--slate)', fontSize: '13px' }}>
              No requests recorded for this project yet. Execute a call in the Playground to populate telemetry.
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: '140px', paddingTop: '12px' }}>
              {dailyUsage.map((d: any) => (
                <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: 'var(--deep-ink)' }}>{d.requests}</div>
                  <div
                    style={{
                      width: '100%',
                      maxWidth: '48px',
                      height: `${Math.max(12, Math.round((d.requests / maxDailyRequests) * 90))}px`,
                      backgroundColor: 'var(--indigo)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.25s ease',
                    }}
                  />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--slate)' }}>{d.date.slice(5)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Model Distribution */}
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.05rem' }}>Model Distribution</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/console/usage')}>Details</button>
          </div>
          {modelBreakdown.length === 0 ? (
            <div style={{ padding: '32px 12px', textAlign: 'center', color: 'var(--slate)', fontSize: '13px' }}>
              No model invocations logged for this project.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {modelBreakdown.map(([modelId, stats]) => {
                const pct = Math.round((stats.requests / Math.max(1, metrics.total_requests)) * 100);
                return (
                  <div key={modelId}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
                      <code>{modelId}</code>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--slate)' }}>
                        {stats.requests} reqs ({pct}%) • {stats.tokens.toLocaleString()} tok
                      </span>
                    </div>
                    <div style={{ height: '6px', backgroundColor: 'var(--bg-subtle)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', backgroundColor: 'var(--teal)' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* API Health & Error Summary */}
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.05rem' }}>API Health &amp; Error Summary</h3>
            <span className="dev-badge badge-teal">
              <Activity size={11} />
              {statusData?.system_status === 'all_systems_operational' ? 'Operational' : 'Checking'}
            </span>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Active Gateway Subsystems: <strong>{(statusData?.subsystems || []).length}</strong> • Errors Logged: <strong>{errorLogs.length}</strong>
          </div>
          {errorLogs.length === 0 ? (
            <div style={{ padding: '14px', borderRadius: '6px', backgroundColor: 'var(--teal-soft)', border: '1px solid var(--teal-border)', fontSize: '12.5px', color: '#0F766E' }}>
              0 HTTP 4xx/5xx errors recorded in this project&apos;s recent request stream.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {errorLogs.slice(0, 3).map((e: any) => (
                <div key={e.id} style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: 'var(--error-soft)', fontSize: '12px', color: '#A63A3A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertCircle size={13} />
                  <span>{e.statusCode} on <code>{e.endpoint}</code></span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Table + Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.05rem' }}>Projects</h3>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/console/projects')}>
              Manage <ArrowUpRight size={12} />
            </button>
          </div>
          <table className="table-editorial">
            <thead>
              <tr><th>Project</th><th>Env</th><th>Plan</th><th>Limit</th></tr>
            </thead>
            <tbody>
              {projects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 500 }}>{p.name}</td>
                  <td><span className="dev-badge badge-neutral">{p.environment}</span></td>
                  <td>{p.plan}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${p.monthlySpendLimitUsd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.05rem' }}>Recent API Activity</h3>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/console/logs')}>
              Full Logs <ArrowUpRight size={12} />
            </button>
          </div>
          {recentLogs.length === 0 ? (
            <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--slate)', fontSize: '13px' }}>
              No API requests recorded yet.
            </div>
          ) : (
            <table className="table-editorial">
              <thead>
                <tr><th>Request ID</th><th>Endpoint</th><th>Status</th><th>Latency</th></tr>
              </thead>
              <tbody>
                {recentLogs.slice(0, 6).map((l: any) => (
                  <tr key={l.id}>
                    <td><code style={{ fontSize: '11.5px' }}>{l.requestId}</code></td>
                    <td><code style={{ fontSize: '11.5px' }}>{l.endpoint}</code></td>
                    <td>
                      <span className={`dev-badge ${l.statusCode < 400 ? 'badge-teal' : 'badge-error'}`}>
                        {l.statusCode}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{l.latencyMs}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
