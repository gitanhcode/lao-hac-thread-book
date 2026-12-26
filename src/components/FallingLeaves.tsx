import React from 'react';
import { BackdropColors } from '../theme';

interface FallingLeavesProps {
  frame: number;
  fps: number;
  colors: BackdropColors;
}

const LEAF_COUNT = 20;

/**
 * Deterministic paper-cut leaves gently drifting downward across all scenes.
 */
export const FallingLeaves: React.FC<FallingLeavesProps> = ({ frame, fps, colors }) => {
  const t = frame / fps;
  const palette = [colors.leafA, colors.leafB, colors.leafC];

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {Array.from({ length: LEAF_COUNT }).map((_, i) => {
        const seed = i * 97.3 + 19.1;
        const speed = 34 + (i % 5) * 11; // px per sec
        const swayAmp = 28 + (i % 4) * 14;
        const swayFreq = 0.55 + (i % 3) * 0.22;
        const baseX = ((i * 173 + 60) % 1020) + 30;
        const rawY = ((seed * 19 + t * speed) % 2180) - 130;
        const x = baseX + Math.sin(t * swayFreq + seed) * swayAmp;
        const rot = ((t * (22 + (i % 4) * 9) + seed * 10) % 360) + Math.sin(t * 1.1 + i) * 18;
        const scale = 0.62 + (i % 4) * 0.22;
        const fill = palette[i % palette.length];
        const opacity = 0.45 + (i % 3) * 0.16;

        return (
          <g
            key={i}
            transform={`translate(${x.toFixed(1)}, ${rawY.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}
            opacity={opacity}
            filter="url(#feltShadowSoft)"
          >
            {/* Paper-cut autumn leaf silhouette with central stitch vein */}
            <path
              d="M0,-22 C13,-12 18,4 0,24 C-18,4 -13,-12 0,-22 Z"
              fill={fill}
            />
            <line
              x1={0}
              y1={-16}
              x2={0}
              y2={20}
              stroke="#FFF5E1"
              strokeWidth={1.6}
              strokeDasharray="3 3"
              opacity={0.55}
            />
          </g>
        );
      })}
    </svg>
  );
};
