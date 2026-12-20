import React, { useEffect, useState } from 'react';
import { Cpu, ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';

interface ModelsPageProps {
  navigate: (route: string) => void;
  setSelectedModel: (modelId: string) => void;
}

export const ModelsPage: React.FC<ModelsPageProps> = ({ navigate, setSelectedModel }) => {
  const [models, setModels] = useState<any[]>([]);
  const [familyFilter, setFamilyFilter] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/v1/models')
      .then(r => r.json())
      .then(d => {
        setModels(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const families = ['All', ...Array.from(new Set(models.map(m => m.family)))];
  const filtered = familyFilter === 'All' ? models : models.filter(m => m.family === familyFilter);

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '72px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '10px' }}>GET /v1/models</span>
          <h1>ASTROPIC Model Registry</h1>
          <p style={{ maxWidth: '640px' }}>
            Live model metadata served directly from the ASTROPIC Gateway registry, including context windows, token pricing, and verified capability flags.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {families.map(fam => (
            <button
              key={fam}
              className={`btn btn-sm ${familyFilter === fam ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFamilyFilter(fam)}
            >
              {fam}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="card" style={{ padding: '28px', color: 'var(--slate)' }}>Loading live model registry...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
          {filtered.map((m) => (
            <div key={m.id} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="dev-badge">{m.family} • v{m.version}</span>
                <span className="dev-badge badge-teal">
                  <span className="status-dot operational" />
                  {m.status}
                </span>
              </div>

              <div>
                <h3 style={{ marginBottom: '4px' }}>{m.name}</h3>
                <code style={{ fontSize: '12px', color: 'var(--indigo)' }}>{m.id}</code>
              </div>

              <p style={{ fontSize: '13.5px', flex: 1 }}>{m.description}</p>

              <div style={{ backgroundColor: 'var(--bg-subtle)', borderRadius: '6px', padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '11.5px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div>
                  <div style={{ color: 'var(--slate)' }}>CONTEXT WINDOW</div>
                  <div style={{ fontWeight: 600, color: 'var(--deep-ink)' }}>{m.context_window.toLocaleString()} tokens</div>
                </div>
                <div>
                  <div style={{ color: 'var(--slate)' }}>MAX OUTPUT</div>
                  <div style={{ fontWeight: 600, color: 'var(--deep-ink)' }}>{m.max_output_tokens.toLocaleString()} tokens</div>
                </div>
                <div>
                  <div style={{ color: 'var(--slate)' }}>INPUT / 1M</div>
                  <div style={{ fontWeight: 600, color: 'var(--deep-ink)' }}>${m.pricing.inputPerMillionTokensUsd.toFixed(2)}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--slate)' }}>OUTPUT / 1M</div>
                  <div style={{ fontWeight: 600, color: 'var(--deep-ink)' }}>${m.pricing.outputPerMillionTokensUsd.toFixed(2)}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {m.supports_streaming && <span className="dev-badge badge-neutral">SSE Streaming</span>}
                {m.supports_tools && <span className="dev-badge badge-neutral">Tool Calling</span>}
                {m.supports_structured_output && <span className="dev-badge badge-neutral">JSON Schema</span>}
              </div>

              <div style={{ display: 'flex', gap: '8px', paddingTop: '6px', borderTop: '1px solid var(--light-border)' }}>
                <button
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setSelectedModel(m.id);
                    navigate('/playground');
                  }}
                >
                  <Terminal size={13} />
                  <span>Test in Playground</span>
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/api-reference')}>
                  <span>API Spec</span>
                  <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
