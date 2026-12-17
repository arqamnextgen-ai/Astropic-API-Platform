import React, { useState } from 'react';
import { Search, Filter, Cpu, Zap, ShieldCheck, Terminal, ArrowUpRight, Calculator } from 'lucide-react';

interface ModelsPageProps {
  navigate: (route: string) => void;
  setSelectedModel?: (modelId: string) => void;
}

export const ModelsPage: React.FC<ModelsPageProps> = ({ navigate, setSelectedModel }) => {
  const [filterFamily, setFilterFamily] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interactive Cost Calculator State
  const [calcModelId, setCalcModelId] = useState<string>('astropic-frontier-1');
  const [calcInputTokens, setCalcInputTokens] = useState<number>(500000);
  const [calcOutputTokens, setCalcOutputTokens] = useState<number>(100000);

  const models = [
    {
      id: 'astropic-frontier-1',
      name: 'Astropic Frontier Ultra',
      family: 'Frontier',
      version: '2026.10-rev3',
      context: '2,000,000',
      outputMax: '8,192',
      inputPrice: 3.00,
      outputPrice: 15.00,
      cachedPrice: 0.75,
      modalities: ['Text', 'Vision', 'Audio', 'Document'],
      description: 'The pinnacle of sovereign intelligence. Features a 2-million token verified context window with state-of-the-art multi-document reasoning and autonomous agent tool orchestration.',
      badge: 'Flagship Frontier',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-frontier-reasoning-1',
      name: 'Astropic Frontier Reasoning',
      family: 'Frontier',
      version: '2026.10-R1',
      context: '1,000,000',
      outputMax: '16,384',
      inputPrice: 5.00,
      outputPrice: 25.00,
      cachedPrice: 1.25,
      modalities: ['Text', 'Code', 'Document'],
      description: 'Deep chain-of-thought mathematical reasoning, competitive programming, and formal verification engine with internal reflection cycles and tree-of-thought search.',
      badge: 'Deep Reasoning',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-quantum-1',
      name: 'Astropic Quantum Standard',
      family: 'Quantum',
      version: '2026.09-v4',
      context: '256,000',
      outputMax: '4,096',
      inputPrice: 0.80,
      outputPrice: 3.20,
      cachedPrice: 0.20,
      modalities: ['Text', 'Vision'],
      description: 'Balanced workhorse model engineered for enterprise production workflows, automated customer interactions, and high-frequency data pipelines.',
      badge: 'Balanced Workhorse',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-quantum-flash',
      name: 'Astropic Quantum Flash',
      family: 'Quantum',
      version: '2026.10-flash',
      context: '128,000',
      outputMax: '4,096',
      inputPrice: 0.15,
      outputPrice: 0.60,
      cachedPrice: 0.04,
      modalities: ['Text', 'Code'],
      description: 'Ultra-low latency micro-runtime delivering sub-100ms time-to-first-token responses. Ideal for real-time interactive user interfaces and bulk processing.',
      badge: 'Low-Latency Flash',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-multimodal-studio',
      name: 'Astropic Omnimodal 1.2',
      family: 'Omnimodal',
      version: '2026.08',
      context: '512,000',
      outputMax: '4,096',
      inputPrice: 2.50,
      outputPrice: 10.00,
      cachedPrice: 0.62,
      modalities: ['Text', 'Vision', 'Audio', 'Video'],
      description: 'Native multimodal intelligence engine processing high-resolution imagery, raw audio waveforms, and spatiotemporal video sequences with unified cross-attention.',
      badge: 'Omnimodal Vision/Audio',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-embed-dense-v2',
      name: 'Astropic Dense Embeddings',
      family: 'Embedding',
      version: '2026.06-v2',
      context: '8,192',
      outputMax: '1,536 dim',
      inputPrice: 0.05,
      outputPrice: 0.00,
      cachedPrice: 0.01,
      modalities: ['Text'],
      description: '1,536-dimensional semantic representation model with leading multilingual retrieval and cross-encoder re-ranking capabilities for vector databases.',
      badge: 'Vector Embeddings',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-code-synthesizer',
      name: 'Astropic CodeForge Pro',
      family: 'Code',
      version: '2026.09',
      context: '128,000',
      outputMax: '8,192',
      inputPrice: 0.75,
      outputPrice: 3.00,
      cachedPrice: 0.18,
      modalities: ['Text', 'Code'],
      description: 'Dedicated software engineering engine with verified syntax trees, multi-file refactoring, test synthesis, and git conflict resolution.',
      badge: 'Code Synthesis',
      badgeType: 'neutral',
    },
    {
      id: 'astropic-aurix-enterprise-v1',
      name: 'Aurix Enterprise Orchestrator',
      family: 'Aurix',
      version: '2026.10-enterprise',
      context: '256,000',
      outputMax: '8,192',
      inputPrice: 4.00,
      outputPrice: 16.00,
      cachedPrice: 1.00,
      modalities: ['Text', 'Structured Data'],
      description: 'Sovereign multi-agent enterprise orchestrator bridging Astropic gateway with corporate knowledge bases, SAP ERPs, and air-gapped enclaves.',
      badge: 'Enterprise Sovereign',
      badgeType: 'neutral',
    },
  ];

  const filtered = models.filter((m) => {
    const matchFamily = filterFamily === 'all' || m.family.toLowerCase() === filterFamily.toLowerCase();
    const matchSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFamily && matchSearch;
  });

  const selectedCalcModel = models.find(m => m.id === calcModelId) || models[0];
  const calculatedCost = (
    (calcInputTokens * selectedCalcModel.inputPrice / 1_000_000) +
    (calcOutputTokens * selectedCalcModel.outputPrice / 1_000_000)
  ).toFixed(4);

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ maxWidth: '780px', marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Official Model Registry</span>
          <h1 style={{ marginBottom: '16px' }}>Foundation Models & Runtimes</h1>
          <p>
            Explore the Astropic foundation model catalog. Every model entry is backed by verified context limits, real provider runtimes, and transparent token pricing per million tokens.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          padding: '16px',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-silk)',
          borderRadius: '10px',
          marginBottom: '32px',
        }}>
          {/* Family Tabs */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['all', 'Frontier', 'Quantum', 'Omnimodal', 'Code', 'Embedding', 'Aurix'].map((fam) => (
              <button
                key={fam}
                onClick={() => setFilterFamily(fam)}
                style={{
                  background: filterFamily === fam ? 'var(--text-primary)' : 'transparent',
                  color: filterFamily === fam ? '#ffffff' : 'var(--text-secondary)',
                  border: '1px solid ' + (filterFamily === fam ? 'var(--text-primary)' : 'var(--border-silk)'),
                  padding: '6px 14px',
                  borderRadius: '6px',
                  fontSize: '12.5px',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  fontWeight: 500,
                  transition: 'all 0.15s ease',
                }}
              >
                {fam === 'all' ? 'All Models' : fam}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'var(--bg-canvas)',
            border: '1px solid var(--border-medium)',
            borderRadius: '6px',
            padding: '6px 12px',
            width: '260px',
          }}>
            <Search size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search model registry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: '13px',
                width: '100%',
                fontFamily: 'var(--font-body)',
              }}
            />
          </div>
        </div>

        {/* Model Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '24px',
          marginBottom: '64px',
        }}>
          {filtered.map((m) => (
            <div key={m.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span className={m.badgeType === 'crimson' ? 'crimson-badge' : 'dev-badge'}>
                    {m.badge}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                    v{m.version}
                  </span>
                </div>

                <h3 style={{ marginBottom: '6px' }}>{m.name}</h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                  {m.id}
                </div>

                <p style={{ fontSize: '13px', marginBottom: '20px', lineHeight: '1.6' }}>
                  {m.description}
                </p>

                {/* Specs Box */}
                <div style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderRadius: '6px',
                  padding: '12px 14px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  fontSize: '12px',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '20px',
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Context Window:</span>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.context} tokens</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Max Output:</span>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.outputMax} tokens</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Input Modalities:</span>
                    <div style={{ color: 'var(--text-primary)' }}>{m.modalities.join(', ')}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Pricing / 1M:</span>
                    <div style={{ color: 'var(--accent-crimson)', fontWeight: 600 }}>
                      ${m.inputPrice.toFixed(2)} in / ${m.outputPrice.toFixed(2)} out
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px', borderTop: '1px solid var(--border-silk)', paddingTop: '16px' }}>
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    if (setSelectedModel) setSelectedModel(m.id);
                    navigate('/playground');
                  }}
                >
                  <Terminal size={13} />
                  <span>Test in Playground</span>
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => navigate('/docs/api-reference')}
                  title="View API Docs"
                >
                  <span>API Docs</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Pricing Estimator */}
        <div className="card card-luxury" style={{ padding: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <Calculator size={22} style={{ color: 'var(--accent-crimson)' }} />
            <h2 style={{ fontSize: '1.6rem' }}>Interactive Token Cost Estimator</h2>
          </div>
          <p style={{ marginBottom: '28px' }}>
            Calculate expected token expenses based on verified Astropic Gateway pricing rules. No hidden fees or fabricated token counts.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            alignItems: 'center',
          }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '8px', color: 'var(--text-muted)' }}>
                SELECT TARGET MODEL
              </label>
              <select
                value={calcModelId}
                onChange={(e) => setCalcModelId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-surface)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13.5px',
                  color: 'var(--text-primary)',
                  outline: 'none',
                }}
              >
                {models.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} (${m.inputPrice.toFixed(2)} / ${m.outputPrice.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '8px', color: 'var(--text-muted)' }}>
                MONTHLY INPUT TOKENS: {calcInputTokens.toLocaleString()}
              </label>
              <input
                type="range"
                min="10000"
                max="10000000"
                step="50000"
                value={calcInputTokens}
                onChange={(e) => setCalcInputTokens(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: 'var(--accent-crimson)' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '8px', color: 'var(--text-muted)' }}>
                MONTHLY OUTPUT TOKENS: {calcOutputTokens.toLocaleString()}
              </label>
              <input
                type="range"
                min="5000"
                max="2000000"
                step="25000"
                value={calcOutputTokens}
                onChange={(e) => setCalcOutputTokens(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: 'var(--accent-azure)' }}
              />
            </div>

            <div style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              borderRadius: '8px',
              padding: '16px 20px',
              textAlign: 'center',
            }}>
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Estimated Cost
              </span>
              <div style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginTop: '4px',
              }}>
                ${calculatedCost}
                <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', fontWeight: 400, color: 'var(--text-muted)' }}> / mo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
