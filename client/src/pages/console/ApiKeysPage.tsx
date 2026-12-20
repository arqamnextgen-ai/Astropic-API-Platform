import React, { useEffect, useState } from 'react';
import { Key, Plus, Trash2, Copy, Check, RefreshCw, ShieldCheck, AlertTriangle } from 'lucide-react';

interface ApiKeysPageProps {
  selectedProjectId: string;
}

const AVAILABLE_SCOPES = [
  { id: '*', label: 'Full Access (*)' },
  { id: 'chat:write', label: 'chat:write' },
  { id: 'embeddings:write', label: 'embeddings:write' },
  { id: 'agents:write', label: 'agents:write' },
  { id: 'multimodal:write', label: 'multimodal:write' },
  { id: 'models:read', label: 'models:read' },
  { id: 'usage:read', label: 'usage:read' },
];

export const ApiKeysPage: React.FC<ApiKeysPageProps> = ({ selectedProjectId }) => {
  const [keys, setKeys] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Create modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [keyName, setKeyName] = useState('Production Gateway Key');
  const [targetProjectId, setTargetProjectId] = useState(selectedProjectId);
  const [environment, setEnvironment] = useState<'production' | 'staging' | 'development'>('production');
  const [expiresInDays, setExpiresInDays] = useState<string>('90');
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['*']);
  const [createdSecret, setCreatedSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Confirmation modal for destructive revoke / rotate
  const [confirmAction, setConfirmAction] = useState<{ type: 'revoke' | 'rotate'; key: any } | null>(null);

  const loadData = () => {
    setLoading(true);
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    Promise.all([
      fetch(`/api/keys${q}`).then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
    ])
      .then(([kData, pData]) => {
        setKeys(kData.keys || []);
        setProjects(pData.projects || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    setTargetProjectId(selectedProjectId);
    loadData();
  }, [selectedProjectId]);

  const toggleScope = (scopeId: string) => {
    if (scopeId === '*') {
      setSelectedScopes(['*']);
      return;
    }
    const next = selectedScopes.filter(s => s !== '*');
    if (next.includes(scopeId)) {
      const filtered = next.filter(s => s !== scopeId);
      setSelectedScopes(filtered.length ? filtered : ['models:read']);
    } else {
      setSelectedScopes([...next, scopeId]);
    }
  };

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) return;

    const res = await fetch('/api/keys', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: keyName,
        projectId: targetProjectId || selectedProjectId,
        environment,
        scopes: selectedScopes,
        expiresInDays: expiresInDays === 'never' ? null : Number(expiresInDays),
      }),
    });
    const data = await res.json();
    setCreatedSecret(data.plaintextKey);
    loadData();
  };

  const executeConfirmedAction = async () => {
    if (!confirmAction) return;
    const { type, key } = confirmAction;
    setConfirmAction(null);

    if (type === 'revoke') {
      await fetch(`/api/keys/${key.id}`, { method: 'DELETE' });
      loadData();
    } else if (type === 'rotate') {
      const res = await fetch(`/api/keys/${key.id}/rotate`, { method: 'POST' });
      const data = await res.json();
      setCreatedSecret(data.plaintextKey);
      setShowCreateModal(true);
      loadData();
    }
  };

  const handleCopy = () => {
    if (!createdSecret) return;
    navigator.clipboard.writeText(createdSecret);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '6px' }}>Cryptographic Vault</span>
          <h1 style={{ fontSize: '1.75rem' }}>API Key Management</h1>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setKeyName('Production Gateway Key');
            setCreatedSecret(null);
            setShowCreateModal(true);
          }}
        >
          <Plus size={15} />
          <span>Create API Key</span>
        </button>
      </div>

      {/* Security Rule Banner */}
      <div className="card" style={{ padding: '14px 18px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <ShieldCheck size={20} style={{ color: 'var(--teal)', flexShrink: 0 }} />
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Keys are hashed with <code>SHA-256</code> on issuance. Complete secret keys are revealed exactly once at creation or rotation and never exposed in logs or subsequent API reads.
        </div>
      </div>

      {/* Keys Table */}
      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Name</th>
              <th>Prefix</th>
              <th>Environment</th>
              <th>Scopes</th>
              <th>Expiration</th>
              <th>Last Used</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {!loading && keys.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: '28px', color: 'var(--slate)' }}>
                  No API keys found for this project. Create a scoped key to authenticate gateway requests.
                </td>
              </tr>
            ) : (
              keys.map(k => (
                <tr key={k.id}>
                  <td style={{ fontWeight: 500 }}>{k.name}</td>
                  <td><code>{k.keyPrefix}</code></td>
                  <td><span className="dev-badge badge-neutral">{k.environment || 'production'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {(k.scopes || []).map((s: string) => (
                        <code key={s} style={{ fontSize: '11px', backgroundColor: 'var(--bg-subtle)', padding: '2px 6px', borderRadius: '4px' }}>{s}</code>
                      ))}
                    </div>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--slate)' }}>
                    {k.expiresAt ? k.expiresAt.slice(0, 10) : 'Never'}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--slate)' }}>
                    {k.lastUsedAt ? k.lastUsedAt.slice(0, 16).replace('T', ' ') : 'Never'}
                  </td>
                  <td>
                    <span className={`dev-badge ${k.revoked ? 'badge-error' : 'badge-teal'}`}>
                      {k.revoked ? 'Revoked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    {!k.revoked && (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setConfirmAction({ type: 'rotate', key: k })}
                          title="Rotate Key"
                        >
                          <RefreshCw size={12} />
                          <span>Rotate</span>
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setConfirmAction({ type: 'revoke', key: k })}
                          title="Revoke Key"
                        >
                          <Trash2 size={12} />
                          <span>Revoke</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create / One-Time Reveal Modal */}
      {showCreateModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <div className="card" style={{ width: '100%', maxWidth: '520px', padding: '24px' }}>
            {createdSecret ? (
              <div>
                <h3 style={{ marginBottom: '8px' }}>Save Your Secret Key</h3>
                <p style={{ fontSize: '13px', marginBottom: '14px' }}>
                  Copy this key now. For security, ASTROPIC does not store the plaintext secret and will never display it again.
                </p>
                <div style={{ backgroundColor: '#0C1422', color: '#12A594', padding: '12px', borderRadius: '6px', fontFamily: 'var(--font-mono)', fontSize: '12.5px', wordBreak: 'break-all', marginBottom: '14px', border: '1px solid #273449' }}>
                  {createdSecret}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button className="btn btn-secondary btn-sm" onClick={handleCopy}>
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy Key'}</span>
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => { setShowCreateModal(false); setCreatedSecret(null); }}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateKey} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h3>Create Scoped API Key</h3>
                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '5px' }}>Key Name</label>
                  <input className="input" required value={keyName} onChange={e => setKeyName(e.target.value)} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '5px' }}>Project</label>
                    <select className="select" value={targetProjectId} onChange={e => setTargetProjectId(e.target.value)}>
                      {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '5px' }}>Environment</label>
                    <select className="select" value={environment} onChange={e => setEnvironment(e.target.value as any)}>
                      <option value="production">production</option>
                      <option value="staging">staging</option>
                      <option value="development">development</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '5px' }}>Expiration</label>
                  <select className="select" value={expiresInDays} onChange={e => setExpiresInDays(e.target.value)}>
                    <option value="30">30 days</option>
                    <option value="90">90 days</option>
                    <option value="365">365 days</option>
                    <option value="never">No expiration</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>Permission Scopes</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {AVAILABLE_SCOPES.map(s => {
                      const active = selectedScopes.includes(s.id);
                      return (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => toggleScope(s.id)}
                          className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCreateModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary btn-sm">Generate Secret Key</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Destructive Operation Confirmation Dialog */}
      {confirmAction && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <div className="card" style={{ width: '100%', maxWidth: '440px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <AlertTriangle size={20} style={{ color: 'var(--error-red)' }} />
              <h3>{confirmAction.type === 'revoke' ? 'Revoke API Key?' : 'Rotate API Key?'}</h3>
            </div>
            <p style={{ fontSize: '13.5px', marginBottom: '18px' }}>
              {confirmAction.type === 'revoke'
                ? `Immediately revoke "${confirmAction.key.name}" (${confirmAction.key.keyPrefix}). Active integrations using this key will fail with HTTP 401.`
                : `Immediately revoke "${confirmAction.key.name}" and issue a new replacement secret key with identical scopes.`}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setConfirmAction(null)}>Cancel</button>
              <button className="btn btn-danger btn-sm" onClick={executeConfirmedAction}>
                {confirmAction.type === 'revoke' ? 'Confirm Revocation' : 'Confirm Rotation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
