import React, { useEffect, useState } from 'react';
import { FolderGit2, Plus, ShieldCheck, DollarSign } from 'lucide-react';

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
      .catch(console.error);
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
        monthlySpendLimitUsd: parseInt(spendLimit, 10),
      }),
    });
    setShowModal(false);
    setName('');
    fetchProjects();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Tenant Isolation</span>
          <h1 style={{ fontSize: '1.8rem' }}>Project Workspaces</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={15} />
          <span>New Project</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {projects.map((p) => (
          <div key={p.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span className="dev-badge" style={{ fontSize: '10px' }}>
                  {p.environment.toUpperCase()}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-muted)' }}>
                  {p.id}
                </span>
              </div>
              <h3 style={{ marginBottom: '8px' }}>{p.name}</h3>
              <p style={{ fontSize: '13px', marginBottom: '20px' }}>{p.description || 'Primary sovereign gateway project.'}</p>
            </div>

            <div style={{
              borderTop: '1px solid var(--border-silk)',
              paddingTop: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontFamily: 'var(--font-mono)',
            }}>
              <span>Spend: <strong style={{ color: 'var(--text-primary)' }}>${p.currentSpendUsd?.toFixed(2)}</strong></span>
              <span>Limit: <strong>${p.monthlySpendLimitUsd?.toLocaleString()}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15,23,42,0.6)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '24px',
        }}>
          <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '28px' }}>
            <h3 style={{ marginBottom: '16px' }}>Create Project Workspace</h3>
            <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  PROJECT NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Real-Time Telemetry Pipeline"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  ENVIRONMENT
                </label>
                <select
                  value={env}
                  onChange={(e) => setEnv(e.target.value as any)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
                >
                  <option value="development">Development</option>
                  <option value="staging">Staging</option>
                  <option value="production">Production</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  MONTHLY HARD SPEND LIMIT ($USD)
                </label>
                <input
                  type="number"
                  value={spendLimit}
                  onChange={(e) => setSpendLimit(e.target.value)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create Workspace</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
