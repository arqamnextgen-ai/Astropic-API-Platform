import React, { useEffect, useState } from 'react';
import { CreditCard, Plus, CheckCircle2 } from 'lucide-react';

interface BillingPageProps {
  selectedProjectId: string;
}

export const BillingPage: React.FC<BillingPageProps> = ({ selectedProjectId }) => {
  const [overview, setOverview] = useState<any>(null);
  const [plans, setPlans] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [cardBrand, setCardBrand] = useState('Visa');
  const [cardLast4, setCardLast4] = useState('4242');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const loadBilling = () => {
    const q = selectedProjectId ? `?projectId=${encodeURIComponent(selectedProjectId)}` : '';
    Promise.all([
      fetch(`/api/billing/overview${q}`).then(r => r.json()),
      fetch('/api/billing/plans').then(r => r.json()),
      fetch(`/api/billing/invoices${q}`).then(r => r.json()),
    ])
      .then(([ov, pl, inv]) => {
        setOverview(ov);
        setPlans(pl.plans || []);
        setInvoices(inv.invoices || []);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadBilling();
  }, [selectedProjectId]);

  const handleSubscribe = async (planId: string) => {
    const res = await fetch('/api/billing/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId, projectId: selectedProjectId }),
    });
    const d = await res.json();
    setStatusMessage(d.message || 'Plan updated.');
    setShowPlanModal(false);
    loadBilling();
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/billing/payment-methods', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brand: cardBrand, last4: cardLast4, expMonth: 12, expYear: 2029 }),
    });
    setShowCardModal(false);
    loadBilling();
  };

  const proj = overview?.project;
  const activePlan = overview?.active_plan;
  const paymentMethods = overview?.payment_methods || [];

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <span className="dev-badge" style={{ marginBottom: '6px' }}>Organisation Billing &amp; Plans</span>
        <h1 style={{ fontSize: '1.75rem' }}>Billing &amp; Subscription</h1>
      </div>

      {statusMessage && (
        <div className="card" style={{ padding: '12px 16px', marginBottom: '18px', borderColor: 'var(--teal)', color: 'var(--teal)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px' }}>
          <CheckCircle2 size={16} />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Active Subscription Summary (No fabricated charges) */}
      <div className="card" style={{ padding: '24px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--slate)' }}>
            ACTIVE SUBSCRIPTION • {overview?.organisation?.name || 'Organisation'}
          </div>
          <h2 style={{ fontSize: '1.55rem', margin: '4px 0' }}>
            {proj?.plan || 'Pro'}{' '}
            {activePlan?.monthlyPriceUsd !== null && activePlan?.monthlyPriceUsd !== undefined
              ? `($${activePlan.monthlyPriceUsd} / mo)`
              : '(Custom Contract)'}
          </h2>
          <div style={{ fontSize: '13px', color: 'var(--slate)' }}>
            Current cycle metered usage: <code>${(proj?.meteredSpendUsd ?? 0).toFixed(6)}</code> across {proj?.requestCount ?? 0} requests • Monthly spend ceiling: <code>${proj?.monthlySpendLimitUsd ?? 0}</code>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowCardModal(true)}>
            <Plus size={13} />
            <span>Add Payment Method</span>
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => setShowPlanModal(true)}>
            Change Plan
          </button>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="card" style={{ padding: '20px', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.05rem', marginBottom: '12px' }}>Payment Methods</h3>
        {paymentMethods.length === 0 ? (
          <div style={{ fontSize: '13px', color: 'var(--slate)' }}>
            No payment methods attached yet. Add a billing instrument to enable automated monthly invoicing.
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {paymentMethods.map((pm: any) => (
              <div key={pm.id} className="card" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--cloud-white)' }}>
                <CreditCard size={16} style={{ color: 'var(--indigo)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                  {pm.brand} •••• {pm.last4} ({pm.expMonth}/{pm.expYear})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Metered Statements */}
      <div className="card" style={{ overflowX: 'auto' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--light-border)' }}>
          <h3 style={{ fontSize: '1.05rem' }}>Verified Usage Statements</h3>
        </div>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Statement ID</th>
              <th>Period</th>
              <th>Plan</th>
              <th>Requests</th>
              <th>Tokens Billed</th>
              <th>Metered USD</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '24px', color: 'var(--slate)' }}>
                  No billable requests recorded for this project yet.
                </td>
              </tr>
            ) : (
              invoices.map(inv => (
                <tr key={inv.id}>
                  <td><code>{inv.id}</code></td>
                  <td>{inv.period}</td>
                  <td>{inv.plan}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{inv.requestCount}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{inv.tokensBilled}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${inv.amountUsd.toFixed(6)}</td>
                  <td><span className="dev-badge badge-teal">{inv.status}</span></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Plan Switch Modal */}
      {showPlanModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <div className="card" style={{ width: '100%', maxWidth: '640px', maxHeight: '85vh', overflowY: 'auto', padding: '24px' }}>
            <h3 style={{ marginBottom: '14px' }}>Select Project Plan</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '10px', marginBottom: '16px' }}>
              {plans.map(p => (
                <div key={p.id} className="card" style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--indigo)' }}>
                    {p.monthlyPriceUsd === null ? 'Custom' : `$${p.monthlyPriceUsd}/mo`}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--slate)' }}>{p.rateLimitRpm} RPM</div>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleSubscribe(p.id)}>
                    Select
                  </button>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'right' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowPlanModal(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {showCardModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 20, 34, 0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', zIndex: 200 }}>
          <form onSubmit={handleAddCard} className="card" style={{ width: '100%', maxWidth: '400px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3>Add Payment Method</h3>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Card Brand</label>
              <select className="select" value={cardBrand} onChange={e => setCardBrand(e.target.value)}>
                <option value="Visa">Visa</option>
                <option value="Mastercard">Mastercard</option>
                <option value="Corporate ACH">Corporate ACH</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>Last 4 Digits</label>
              <input className="input" maxLength={4} minLength={4} required value={cardLast4} onChange={e => setCardLast4(e.target.value)} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowCardModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">Save Method</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
