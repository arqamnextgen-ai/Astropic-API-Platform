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
      aria-label="ASTROPIC AI Monogram"
    >
      <rect width="36" height="36" rx="8" fill="#0C1422" />
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="7.25" stroke="#273449" strokeWidth="1.5" />
      <path
        d="M18 7.5L26.5 27H22.4L18 16.4L13.6 27H9.5L18 7.5Z"
        fill="#F8FAFC"
      />
      <path
        d="M14.2 21.8H21.8"
        stroke="#12A594"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="27.5" cy="9.5" r="2.2" fill="#635BFF" />
    </svg>
  );
};
