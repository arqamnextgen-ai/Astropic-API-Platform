import React from 'react';
import { CodeBlock } from '../components/CodeBlock';

interface QuickstartPageProps {
  navigate: (route: string) => void;
}

export const QuickstartPage: React.FC<QuickstartPageProps> = ({ navigate }) => {
  const curlCmd = `export ASTROPIC_API_KEY="sk-astropic-<your-generated-key>"

curl -X POST http://localhost:4000/v1/chat/completions \\
  -H "Authorization: Bearer $ASTROPIC_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "astropic-frontier-1",
    "messages": [{"role": "user", "content": "Verify Astropic gateway connectivity."}]
  }'`;

  const tsCmd = `import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.ASTROPIC_API_KEY,
  baseURL: 'http://localhost:4000/v1',
});

const result = await client.chat.completions.create({
  model: 'astropic-quantum-flash',
  messages: [{ role: 'user', content: 'Hello from TypeScript.' }],
});
console.log(result.choices[0].message.content);`;

  return (
    <div className="container docs-prose" style={{ paddingTop: '48px', paddingBottom: '72px', maxWidth: '880px' }}>
      <span className="dev-badge" style={{ marginBottom: '10px' }}>Quickstart Guide</span>
      <h1 style={{ fontSize: '2.1rem', marginBottom: '10px' }}>Make Your First API Request</h1>
      <p style={{ marginBottom: '28px' }}>
        Generate a project-scoped API key in the Developer Console, export it in your environment, and send an authenticated request to <code>/v1/chat/completions</code>.
      </p>

      <div className="card" style={{ padding: '22px', marginBottom: '24px' }}>
        <h3 style={{ marginBottom: '8px' }}>Step 1 — Generate an API Key</h3>
        <p style={{ fontSize: '14px', marginBottom: '12px' }}>
          Open API Key Management to issue a scoped secret. Plaintext secrets are displayed only once at creation.
        </p>
        <button className="btn btn-primary btn-sm" onClick={() => navigate('/console/api-keys')}>
          Create API Key in Console
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <CodeBlock code={curlCmd} language="bash" filename="Step 2 — cURL" />
        <CodeBlock code={tsCmd} language="typescript" filename="Step 3 — OpenAI TypeScript SDK" />
      </div>
    </div>
  );
};
