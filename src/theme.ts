import { loadFont as loadBeVietnamPro } from '@remotion/google-fonts/BeVietnamPro';
import { loadFont as loadLora } from '@remotion/google-fonts/Lora';
import { interpolateColors } from 'remotion';

const lora = loadLora('normal', {
  weights: ['500', '600', '700'],
  subsets: ['vietnamese', 'latin'],
});

const loraItalic = loadLora('italic', {
  weights: ['400', '500', '600'],
  subsets: ['vietnamese', 'latin'],
});

const beVietnam = loadBeVietnamPro('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['vietnamese', 'latin'],
});

export const FONTS = {
  serif: lora.fontFamily,
  serifItalic: loraItalic.fontFamily,
  sans: beVietnam.fontFamily,
};

export const COLORS = {
  threadRed: '#B4232C',
  threadRedBright: '#D33A42',
  headscarfRed: '#7E1E24',
  inkDark: '#2F241C',
  inkSoft: '#5A4A3D',
  paperWhite: '#FDF9F0',
  paperCream: '#F4E8CE',
  paperEdge: '#DCC8A2',
  // Autumn
  autumnTop: '#F6EBD2',
  autumnMid: '#E9D3A8',
  autumnBottom: '#D6B682',
  autumnHill1: '#C99E64',
  autumnHill2: '#A97A42',
  // Tragedy (gray-brown)
  tragedyTop: '#C9BFB3',
  tragedyMid: '#9B8F82',
  tragedyBottom: '#6D6257',
  tragedyHill1: '#5E534A',
  tragedyHill2: '#463D36',
  // Night (deep night blue)
  nightTop: '#162136',
  nightMid: '#21314F',
  nightBottom: '#2B3E62',
  nightHill1: '#1A2740',
  nightHill2: '#121B2E',
  // Character swatches (kept consistent everywhere!)
  laoBrownShirt: '#6D4931',
  laoBrownDark: '#4D3220',
  laoBeard: '#ECEAE4',
  laoSkin: '#C99C76',
  cauVangFur: '#D89B39',
  cauVangShade: '#B67B24',
  cauVangLight: '#ECC06C',
  sonShirt: '#7B7D61',
  sonPants: '#423930',
  ongGiaoBlue: '#2E5678',
  ongGiaoBlueDark: '#1F3D57',
  binhTuHair: '#24211E',
  binhTuShirt: '#5F615D',
};

export interface BackdropColors {
  top: string;
  mid: string;
  bottom: string;
  hill1: string;
  hill2: string;
  leafA: string;
  leafB: string;
  leafC: string;
  moodAmountTragedy: number;
  moodAmountNight: number;
}

/**
 * Smoothly interpolate the entire thread-book palette across the 7 scenes:
 * Scenes 1-3: warm autumn cream-yellow
 * Scene 4 second half - Scene 6: gray-brown tragedy
 * Scene 7: deep night blue
 */
export function getBackdropColors(
  timeMs: number,
  sceneStartsMs: number[],
  sceneEndsMs: number[]
): BackdropColors {
  const s3End = sceneEndsMs[2] ?? 28000;
  const s4Start = sceneStartsMs[3] ?? 28000;
  const s4Mid = s4Start + (sceneEndsMs[3] - s4Start) * 0.4;
  const s6End = sceneEndsMs[5] ?? 65000;
  const s7Start = sceneStartsMs[6] ?? 65000;
  const s7WarmIn = s7Start + 1600;

  const stops = [0, s3End - 2200, s4Mid, s6End - 1500, s7WarmIn, s7WarmIn + 10000];
  const clampTime = Math.max(stops[0], Math.min(stops[stops.length - 1], timeMs));

  const top = interpolateColors(clampTime, stops, [
    COLORS.autumnTop,
    '#E8D4AE',
    COLORS.tragedyTop,
    '#8B8178',
    COLORS.nightTop,
    COLORS.nightTop,
  ]);
  const mid = interpolateColors(clampTime, stops, [
    COLORS.autumnMid,
    '#D4B88E',
    COLORS.tragedyMid,
    '#6B6259',
    COLORS.nightMid,
    COLORS.nightMid,
  ]);
  const bottom = interpolateColors(clampTime, stops, [
    COLORS.autumnBottom,
    '#BB9C70',
    COLORS.tragedyBottom,
    '#4A423C',
    COLORS.nightBottom,
    COLORS.nightBottom,
  ]);
  const hill1 = interpolateColors(clampTime, stops, [
    COLORS.autumnHill1,
    '#A88961',
    COLORS.tragedyHill1,
    '#463F3A',
    COLORS.nightHill1,
    COLORS.nightHill1,
  ]);
  const hill2 = interpolateColors(clampTime, stops, [
    COLORS.autumnHill2,
    '#846642',
    COLORS.tragedyHill2,
    '#342E2A',
    COLORS.nightHill2,
    COLORS.nightHill2,
  ]);

  const leafA = interpolateColors(clampTime, stops, [
    '#D37A2E',
    '#BE7639',
    '#8B7B6B',
    '#6D6257',
    '#C9A66B',
    '#B8955A',
  ]);
  const leafB = interpolateColors(clampTime, stops, [
    '#E3A643',
    '#C9974B',
    '#9E9081',
    '#7D7165',
    '#52688C',
    '#4A6082',
  ]);
  const leafC = interpolateColors(clampTime, stops, [
    '#B44C32',
    '#9B543D',
    '#6E594D',
    '#574A43',
    '#9D3842',
    '#9D3842',
  ]);

  const moodAmountTragedy =
    timeMs < s3End - 2200
      ? 0
      : timeMs > s4Mid
        ? timeMs < s6End - 1500
          ? 1
          : Math.max(0, 1 - (timeMs - (s6End - 1500)) / (s7WarmIn - (s6End - 1500)))
        : (timeMs - (s3End - 2200)) / (s4Mid - (s3End - 2200));

  const moodAmountNight =
    timeMs <= s6End - 1500
      ? 0
      : timeMs >= s7WarmIn
        ? 1
        : (timeMs - (s6End - 1500)) / (s7WarmIn - (s6End - 1500));

  return {
    top,
    mid,
    bottom,
    hill1,
    hill2,
    leafA,
    leafB,
    leafC,
    moodAmountTragedy,
    moodAmountNight,
  };
}
