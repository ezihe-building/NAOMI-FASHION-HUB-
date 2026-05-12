import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const scale = size === 'sm' ? 0.6 : size === 'lg' ? 1.4 : 1;
  const w = Math.round(260 * scale);
  const h = Math.round(72 * scale);

  return (
    <svg
      viewBox="0 0 260 72"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ffff" />
          <stop offset="100%" stopColor="#ff00ff" />
        </linearGradient>
        <linearGradient id="lg2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00ffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ff00ff" stopOpacity="0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer circle ring */}
      <circle cx="36" cy="36" r="33" fill="none" stroke="url(#lg1)" strokeWidth="1.5" filter="url(#glow)" />
      {/* Inner accent dots */}
      <circle cx="36" cy="4"  r="2.5" fill="#00ffff" opacity="0.8" />
      <circle cx="36" cy="68" r="2.5" fill="#ff00ff" opacity="0.8" />
      <circle cx="4"  cy="36" r="2.5" fill="#00ffff" opacity="0.4" />
      <circle cx="68" cy="36" r="2.5" fill="#ff00ff" opacity="0.4" />

      {/* Bold "N" lettermark */}
      <text
        x="36" y="50"
        textAnchor="middle"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif"
        fontWeight="900"
        fontSize="38"
        fill="url(#lg1)"
        filter="url(#glow)"
      >N</text>

      {/* Vertical separator */}
      <line x1="83" y1="12" x2="83" y2="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

      {/* NAOMI text */}
      <text
        x="96" y="31"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif"
        fontWeight="900"
        fontSize="20"
        fill="white"
        letterSpacing="4"
      >NAOMI</text>

      {/* FASHION HUB text */}
      <text
        x="97" y="46"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif"
        fontWeight="300"
        fontSize="10"
        fill="rgba(255,255,255,0.55)"
        letterSpacing="5.5"
      >FASHION HUB</text>

      {/* Gradient underline */}
      <rect x="96" y="51" width="158" height="0.8" fill="url(#lg2)" rx="1" />

      {/* Tagline */}
      <text
        x="97" y="62"
        fontFamily="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif"
        fontWeight="400"
        fontSize="7"
        fill="rgba(255,255,255,0.3)"
        letterSpacing="3.5"
      >SEE IT · THEN BE IT</text>
    </svg>
  );
}
