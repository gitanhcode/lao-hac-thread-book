import React from 'react';
import { Easing, interpolate } from 'remotion';
import { ConTrai, LaoHac } from '../components/Characters';
import { BananaTree, Cottage, RubberTree } from '../components/Props';
import { COLORS, FONTS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

export const Scene3Son: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(localMs, [durationMs - 450, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Son walks gradually toward the rubber plantation on the right
  const walkProgress = interpolate(localMs, [2200, durationMs - 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const sonX = 460 + walkProgress * 395;
  const sonScale = 1.24 - walkProgress * 0.42;
  const sonY = 1045 - walkProgress * 120;
  const sonOpacity = interpolate(walkProgress, [0.72, 1], [1, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Wedding symbol card fades with red X stroke
  const cardIn = interpolate(localMs, [500, 1100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const strike = interpolate(localMs, [1400, 2100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardFade = interpolate(localMs, [3600, 4500], [1, 0.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity: Math.min(enter, exit) }}
    >
      {/* Distant rubber plantation forest on the right */}
      <g opacity={0.85}>
        <RubberTree x={780} y={760} scale={0.95} />
        <RubberTree x={885} y={725} scale={1.1} />
        <RubberTree x={985} y={775} scale={0.92} />
      </g>

      {/* Village home on the left */}
      <Cottage x={185} y={845} scale={0.85} />
      <BananaTree x={72} y={890} scale={0.82} t={t} />

      {/* Winding paper dirt road receding to rubber plantation */}
      <path
        d="M -20 1235 C 240 1220, 480 1120, 690 1045 C 830 995, 920 960, 1110 950 L 1110 1040 C 920 1060, 820 1140, 660 1230 C 460 1335, 220 1380, -20 1380 Z"
        fill="#CFAF7E"
        filter="url(#feltShadowSoft)"
      />
      <path
        d="M 40 1295 C 320 1265, 560 1145, 980 990"
        fill="none"
        stroke="#F6E9CE"
        strokeWidth={3}
        strokeDasharray="10 14"
        opacity={0.55}
      />

      {/* Wedding card ("không đủ tiền cưới vợ") */}
      <g
        transform={`translate(450, 505) scale(${0.9 + cardIn * 0.1}) rotate(-3)`}
        opacity={cardIn * cardFade}
        filter="url(#feltShadow)"
      >
        <rect x={-165} y={-92} width={330} height={184} rx={12} fill={COLORS.paperWhite} stroke="#B89B74" strokeWidth={2.5} />
        <rect x={-152} y={-79} width={304} height={158} rx={8} fill="none" stroke="rgba(180,35,44,0.38)" strokeWidth={1.8} strokeDasharray="6 6" />
        {/* Two tiny intertwined wedding rings / trầu cau emblem */}
        <circle cx={-28} cy={-24} r={28} fill="none" stroke="#C8913D" strokeWidth={7} />
        <circle cx={28} cy={-24} r={28} fill="none" stroke="#C8913D" strokeWidth={7} />
        {/* Cross-out crimson line cleanly over ONLY the rings icon */}
        <line
          x1={-76}
          y1={-56}
          x2={-76 + strike * 152}
          y2={-56 + strike * 64}
          stroke={COLORS.threadRed}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
        <text
          x={0}
          y={54}
          textAnchor="middle"
          fontFamily={FONTS.sans}
          fontSize={24}
          fontWeight={700}
          fill={COLORS.inkDark}
        >
          Chưa đủ tiền cưới vợ
        </text>
      </g>

      {/* Signpost toward rubber plantation */}
      <g transform="translate(835, 920)" filter="url(#feltShadowSoft)">
        <rect x={-7} y={0} width={14} height={95} rx={3} fill="#6E4E2D" />
        <path d="M-85,-30 L76,-30 L96,-8 L76,14 L-85,14 Z" fill="#F2E4C8" stroke="#806244" strokeWidth={2} />
        <text
          x={-4}
          y={0}
          textAnchor="middle"
          fontFamily={FONTS.sans}
          fontSize={19}
          fontWeight={800}
          fill={COLORS.inkDark}
        >
          CAO SU
        </text>
      </g>

      {/* Low bamboo gate standing behind Lão Hạc */}
      <g filter="url(#feltShadowSoft)">
        <rect x={110} y={1000} width={16} height={195} rx={6} fill="#9C7343" />
        <rect x={318} y={1010} width={16} height={185} rx={6} fill="#9C7343" />
        <rect x={96} y={1070} width={250} height={12} rx={5} fill="#B88D56" />
        <rect x={96} y={1120} width={250} height={12} rx={5} fill="#B88D56" />
      </g>

      {/* Con trai walking away with cloth bundle (tay nải) */}
      <g opacity={sonOpacity}>
        <ConTrai x={sonX} y={sonY} scale={sonScale} walking={walkProgress > 0.02} hasBundle t={t} />
      </g>

      {/* Lão Hạc watching sadly cleanly in front of the bamboo gate */}
      <LaoHac x={225} y={1025} scale={1.38} pose="watching" t={t} />
    </svg>
  );
};
