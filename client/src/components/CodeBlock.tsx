import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code?: string;
  singleCode?: string;
  language?: string;
  filename?: string;
  title?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  singleCode,
  language = 'bash',
  filename,
  title,
}) => {
  const [copied, setCopied] = useState(false);
  const resolvedCode = code ?? singleCode ?? '';
  const resolvedFilename = filename ?? title;

  const handleCopy = () => {
    navigator.clipboard.writeText(resolvedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-container">
      <div className="code-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={13} style={{ color: '#12A594' }} />
          <span style={{ color: '#F8FAFC', fontWeight: 500 }}>
            {resolvedFilename || language}
          </span>
          {resolvedFilename && (
            <span
              style={{
                fontSize: '10.5px',
                padding: '1px 6px',
                borderRadius: '4px',
                backgroundColor: '#273449',
                color: '#CBD5E1',
              }}
            >
              {language}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            background: copied ? 'rgba(18, 165, 148, 0.18)' : 'transparent',
            border: '1px solid #273449',
            borderRadius: '5px',
            padding: '3px 9px',
            color: copied ? '#12A594' : '#CBD5E1',
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            cursor: 'pointer',
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="code-content">
        <code>{resolvedCode}</code>
      </pre>
    </div>
  );
};
