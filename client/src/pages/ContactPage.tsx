import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Enterprise Private Deployment');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section-py">
      <div className="container" style={{ maxWidth: '780px' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <span className="dev-badge" style={{ marginBottom: '14px' }}>Direct Engineering Liaison</span>
          <h1 style={{ marginBottom: '16px' }}>Enterprise & Support Contact</h1>
          <p>
            Connect directly with Astropic solutions architects for enterprise cluster provisioning, Aurix enterprise bridges, custom throughput guarantees, or technical support.
          </p>
        </div>

        <div className="card" style={{ padding: '36px' }}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <CheckCircle size={48} style={{ color: 'var(--text-secondary)', margin: '0 auto 16px' }} />
              <h2 style={{ marginBottom: '12px' }}>Inquiry Received</h2>
              <p style={{ maxWidth: '480px', margin: '0 auto 24px' }}>
                Thank you for contacting the Astropic Architecture Team. A solutions engineer will review your inquiry and follow up within 2 business hours.
              </p>
              <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                Submit Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Eleanor Vance"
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

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    CORPORATE / ACADEMIC EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="eleanor@enterprise.com"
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
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  INQUIRY CATEGORY
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--bg-canvas)',
                    fontSize: '13.5px',
                    outline: 'none',
                  }}
                >
                  <option value="Enterprise Private Deployment">Enterprise Sovereign Deployment (VPC / Air-Gapped)</option>
                  <option value="Aurix Integration Bridge">Aurix Enterprise mTLS Bridge Integration</option>
                  <option value="High Concurrency Quota">Custom Throughput & Rate Limit Increase (10k+ RPM)</option>
                  <option value="Academic Grant">Academic Research Grant & Education Tier</option>
                  <option value="General Technical Support">General Technical API Support</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  PROJECT SPECIFICATION OR MESSAGE
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your workload, expected monthly token volume, and compliance requirements..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--bg-canvas)',
                    fontSize: '13.5px',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', height: '36px' }}>
                <Send size={14} />
                <span>Transmit Enterprise Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
