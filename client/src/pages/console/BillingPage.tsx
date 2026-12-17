import React, { useEffect, useState } from 'react';
import { CreditCard, Check, Download, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const BillingPage: React.FC = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/billing/plans').then(r => r.json()).then(d => setPlans(d.plans || []));
    fetch('/api/billing/invoices').then(r => r.json()).then(d => setInvoices(d.invoices || []));
  }, []);

  const handleSubscribe = async (planId: string) => {
    await fetch('/api/billing/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId }),
    });
    alert('Plan entitlement updated successfully.');
  };

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Subscription & Invoices</span>
        <h1 style={{ fontSize: '1.8rem' }}>Billing & Entitlements</h1>
      </div>

      {/* Active Subscription Summary */}
      <div className="card card-luxury" style={{ padding: '28px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>Current Plan</span>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-primary)', margin: '4px 0' }}>Ultra Pro ($600 / mo)</h2>
          <p style={{ fontSize: '13px', margin: 0 }}>Renews on November 1, 2026 via Corporate ACH (•••• 8921).</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-secondary btn-sm">Update Payment Method</button>
          <button className="btn btn-primary btn-sm">Manage Plan</button>
        </div>
      </div>

      {/* Invoice History */}
      <div className="card" style={{ padding: '28px' }}>
        <h3 style={{ marginBottom: '20px' }}>Historical Invoices</h3>
        <table className="table-editorial">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Billing Date</th>
              <th>Tier</th>
              <th>Tokens Billed</th>
              <th>Amount (USD)</th>
              <th>Status</th>
              <th>Receipt</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(inv => (
              <tr key={inv.id}>
                <td><code>{inv.id}</code></td>
                <td>{inv.date}</td>
                <td><strong>{inv.plan}</strong></td>
                <td>{inv.tokensBilled}</td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>${inv.amountUsd.toFixed(2)}</td>
                <td>
                  <span className="dev-badge">
                    {inv.status === 'PAID' ? 'Paid' : inv.status}
                  </span>
                </td>
                <td>
                  <a href={inv.pdfUrl} style={{ color: 'var(--accent-azure)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12.5px' }}>
                    <Download size={13} />
                    <span>PDF</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
