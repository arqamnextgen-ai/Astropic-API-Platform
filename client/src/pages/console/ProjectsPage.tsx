import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [spendLimit, setSpendLimit] = useState('1000');
  const [env, setEnv] = useState<'development' | 'staging' | 'production'>('development');

  const fetchProjects = () => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(d => setProjects(d.projects || []))
      .catch(() => {});
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        description: desc,
        environment: env,
        monthlySpendLimitUsd: parseInt(spendLimit, 10) || 500,
      }),
    });
    setShowModal(false);
    setName('');
    setDesc('');
    fetchProjects();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '6px' }}>Tenant Isolation</span>
          <h1 style={{ fontSize: '1.75rem' }}>Project Workspaces</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={15} />
          <span>New Project</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '18px' }}>
        {projects.map(p => (
          <div key={p.id} className="card" style={{ padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className={`dev-badge ${p.environment === 'production' ? 'badge-teal' : p.environment === 'staging' ? 'badge-amber' : 'badge-neutral'}`}>
                  {p.environment}
                </span>
                <code style={{ fontSize: '11px', color: 'var(--slate)' }}>{p.id}</code>
              </div>
              <h3 style={{ marginBottom: '6px' }}>{p.name}</h3>
              <p style={{ fontSize: '13.5px' }}>{p.description || 'Isolated gateway project workspace.'}</p>
            </div>
            <div style={{ borderTop: '1px solid var(--light-border)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
              <span>Plan: <strong>{p.plan}</strong></span>
              <span>Spend: <strong>${(p.currentSpendUsd ?? 0).toFixed(4)}</strong> / ${p.monthlySpendLimitUsd}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <form onSubmit={handleCreate} className="card" style={{ width: '100%', maxWidth: '460px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3>Create Project</h3>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Project Name</label>
              <input className="input" required value={name} onChange={e => setName(e.target.value)} placeholder="Core Inference Pipeline" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Description</label>
              <input className="input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Workload summary" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Environment</label>
                <select className="select" value={env} onChange={e => setEnv(e.target.value as any)}>
                  <option value="development">development</option>
                  <option value="staging">staging</option>
                  <option value="production">production</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Spend Limit (USD)</label>
                <input className="input" type="number" value={spendLimit} onChange={e => setSpendLimit(e.target.value)} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">Create Project</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
