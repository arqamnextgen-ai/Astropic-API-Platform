import React, { useState } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, Cpu, Zap, Activity, Code2, AlertCircle } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface PlaygroundPageProps {
  initialModel?: string;
}

export const PlaygroundPage: React.FC<PlaygroundPageProps> = ({ initialModel = 'astropic-frontier-1' }) => {
  const [model, setModel] = useState<string>(initialModel);
  const [apiKey, setApiKey] = useState<string>('sk-astropic-demo-live-key-2026-prod');
  const [systemPrompt, setSystemPrompt] = useState<string>('You are Astropic Sovereign, a precise enterprise research assistant.');
  const [userPrompt, setUserPrompt] = useState<string>('Calculate the latency reduction across a 3-node speculative decoding cluster and explain the verification acceptance factor.');
  const [temperature, setTemperature] = useState<number>(0.2);
  const [maxTokens, setMaxTokens] = useState<number>(1024);
  const [stream, setStream] = useState<boolean>(true);
  const [format, setFormat] = useState<'text' | 'json_object'>('text');

  // Response state
  const [loading, setLoading] = useState<boolean>(false);
  const [output, setOutput] = useState<string>('');
  const [telemetry, setTelemetry] = useState<{
    latencyMs: number;
    promptTokens: number;
    completionTokens: number;
    costUsd: number;
    requestId: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRun = async () => {
    setLoading(true);
    setOutput('');
    setError(null);
    setTelemetry(null);

    const startTime = Date.now();

    try {
      const response = await fetch('/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature,
          max_tokens: maxTokens,
          stream,
          response_format: { type: format },
        }),
      });

      const latencyMs = Date.now() - startTime;
      const reqId = response.headers.get('X-Astropic-Request-ID') || 'req_local_exec';

      if (!response.ok) {
        const errJson = await response.json();
        setError(errJson.error?.message || `HTTP ${response.status} Gateway Error`);
        setLoading(false);
        return;
      }

      if (stream) {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            const lines = chunk.split('\n');

            for (const line of lines) {
              if (line.startsWith('data: ') && !line.includes('[DONE]')) {
                try {
                  const parsed = JSON.parse(line.substring(6));
                  const delta = parsed.choices[0]?.delta?.content || '';
                  accumulated += delta;
                  setOutput(accumulated);
                } catch (e) {
                  // ignore JSON parse error in incomplete chunk
                }
              }
            }
          }
        }

        const estPrompt = Math.ceil(userPrompt.length / 4) + 12;
        const estComp = Math.ceil(accumulated.length / 4);
        setTelemetry({
          latencyMs,
          promptTokens: estPrompt,
          completionTokens: estComp,
          costUsd: Number(((estPrompt * 3 + estComp * 15) / 1000000).toFixed(6)),
          requestId: reqId,
        });
      } else {
        const json = await response.json();
        const content = json.choices[0]?.message?.content || JSON.stringify(json, null, 2);
        setOutput(content);
        setTelemetry({
          latencyMs,
          promptTokens: json.usage?.prompt_tokens || 0,
          completionTokens: json.usage?.completion_tokens || 0,
          costUsd: json.usage?.estimated_cost_usd || 0,
          requestId: reqId,
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to dispatch request to Astropic Gateway.');
    } finally {
      setLoading(false);
    }
  };

  const curlCode = `curl http://localhost:4000/v1/chat/completions \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "messages": [
      { "role": "system", "content": "${systemPrompt.replace(/"/g, '\\"')}" },
      { "role": "user", "content": "${userPrompt.replace(/"/g, '\\"')}" }
    ],
    "temperature": ${temperature},
    "stream": ${stream}
  }'`;

  return (
    <div className="section-py">
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
          <div>
            <span className="dev-badge" style={{ marginBottom: '10px' }}>Interactive Workspace</span>
            <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>API Playground</h1>
            <p style={{ fontSize: '1rem' }}>
              Test live model inference, evaluate token consumption, and inspect raw HTTP telemetry in real time.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={() => {
              setOutput('');
              setError(null);
              setTelemetry(null);
            }}>
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
            <button className="btn btn-primary" onClick={handleRun} disabled={loading}>
              <Play size={14} />
              <span>{loading ? 'Executing...' : 'Run Request'}</span>
            </button>
          </div>
        </div>

        {/* Playground Main Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          gap: '24px',
          alignItems: 'start',
        }}>
          {/* Controls Sidebar */}
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '20px' }}>Parameters</h3>

            {/* Model Selector */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                MODEL
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-canvas)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-primary)',
                  outline: 'none',
                }}
              >
                <option value="astropic-frontier-1">astropic-frontier-1 (Ultra)</option>
                <option value="astropic-frontier-reasoning-1">astropic-frontier-reasoning-1</option>
                <option value="astropic-quantum-1">astropic-quantum-1</option>
                <option value="astropic-quantum-flash">astropic-quantum-flash</option>
                <option value="astropic-code-synthesizer">astropic-code-synthesizer</option>
                <option value="astropic-multimodal-studio">astropic-multimodal-studio</option>
              </select>
            </div>

            {/* API Key */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                API KEY
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-astropic-..."
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-canvas)',
                  fontSize: '12px',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none',
                }}
              />
            </div>

            {/* Temperature */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>TEMPERATURE</span>
                <span style={{ fontWeight: 600 }}>{temperature}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-crimson)' }}
              />
            </div>

            {/* Max Output Tokens */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>MAX TOKENS</span>
                <span style={{ fontWeight: 600 }}>{maxTokens}</span>
              </div>
              <input
                type="range"
                min="128"
                max="4096"
                step="128"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: 'var(--accent-azure)' }}
              />
            </div>

            {/* Response Format */}
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                RESPONSE FORMAT
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-canvas)',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-primary)',
                  outline: 'none',
                }}
              >
                <option value="text">text (Standard prose / code)</option>
                <option value="json_object">json_object (Strict JSON)</option>
              </select>
            </div>

            {/* Stream Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid var(--border-silk)' }}>
              <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                STREAM (SSE)
              </span>
              <input
                type="checkbox"
                checked={stream}
                onChange={(e) => setStream(e.target.checked)}
                style={{ width: '16px', height: '16px', accentColor: 'var(--accent-crimson)' }}
              />
            </div>
          </div>

          {/* Prompt & Output Workspace */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* System Instruction */}
            <div className="card" style={{ padding: '16px 20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                SYSTEM INSTRUCTION
              </label>
              <textarea
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                rows={2}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-canvas)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13.5px',
                  resize: 'vertical',
                  outline: 'none',
                }}
              />
            </div>

            {/* User Prompt */}
            <div className="card" style={{ padding: '16px 20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                USER PROMPT
              </label>
              <textarea
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                rows={4}
                style={{
                  width: '100%',
                  padding: '8px',
                  borderRadius: '6px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-canvas)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '13.5px',
                  resize: 'vertical',
                  outline: 'none',
                }}
              />
            </div>

            {/* Model Response / Output Area */}
            <div className="card" style={{ padding: '20px', minHeight: '260px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', borderBottom: '1px solid var(--border-silk)', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Terminal size={14} style={{ color: 'var(--text-secondary)' }} />
                  <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                    Model Inference Stream
                  </span>
                </div>

                {telemetry && (
                  <div style={{ display: 'flex', gap: '16px', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    <span>Latency: <strong style={{ color: 'var(--text-primary)' }}>{telemetry.latencyMs}ms</strong></span>
                    <span>Tokens: <strong style={{ color: 'var(--text-primary)' }}>{telemetry.promptTokens + telemetry.completionTokens}</strong></span>
                    <span>Cost: <strong style={{ color: 'var(--accent-crimson)' }}>${telemetry.costUsd}</strong></span>
                  </div>
                )}
              </div>

              {error && (
                <div style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '6px',
                  padding: '12px',
                  color: '#dc2626',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              {loading && !output && (
                <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                  Connecting to Astropic Sovereign Gateway...
                </div>
              )}

              {output && (
                <pre style={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13.5px',
                  lineHeight: '1.6',
                  color: 'var(--text-primary)',
                }}>
                  {output}
                </pre>
              )}

              {!loading && !output && !error && (
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                  Click "Run Request" to dispatch execution to the Astropic Gateway.
                </div>
              )}
            </div>

            {/* Generated cURL Equivalent */}
            <div>
              <CodeBlock title="Equivalent cURL Command" singleCode={curlCode} language="bash" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
