import React, { useEffect, useState } from 'react';
import { Plus, Send } from 'lucide-react';

interface WebhooksPageProps {
  selectedProjectId: string;
}

export const WebhooksPage: React.FC<WebhooksPageProps> = ({ selectedProjectId }) => {
  const [webhooks, setWebhooks] = useState<any[]>([]);
  const [url, setUrl] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [testResult, setTestResult] = useState<any | null>(null);

  const fetchWebhooks = () => {
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    fetch(`/api/webhooks${q}`)
      .then(res => res.json())
      .then(d => setWebhooks(d.webhooks || []))
      .catch(() => {});
  };

  useEffect(() => {
    fetchWebhooks();
  }, [selectedProjectId]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    await fetch('/api/webhooks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, projectId: selectedProjectId }),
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <span className="dev-badge" style={{ marginBottom: '6px' }}>Event Delivery</span>
          <h1 style={{ fontSize: '1.75rem' }}>Webhooks</h1>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={15} />
          <span>Register Endpoint</span>
        </button>
      </div>

      <div className="card" style={{ overflowX: 'auto', marginBottom: '24px' }}>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Destination URL</th>
              <th>Signing Secret</th>
              <th>Subscribed Events</th>
              <th>Status</th>
              <th>Test Delivery</th>
            </tr>
          </thead>
          <tbody>
            {webhooks.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '28px', color: 'var(--slate)' }}>
                  No webhooks registered for this project yet.
                </td>
              </tr>
            ) : (
              webhooks.map(w => (
                <tr key={w.id}>
                  <td><code>{w.url}</code></td>
                  <td><code>{w.secret.slice(0, 14)}...</code></td>
                  <td>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {(w.events || []).map((ev: string) => (
                        <code key={ev} style={{ fontSize: '11px', backgroundColor: 'var(--bg-subtle)', padding: '2px 6px', borderRadius: '4px' }}>{ev}</code>
                      ))}
                    </div>
                  </td>
                  <td><span className="dev-badge badge-teal">{w.active ? 'Active' : 'Paused'}</span></td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleTestPing(w.id)}>
                      <Send size={12} />
                      <span>Send Test Event</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {testResult && (
        <div className="dark-panel animate-fade-in" style={{ padding: '18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#12A594', marginBottom: '8px' }}>
            {testResult.delivery_status} • {testResult.latency_ms}ms
          </div>
          <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#E2E8F0', overflowX: 'auto' }}>
            {JSON.stringify(testResult, null, 2)}
          </pre>
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <form onSubmit={handleRegister} className="card" style={{ width: '100%', maxWidth: '460px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3>Register Webhook Endpoint</h3>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>HTTPS Endpoint URL</label>
              <input className="input" type="url" required value={url} onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com/webhooks/astropic" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">Register Webhook</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
