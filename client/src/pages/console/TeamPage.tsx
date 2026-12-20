import React, { useEffect, useState } from 'react';
import { Users, UserPlus, Trash2 } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'admin' | 'developer' | 'viewer'>('developer');

  const loadMembers = () => {
    fetch('/api/org/team').then(r => r.json()).then(d => setMembers(d.members || [])).catch(() => {});
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    await fetch('/api/org/team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role }),
    });
    setName('');
    setEmail('');
    loadMembers();
  };

  const handleRoleChange = async (id: string, newRole: string) => {
    await fetch(`/api/org/team/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole }),
    });
    loadMembers();
  };

  const handleRemove = async (id: string) => {
    await fetch(`/api/org/team/${id}`, { method: 'DELETE' });
    loadMembers();
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <span className="dev-badge" style={{ marginBottom: '6px' }}>Organisation Access Control</span>
        <h1 style={{ fontSize: '1.75rem' }}>Team &amp; Role Management</h1>
      </div>

      <form onSubmit={handleInvite} className="card" style={{ padding: '20px', marginBottom: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', alignItems: 'end' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Name</label>
          <input className="input" required placeholder="Alex Rivera" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Email</label>
          <input className="input" type="email" required placeholder="alex@company.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Role</label>
          <select className="select" value={role} onChange={e => setRole(e.target.value as any)}>
            <option value="admin">admin</option>
            <option value="developer">developer</option>
            <option value="viewer">viewer</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          <UserPlus size={14} />
          <span>Invite Member</span>
        </button>
      </form>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table-editorial">
          <thead>
            <tr><th>Member</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id}>
                <td style={{ fontWeight: 500 }}>{m.name}</td>
                <td><code>{m.email}</code></td>
                <td>
                  <select
                    className="select"
                    style={{ width: 'auto', padding: '4px 8px', fontSize: '12.5px' }}
                    value={m.role}
                    disabled={m.role === 'owner'}
                    onChange={(e) => handleRoleChange(m.id, e.target.value)}
                  >
                    {m.role === 'owner' && <option value="owner">owner</option>}
                    <option value="admin">admin</option>
                    <option value="developer">developer</option>
                    <option value="viewer">viewer</option>
                  </select>
                </td>
                <td><span className={`dev-badge ${m.status === 'active' ? 'badge-teal' : 'badge-amber'}`}>{m.status}</span></td>
                <td>
                  {m.role !== 'owner' && (
                    <button className="btn btn-danger btn-sm" onClick={() => handleRemove(m.id)}>
                      <Trash2 size={12} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
