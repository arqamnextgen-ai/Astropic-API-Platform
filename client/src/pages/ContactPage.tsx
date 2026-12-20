import React, { useState } from 'react';
import { CheckCircle2, Mail, Building2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '72px', maxWidth: '820px' }}>
      <span className="dev-badge" style={{ marginBottom: '10px' }}>Engineering &amp; Enterprise</span>
      <h1 style={{ marginBottom: '10px' }}>Contact ASTROPIC Engineering</h1>
      <p style={{ marginBottom: '28px' }}>
        Reach out for Enterprise contracts, higher RPM rate-limit allocations, Aurix mTLS deployment, or academic Education grants.
      </p>

      {submitted ? (
        <div className="card" style={{ padding: '32px', borderColor: 'var(--teal)' }}>
          <CheckCircle2 size={28} style={{ color: 'var(--teal)', marginBottom: '12px' }} />
          <h3 style={{ marginBottom: '8px' }}>Request Recorded</h3>
          <p style={{ fontSize: '14px' }}>
            Thank you, {name}. Your inquiry for <strong>{org || 'your engineering team'}</strong> has been logged for review at <code>{email}</code>.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>Full Name</label>
              <input className="input" required value={name} onChange={e => setName(e.target.value)} placeholder="Lead Infrastructure Engineer" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>Work Email</label>
              <input className="input" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="engineer@company.com" />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>Organisation</label>
            <input className="input" value={org} onChange={e => setOrg(e.target.value)} placeholder="Organisation or University" />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, marginBottom: '6px' }}>Technical Requirements</label>
            <textarea className="textarea" rows={4} value={message} onChange={e => setMessage(e.target.value)} placeholder="Expected RPM, target models, deployment region, or compliance requirements..." />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12.5px', color: 'var(--slate)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Mail size={13} /> engineering@astropic.com</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><Building2 size={13} /> Enterprise SLA</span>
            </div>
            <button type="submit" className="btn btn-primary">Submit Inquiry</button>
          </div>
        </form>
      )}
    </div>
  );
};
