import React from 'react';
import { Code2, Package, Terminal, ArrowUpRight } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

interface SdksPageProps {
  navigate: (route: string) => void;
}

export const SdksPage: React.FC<SdksPageProps> = ({ navigate }) => {
  const pyInstall = `pip install astropic-sdk`;
  const nodeInstall = `npm install @astropic/sdk`;

  const pyCode = `from astropic import AstropicClient

# Initialize sovereign client
client = AstropicClient(api_key=os.environ.get("ASTROPIC_API_KEY"))

# Execute deep reasoning completion
response = client.chat.completions.create(
    model="astropic-frontier-reasoning-1",
    messages=[
        {"role": "system", "content": "You are a formal logic prover."},
        {"role": "user", "content": "Verify invariant stability in a distributed consensus protocol."}
    ],
    temperature=0.1
)

print(response.choices[0].message.content)`;

  const tsCode = `import { Astropic } from '@astropic/sdk';

const astropic = new Astropic({
  apiKey: process.env.ASTROPIC_API_KEY,
  maxRetries: 3,
  timeoutMs: 10000,
});

async function run() {
  const completion = await astropic.chat.completions.create({
    model: 'astropic-frontier-1',
    messages: [{ role: 'user', content: 'Generate high-throughput gateway configuration.' }],
  });

  console.log(completion.choices[0].message.content);
}

run();`;

  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '960px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Official Client Libraries</span>
          <h1 style={{ marginBottom: '16px' }}>Supported SDKs & Integrations</h1>
          <p>
            Astropic provides fully typed SDKs for Python and TypeScript/JavaScript. In addition, Astropic maintains complete compatibility with existing OpenAI SDKs by setting <code>baseURL="https://api.astropic.com/v1"</code>.
          </p>
        </div>

        {/* Python SDK */}
        <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Package size={22} style={{ color: 'var(--text-secondary)' }} />
            <h3>Python SDK (<code>astropic-sdk</code>)</h3>
          </div>
          <p style={{ marginBottom: '16px' }}>
            Supports Python 3.10+, asynchronous streaming with <code>AsyncAstropicClient</code>, automatic exponential backoff retries, and native Pydantic structured output models.
          </p>
          <div style={{ marginBottom: '16px' }}>
            <CodeBlock title="Installation" singleCode={pyInstall} language="bash" />
          </div>
          <CodeBlock title="Example Python Usage" singleCode={pyCode} language="python" />
        </div>

        {/* TypeScript / Node SDK */}
        <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <Package size={22} style={{ color: 'var(--text-secondary)' }} />
            <h3>TypeScript / Node.js SDK (<code>@astropic/sdk</code>)</h3>
          </div>
          <p style={{ marginBottom: '16px' }}>
            First-class TypeScript type definitions, zero external runtime bloat, native web Fetch API streaming, and Next.js / Edge Runtime compatibility.
          </p>
          <div style={{ marginBottom: '16px' }}>
            <CodeBlock title="Installation" singleCode={nodeInstall} language="bash" />
          </div>
          <CodeBlock title="Example TypeScript Usage" singleCode={tsCode} language="typescript" />
        </div>
      </div>
    </div>
  );
};
