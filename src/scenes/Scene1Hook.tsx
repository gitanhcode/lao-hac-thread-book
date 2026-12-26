import React from 'react';
import { Easing, interpolate } from 'remotion';
import { LaoHac } from '../components/Characters';
import { BananaTree, BowlOfRoots, CoinPouch, Cottage, GardenDeed } from '../components/Props';
import { COLORS, FONTS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

export const Scene1Hook: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 700], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pouchIn = interpolate(localMs, [2200, 3100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.3)),
  });
  const deedIn = interpolate(localMs, [3600, 4500], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.3)),
  });
  const questionIn = interpolate(localMs, [5800, 6500], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.5)),
  });
  const exit = interpolate(localMs, [durationMs - 450, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const floatA = Math.sin(t * 2.1) * 7;
  const floatB = Math.sin(t * 1.9 + 1.5) * 7;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity: exit }}
    >
      {/* Distant handmade sun disk */}
      <circle cx={820} cy={430} r={118} fill="#FFF2CD" opacity={0.62} />
      <circle cx={820} cy={430} r={142} fill="none" stroke="#E5C07B" strokeWidth={2} strokeDasharray="8 10" opacity={0.6} />

      {/* Background cottage & garden tree */}
      <g opacity={enter} transform={`translate(0, ${(1 - enter) * 28})`}>
        <Cottage x={420} y={845} scale={0.96} />
        <BananaTree x={145} y={830} scale={1.18} t={t} />
      </g>

      {/* Low bamboo side table cleanly beside Lão Hạc */}
      <g transform={`translate(0, ${(1 - enter) * 40})`} filter="url(#feltShadow)">
        <rect x={535} y={1148} width={340} height={32} rx={9} fill="#A37547" />
        <rect x={565} y={1180} width={24} height={95} rx={6} fill="#7B5530" />
        <rect x={820} y={1180} width={24} height={95} rx={6} fill="#7B5530" />
      </g>

      {/* Lão Hạc standing sadly beside his humble meal */}
      <g transform={`translate(0, ${(1 - enter) * 45})`}>
        <LaoHac x={340} y={1000} scale={1.5} pose="sad" t={t} />
      </g>

      {/* Bowl of boiled figs & banana roots resting cleanly ON the table */}
      <g transform={`translate(0, ${(1 - enter) * 35})`}>
        <BowlOfRoots x={705} y={1082} scale={1.22} />
        {/* Tiny stitched label below table */}
        <g transform="translate(705, 1236)">
          <rect x={-136} y={-24} width={272} height={46} rx={8} fill={COLORS.paperWhite} stroke="#B89B74" strokeWidth={1.8} />
          <text
            x={0}
            y={8}
            textAnchor="middle"
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={700}
            fill={COLORS.inkSoft}
          >
            củ chuối · sung luộc
          </text>
        </g>
      </g>

      {/* Floating contrast cards in clean sky space: 30 silver coins & 3 sào vườn */}
      <g
        transform={`translate(710, ${535 + floatA}) scale(${pouchIn})`}
        opacity={pouchIn}
      >
        <CoinPouch x={0} y={0} scale={1.26} label="30 ĐỒNG" />
      </g>
      <g
        transform={`translate(825, ${765 + floatB}) scale(${deedIn})`}
        opacity={deedIn}
      >
        <GardenDeed x={0} y={0} scale={1.06} tilt={6} label="3 SÀO VƯỜN" />
      </g>

      {/* Large stitched question badge */}
      <g
        transform={`translate(285, ${530 + Math.sin(t * 2.8) * 6}) scale(${questionIn})`}
        opacity={questionIn}
        filter="url(#feltShadow)"
      >
        <circle r={72} fill={COLORS.threadRed} stroke="#FDF6E8" strokeWidth={5} />
        <circle r={60} fill="none" stroke="rgba(255,245,230,0.6)" strokeWidth={2} strokeDasharray="6 6" />
        <text
          x={0}
          y={28}
          textAnchor="middle"
          fontFamily={FONTS.serif}
          fontSize={86}
          fontWeight={700}
          fill="#FFF8EC"
        >
          ?
        </text>
      </g>
    </svg>
  );
};
