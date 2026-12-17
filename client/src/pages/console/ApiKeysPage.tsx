import React, { useEffect, useState } from 'react';
import { Key, Plus, Trash2, Copy, Check, AlertTriangle, ShieldCheck, Lock } from 'lucide-react';

export const ApiKeysPage: React.FC = () => {
  const [keys, setKeys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Creation modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [createdSecret, setCreatedSecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchKeys = () => {
    fetch('/api/keys')
      .then(res => res.json())
      .then(data => {
        setKeys(data.keys || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) return;

    try {
      const res = await fetch('/api/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: keyName }),
      });
      const data = await res.json();
      setCreatedSecret(data.plaintextKey);
      fetchKeys();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRevokeKey = async (id: string) => {
    if (!confirm('Are you sure you want to revoke this API key immediately? Any active systems using this secret will receive HTTP 401 Unauthorized.')) {
      return;
    }

    try {
      await fetch(`/api/keys/${id}`, { method: 'DELETE' });
      fetchKeys();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCopySecret = () => {
    if (createdSecret) {
      navigator.clipboard.writeText(createdSecret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Cryptographic Vault</span>
          <h1 style={{ fontSize: '1.8rem' }}>API Key Management</h1>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setKeyName('Production Ingress Key');
            setCreatedSecret(null);
            setShowCreateModal(true);
          }}
        >
          <Plus size={15} />
          <span>Generate New API Key</span>
        </button>
      </div>

      {/* Security Invariant Notice */}
      <div style={{
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--border-medium)',
        borderRadius: '8px',
        padding: '16px 20px',
        marginBottom: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
      }}>
        <ShieldCheck size={24} style={{ color: '#16a34a', flexShrink: 0 }} />
        <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          Astropic uses zero-trust key storage. Plaintext keys are never stored in the database; only salted <code>SHA-256</code> digests are retained. Your secret key is displayed exactly once upon generation.
        </div>
      </div>

      {/* API Keys Table */}
      <div className="card" style={{ padding: '24px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Name</th>
              <th>Key Fingerprint</th>
              <th>Scopes</th>
              <th>Created</th>
              <th>Last Used</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <tr key={k.id}>
                <td><strong>{k.name}</strong></td>
                <td><code>{k.keyPrefix}</code></td>
                <td>
                  <span className="dev-badge" style={{ fontSize: '10px' }}>
                    {k.scopes?.join(', ') || '*'}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                  {new Date(k.createdAt).toLocaleDateString()}
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                  {k.lastUsedAt ? new Date(k.lastUsedAt).toLocaleTimeString() : 'Never'}
                </td>
                <td>
                  <span className="dev-badge">
                    {k.revoked ? 'Revoked' : 'Active'}
                  </span>
                </td>
                <td>
                  {!k.revoked && (
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleRevokeKey(k.id)}
                      style={{ color: '#dc2626' }}
                      title="Revoke key immediately"
                    >
                      <Trash2 size={13} />
                      <span>Revoke</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* One-Time Reveal Modal */}
      {showCreateModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '24px',
        }}>
          <div className="card card-luxury" style={{ maxWidth: '560px', width: '100%', padding: '32px' }}>
            {!createdSecret ? (
              <form onSubmit={handleCreateKey}>
                <h3 style={{ marginBottom: '8px' }}>Create Sovereign API Key</h3>
                <p style={{ fontSize: '13.5px', marginBottom: '20px' }}>
                  Generate a cryptographically secure 32-byte secret key with access to Astropic Gateway endpoints.
                </p>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    KEY IDENTIFIER / NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    placeholder="e.g. Production Cluster Ingress Key"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '6px',
                      border: '1px solid var(--border-medium)',
                      backgroundColor: 'var(--bg-canvas)',
                      fontSize: '13.5px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Generate Secret
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#16a34a', marginBottom: '12px' }}>
                  <ShieldCheck size={24} />
                  <h3 style={{ color: 'var(--text-primary)' }}>Save Your Sovereign Secret Key</h3>
                </div>
                <p style={{ fontSize: '13px', marginBottom: '20px', color: 'var(--text-secondary)' }}>
                  Please copy this key and store it securely. For security reasons, <strong>you will not be able to view it again</strong> from your dashboard.
                </p>

                <div style={{
                  backgroundColor: '#0d1117',
                  borderRadius: '6px',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  color: '#38bdf8',
                  marginBottom: '24px',
                  wordBreak: 'break-all',
                }}>
                  <span>{createdSecret}</span>
                  <button
                    onClick={handleCopySecret}
                    className="btn btn-secondary btn-sm"
                    style={{ marginLeft: '12px', backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff', border: 'none' }}
                  >
                    {copied ? <Check size={14} style={{ color: '#27c93f' }} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setShowCreateModal(false);
                      setCreatedSecret(null);
                    }}
                  >
                    I Have Safely Saved This Key
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
