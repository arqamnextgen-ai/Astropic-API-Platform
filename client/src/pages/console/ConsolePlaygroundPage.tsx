import React from 'react';
import { PlaygroundPage } from '../PlaygroundPage';

export const ConsolePlaygroundPage: React.FC = () => {
  return (
    <div style={{ margin: '-28px -32px' }}>
      <PlaygroundPage initialModel="astropic-frontier-1" />
    </div>
  );
};
