import React from 'react';
import { COLORS, FONTS } from '../theme';

/**
 * Bowl of boiled figs & banana roots (bát củ chuối, sung luộc)
 */
export const BowlOfRoots: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#feltShadowSoft)">
    {/* Banana roots & figs mound */}
    <ellipse cx={-28} cy={-8} rx={24} ry={16} fill="#9A835C" />
    <ellipse cx={16} cy={-12} rx={22} ry={15} fill="#B89B6C" />
    <circle cx={-2} cy={-18} r={14} fill="#6F7A48" />
    <circle cx={-34} cy={-16} r={10} fill="#7B8652" />
    <circle cx={28} cy={-16} r={11} fill="#626D3F" />
    <circle cx={6} cy={-6} r={10} fill="#828B59" />
    {/* Chipped ceramic village bowl */}
    <path d="M-64,-6 C-62,48 -34,66 0,66 C34,66 62,48 64,-6 Z" fill="#E8DFCE" />
    <path d="M-64,-6 Q0,8 64,-6" stroke="#4D667B" strokeWidth={5} fill="none" />
    <path d="M-48,22 Q0,34 48,22" stroke="#4D667B" strokeWidth={2.5} strokeDasharray="8 6" fill="none" opacity={0.7} />
    <rect x={-26} y={62} width={52} height={10} rx={4} fill="#CEC2AD" />
    {/* Chopsticks */}
    <line x1={-8} y1={-4} x2={76} y2={-48} stroke="#6A4528" strokeWidth={6} strokeLinecap="round" />
    <line x1={10} y1={0} x2={88} y2={-34} stroke="#835734" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/**
 * Cloth pouch holding 30 silver coins (túi 30 đồng bạc)
 */
export const CoinPouch: React.FC<{ x: number; y: number; scale?: number; label?: string }> = ({
  x,
  y,
  scale = 1,
  label = '30 ĐỒNG',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#feltShadow)">
    {/* Silver coins peeking beside pouch */}
    <circle cx={-48} cy={38} r={18} fill="#D5D2CA" stroke="#8C877C" strokeWidth={2.5} />
    <circle cx={-28} cy={46} r={18} fill="#E5E2DB" stroke="#8C877C" strokeWidth={2.5} />
    <circle cx={-28} cy={46} r={5} fill="#9A9488" />
    {/* Cloth sack */}
    <path
      d="M-32,-24 C-60,4 -66,58 0,62 C66,58 60,4 32,-24 Z"
      fill="#C59D6C"
    />
    <path
      d="M-24,-24 L-36,-48 L0,-38 L36,-48 L24,-24 Z"
      fill="#B08758"
    />
    {/* Crimson tied string */}
    <path d="M-28,-24 Q0,-12 28,-24" stroke={COLORS.threadRed} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M16,-19 C28,-8 36,6 32,20" stroke={COLORS.threadRed} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M14,-19 C20,-2 18,12 10,22" stroke={COLORS.threadRed} strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* Stitched tag */}
    <rect x={-48} y={6} width={96} height={34} rx={6} fill="#FDF8EC" stroke={COLORS.threadRed} strokeWidth={1.8} strokeDasharray="4 3" />
    <text
      x={0}
      y={29}
      textAnchor="middle"
      fontFamily={FONTS.sans}
      fontSize={17}
      fontWeight={800}
      fill={COLORS.inkDark}
    >
      {label}
    </text>
  </g>
);

/**
 * Paper land deed (văn tự 3 sào vườn) with red seal stamp
 */
export const GardenDeed: React.FC<{ x: number; y: number; scale?: number; tilt?: number; label?: string }> = ({
  x,
  y,
  scale = 1,
  tilt = -4,
  label = '3 SÀO VƯỜN',
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`} filter="url(#feltShadow)">
    <rect x={-72} y={-86} width={144} height={172} rx={8} fill="#F9F1DF" stroke="#B69F7E" strokeWidth={2.5} />
    <rect x={-62} y={-76} width={124} height={152} rx={4} fill="none" stroke="#B4232C" strokeWidth={1.6} strokeDasharray="5 4" opacity={0.55} />
    {/* Little tree emblem */}
    <path d="M0,-54 C-16,-54 -22,-36 -14,-24 C-22,-18 -14,-6 0,-8 C14,-6 22,-18 14,-24 C22,-36 16,-54 0,-54 Z" fill="#6F8C58" />
    <rect x={-4} y={-10} width={8} height={22} rx={2} fill="#6E4E2D" />
    {/* Text lines */}
    <text
      x={0}
      y={32}
      textAnchor="middle"
      fontFamily={FONTS.sans}
      fontSize={16}
      fontWeight={800}
      fill={COLORS.inkDark}
    >
      {label}
    </text>
    <line x1={-40} y1={46} x2={40} y2={46} stroke="#8F7A61" strokeWidth={3} strokeLinecap="round" />
    <line x1={-30} y1={58} x2={28} y2={58} stroke="#B59F82" strokeWidth={3} strokeLinecap="round" />
    {/* Red wax/ink stamp */}
    <circle cx={34} cy={62} r={14} fill={COLORS.threadRed} opacity={0.85} />
    <circle cx={34} cy={62} r={10} fill="none" stroke="#FDF2E2" strokeWidth={1.4} strokeDasharray="3 2" />
  </g>
);

/**
 * Thatched village cottage (nhà tranh vách đất)
 */
export const Cottage: React.FC<{ x: number; y: number; scale?: number; dark?: boolean }> = ({
  x,
  y,
  scale = 1,
  dark = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#feltShadow)">
    {/* Walls */}
    <rect x={-130} y={-30} width={260} height={150} rx={6} fill={dark ? '#5D5249' : '#D9C39C'} />
    {/* Door */}
    <rect x={-32} y={24} width={64} height={96} rx={4} fill={dark ? '#2B231D' : '#5E4229'} />
    {/* Window */}
    <rect x={60} y={22} width={44} height={42} rx={3} fill={dark ? '#E8B86A' : '#4E3927'} opacity={dark ? 0.6 : 0.85} />
    <line x1={74} y1={22} x2={74} y2={64} stroke={dark ? '#3B2F26' : '#C8AE86'} strokeWidth={3} />
    <line x1={90} y1={22} x2={90} y2={64} stroke={dark ? '#3B2F26' : '#C8AE86'} strokeWidth={3} />
    {/* Thatched roof */}
    <path d="M-168,-12 L-108,-112 L108,-112 L168,-12 Z" fill={dark ? '#4B4138' : '#AD814C'} />
    <path d="M-158,-22 L-102,-102 L102,-102 L158,-22" stroke={dark ? '#6E6155' : '#CE9F66'} strokeWidth={3} strokeDasharray="10 8" fill="none" opacity={0.7} />
  </g>
);

/**
 * Paper-cut banana tree (cây chuối sân vườn)
 */
export const BananaTree: React.FC<{ x: number; y: number; scale?: number; dim?: number; t?: number }> = ({
  x,
  y,
  scale = 1,
  dim = 0,
  t = 0,
}) => {
  const sway = Math.sin(t * 1.1) * 2.5;
  const leafMain = dim > 0.5 ? '#6B7263' : '#6A8E50';
  const leafSub = dim > 0.5 ? '#585E52' : '#51733B';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${sway}, 0, 120)`} filter="url(#feltShadowSoft)">
      <path d="M-10,120 L-6,-40 L6,-40 L12,120 Z" fill={dim > 0.5 ? '#716A5E' : '#859660'} />
      <path d="M0,-32 C-42,-108 -108,-98 -124,-54 C-86,-62 -44,-50 0,-22 Z" fill={leafMain} />
      <path d="M0,-38 C-14,-118 28,-146 66,-124 C42,-92 22,-58 0,-26 Z" fill={leafSub} />
      <path d="M0,-24 C56,-76 116,-56 128,-10 C86,-22 44,-18 0,-12 Z" fill={leafMain} />
      <path d="M-4,-12 C-58,-34 -102,4 -98,42 C-66,22 -34,10 -4,-2 Z" fill={leafSub} />
    </g>
  );
};

/**
 * Tall rubber plantation tree trunk (cây cao su) for Scene 3
 */
export const RubberTree: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#feltShadowSoft)">
    {/* Slender tall trunk */}
    <path d="M-12,220 L-8,-140 L8,-140 L14,220 Z" fill="#685A4A" />
    {/* Tapping diagonal scar */}
    <path d="M-8,88 L8,108" stroke="#D8CCA8" strokeWidth={4} />
    <path d="M-6,112 L8,118 L4,132 L-4,132 Z" fill="#A89C88" />
    {/* Canopy */}
    <ellipse cx={0} cy={-150} rx={68} ry={48} fill="#70785B" />
    <ellipse cx={-34} cy={-128} rx={48} ry={34} fill="#5C644A" />
    <ellipse cx={36} cy={-128} rx={46} ry={32} fill="#818A69" />
  </g>
);

/**
 * Small warm oil lamp (đèn dầu leo lét)
 */
export const OilLamp: React.FC<{ x: number; y: number; scale?: number; t?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const flicker = 1 + Math.sin(t * 9.5) * 0.08 + Math.sin(t * 14.3) * 0.05;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Warm soft halo */}
      <circle cx={0} cy={-44} r={78 * flicker} fill="#F2B857" opacity={0.22} filter="url(#lampGlow)" />
      {/* Base */}
      <path d="M-32,12 C-32,-18 32,-18 32,12 L24,22 L-24,22 Z" fill="#6C5540" />
      {/* Flame */}
      <path
        d={`M0,${-62 * flicker} C12,-40 10,-24 0,-20 C-10,-24 -12,-40 0,${-62 * flicker} Z`}
        fill="#FFD478"
      />
      <path
        d={`M0,${-48 * flicker} C6,-36 5,-28 0,-24 C-5,-28 -6,-36 0,${-48 * flicker} Z`}
        fill="#FFF8DF"
      />
      {/* Glass chimney */}
      <path
        d="M-16,-14 C-24,-34 -18,-72 -12,-84 L12,-84 C18,-72 24,-34 16,-14 Z"
        fill="rgba(255, 245, 224, 0.28)"
        stroke="rgba(255, 245, 224, 0.65)"
        strokeWidth={2}
      />
    </g>
  );
};

/**
 * Paper-cut crescent moon for Scene 7 night sky
 */
export const CrescentMoon: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} filter="url(#feltShadowSoft)">
    <circle cx={0} cy={0} r={58} fill="#F5E6BE" opacity={0.18} filter="url(#lampGlow)" />
    <path
      d="M12,-48 C-26,-44 -48,-6 -34,30 C-20,60 22,68 48,42 C18,46 -12,24 -14,-8 C-16,-28 -4,-44 12,-48 Z"
      fill="#F5E6BE"
    />
  </g>
);
