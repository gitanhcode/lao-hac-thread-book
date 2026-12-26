import React from 'react';

/**
 * Shared SVG filters giving every paper-cut and felt character/prop
 * authentic tactile grain, handmade edges, and layered soft drop shadows.
 */
export const PaperDefs: React.FC = () => (
  <defs>
    {/* Subtle paper grain overlay */}
    <filter id="paperGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.72"
        numOctaves="3"
        stitchTiles="stitch"
        result="noise"
      />
      <feColorMatrix
        type="matrix"
        values="
          0 0 0 0 0.25
          0 0 0 0 0.18
          0 0 0 0 0.12
          0 0 0 0.085 0"
        in="noise"
        result="tinted"
      />
      <feBlend mode="multiply" in="SourceGraphic" in2="tinted" />
    </filter>

    {/* Felt / paper cutout texture applied lightly to large shapes */}
    <filter id="feltShadow" x="-15%" y="-15%" width="135%" height="140%">
      <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#23180F" floodOpacity="0.28" />
    </filter>

    <filter id="feltShadowSoft" x="-15%" y="-15%" width="135%" height="140%">
      <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#1E150D" floodOpacity="0.2" />
    </filter>

    <filter id="feltShadowDeep" x="-20%" y="-20%" width="145%" height="150%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#100A06" floodOpacity="0.38" />
    </filter>

    <filter id="threadShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#2B090C" floodOpacity="0.35" />
    </filter>

    <filter id="lampGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="22" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Subtle diagonal cotton linen weave pattern */}
    <pattern id="linenPattern" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 6 H12" stroke="#4D3B2B" strokeWidth="0.6" opacity="0.06" />
      <path d="M6 0 V12" stroke="#4D3B2B" strokeWidth="0.6" opacity="0.05" />
    </pattern>

    {/* Warm vignette gradient */}
    <radialGradient id="bookVignette" cx="50%" cy="46%" r="65%">
      <stop offset="55%" stopColor="#000000" stopOpacity="0" />
      <stop offset="100%" stopColor="#1D140E" stopOpacity="0.28" />
    </radialGradient>
  </defs>
);
