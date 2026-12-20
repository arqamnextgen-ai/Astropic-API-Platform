import React, { useEffect, useState } from 'react';
import { GitCommit } from 'lucide-react';

export const ChangelogPage: React.FC = () => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/changelog')
      .then(r => r.json())
      .then(d => {
        setEntries(d.entries || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container docs-prose" style={{ paddingTop: '48px', paddingBottom: '72px', maxWidth: '920px' }}>
      <span className="dev-badge" style={{ marginBottom: '10px' }}>Platform Releases</span>
      <h1 style={{ fontSize: '2.2rem', marginBottom: '10px' }}>Changelog</h1>
      <p style={{ marginBottom: '36px' }}>
        Verified release notes for the ASTROPIC API Gateway, Model Registry, and Developer Console.
      </p>

      {loading ? (
        <div className="card" style={{ padding: '24px', color: 'var(--slate)' }}>Loading release history...</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {entries.map((entry) => (
            <div key={entry.version} className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
                <span className="dev-badge">
                  <GitCommit size={12} />
                  v{entry.version}
                </span>
                <span className="dev-badge badge-teal">{entry.category}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--slate)' }}>{entry.date}</span>
              </div>
              <h3 style={{ marginBottom: '12px' }}>{entry.title}</h3>
              <ul style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.8 }}>
                {(entry.highlights || []).map((h: string, i: number) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
