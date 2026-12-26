import React from 'react';
import { Easing, interpolate } from 'remotion';
import { BookCover } from '../components/BookCover';
import { CrescentMoon } from '../components/Props';
import { COLORS, FONTS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

const STARS = Array.from({ length: 28 }).map((_, i) => ({
  x: ((i * 197 + 71) % 980) + 50,
  y: ((i * 131 + 120) % 720) + 120,
  r: 2 + (i % 3) * 1.4,
  phase: i * 1.1,
}));

export const Scene7Ending: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 700], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // First ~46% shows the reflective question card; then book cover returns gently and holds
  const switchMs = durationMs * 0.45;
  const qOpacity = interpolate(localMs, [switchMs - 500, switchMs + 250], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bookIn = interpolate(localMs, [switchMs - 100, switchMs + 750], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.15)),
  });

  return (
    <div style={{ position: 'absolute', inset: 0, opacity: enter }}>
      {/* Night sky paper stars, crescent moon, drifting warm fireflies */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      >
        {STARS.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#F4E8C6"
            opacity={0.35 + 0.45 * Math.abs(Math.sin(t * 1.2 + s.phase))}
          />
        ))}
        <CrescentMoon x={900} y={345} scale={0.95} />

        {/* Subtle warm fireflies drifting over the night garden */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const fx = 160 + i * 125 + Math.sin(t * 0.9 + i * 2) * 34;
          const fy = 1120 + Math.cos(t * 1.1 + i * 1.6) * 48;
          return (
            <circle
              key={i}
              cx={fx}
              cy={fy}
              r={4 + (i % 2) * 2}
              fill="#FFE08C"
              opacity={0.4 + 0.4 * Math.sin(t * 2.5 + i)}
              filter="url(#lampGlow)"
            />
          );
        })}
      </svg>

      {/* Part A: Big reflective question card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 260,
          opacity: qOpacity,
          transform: `scale(${0.95 + enter * 0.05})`,
        }}
      >
        <div
          style={{
            width: 820,
            padding: '54px 56px',
            backgroundColor: 'rgba(248, 240, 222, 0.96)',
            borderRadius: 20,
            border: '2.5px dashed rgba(180, 35, 44, 0.58)',
            boxShadow: '0 22px 58px rgba(0, 0, 0, 0.52), inset 0 0 0 8px rgba(220, 200, 162, 0.3)',
            textAlign: 'center',
            transform: 'rotate(-0.8deg)',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: COLORS.threadRed,
              margin: '0 auto 24px',
            }}
          />
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 56,
              lineHeight: 1.32,
              fontWeight: 600,
              color: '#2A1D15',
            }}
          >
            “Bạn sẽ nhận
            <br />
            mảnh vườn này thế nào?”
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: FONTS.sans,
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: COLORS.threadRed,
            }}
          >
            LÃO HẠC · NAM CAO (1943)
          </div>
        </div>
      </div>

      {/* Part B: Book cover returns warmly under moonlight */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 20,
          paddingBottom: 240,
          opacity: bookIn,
          transform: `scale(${0.86 + bookIn * 0.14})`,
        }}
      >
        <BookCover width={515} height={772} tiltDeg={1.2} showYearSeal nightGlow />
      </div>
    </div>
  );
};
