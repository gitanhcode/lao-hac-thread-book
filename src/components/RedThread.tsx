import React from 'react';
import { Easing, interpolate } from 'remotion';
import { COLORS } from '../theme';
import { SceneTiming } from '../types';

interface RedThreadProps {
  timeMs: number;
  activeScene: SceneTiming;
  sceneLocalMs: number;
  sceneDurationMs: number;
}

/**
 * A continuous crimson stitched thread weaving gracefully across every scene,
 * stitching transitions from one handmade book page to the next.
 */
const THREAD_PATHS: Record<number, { d: string; knot?: [number, number] }> = {
  1: {
    d: 'M -40 1320 C 160 1355, 340 1375, 560 1350 C 780 1325, 920 1280, 1120 1255',
    knot: [560, 1350],
  },
  2: {
    d: 'M -40 1255 C 140 1295, 250 1320, 540 1322 C 810 1324, 940 1250, 1120 1210',
    knot: [265, 1300],
  },
  3: {
    d: 'M -40 1210 C 150 1285, 330 1345, 550 1300 C 760 1258, 930 1265, 1120 1290',
    knot: [515, 1308],
  },
  4: {
    d: 'M -40 1290 C 170 1330, 350 1345, 545 1318 C 760 1288, 935 1295, 1120 1275',
    knot: [545, 1318],
  },
  5: {
    d: 'M -40 1275 C 190 1320, 370 1340, 540 1310 C 740 1275, 930 1285, 1120 1305',
    knot: [540, 1310],
  },
  6: {
    d: 'M -40 1305 C 170 1340, 360 1355, 540 1322 C 740 1286, 925 1280, 1120 1245',
    knot: [540, 1322],
  },
  7: {
    d: 'M -40 1245 C 160 1295, 280 1322, 540 1312 C 790 1302, 940 1240, 1120 1190',
    knot: [540, 1312],
  },
};

export const RedThread: React.FC<RedThreadProps> = ({
  timeMs,
  activeScene,
  sceneLocalMs,
  sceneDurationMs,
}) => {
  const spec = THREAD_PATHS[activeScene.id] ?? THREAD_PATHS[1];

  // Thread draws cleanly across the scene during the opening & stays stitched, then gently glides out
  const drawProgress = interpolate(sceneLocalMs, [0, Math.min(2600, sceneDurationMs * 0.45)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const totalLen = 1700;
  const dashOffset = totalLen * (1 - drawProgress);

  // Subtle living needle/knot pulse
  const knotPulse = 1 + 0.08 * Math.sin(timeMs / 420);
  const knotOpacity = interpolate(sceneLocalMs, [1100, 1650], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transition sweep glint right when changing pages
  const transitionPulse = interpolate(sceneLocalMs, [0, 520], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 28,
      }}
    >
      {/* Subtle sewn shadow groove underneath */}
      <path
        d={spec.d}
        fill="none"
        stroke="rgba(30, 14, 12, 0.25)"
        strokeWidth={9}
        strokeLinecap="round"
        strokeDasharray={totalLen}
        strokeDashoffset={dashOffset}
        transform="translate(0, 4)"
      />
      {/* Main crimson thread */}
      <path
        d={spec.d}
        fill="none"
        stroke={COLORS.threadRed}
        strokeWidth={5.5}
        strokeLinecap="round"
        strokeDasharray={totalLen}
        strokeDashoffset={dashOffset}
        filter="url(#threadShadow)"
      />
      {/* Stitched pale highlight thread fiber along the curve */}
      <path
        d={spec.d}
        fill="none"
        stroke="#F6D7D2"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeDasharray="10 14"
        opacity={0.48 * drawProgress}
      />

      {/* Signature stitched cross-knot anchoring the scene */}
      {spec.knot && (
        <g
          transform={`translate(${spec.knot[0]}, ${spec.knot[1]}) scale(${knotPulse})`}
          opacity={knotOpacity}
        >
          <circle r={11} fill={COLORS.threadRed} stroke="#F6E6D4" strokeWidth={2} />
          <path d="M-5 -5 L5 5 M5 -5 L-5 5" stroke="#FDF4E8" strokeWidth={2} strokeLinecap="round" />
        </g>
      )}

      {/* Bright running needle glint during page-turn transition */}
      {transitionPulse > 0.02 && (
        <rect
          x={0}
          y={0}
          width={1080}
          height={1920}
          fill="#FFF4DF"
          opacity={transitionPulse * 0.14}
        />
      )}
    </svg>
  );
};
