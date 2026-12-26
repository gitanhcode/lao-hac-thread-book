import React from 'react';
import { Easing, interpolate } from 'remotion';
import { BinhTu, OngGiao } from '../components/Characters';
import { GardenDeed, OilLamp } from '../components/Props';
import { COLORS, FONTS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

/**
 * Scene 6 — The twist & final truth:
 *  Part A: Binh Tư (spiky hair, mustache) reveals the dog-bait packet; ông giáo is shocked.
 *  Part B: Dignified quiet still-life — flickering oil lamp, neatly folded dark red headscarf,
 *          and spotless intact garden deed ("3 SÀO VƯỜN"), conveying honor without graphic imagery.
 */
export const Scene6Twist: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 550], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(localMs, [durationMs - 550, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const splitMs = durationMs * 0.42;
  const partAOpacity = interpolate(localMs, [splitMs - 600, splitMs + 250], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const partBOpacity = interpolate(localMs, [splitMs - 100, splitMs + 750], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shockPop = interpolate(localMs, [1400, 1950], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.6)),
  });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity: Math.min(enter, exit) }}
    >
      {/* Part A: Binh Tư whispering about dog bait, Ông giáo stunned */}
      <g opacity={partAOpacity}>
        {/* Muted diagonal backdrop shadow split */}
        <polygon points="0,340 1080,440 1080,1360 0,1360" fill="#50473F" opacity={0.34} />

        {/* Ông giáo shocked */}
        <OngGiao x={285} y={995} scale={1.52} pose="shocked" t={t} />

        {/* Binh Tư (spiky hair, mustache, holding dog-bait packet) */}
        <BinhTu x={785} y={1000} scale={1.54} holdingPacket t={t} />

        {/* Stitched exclamation card between them */}
        <g
          transform={`translate(525, ${620 + Math.sin(t * 3.1) * 5}) scale(${shockPop})`}
          opacity={shockPop}
          filter="url(#feltShadow)"
        >
          <rect x={-120} y={-88} width={240} height={152} rx={16} fill={COLORS.paperWhite} stroke={COLORS.threadRed} strokeWidth={3} strokeDasharray="8 6" />
          <text
            x={0}
            y={-6}
            textAnchor="middle"
            fontFamily={FONTS.serif}
            fontSize={72}
            fontWeight={700}
            fill={COLORS.threadRed}
          >
            !
          </text>
          <text
            x={0}
            y={40}
            textAnchor="middle"
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={800}
            fill={COLORS.inkDark}
          >
            Xin bả chó?
          </text>
        </g>
      </g>

      {/* Part B: Quiet dignity — oil lamp, intact deed, neatly folded dark red headscarf */}
      <g opacity={partBOpacity}>
        {/* Soft vertical silver moonlight / remembrance shaft */}
        <polygon
          points="330,300 750,300 880,1320 200,1320"
          fill="#EDE2CC"
          opacity={0.09}
        />

        {/* Quiet dark wooden altar/table */}
        <g filter="url(#feltShadowDeep)">
          <rect x={125} y={1065} width={830} height={44} rx={10} fill="#3D322B" />
          <rect x={175} y={1109} width={30} height={160} rx={6} fill="#2B231E" />
          <rect x={875} y={1109} width={30} height={160} rx={6} fill="#2B231E" />
        </g>

        {/* Warm flickering oil lamp */}
        <OilLamp x={275} y={1044} scale={1.45} t={t} />

        {/* Spotless intact Garden Deed standing proud in the warm light */}
        <GardenDeed x={545} y={890} scale={1.68} tilt={-2} label="3 SÀO VƯỜN" />

        {/* Neatly folded iconic DARK RED HEADSCARF (symbolizing Lão Hạc's honor & farewell) */}
        <g transform="translate(790, 1020)" filter="url(#feltShadow)">
          <path d="M-86,10 C-88,-24 -52,-38 0,-38 C52,-38 88,-24 86,10 L80,40 L-80,40 Z" fill={COLORS.headscarfRed} />
          <path d="M-76,-4 Q0,-22 76,-4" stroke="#A6353C" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M-74,16 Q0,2 74,16" stroke="#5A1318" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M-68,6 Q0,-6 68,6" stroke="#EABCB5" strokeWidth={1.8} strokeDasharray="5 6" fill="none" opacity={0.55} />
        </g>

        {/* Dignified caption ribbon */}
        <g transform="translate(540, 560)" filter="url(#feltShadow)">
          <rect x={-285} y={-44} width={570} height={88} rx={12} fill="rgba(253, 249, 240, 0.94)" stroke={COLORS.threadRed} strokeWidth={2} strokeDasharray="7 5" />
          <text
            x={0}
            y={-2}
            textAnchor="middle"
            fontFamily={FONTS.serifItalic}
            fontSize={30}
            fontWeight={600}
            fill={COLORS.inkDark}
          >
            Giữ trọn mảnh vườn cho con
          </text>
          <text
            x={0}
            y={30}
            textAnchor="middle"
            fontFamily={FONTS.sans}
            fontSize={22}
            fontWeight={700}
            fill={COLORS.threadRed}
          >
            và giữ sạch lòng tự trọng
          </text>
        </g>
      </g>
    </svg>
  );
};
