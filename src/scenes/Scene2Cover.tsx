import React from 'react';
import { Easing, interpolate } from 'remotion';
import { BookCover } from '../components/BookCover';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

export const Scene2Cover: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 800], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });
  const exit = interpolate(localMs, [durationMs - 450, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = 0.88 + enter * 0.12 + Math.sin(t * 1.1) * 0.012;
  const tilt = -2.2 + Math.sin(t * 0.8) * 1.1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 40,
        paddingBottom: 230,
        opacity: Math.min(enter, exit),
      }}
    >
      {/* Decorative stitched radial paper ring behind the book */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        <circle
          cx={540}
          cy={835}
          r={430}
          fill="#FFF3D4"
          opacity={0.42}
        />
        <circle
          cx={540}
          cy={835}
          r={465}
          fill="none"
          stroke="#B4232C"
          strokeWidth={2.5}
          strokeDasharray="10 14"
          opacity={0.38}
          transform={`rotate(${t * 4}, 540, 835)`}
        />
      </svg>

      <div style={{ transform: `scale(${scale}) translateY(${(1 - enter) * 40}px)` }}>
        <BookCover width={585} height={878} tiltDeg={tilt} showYearSeal />
      </div>
    </div>
  );
};
