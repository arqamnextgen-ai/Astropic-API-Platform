import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  title?: string;
  tabs?: Array<{ label: string; language: string; code: string }>;
  singleCode?: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  title,
  tabs,
  singleCode,
  language = 'bash',
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentCode = tabs ? tabs[activeTab]?.code || '' : singleCode || '';
  const currentLang = tabs ? tabs[activeTab]?.language || language : language;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-container">
      <div className="code-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div className="code-dots">
            <span className="code-dot code-dot-red" />
            <span className="code-dot code-dot-yellow" />
            <span className="code-dot code-dot-green" />
          </div>
          {title && <span style={{ fontWeight: 500 }}>{title}</span>}
          {tabs && (
            <div style={{ display: 'flex', gap: '4px' }}>
              {tabs.map((tab, idx) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    background: activeTab === idx ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                    border: 'none',
                    color: activeTab === idx ? '#ffffff' : '#8b949e',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleCopy}
          style={{
            background: 'none',
            border: 'none',
            color: '#8b949e',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
          }}
          title="Copy code"
        >
          {copied ? (
            <>
              <Check size={13} style={{ color: '#27c93f' }} />
              <span style={{ color: '#27c93f' }}>Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="code-content">
        <code>{currentCode}</code>
      </pre>
    </div>
  );
};
