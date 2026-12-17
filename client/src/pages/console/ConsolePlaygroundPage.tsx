import React from 'react';
import { PlaygroundPage } from '../PlaygroundPage';

export const ConsolePlaygroundPage: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <span className="dev-badge" style={{ marginBottom: '8px' }}>Authenticated Console Workspace</span>
        <h1 style={{ fontSize: '1.8rem' }}>Console API Playground</h1>
      </div>
      <PlaygroundPage initialModel="astropic-frontier-1" />
    </div>
  );
};
