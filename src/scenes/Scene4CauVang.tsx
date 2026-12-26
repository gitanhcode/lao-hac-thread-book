import React from 'react';
import { Easing, interpolate } from 'remotion';
import { CauVang, LaoHac, OngGiao } from '../components/Characters';
import { BananaTree, Cottage } from '../components/Props';
import { COLORS } from '../theme';

interface SceneProps {
  localMs: number;
  durationMs: number;
  t: number;
}

/**
 * Scene 4 — Two emotional beats:
 *  Part A (warm -> fading): Lão Hạc with loyal cậu Vàng; then cậu Vàng is sold & fades away.
 *  Part B (gray-brown tragedy): Lão Hạc breaks down crying beside ông giáo (glasses, blue áo dài).
 */
export const Scene4CauVang: React.FC<SceneProps> = ({ localMs, durationMs, t }) => {
  const enter = interpolate(localMs, [0, 550], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(localMs, [durationMs - 450, durationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const splitMs = durationMs * 0.48;
  const partAOpacity = interpolate(localMs, [splitMs - 650, splitMs + 250], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const partBOpacity = interpolate(localMs, [splitMs - 100, splitMs + 700], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cậu Vàng walks sadly away / fades during "buộc phải bán nó"
  const dogLeave = interpolate(localMs, [durationMs * 0.25, splitMs], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  const dogX = 690 + dogLeave * 280;
  const dogAlpha = 1 - dogLeave * 0.92;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', inset: 0, opacity: Math.min(enter, exit) }}
    >
      {/* Part A: Lão Hạc & Cậu Vàng */}
      <g opacity={partAOpacity}>
        <Cottage x={540} y={810} scale={1.15} dark={dogLeave > 0.35} />
        <BananaTree x={165} y={850} scale={1.1} dim={dogLeave} t={t} />

        {/* Subtle red leash leading cậu Vàng away */}
        <path
          d={`M ${dogX - 30} 1075 Q ${dogX + 90} 1040, ${dogX + 220} 1000`}
          fill="none"
          stroke={COLORS.threadRed}
          strokeWidth={4.5}
          strokeDasharray="10 8"
          opacity={dogLeave * 0.8}
        />

        {/* Lão Hạc standing warmly then sadly */}
        <LaoHac x={345} y={1020} scale={1.5} pose={dogLeave > 0.2 ? 'sad' : 'idle'} t={t} />

        {/* Loyal Cậu Vàng */}
        <g opacity={dogAlpha}>
          <CauVang
            x={dogX}
            y={1145}
            scale={1.45}
            flipX={dogLeave < 0.35}
            wagging={dogLeave < 0.25}
            lookingUp={dogLeave < 0.25}
            t={t}
          />
        </g>
      </g>

      {/* Part B: Lão Hạc weeping bitterly beside Ông giáo */}
      <g opacity={partBOpacity}>
        {/* Muted paper wall backdrop card */}
        <rect
          x={96}
          y={460}
          width={888}
          height={860}
          rx={22}
          fill="#8E8377"
          opacity={0.42}
          filter="url(#feltShadowSoft)"
        />
        <rect
          x={116}
          y={480}
          width={848}
          height={820}
          rx={16}
          fill="none"
          stroke="rgba(244, 232, 206, 0.25)"
          strokeWidth={2}
          strokeDasharray="10 10"
        />

        {/* Wooden bench silhouette */}
        <rect x={150} y={1210} width={780} height={38} rx={10} fill="#4D4239" filter="url(#feltShadow)" />

        {/* Ông giáo (round glasses, blue áo dài) comforting Lão Hạc */}
        <OngGiao x={715} y={985} scale={1.58} pose="comforting" t={t} />

        {/* Lão Hạc crying like a child */}
        <LaoHac x={365} y={1005} scale={1.62} pose="crying" t={t} />
      </g>
    </svg>
  );
};
