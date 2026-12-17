import React, { useEffect, useState } from 'react';
import { Webhook, Plus, Send, CheckCircle, ShieldCheck } from 'lucide-react';

export const WebhooksPage: React.FC = () => {
  const [webhooks, setWebhooks] = useState<any[]>([]);
  const [url, setUrl] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [testResult, setTestResult] = useState<any | null>(null);

  const fetchWebhooks = () => {
    fetch('/api/webhooks')
      .then(res => res.json())
      .then(d => setWebhooks(d.webhooks || []))
      .catch(console.error);
  };

  useEffect(() => {
    fetchWebhooks();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/webhooks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url }),
    });
    setUrl('');
    setShowModal(false);
    fetchWebhooks();
  };

  const handleTestPing = async (id: string) => {
    const res = await fetch('/api/webhooks/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ webhookId: id }),
    });
    const d = await res.json();
    setTestResult(d);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '8px' }}>Event Pipelines</span>
          <h1 style={{ fontSize: '1.8rem' }}>Webhook Management</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={15} />
          <span>Register Endpoint</span>
        </button>
      </div>

      <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Destination URL</th>
              <th>Signing Secret</th>
              <th>Subscribed Events</th>
              <th>Status</th>
              <th>Test Ping</th>
            </tr>
          </thead>
          <tbody>
            {webhooks.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No webhooks registered yet.</td>
              </tr>
            ) : (
              webhooks.map((w) => (
                <tr key={w.id}>
                  <td><code>{w.url}</code></td>
                  <td><code style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{w.secret.slice(0, 16)}...</code></td>
                  <td><span className="dev-badge" style={{ fontSize: '10px' }}>{w.events?.join(', ')}</span></td>
                  <td>
                    <span className="dev-badge">
                      Active
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleTestPing(w.id)}>
                      <Send size={12} />
                      <span>Dispatch Ping</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {testResult && (
        <div className="card" style={{ padding: '20px', borderLeft: '3px solid #16a34a' }}>
          <h4 style={{ color: '#16a34a', marginBottom: '8px' }}>Webhook Test Dispatched</h4>
          <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            {JSON.stringify(testResult, null, 2)}
          </pre>
        </div>
      )}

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
            <h3 style={{ marginBottom: '16px' }}>Register Webhook Endpoint</h3>
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  DESTINATION HTTPS URL
                </label>
                <input
                  type="url"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://api.yourdomain.com/webhooks/astropic"
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Webhook</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
