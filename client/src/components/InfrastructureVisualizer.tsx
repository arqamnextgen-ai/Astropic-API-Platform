import React, { useEffect, useState } from 'react';
import { Play, Shield, Cpu, Server, Globe, ArrowRight, CheckCircle2, Layers } from 'lucide-react';

interface VisualizerProps {
  compact?: boolean;
}

const LIFECYCLE_STAGES = [
  { id: 'developer', label: 'Developer Client', detail: 'HTTPS POST /v1/chat/completions', icon: Layers },
  { id: 'gateway', label: 'API Gateway', detail: 'Request ID & CORS / TLS ingress', icon: Globe },
  { id: 'auth', label: 'Authentication', detail: 'SHA-256 digest, scope & RPM check', icon: Shield },
  { id: 'routing', label: 'Model Routing', detail: 'Registry lookup & spend guardrail', icon: Server },
  { id: 'execution', label: 'Model Execution', detail: 'Inference & token calculation', icon: Cpu },
  { id: 'response', label: 'Response & Ledger', detail: 'Telemetry headers & JSON/SSE', icon: CheckCircle2 },
];

export const InfrastructureVisualizer: React.FC<VisualizerProps> = ({ compact = false }) => {
  const [statusData, setStatusData] = useState<any>(null);
  const [models, setModels] = useState<any[]>([]);
  const [usageData, setUsageData] = useState<any>(null);
  const [activeStage, setActiveStage] = useState<number>(-1);
  const [execResult, setExecResult] = useState<any>(null);
  const [running, setRunning] = useState(false);

  const loadLiveTopology = () => {
    fetch('/api/status').then(r => r.json()).then(setStatusData).catch(() => {});
    fetch('/v1/models').then(r => r.json()).then(d => setModels(d.data || [])).catch(() => {});
    fetch('/api/usage/summary').then(r => r.json()).then(setUsageData).catch(() => {});
  };

  useEffect(() => {
    loadLiveTopology();
  }, []);

  const triggerLiveTrace = async () => {
    if (running) return;
    setRunning(true);
    setExecResult(null);

    for (let i = 0; i < 4; i++) {
      setActiveStage(i);
      await new Promise(r => setTimeout(r, 180));
    }

    setActiveStage(4);
    try {
      const res = await fetch('/api/playground/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: '/v1/chat/completions',
          body: {
            model: 'astropic-quantum-flash',
            messages: [{ role: 'user', content: 'Verify gateway routing trace and return JSON status.' }],
            response_format: { type: 'json_object' },
          },
        }),
      });
      const json = await res.json();
      setActiveStage(5);
      setExecResult(json);
      loadLiveTopology();
    } catch {
      setActiveStage(-1);
    } finally {
      setRunning(false);
    }
  };

  const regions = statusData?.regions || [];
  const subsystems = statusData?.subsystems || [];

  return (
    <div className="dark-panel" style={{ padding: compact ? '24px' : '32px', position: 'relative', overflow: 'hidden' }}>
      {/* Isometric 3D Perspective Grid Backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 18% 12%, rgba(99, 91, 255, 0.16), transparent 45%), radial-gradient(circle at 85% 80%, rgba(18, 165, 148, 0.12), transparent 40%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="status-dot operational" />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#12A594', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {statusData ? `${statusData.system_status.replace(/_/g, ' ')} • ${statusData.active_models_count} Models` : 'Connecting to Gateway Telemetry...'}
              </span>
            </div>
            <h3 style={{ fontSize: '1.35rem', color: '#F8FAFC' }}>
              Global API Infrastructure &amp; Request Lifecycle
            </h3>
          </div>

          <button
            className="btn btn-primary btn-sm"
            onClick={triggerLiveTrace}
            disabled={running}
          >
            <Play size={13} />
            <span>{running ? 'Tracing Live Request...' : 'Execute Live Lifecycle Trace'}</span>
          </button>
        </div>

        {/* Interactive 6-Stage Request Lifecycle */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '10px',
            marginBottom: '24px',
          }}
        >
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isCurrent = activeStage === idx;
            const isCompleted = activeStage > idx || (execResult && activeStage === 5);

            return (
              <div
                key={stage.id}
                className={isCurrent ? 'active-stage-pulse' : ''}
                style={{
                  backgroundColor: isCurrent
                    ? 'rgba(99, 91, 255, 0.18)'
                    : isCompleted
                      ? 'rgba(18, 165, 148, 0.10)'
                      : '#111827',
                  border: `1px solid ${isCurrent ? '#635BFF' : isCompleted ? '#12A594' : '#273449'}`,
                  borderRadius: '8px',
                  padding: '12px',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#64748B' }}>
                    0{idx + 1}
                  </span>
                  <Icon size={14} style={{ color: isCurrent ? '#635BFF' : isCompleted ? '#12A594' : '#94A3B8' }} />
                </div>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#F8FAFC', marginBottom: '3px' }}>
                  {stage.label}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8', lineHeight: 1.4 }}>
                  {stage.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Trace Output Banner */}
        {execResult && (
          <div
            className="animate-fade-in"
            style={{
              backgroundColor: '#111827',
              border: '1px solid rgba(18, 165, 148, 0.45)',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
            }}
          >
            <span style={{ color: '#12A594' }}>
              HTTP {execResult.statusCode} • Request ID: {execResult.requestId}
            </span>
            <span style={{ color: '#CBD5E1' }}>
              Model: {execResult.headers?.['x-astropic-model'] || 'astropic-quantum-flash'} • Latency: {execResult.latencyMs}ms • Tokens: {execResult.usage?.total_tokens ?? 0}
            </span>
          </div>
        )}

        {/* 3D Isometric Infrastructure Plane + Live Metadata Grid */}
        {!compact && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            {/* 3D Topology Card */}
            <div
              style={{
                backgroundColor: '#111827',
                border: '1px solid #273449',
                borderRadius: '8px',
                padding: '18px',
                perspective: '900px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#94A3B8', marginBottom: '12px', textTransform: 'uppercase' }}>
                Gateway Regions &amp; Edge PoPs
              </div>
              <div
                style={{
                  transform: 'rotateX(12deg) rotateY(-4deg)',
                  transformStyle: 'preserve-3d',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                {regions.map((r: any) => (
                  <div
                    key={r.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '9px 12px',
                      backgroundColor: '#0C1422',
                      border: '1px solid #273449',
                      borderRadius: '6px',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#F8FAFC' }}>{r.id}</div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{r.name}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#12A594' }}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Model Endpoints */}
            <div
              style={{
                backgroundColor: '#111827',
                border: '1px solid #273449',
                borderRadius: '8px',
                padding: '18px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#94A3B8', marginBottom: '12px', textTransform: 'uppercase' }}>
                Registered Model Endpoints ({models.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', maxHeight: '180px', overflowY: 'auto' }}>
                {models.slice(0, 5).map((m: any) => (
                  <div
                    key={m.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '7px 10px',
                      backgroundColor: '#0C1422',
                      border: '1px solid #273449',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', color: '#E2E8F0' }}>{m.id}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#12A594' }}>
                      {(m.context_window / 1000).toLocaleString()}k ctx
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Metered Usage Distribution */}
            <div
              style={{
                backgroundColor: '#111827',
                border: '1px solid #273449',
                borderRadius: '8px',
                padding: '18px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#94A3B8', marginBottom: '12px', textTransform: 'uppercase' }}>
                Verified Usage &amp; Gateway Health
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '12px' }}>
                <div style={{ backgroundColor: '#0C1422', border: '1px solid #273449', borderRadius: '6px', padding: '10px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#64748B' }}>REQUESTS LOGGED</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: '#F8FAFC', fontWeight: 600 }}>
                    {usageData?.metrics?.total_requests ?? 0}
                  </div>
                </div>
                <div style={{ backgroundColor: '#0C1422', border: '1px solid #273449', borderRadius: '6px', padding: '10px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#64748B' }}>AVG LATENCY</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', color: '#12A594', fontWeight: 600 }}>
                    {usageData?.metrics?.avg_latency_ms ?? 0}ms
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                {subsystems.slice(0, 3).map((s: any) => (
                  <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: '#94A3B8' }}>
                    <span>{s.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: '#12A594' }}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
