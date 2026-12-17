import React from 'react';

interface MonogramProps {
  size?: number;
}

export const Monogram: React.FC<MonogramProps> = ({ size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="astropicGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b0000" />    {/* Harvard Crimson */}
          <stop offset="60%" stopColor="#2c1810" />
          <stop offset="100%" stopColor="#0f172a" />   {/* Oxford Midnight Navy */}
        </linearGradient>
        <radialGradient id="azureGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />  {/* Quantum Azure */}
        </radialGradient>
      </defs>
      
      {/* Background Rounded Shield */}
      <rect width="36" height="36" rx="8" fill="url(#astropicGrad)" />
      
      {/* Precision Astropic Chevron Monogram */}
      <path
        d="M18 7L27 28H21.5L18 19L14.5 28H9L18 7Z"
        fill="#fbfbf9"
      />
      
      {/* Quantum Azure Core Node */}
      <circle cx="18" cy="14" r="2.4" fill="url(#azureGlow)" />
      <circle cx="18" cy="14" r="4.2" stroke="#0284c7" strokeWidth="0.75" strokeOpacity="0.4" />
    </svg>
  );
};
