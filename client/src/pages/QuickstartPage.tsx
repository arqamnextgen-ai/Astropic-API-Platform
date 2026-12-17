import React from 'react';
import { ArrowUpRight, CheckCircle2, Terminal, Key } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface QuickstartPageProps {
  navigate: (route: string) => void;
}

export const QuickstartPage: React.FC<QuickstartPageProps> = ({ navigate }) => {
  const curlExample = `curl http://localhost:4000/v1/chat/completions \\
  -H "Authorization: Bearer sk-astropic-demo-live-key-2026-prod" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "astropic-frontier-1",
    "messages": [
      { "role": "system", "content": "You are Astropic Sovereign." },
      { "role": "user", "content": "Hello Astropic! Summarize your architectural advantages." }
    ],
    "temperature": 0.2
  }'`;

  const pythonExample = `import os
from openai import OpenAI

# Astropic is 100% drop-in compatible with standard OpenAI SDKs
client = OpenAI(
    base_url="http://localhost:4000/v1",
    api_key=os.environ.get("ASTROPIC_API_KEY", "sk-astropic-demo-live-key-2026-prod")
)

response = client.chat.completions.create(
    model="astropic-frontier-1",
    messages=[
        {"role": "user", "content": "Explain speculative decoding latency reduction."}
    ]
)

print(response.choices[0].message.content)`;

  const tsExample = `import OpenAI from 'openai';

const astropic = new OpenAI({
  baseURL: 'http://localhost:4000/v1',
  apiKey: process.env.ASTROPIC_API_KEY || 'sk-astropic-demo-live-key-2026-prod',
});

async function main() {
  const stream = await astropic.chat.completions.create({
    model: 'astropic-quantum-flash',
    messages: [{ role: 'user', content: 'Stream real-time insights.' }],
    stream: true,
  });

  for await (const chunk of stream) {
    process.stdout.write(chunk.choices[0]?.delta?.content || '');
  }
}

main();`;

  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '920px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Getting Started</span>
          <h1 style={{ marginBottom: '16px' }}>5-Minute Developer Quickstart</h1>
          <p>
            Authenticate and execute your first Astropic inference request using standard cURL, Python, or TypeScript in less than five minutes.
          </p>
        </div>

        {/* Step 1 */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--text-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontSize: '13px',
              fontFamily: 'var(--font-body)',
            }}>
              1
            </span>
            <h3>Acquire your Sovereign API Key</h3>
          </div>
          <p style={{ marginBottom: '16px' }}>
            Generate a secure API key in your developer console. Astropic keys begin with <code>sk-astropic-</code> and are cryptographically hashed using SHA-256 upon generation.
          </p>
          <div style={{
            backgroundColor: 'var(--bg-subtle)',
            padding: '16px 20px',
            borderRadius: '8px',
            border: '1px solid var(--border-silk)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
              Default Local Demo Key: <code>sk-astropic-demo-live-key-2026-prod</code>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/console/api-keys')}>
              <Key size={13} />
              <span>Manage API Keys</span>
            </button>
          </div>
        </div>

        {/* Step 2 */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--text-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontSize: '13px',
              fontFamily: 'var(--font-body)',
            }}>
              2
            </span>
            <h3>Execute Your First Request</h3>
          </div>
          <p style={{ marginBottom: '20px' }}>
            Select your language or tool below to dispatch an authenticated transaction to the Astropic Gateway:
          </p>
          <CodeBlock
            title="Chat Completion Ingress"
            tabs={[
              { label: 'cURL', language: 'bash', code: curlExample },
              { label: 'Python (OpenAI SDK)', language: 'python', code: pythonExample },
              { label: 'TypeScript / Node', language: 'typescript', code: tsExample },
            ]}
          />
        </div>

        {/* Step 3 */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'var(--text-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 600,
              fontSize: '13px',
              fontFamily: 'var(--font-body)',
            }}>
              3
            </span>
            <h3>Inspect Response & Telemetry</h3>
          </div>
          <p style={{ marginBottom: '16px' }}>
            Every response returns full token usage, estimated cost, and diagnostic processing latency:
          </p>
          <CodeBlock
            title="Sample Egress Payload"
            singleCode={`{
  "id": "chatcmpl_ast_8f293b14e912",
  "object": "chat.completion",
  "created": 1773587480,
  "model": "astropic-frontier-1",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "Astropic Sovereign foundation models provide deterministic isolation..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 168,
    "total_tokens": 210,
    "estimated_cost_usd": 0.002646
  }
}`}
            language="json"
          />
        </div>

        {/* Next Steps */}
        <div className="card" style={{ padding: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h4 style={{ marginBottom: '4px' }}>Ready for Interactive Experimentation?</h4>
            <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>Launch our browser playground to tune temperature, test tools, and benchmark models.</div>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/playground')}>
            <span>Open Playground</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
