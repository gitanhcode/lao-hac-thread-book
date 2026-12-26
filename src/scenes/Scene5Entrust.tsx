import React from 'react';
import { Easing, interpolate } from 'remotion';
import { LaoHac, OngGiao } from '../components/Characters';
import { CoinPouch, GardenDeed } from '../components/Props';
import { COLORS, FONTS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

export const Scene5Entrust: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(localMs, [durationMs - 450, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const deedSlide = interpolate(localMs, [1100, 2600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const coinSlide = interpolate(localMs, [3600, 5200], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity: Math.min(enter, exit) }}
    >
      {/* Dim rustic room frame */}
      <rect
        x={76}
        y={420}
        width={928}
        height={880}
        rx={22}
        fill="#7E7368"
        opacity={0.34}
        filter="url(#feltShadowSoft)"
      />
      <rect
        x={96}
        y={440}
        width={888}
        height={840}
        rx={16}
        fill="none"
        stroke="rgba(244, 232, 206, 0.25)"
        strokeWidth={2}
        strokeDasharray="10 10"
      />

      {/* Lão Hạc offering on the left */}
      <LaoHac x={250} y={1020} scale={1.48} pose="offering" t={t} />

      {/* Ông giáo receiving respectfully on the right */}
      <OngGiao x={830} y={1000} scale={1.48} pose="receiving" t={t} />

      {/* Wooden table in the center */}
      <g filter="url(#feltShadow)">
        <rect x={355} y={1095} width={370} height={28} rx={7} fill="#5C4B3E" />
        <rect x={385} y={1123} width={22} height={115} rx={5} fill="#44372D" />
        <rect x={673} y={1123} width={22} height={115} rx={5} fill="#44372D" />
      </g>

      {/* Garden deed entrusted for son */}
      <g
        transform={`translate(${430 + deedSlide * 110}, ${565 + Math.sin(t * 1.9) * 5}) scale(${0.86 + deedSlide * 0.24})`}
        opacity={deedSlide}
      >
        <GardenDeed x={0} y={0} scale={1.15} tilt={-3} label="3 SÀO VƯỜN" />
        <g transform="translate(0, 128)">
          <rect x={-114} y={-22} width={228} height={44} rx={8} fill={COLORS.paperWhite} stroke={COLORS.threadRed} strokeWidth={1.6} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fontFamily={FONTS.sans}
            fontSize={20}
            fontWeight={800}
            fill={COLORS.inkDark}
          >
            ĐỂ DÀNH CHO CON
          </text>
        </g>
      </g>

      {/* 30 silver coins pouch for funeral */}
      <g
        transform={`translate(${430 + coinSlide * 110}, ${855 + Math.sin(t * 2.1 + 1) * 5}) scale(${0.82 + coinSlide * 0.22})`}
        opacity={coinSlide}
      >
        <CoinPouch x={0} y={0} scale={1.22} label="30 ĐỒNG" />
        <g transform="translate(0, 96)">
          <rect x={-96} y={-22} width={192} height={44} rx={8} fill={COLORS.paperWhite} stroke={COLORS.threadRed} strokeWidth={1.6} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fontFamily={FONTS.sans}
            fontSize={20}
            fontWeight={800}
            fill={COLORS.inkDark}
          >
            LO MA CHAY
          </text>
        </g>
      </g>
    </svg>
  );
};
