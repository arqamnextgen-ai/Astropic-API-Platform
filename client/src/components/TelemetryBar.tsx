import React, { useEffect, useState } from 'react';
import { Activity, ShieldCheck, Zap, Database, Terminal } from 'lucide-react';

export const TelemetryBar: React.FC = () => {
  const [latency, setLatency] = useState(18);
  const [tps, setTps] = useState(4820);

  useEffect(() => {
    const timer = setInterval(() => {
      // Natural slight fluctuation around 18ms and 4800 tps
      setLatency(16 + Math.floor(Math.random() * 5));
      setTps(4800 + Math.floor(Math.random() * 80));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="telemetry-bar">
      <div className="telemetry-inner">
        <div className="telemetry-item">
          <div className="telemetry-pulse" />
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Astropic Core Gateway</span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>All Systems Operational</span>
        </div>

        <div className="telemetry-item">
          <Zap size={13} style={{ color: 'var(--text-secondary)' }} />
          <span>Edge TTFT: <strong>{latency}ms</strong></span>
        </div>

        <div className="telemetry-item">
          <Activity size={13} style={{ color: 'var(--text-secondary)' }} />
          <span>Gateway Throughput: <strong>{tps.toLocaleString()} req/s</strong></span>
        </div>

        <div className="telemetry-item">
          <ShieldCheck size={13} style={{ color: 'var(--text-secondary)' }} />
          <span>Tenant SLA: <strong>99.994%</strong></span>
        </div>

        <div className="telemetry-item">
          <Database size={13} style={{ color: 'var(--text-secondary)' }} />
          <span>Active Frontier Clusters: <strong>8 Nodes</strong></span>
        </div>
      </div>
    </div>
  );
};
