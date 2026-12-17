import React from 'react';
import { Cpu, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

export const ConsoleModelsPage: React.FC = () => {
  const models = [
    { id: 'astropic-frontier-1', name: 'Astropic Frontier Ultra', family: 'Frontier', access: 'ENABLED', quotaRpm: 2500, runtime: 'Sovereign TensorRT Cluster' },
    { id: 'astropic-frontier-reasoning-1', name: 'Frontier Reasoning 1', family: 'Frontier', access: 'ENABLED', quotaRpm: 800, runtime: 'Speculative Cluster' },
    { id: 'astropic-quantum-1', name: 'Quantum Standard', family: 'Quantum', access: 'ENABLED', quotaRpm: 2500, runtime: 'Edge Engine' },
    { id: 'astropic-quantum-flash', name: 'Quantum Flash', family: 'Quantum', access: 'ENABLED', quotaRpm: 2500, runtime: 'Flash Micro-Runtime' },
    { id: 'astropic-multimodal-studio', name: 'Omnimodal 1.2', family: 'Omnimodal', access: 'ENABLED', quotaRpm: 1200, runtime: 'Vision-Audio Fabric' },
    { id: 'astropic-embed-dense-v2', name: 'Dense Embeddings', family: 'Embedding', access: 'ENABLED', quotaRpm: 5000, runtime: 'Vector Accelerator' },
    { id: 'astropic-code-synthesizer', name: 'CodeForge Pro', family: 'Code', access: 'ENABLED', quotaRpm: 2500, runtime: 'Code Engine' },
    { id: 'astropic-aurix-enterprise-v1', name: 'Aurix Enterprise Orchestrator', family: 'Aurix', access: 'ENABLED', quotaRpm: 1000, runtime: 'Aurix mTLS Bridge' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Project Access Policies</span>
        <h1 style={{ fontSize: '1.8rem' }}>Model Access & Quotas</h1>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Model Name</th>
              <th>Identifier</th>
              <th>Status</th>
              <th>Project Rate Limit</th>
              <th>Dedicated Runtime</th>
            </tr>
          </thead>
          <tbody>
            {models.map(m => (
              <tr key={m.id}>
                <td><strong>{m.name}</strong></td>
                <td><code>{m.id}</code></td>
                <td>
                  <span className="dev-badge">
                    {m.access === 'ENABLED' ? 'Enabled' : m.access}
                  </span>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{m.quotaRpm} RPM</td>
                <td style={{ color: 'var(--text-secondary)' }}>{m.runtime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
