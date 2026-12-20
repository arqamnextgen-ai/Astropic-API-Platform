import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, Copy, Check, AlertCircle, Terminal, Cpu, Braces } from 'lucide-react';

interface PlaygroundPageProps {
  initialModel?: string;
}

const PRESETS = [
  {
    id: 'chat-reasoning',
    label: 'Frontier Reasoning Trace',
    endpoint: '/v1/chat/completions',
    model: 'astropic-frontier-reasoning-1',
    body: {
      model: 'astropic-frontier-reasoning-1',
      messages: [
        { role: 'system', content: 'Provide formal analytical reasoning.' },
        { role: 'user', content: 'Calculate speculative decoding speedup with draft tokens=4 and acceptance=0.82.' },
      ],
      temperature: 0.2,
      max_tokens: 1024,
      response_format: { type: 'text' },
    },
  },
  {
    id: 'chat-json',
    label: 'Structured JSON Output',
    endpoint: '/v1/chat/completions',
    model: 'astropic-frontier-1',
    body: {
      model: 'astropic-frontier-1',
      messages: [
        { role: 'user', content: 'Return JSON telemetry status for the sovereign gateway.' },
      ],
      temperature: 0.1,
      response_format: { type: 'json_object' },
    },
  },
  {
    id: 'chat-code',
    label: 'CodeForge TypeScript SDK',
    endpoint: '/v1/chat/completions',
    model: 'astropic-code-synthesizer',
    body: {
      model: 'astropic-code-synthesizer',
      messages: [
        { role: 'user', content: 'Write a resilient TypeScript client function for Astropic inference.' },
      ],
      temperature: 0.2,
    },
  },
  {
    id: 'embeddings',
    label: '1536-d Dense Embeddings',
    endpoint: '/v1/embeddings',
    model: 'astropic-embed-dense-v2',
    body: {
      model: 'astropic-embed-dense-v2',
      input: 'ASTROPIC API Platform sovereign gateway infrastructure',
    },
  },
];

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ initialModel = 'astropic-frontier-1' }) => {
  const [models, setModels] = useState<any[]>([]);
  const [endpoint, setEndpoint] = useState<string>('/v1/chat/completions');
  const [selectedModel, setSelectedModel] = useState<string>(initialModel);
  const [customBearerKey, setCustomBearerKey] = useState<string>('');
  const [jsonBody, setJsonBody] = useState<string>(
    JSON.stringify(
      {
        model: initialModel,
        messages: [
          { role: 'system', content: 'You are ASTROPIC AI, an enterprise engineering assistant.' },
          { role: 'user', content: 'Explain how SHA-256 key hashing and rate limiting protect the API gateway.' },
        ],
        temperature: 0.2,
        max_tokens: 1024,
        response_format: { type: 'text' },
      },
      null,
      2
    )
  );
  const [activeTab, setActiveTab] = useState<'body' | 'headers'>('body');
  const [responseTab, setResponseTab] = useState<'body' | 'headers'>('body');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [copiedResp, setCopiedResp] = useState(false);

  useEffect(() => {
    fetch('/v1/models')
      .then(r => r.json())
      .then(d => setModels(d.data || []))
      .catch(() => {});
  }, []);

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setEndpoint(preset.endpoint);
    setSelectedModel(preset.model);
    setJsonBody(JSON.stringify(preset.body, null, 2));
    setParseError(null);
  };

  const handleModelSwitch = (newModelId: string) => {
    setSelectedModel(newModelId);
    try {
      const parsed = JSON.parse(jsonBody);
      parsed.model = newModelId;
      setJsonBody(JSON.stringify(parsed, null, 2));
    } catch {
      // Keep raw JSON if user is mid-edit
    }
  };

  const executeRequest = async () => {
    setParseError(null);
    let parsedBody: any = {};
    try {
      parsedBody = JSON.parse(jsonBody);
    } catch (e: any) {
      setParseError(`Invalid JSON body: ${e.message}`);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/playground/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint,
          body: parsedBody,
          apiKey: customBearerKey.trim() || undefined,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setResult({
        statusCode: 500,
        latencyMs: 0,
        error: { message: err.message || 'Network failure reaching playground execution proxy.' },
      });
    } finally {
      setLoading(false);
    }
  };

  const copyResponse = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result.body || result.error, null, 2));
    setCopiedResp(true);
    setTimeout(() => setCopiedResp(false), 1600);
  };

  const statusOk = result && result.statusCode >= 200 && result.statusCode < 300;

  return (
    <div style={{ backgroundColor: '#0C1422', color: '#F8FAFC', minHeight: 'calc(100vh - 64px)', padding: '24px' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Top Dark Mode Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <Terminal size={14} style={{ color: '#12A594' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#12A594', textTransform: 'uppercase' }}>
                Secure Server-Proxied Execution Environment
              </span>
            </div>
            <h1 style={{ fontSize: '1.5rem', color: '#F8FAFC' }}>API Playground</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#94A3B8' }}>
            <span>Endpoint:</span>
            <code style={{ color: '#F8FAFC', backgroundColor: '#111827', padding: '4px 10px', borderRadius: '5px', border: '1px solid #273449' }}>
              {endpoint === '/v1/models' ? 'GET' : 'POST'} {endpoint}
            </code>
          </div>
        </div>

        {/* 3-Column Dark Console Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 260px) minmax(320px, 1.1fr) minmax(320px, 1fr)',
            gap: '16px',
            alignItems: 'stretch',
          }}
        >
          {/* LEFT: Endpoint Nav, Models, Examples */}
          <div style={{ backgroundColor: '#111827', border: '1px solid #273449', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '8px' }}>
                Endpoints
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {['/v1/chat/completions', '/v1/embeddings', '/v1/models'].map(ep => (
                  <button
                    key={ep}
                    onClick={() => setEndpoint(ep)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: '6px',
                      border: `1px solid ${endpoint === ep ? '#635BFF' : 'transparent'}`,
                      backgroundColor: endpoint === ep ? 'rgba(99, 91, 255, 0.16)' : '#0C1422',
                      color: endpoint === ep ? '#F8FAFC' : '#CBD5E1',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11.5px',
                      cursor: 'pointer',
                    }}
                  >
                    {ep}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '8px' }}>
                Registered Models ({models.length})
              </div>
              <select
                className="dark-input"
                value={selectedModel}
                onChange={(e) => handleModelSwitch(e.target.value)}
              >
                {models.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.id}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '8px' }}>
                Verified Presets
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {PRESETS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => applyPreset(p)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: '6px',
                      border: '1px solid #273449',
                      backgroundColor: '#0C1422',
                      color: '#CBD5E1',
                      fontSize: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontWeight: 500, color: '#F8FAFC' }}>{p.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', color: '#64748B' }}>{p.model}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CENTRE: Request Editor, Parameters, Headers, JSON Body, Execute */}
          <div style={{ backgroundColor: '#111827', border: '1px solid #273449', borderRadius: '8px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', backgroundColor: '#0C1422', borderBottom: '1px solid #273449', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => setActiveTab('body')}
                  className={`btn btn-sm ${activeTab === 'body' ? 'btn-primary' : 'btn-dark'}`}
                >
                  <Braces size={12} />
                  <span>JSON Body</span>
                </button>
                <button
                  onClick={() => setActiveTab('headers')}
                  className={`btn btn-sm ${activeTab === 'headers' ? 'btn-primary' : 'btn-dark'}`}
                >
                  <span>Headers</span>
                </button>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="btn btn-dark btn-sm"
                  onClick={() => applyPreset(PRESETS[0])}
                  title="Reset editor"
                >
                  <RotateCcw size={12} />
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={executeRequest}
                  disabled={loading}
                >
                  <Play size={12} />
                  <span>{loading ? 'Executing...' : 'Execute Request'}</span>
                </button>
              </div>
            </div>

            <div style={{ padding: '14px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeTab === 'body' ? (
                <>
                  <textarea
                    value={jsonBody}
                    onChange={(e) => setJsonBody(e.target.value)}
                    spellCheck={false}
                    style={{
                      flex: 1,
                      minHeight: '380px',
                      width: '100%',
                      backgroundColor: '#0C1422',
                      color: '#E2E8F0',
                      border: '1px solid #273449',
                      borderRadius: '6px',
                      padding: '14px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12.5px',
                      lineHeight: 1.55,
                      resize: 'vertical',
                      outline: 'none',
                    }}
                  />
                  {parseError && (
                    <div style={{ padding: '10px 12px', borderRadius: '6px', backgroundColor: 'rgba(199, 91, 91, 0.15)', border: '1px solid #C75B5B', color: '#FCA5A5', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                      {parseError}
                    </div>
                  )}
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#94A3B8', marginBottom: '6px' }}>
                      Optional Bearer API Key (Leave empty to execute via authenticated Console proxy)
                    </label>
                    <input
                      type="password"
                      className="dark-input"
                      placeholder="sk-astropic-..."
                      value={customBearerKey}
                      onChange={(e) => setCustomBearerKey(e.target.value)}
                    />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#94A3B8', backgroundColor: '#0C1422', border: '1px solid #273449', borderRadius: '6px', padding: '12px' }}>
                    Content-Type: application/json
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Response, Status Code, Headers, Latency, Token Usage */}
          <div style={{ backgroundColor: '#111827', border: '1px solid #273449', borderRadius: '8px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', backgroundColor: '#0C1422', borderBottom: '1px solid #273449', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  onClick={() => setResponseTab('body')}
                  className={`btn btn-sm ${responseTab === 'body' ? 'btn-dark' : 'btn-ghost'}`}
                  style={{ color: '#F8FAFC' }}
                >
                  Response
                </button>
                <button
                  onClick={() => setResponseTab('headers')}
                  className={`btn btn-sm ${responseTab === 'headers' ? 'btn-dark' : 'btn-ghost'}`}
                  style={{ color: '#CBD5E1' }}
                >
                  Headers
                </button>
              </div>

              {result && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '4px',
                      backgroundColor: statusOk ? 'rgba(18, 165, 148, 0.16)' : 'rgba(199, 91, 91, 0.18)',
                      color: statusOk ? '#12A594' : '#FCA5A5',
                      border: `1px solid ${statusOk ? '#12A594' : '#C75B5B'}`,
                    }}
                  >
                    HTTP {result.statusCode}
                  </span>
                  <span style={{ color: '#94A3B8' }}>{result.latencyMs}ms</span>
                  <button className="btn btn-dark btn-sm" onClick={copyResponse} title="Copy JSON">
                    {copiedResp ? <Check size={12} style={{ color: '#12A594' }} /> : <Copy size={12} />}
                  </button>
                </div>
              )}
            </div>

            {/* Token & Metering Telemetry Strip */}
            {result?.usage && (
              <div style={{ padding: '10px 14px', backgroundColor: '#0C1422', borderBottom: '1px solid #273449', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
                <div>
                  <div style={{ color: '#64748B' }}>PROMPT</div>
                  <div style={{ color: '#F8FAFC' }}>{result.usage.prompt_tokens}</div>
                </div>
                <div>
                  <div style={{ color: '#64748B' }}>COMPLETION</div>
                  <div style={{ color: '#F8FAFC' }}>{result.usage.completion_tokens}</div>
                </div>
                <div>
                  <div style={{ color: '#64748B' }}>TOTAL</div>
                  <div style={{ color: '#12A594' }}>{result.usage.total_tokens}</div>
                </div>
                <div>
                  <div style={{ color: '#64748B' }}>COST (USD)</div>
                  <div style={{ color: '#D9A441' }}>${Number(result.usage.estimated_cost_usd || 0).toFixed(6)}</div>
                </div>
              </div>
            )}

            <div style={{ padding: '14px', flex: 1, overflowY: 'auto' }}>
              {!result ? (
                <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)', fontSize: '12.5px', padding: '24px 0', textAlign: 'center' }}>
                  <Cpu size={24} style={{ margin: '0 auto 10px', display: 'block', color: '#635BFF' }} />
                  Click <strong>Execute Request</strong> to send a live payload to the ASTROPIC API Gateway.
                </div>
              ) : result.error ? (
                <div style={{ backgroundColor: 'rgba(199, 91, 91, 0.14)', border: '1px solid #C75B5B', borderRadius: '6px', padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#FCA5A5' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, marginBottom: '8px' }}>
                    <AlertCircle size={14} />
                    Gateway Error Response
                  </div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{JSON.stringify(result.error, null, 2)}</pre>
                </div>
              ) : responseTab === 'body' ? (
                <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.55, color: '#E2E8F0', whiteSpace: 'pre-wrap' }}>
                  {JSON.stringify(result.body, null, 2)}
                </pre>
              ) : (
                <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.65, color: '#12A594', whiteSpace: 'pre-wrap' }}>
                  {JSON.stringify(result.headers || {}, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
