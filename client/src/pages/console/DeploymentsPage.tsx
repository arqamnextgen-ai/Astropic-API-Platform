import React from 'react';
import { Server, Activity, ShieldCheck, Cpu, HardDrive } from 'lucide-react';

export const DeploymentsPage: React.FC = () => {
  const nodes = [
    { id: 'node_ast_us_east_01', type: 'TensorRT-LLM Sovereign Node', cluster: 'Frontier Ultra Cluster', gpus: '8x H100 SXM5 80GB', load: '68%', vram: '78.2%', status: 'HEALTHY' },
    { id: 'node_ast_us_east_02', type: 'TensorRT-LLM Sovereign Node', cluster: 'Frontier Ultra Cluster', gpus: '8x H100 SXM5 80GB', load: '72%', vram: '81.4%', status: 'HEALTHY' },
    { id: 'node_ast_spec_01', type: 'Speculative Draft Accelerators', cluster: 'Reasoning Fabric', gpus: '4x L40S Tensor Core', load: '44%', vram: '52.0%', status: 'HEALTHY' },
    { id: 'node_ast_aurix_bridge', type: 'Aurix mTLS Enterprise Adapter', cluster: 'Aurix Enclave', gpus: 'Dedicated Virtual Host', load: '22%', vram: 'N/A', status: 'HEALTHY' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Compute Topology</span>
        <h1 style={{ fontSize: '1.8rem' }}>Deployment Infrastructure & Node Health</h1>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Node Identifier</th>
              <th>Runtime Type</th>
              <th>Cluster Binding</th>
              <th>Hardware Topology</th>
              <th>Compute Load</th>
              <th>VRAM Saturation</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {nodes.map(n => (
              <tr key={n.id}>
                <td><code>{n.id}</code></td>
                <td><strong>{n.type}</strong></td>
                <td>{n.cluster}</td>
                <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{n.gpus}</span></td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{n.load}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{n.vram}</td>
                <td>
                  <span className="dev-badge">
                    {n.status === 'HEALTHY' ? 'Healthy' : n.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
