import React from 'react';
import { CodeBlock } from '../components/CodeBlock';

interface SdksPageProps {
  navigate: (route: string) => void;
}

export const SdksPage: React.FC<SdksPageProps> = ({ navigate }) => {
  const pyCode = `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["ASTROPIC_API_KEY"],
    base_url="http://localhost:4000/v1",
)

res = client.chat.completions.create(
    model="astropic-frontier-reasoning-1",
    messages=[{"role": "user", "content": "Prove shard distribution invariants."}],
)
print(res.choices[0].message.content)`;

  const nodeCode = `import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.ASTROPIC_API_KEY,
  baseURL: 'http://localhost:4000/v1',
});

const embeddings = await client.embeddings.create({
  model: 'astropic-embed-dense-v2',
  input: 'ASTROPIC API Infrastructure',
});
console.log(embeddings.data[0].embedding.length); // 1536`;

  return (
    <div className="container docs-prose" style={{ paddingTop: '48px', paddingBottom: '72px', maxWidth: '900px' }}>
      <span className="dev-badge" style={{ marginBottom: '10px' }}>SDK Integrations</span>
      <h1 style={{ fontSize: '2.1rem', marginBottom: '10px' }}>Official OpenAI-Compatible SDK Usage</h1>
      <p style={{ marginBottom: '28px' }}>
        ASTROPIC Gateway implements OpenAI-compatible <code>/v1/chat/completions</code>, <code>/v1/completions</code>, <code>/v1/embeddings</code>, and <code>/v1/models</code> schemas.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <CodeBlock code={nodeCode} language="typescript" filename="node-sdk-example.ts" />
        <CodeBlock code={pyCode} language="python" filename="python-sdk-example.py" />
      </div>

      <div style={{ marginTop: '24px' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/api-reference')}>
          View Native REST Reference
        </button>
      </div>
    </div>
  );
};
