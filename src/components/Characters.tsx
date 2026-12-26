import React from 'react';
import { COLORS } from '../theme';

interface CharProps {
  x?: number;
  y?: number;
  scale?: number;
  flipX?: boolean;
  t?: number; // seconds for gentle breathing / subtle motion
}

/**
 * LÃO HẠC — consistent felt/paper-cut character:
 * Dark red headscarf (khăn đỏ sẫm), silver beard (râu bạc), brown shirt (áo nâu)
 */
export const LaoHac: React.FC<
  CharProps & {
    pose?: 'idle' | 'sad' | 'crying' | 'offering' | 'watching';
  }
> = ({ x = 0, y = 0, scale = 1, flipX = false, t = 0, pose = 'idle' }) => {
  const breathe = Math.sin(t * 2.1) * 3;
  const headNod =
    pose === 'crying'
      ? 16 + Math.sin(t * 7.5) * 4
      : pose === 'sad'
        ? 8 + Math.sin(t * 1.6) * 2
        : Math.sin(t * 1.3) * 2;
  const bodyLean = pose === 'crying' ? 9 : pose === 'sad' ? 5 : pose === 'offering' ? 4 : 0;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}
      filter="url(#feltShadow)"
    >
      {/* Subtle ground shadow oval */}
      <ellipse cx={0} cy={182} rx={78} ry={16} fill="#1E140C" opacity={0.22} />

      {/* Pants & simple sandals */}
      <path d="M-46,85 L-52,174 L-12,174 L-6,105 L6,105 L14,174 L52,174 L46,85 Z" fill="#3B2D23" />
      <path d="M-48,172 L-10,172" stroke="#6F5744" strokeWidth={6} strokeLinecap="round" />
      <path d="M12,172 L50,172" stroke="#6F5744" strokeWidth={6} strokeLinecap="round" />

      {/* Upper torso (brown peasant áo bà ba) */}
      <g transform={`translate(0, ${breathe}) rotate(${bodyLean}, 0, 85)`}>
        <path
          d="M-64,-8 C-62,-44 -36,-64 0,-64 C36,-64 62,-44 64,-8 L72,96 C48,108 -48,108 -72,96 Z"
          fill={COLORS.laoBrownShirt}
        />
        {/* Shirt stitched edge & center placket */}
        <path
          d="M-60,0 C-58,-34 -34,-54 0,-54 C34,-54 58,-34 60,0 L66,90 C44,100 -44,100 -66,90 Z"
          fill="none"
          stroke="#A88264"
          strokeWidth={2}
          strokeDasharray="6 6"
          opacity={0.55}
        />
        <line x1={0} y1={-56} x2={0} y2={98} stroke={COLORS.laoBrownDark} strokeWidth={4} />
        {/* Tiny wooden buttons */}
        {[-32, -8, 16, 40].map((by) => (
          <circle key={by} cx={-6} cy={by} r={4} fill="#D5B895" />
        ))}
        {/* Waist sash */}
        <path d="M-66,58 Q0,68 66,58 L68,72 Q0,82 -68,72 Z" fill={COLORS.laoBrownDark} opacity={0.85} />

        {/* Arms according to pose */}
        {pose === 'offering' ? (
          <>
            <path
              d="M44,-28 C78,-20 112,-14 142,-6 C148,4 144,18 130,18 C96,18 68,14 40,8 Z"
              fill={COLORS.laoBrownShirt}
            />
            <circle cx={142} cy={6} r={16} fill={COLORS.laoSkin} />
            <path
              d="M-38,-22 C-24,14 34,20 120,16"
              fill="none"
              stroke={COLORS.laoBrownDark}
              strokeWidth={22}
              strokeLinecap="round"
            />
          </>
        ) : pose === 'crying' ? (
          <>
            <path
              d="M-48,-24 C-72,6 -52,44 -18,30 L-10,-46"
              fill={COLORS.laoBrownShirt}
              stroke={COLORS.laoBrownDark}
              strokeWidth={2.5}
            />
            <path
              d="M48,-24 C74,4 58,-34 20,-76"
              fill="none"
              stroke={COLORS.laoBrownShirt}
              strokeWidth={28}
              strokeLinecap="round"
            />
            <circle cx={18} cy={-78} r={15} fill={COLORS.laoSkin} />
          </>
        ) : (
          <>
            <path
              d="M-54,-28 C-74,6 -72,46 -54,74"
              fill="none"
              stroke={COLORS.laoBrownShirt}
              strokeWidth={28}
              strokeLinecap="round"
            />
            <path
              d="M54,-28 C74,6 72,46 54,74"
              fill="none"
              stroke={COLORS.laoBrownShirt}
              strokeWidth={28}
              strokeLinecap="round"
            />
            <circle cx={-54} cy={78} r={14} fill={COLORS.laoSkin} />
            <circle cx={54} cy={78} r={14} fill={COLORS.laoSkin} />
          </>
        )}

        {/* Head & iconic dark red headscarf + silver beard */}
        <g transform={`translate(0, -108) rotate(${headNod}, 0, 42)`}>
          {/* Neck */}
          <rect x={-16} y={32} width={32} height={26} rx={10} fill="#BA8E68" />
          {/* Ears */}
          <circle cx={-46} cy={4} r={12} fill="#BF936D" />
          <circle cx={46} cy={4} r={12} fill="#BF936D" />
          {/* Face oval */}
          <ellipse cx={0} cy={0} rx={45} ry={48} fill={COLORS.laoSkin} />
          {/* Subtle wrinkles */}
          <path d="M-24,-18 Q-14,-23 -4,-18" stroke="#8C6244" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <path d="M4,-18 Q14,-23 24,-18" stroke="#8C6244" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          {/* Eyes */}
          {pose === 'crying' ? (
            <>
              <path d="M-25,-4 Q-16,4 -7,-4" stroke="#2D1F15" strokeWidth={3.5} fill="none" strokeLinecap="round" />
              <path d="M7,-4 Q16,4 25,-4" stroke="#2D1F15" strokeWidth={3.5} fill="none" strokeLinecap="round" />
              {/* Felt teardrop accents */}
              <path
                d={`M-16,${8 + ((t * 36) % 28)} Q-11,${18 + ((t * 36) % 28)} -16,${23 + ((t * 36) % 28)} Q-21,${18 + ((t * 36) % 28)} -16,${8 + ((t * 36) % 28)} Z`}
                fill="#C8DFF0"
              />
              <path
                d={`M16,${14 + ((t * 31 + 10) % 28)} Q21,${24 + ((t * 31 + 10) % 28)} 16,${29 + ((t * 31 + 10) % 28)} Q11,${24 + ((t * 31 + 10) % 28)} 16,${14 + ((t * 31 + 10) % 28)} Z`}
                fill="#C8DFF0"
              />
            </>
          ) : (
            <>
              <ellipse cx={-16} cy={-4} rx={4.5} ry={5} fill="#2A1D14" />
              <ellipse cx={16} cy={-4} rx={4.5} ry={5} fill="#2A1D14" />
              <circle cx={-14.5} cy={-5.5} r={1.6} fill="#FFF7EB" />
              <circle cx={17.5} cy={-5.5} r={1.6} fill="#FFF7EB" />
            </>
          )}
          {/* Silver eyebrows */}
          <path d="M-28,-14 Q-16,-19 -6,-13" stroke={COLORS.laoBeard} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          <path d="M6,-13 Q16,-19 28,-14" stroke={COLORS.laoBeard} strokeWidth={5.5} fill="none" strokeLinecap="round" />
          {/* Gentle nose */}
          <path d="M0,-2 Q5,12 -3,16" stroke="#9B6E4A" strokeWidth={2.8} fill="none" strokeLinecap="round" />

          {/* Iconic flowing SILVER BEARD */}
          <path
            d="M-36,16 C-42,40 -26,72 0,80 C26,72 42,40 36,16 C22,26 10,20 0,24 C-10,20 -22,26 -36,16 Z"
            fill={COLORS.laoBeard}
          />
          <path
            d="M-18,32 C-16,48 -8,64 0,72 M18,32 C16,48 8,64 0,72"
            stroke="#C8C4BA"
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
          {/* Mustache curving gently over mouth */}
          <path
            d="M-24,20 Q-10,12 0,18 Q10,12 24,20 Q12,26 0,22 Q-12,26 -24,20 Z"
            fill="#F4F2ED"
          />
          {/* Small sad mouth when crying */}
          {pose === 'crying' && (
            <path d="M-10,30 Q0,22 10,30" stroke="#5A2825" strokeWidth={3.5} fill="none" strokeLinecap="round" />
          )}

          {/* Iconic DARK RED HEADSCARF (khăn xếp / khăn quấn đỏ sẫm) */}
          <path
            d="M-50,-16 C-56,-52 -28,-74 0,-74 C28,-74 56,-52 50,-16 C30,-28 -30,-28 -50,-16 Z"
            fill={COLORS.headscarfRed}
          />
          {/* Wrapped cloth folds */}
          <path
            d="M-47,-28 Q-8,-48 48,-28"
            fill="none"
            stroke="#A5353B"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d="M-42,-42 Q12,-60 44,-40"
            fill="none"
            stroke="#5D1419"
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Delicate stitch line on headscarf */}
          <path
            d="M-44,-24 Q0,-36 44,-24"
            fill="none"
            stroke="#E8B9B2"
            strokeWidth={1.6}
            strokeDasharray="4 6"
            opacity={0.55}
          />
        </g>
      </g>
    </g>
  );
};

/**
 * CẬU VÀNG — loyal golden-yellow felt dog with floppy ears, curved tail, and red collar thread.
 */
export const CauVang: React.FC<CharProps & { wagging?: boolean; lookingUp?: boolean }> = ({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  t = 0,
  wagging = true,
  lookingUp = false,
}) => {
  const wag = wagging ? Math.sin(t * 6.5) * 14 : Math.sin(t * 1.4) * 3;
  const headTilt = lookingUp ? -14 : Math.sin(t * 1.8) * 3;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}
      filter="url(#feltShadow)"
    >
      <ellipse cx={0} cy={88} rx={72} ry={14} fill="#1E140C" opacity={0.22} />
      {/* Tail */}
      <g transform={`translate(-56, 22) rotate(${wag}, 0, 0)`}>
        <path
          d="M0,0 C-32,-4 -48,-36 -28,-58 C-14,-42 -8,-18 10,-6 Z"
          fill={COLORS.cauVangFur}
        />
        <path d="M-24,-46 C-30,-30 -18,-14 -4,-6" stroke={COLORS.cauVangLight} strokeWidth={3} fill="none" strokeDasharray="5 5" opacity={0.65} />
      </g>
      {/* Back leg */}
      <ellipse cx={-28} cy={56} rx={26} ry={34} fill={COLORS.cauVangShade} />
      <rect x={-36} y={70} width={28} height={18} rx={9} fill={COLORS.cauVangFur} />
      {/* Body */}
      <path
        d="M-56,42 C-58,-6 -18,-28 24,-18 C54,-10 62,22 50,58 C34,80 -44,82 -56,42 Z"
        fill={COLORS.cauVangFur}
      />
      {/* Warm cream chest patch */}
      <path
        d="M10,-8 C32,-6 44,18 36,52 C20,62 2,52 -2,26 C-4,8 2,-6 10,-8 Z"
        fill={COLORS.cauVangLight}
        opacity={0.75}
      />
      {/* Front paws */}
      <rect x={16} y={40} width={20} height={46} rx={10} fill={COLORS.cauVangFur} />
      <rect x={36} y={44} width={18} height={42} rx={9} fill={COLORS.cauVangShade} />
      <ellipse cx={30} cy={84} rx={14} ry={8} fill={COLORS.cauVangLight} />
      <ellipse cx={48} cy={84} rx={13} ry={8} fill={COLORS.cauVangFur} />
      {/* Red thread collar */}
      <path
        d="M-6,-14 Q24,4 50,-16"
        fill="none"
        stroke={COLORS.threadRed}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <circle cx={26} cy={-1} r={6} fill="#E7C266" stroke={COLORS.headscarfRed} strokeWidth={2} />

      {/* Head */}
      <g transform={`translate(28, -42) rotate(${headTilt}, 0, 26)`}>
        {/* Back ear */}
        <path d="M-24,-22 C-42,-16 -46,18 -26,18 Z" fill={COLORS.cauVangShade} />
        {/* Head shape */}
        <ellipse cx={0} cy={0} rx={36} ry={32} fill={COLORS.cauVangFur} />
        {/* Muzzle */}
        <ellipse cx={28} cy={8} rx={22} ry={16} fill={COLORS.cauVangLight} />
        {/* Nose */}
        <ellipse cx={45} cy={3} rx={8} ry={6} fill="#2A1E15" />
        {/* Gentle smile */}
        <path d="M24,16 Q35,22 42,12" stroke="#3B2A1E" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        {/* Eye */}
        <circle cx={14} cy={-6} r={5} fill="#241810" />
        <circle cx={16} cy={-8} r={1.8} fill="#FFF8EC" />
        {/* Floppy front ear */}
        <path d="M-12,-24 C-32,-20 -38,24 -12,26 C-2,16 0,-12 -12,-24 Z" fill={COLORS.cauVangShade} />
        <path d="M-12,-18 C-24,-10 -26,14 -14,18" stroke="#F6DFB0" strokeWidth={1.6} strokeDasharray="4 4" fill="none" opacity={0.5} />
      </g>
    </g>
  );
};

/**
 * CON TRAI — young man leaving for the rubber plantation with a cloth bundle (tay nải).
 */
export const ConTrai: React.FC<CharProps & { walking?: boolean; hasBundle?: boolean }> = ({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  t = 0,
  walking = true,
  hasBundle = true,
}) => {
  const step = walking ? Math.sin(t * 4.5) * 16 : 0;
  const bob = walking ? Math.abs(Math.sin(t * 4.5)) * -6 : Math.sin(t * 2.0) * 2;

  return (
    <g
      transform={`translate(${x}, ${y + bob}) scale(${flipX ? -scale : scale}, ${scale})`}
      filter="url(#feltShadow)"
    >
      <ellipse cx={0} cy={176 - bob} rx={58} ry={13} fill="#1E140C" opacity={0.22} />

      {/* Walking legs */}
      <g transform={`rotate(${step}, 0, 82)`}>
        <rect x={-26} y={82} width={28} height={90} rx={12} fill={COLORS.sonPants} />
      </g>
      <g transform={`rotate(${-step}, 0, 82)`}>
        <rect x={-2} y={82} width={28} height={90} rx={12} fill="#312A22" />
      </g>

      {/* Bundle stick (tay nải đi đồn điền cao su) */}
      {hasBundle && (
        <g transform="rotate(-12, 0, -40)">
          <line x1={-110} y1={-48} x2={80} y2={-48} stroke="#6E4E2D" strokeWidth={8} strokeLinecap="round" />
          {/* Cloth bundle hanging behind */}
          <path
            d="M-118,-44 C-132,2 -106,36 -74,30 C-50,24 -52,-20 -72,-44 Z"
            fill="#A84C3F"
          />
          <path d="M-104,-40 Q-88,-10 -78,24" stroke="#EBCFC7" strokeWidth={2} strokeDasharray="4 5" fill="none" opacity={0.55} />
          <circle cx={-95} cy={-48} r={9} fill="#C46A5A" />
        </g>
      )}

      {/* Shirt torso */}
      <path
        d="M-46,-16 C-44,-46 -26,-62 0,-62 C26,-62 44,-46 46,-16 L50,86 C26,96 -26,96 -50,86 Z"
        fill={COLORS.sonShirt}
      />
      <path d="M-42,80 Q0,90 42,80" stroke="#A8AA8E" strokeWidth={2} strokeDasharray="5 5" fill="none" opacity={0.5} />
      {/* Arm holding stick */}
      <path d="M22,-32 C42,-44 54,-46 66,-42" stroke={COLORS.sonShirt} strokeWidth={22} strokeLinecap="round" fill="none" />
      <circle cx={68} cy={-41} r={12} fill="#CC9F77" />

      {/* Head */}
      <g transform="translate(0, -104)">
        <rect x={-14} y={28} width={28} height={24} rx={8} fill="#BD916B" />
        <ellipse cx={0} cy={0} rx={38} ry={41} fill="#CC9F77" />
        {/* Hair */}
        <path
          d="M-40,-8 C-42,-44 -16,-54 4,-52 C28,-50 42,-34 38,-10 C22,-24 -12,-24 -40,-8 Z"
          fill="#2D231B"
        />
        {/* Profile/3/4 eye looking forward */}
        <circle cx={14} cy={-2} r={4} fill="#211811" />
        <path d="M6,-12 Q15,-16 24,-11" stroke="#2D231B" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <path d="M6,18 Q16,20 22,16" stroke="#7A4C36" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/**
 * ÔNG GIÁO — consistent felt/paper-cut character:
 * Round glasses (đeo kính), blue traditional tunic (áo dài xanh)
 */
export const OngGiao: React.FC<
  CharProps & { pose?: 'calm' | 'comforting' | 'receiving' | 'shocked' }
> = ({ x = 0, y = 0, scale = 1, flipX = false, t = 0, pose = 'calm' }) => {
  const breathe = Math.sin(t * 1.9 + 1) * 2.5;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}
      filter="url(#feltShadow)"
    >
      <ellipse cx={0} cy={186} rx={72} ry={15} fill="#1E140C" opacity={0.22} />

      {/* Cream trousers beneath áo dài slits */}
      <path d="M-38,118 L-40,180 L-8,180 L-6,120 L6,120 L8,180 L40,180 L38,118 Z" fill="#EAE2D2" />

      <g transform={`translate(0, ${breathe})`}>
        {/* Iconic BLUE ÁO DÀI */}
        <path
          d="M-56,-14 C-54,-46 -32,-64 0,-64 C32,-64 54,-46 56,-14 L68,144 C36,154 10,152 4,146 L0,104 L-4,146 C-10,152 -36,154 -68,144 Z"
          fill={COLORS.ongGiaoBlue}
        />
        {/* Traditional collar & stitched diagonal button flap */}
        <path d="M-16,-64 Q0,-56 16,-64 L16,-48 Q0,-40 -16,-48 Z" fill={COLORS.ongGiaoBlueDark} />
        <path d="M4,-54 Q26,-40 34,-12 L34,88" stroke={COLORS.ongGiaoBlueDark} strokeWidth={3.5} fill="none" />
        <path
          d="M-58,136 Q-32,146 -10,142 M10,142 Q32,146 58,136"
          stroke="#A8C6DC"
          strokeWidth={2}
          strokeDasharray="5 5"
          fill="none"
          opacity={0.55}
        />
        {/* Buttons */}
        {[-44, -28, -10].map((by, i) => (
          <circle key={by} cx={16 + i * 7} cy={by} r={3.2} fill="#E7D8B6" />
        ))}

        {/* Arms */}
        {pose === 'comforting' ? (
          <>
            <path
              d="M-46,-26 C-82,-18 -114,4 -138,18"
              stroke={COLORS.ongGiaoBlue}
              strokeWidth={26}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={-140} cy={20} r={14} fill="#D4AA84" />
            <path
              d="M46,-26 C64,12 58,52 46,76"
              stroke={COLORS.ongGiaoBlue}
              strokeWidth={25}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={46} cy={80} r={13} fill="#D4AA84" />
          </>
        ) : pose === 'receiving' ? (
          <>
            <path
              d="M-44,-24 C-78,-14 -108,-6 -136,4"
              stroke={COLORS.ongGiaoBlue}
              strokeWidth={26}
              strokeLinecap="round"
              fill="none"
            />
            <circle cx={-138} cy={6} r={14} fill="#D4AA84" />
          </>
        ) : (
          <>
            <path d="M-48,-26 C-66,14 -60,52 -46,78" stroke={COLORS.ongGiaoBlue} strokeWidth={25} strokeLinecap="round" fill="none" />
            <path d="M48,-26 C66,14 60,52 46,78" stroke={COLORS.ongGiaoBlue} strokeWidth={25} strokeLinecap="round" fill="none" />
            <circle cx={-46} cy={82} r={13} fill="#D4AA84" />
            <circle cx={46} cy={82} r={13} fill="#D4AA84" />
          </>
        )}

        {/* Head with neat hair & iconic ROUND GLASSES */}
        <g transform="translate(0, -108)">
          <rect x={-14} y={28} width={28} height={24} rx={8} fill="#C49973" />
          <circle cx={-40} cy={2} r={10} fill="#C79C76" />
          <circle cx={40} cy={2} r={10} fill="#C79C76" />
          <ellipse cx={0} cy={0} rx={40} ry={43} fill="#D4AA84" />
          {/* Neat parted hair */}
          <path
            d="M-41,-6 C-44,-46 -18,-56 2,-54 C28,-52 44,-36 41,-6 C26,-26 -6,-26 -41,-6 Z"
            fill="#2B241E"
          />
          {/* Eyes */}
          <circle cx={-15} cy={-2} r={pose === 'shocked' ? 5.5 : 3.8} fill="#211811" />
          <circle cx={15} cy={-2} r={pose === 'shocked' ? 5.5 : 3.8} fill="#211811" />
          {/* Iconic ROUND GLASSES */}
          <circle cx={-15} cy={-2} r={14} fill="rgba(235, 246, 255, 0.25)" stroke="#2F2822" strokeWidth={3.2} />
          <circle cx={15} cy={-2} r={14} fill="rgba(235, 246, 255, 0.25)" stroke="#2F2822" strokeWidth={3.2} />
          <line x1={-1} y1={-2} x2={1} y2={-2} stroke="#2F2822" strokeWidth={3.2} />
          <line x1={-29} y1={-4} x2={-40} y2={-2} stroke="#2F2822" strokeWidth={2.5} />
          <line x1={29} y1={-4} x2={40} y2={-2} stroke="#2F2822" strokeWidth={2.5} />
          {/* Eyebrows */}
          <path
            d={pose === 'shocked' ? 'M-26,-22 Q-15,-29 -5,-22' : 'M-25,-19 Q-15,-22 -6,-18'}
            stroke="#2B241E"
            strokeWidth={3.2}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={pose === 'shocked' ? 'M5,-22 Q15,-29 26,-22' : 'M6,-18 Q15,-22 25,-19'}
            stroke="#2B241E"
            strokeWidth={3.2}
            fill="none"
            strokeLinecap="round"
          />
          {/* Mouth */}
          {pose === 'shocked' ? (
            <ellipse cx={0} cy={22} rx={8} ry={9} fill="#5E352A" />
          ) : (
            <path d="M-11,20 Q0,24 11,20" stroke="#7A4C36" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
    </g>
  );
};

/**
 * BINH TƯ — consistent felt/paper-cut character:
 * Spiky hair (tóc dựng), thick mustache (ria mép), holding folded dog-bait packet.
 */
export const BinhTu: React.FC<CharProps & { holdingPacket?: boolean }> = ({
  x = 0,
  y = 0,
  scale = 1,
  flipX = false,
  t = 0,
  holdingPacket = true,
}) => {
  const sway = Math.sin(t * 2.4) * 2;
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flipX ? -scale : scale}, ${scale})`}
      filter="url(#feltShadow)"
    >
      <ellipse cx={0} cy={176} rx={68} ry={14} fill="#1E140C" opacity={0.24} />
      {/* Trousers */}
      <path d="M-40,86 L-44,170 L-8,170 L-4,104 L4,104 L10,170 L44,170 L40,86 Z" fill="#2E2B28" />

      <g transform={`translate(0, ${sway})`}>
        {/* Angular faded slate shirt */}
        <path
          d="M-58,-12 L-48,-58 L48,-58 L58,-12 L62,92 L-62,92 Z"
          fill={COLORS.binhTuShirt}
        />
        <path d="M-52,-48 L52,-48" stroke="#8E908B" strokeWidth={2} strokeDasharray="5 5" opacity={0.45} />
        <line x1={0} y1={-58} x2={0} y2={92} stroke="#3B3D3A" strokeWidth={4} />

        {/* Arm holding folded bait packet */}
        <path
          d="M-46,-26 C-80,-12 -106,-10 -128,-4"
          stroke={COLORS.binhTuShirt}
          strokeWidth={24}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={-130} cy={-4} r={14} fill="#BF926D" />
        {holdingPacket && (
          <g transform="translate(-148, -18) rotate(-14)">
            <polygon points="0,0 38,-6 44,24 -4,30" fill="#E8DCC4" stroke="#8F7D62" strokeWidth={2} />
            <line x1={0} y1={0} x2={44} y2={24} stroke="#9E8B70" strokeWidth={1.6} />
            <line x1={38} y1={-6} x2={-4} y2={30} stroke="#9E8B70" strokeWidth={1.6} />
            <circle cx={20} cy={12} r={5} fill={COLORS.threadRed} opacity={0.85} />
          </g>
        )}

        {/* Angular head with iconic SPIKY HAIR + MUSTACHE */}
        <g transform="translate(0, -106)">
          <rect x={-14} y={28} width={28} height={22} rx={6} fill="#AE825F" />
          <path
            d="M-38,-22 L38,-22 L34,26 L12,42 L-12,42 L-34,26 Z"
            fill="#C1946E"
          />
          {/* Iconic SPIKY HAIR (tóc dựng) */}
          <polygon
            points="-42,-16 -46,-36 -28,-32 -22,-60 -6,-38 4,-66 18,-38 34,-58 32,-30 48,-36 40,-12 20,-22 0,-18 -22,-22"
            fill={COLORS.binhTuHair}
          />
          {/* Narrow suspicious eyes */}
          <path d="M-24,-6 L-8,-4" stroke="#1E1712" strokeWidth={4.5} strokeLinecap="round" />
          <path d="M8,-4 L24,-6" stroke="#1E1712" strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={-15} cy={1} r={3.5} fill="#1E1712" />
          <circle cx={15} cy={1} r={3.5} fill="#1E1712" />
          {/* Iconic thick dark MUSTACHE (ria mép) */}
          <path
            d="M-30,22 Q-14,10 0,16 Q14,10 30,22 Q16,28 0,22 Q-16,28 -30,22 Z"
            fill="#1E1915"
          />
          <path d="M-10,29 L12,26" stroke="#4F2E22" strokeWidth={3} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
