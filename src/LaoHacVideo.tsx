import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FallingLeaves } from './components/FallingLeaves';
import { PaperDefs } from './components/PaperDefs';
import { RedThread } from './components/RedThread';
import { ThreadChrome } from './components/ThreadChrome';
import timingsData from './data/timings.json';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Cover } from './scenes/Scene2Cover';
import { Scene3Son } from './scenes/Scene3Son';
import { Scene4CauVang } from './scenes/Scene4CauVang';
import { Scene5Entrust } from './scenes/Scene5Entrust';
import { Scene6Twist } from './scenes/Scene6Twist';
import { Scene7Ending } from './scenes/Scene7Ending';
import { getBackdropColors } from './theme';
import { VideoTimings } from './types';

export const timings = timingsData as VideoTimings;

export const LaoHacVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;
  const t = frame / fps;

  const scenes = timings.scenes;
  const sceneStarts = scenes.map((s) => s.startMs);
  const sceneEnds = scenes.map((s) => s.endMs);

  let activeIdx = scenes.findIndex((s) => timeMs >= s.startMs && timeMs < s.endMs);
  if (activeIdx === -1) activeIdx = scenes.length - 1;
  const activeScene = scenes[activeIdx];
  const sceneLocalMs = Math.max(0, timeMs - activeScene.startMs);
  const sceneDurationMs = Math.max(1, activeScene.endMs - activeScene.startMs);

  const colors = getBackdropColors(timeMs, sceneStarts, sceneEnds);

  return (
    <AbsoluteFill
      style={{
        width: 1080,
        height: 1920,
        background: `linear-gradient(180deg, ${colors.top} 0%, ${colors.mid} 55%, ${colors.bottom} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* Shared SVG filters + paper-cut layered backdrop hills & texture */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0 }}
      >
        <PaperDefs />

        {/* Subtle cotton-linen & handmade paper grain overlay */}
        <rect x={0} y={0} width={1080} height={1920} fill="url(#linenPattern)" />

        {/* Subtle stitched book margin frame */}
        <rect
          x={28}
          y={28}
          width={1024}
          height={1864}
          rx={24}
          fill="none"
          stroke={colors.moodAmountNight > 0.5 ? 'rgba(235, 222, 196, 0.22)' : 'rgba(90, 62, 38, 0.18)'}
          strokeWidth={2.5}
          strokeDasharray="10 12"
        />

        {/* Layered paper-cut hills along lower ground */}
        <path
          d="M-40,1260 C210,1170 430,1285 680,1210 C860,1155 980,1220 1120,1190 L1120,1960 L-40,1960 Z"
          fill={colors.hill1}
          filter="url(#feltShadowSoft)"
        />
        <path
          d="M-40,1360 C250,1300 540,1410 820,1330 C950,1295 1030,1340 1120,1320 L1120,1960 L-40,1960 Z"
          fill={colors.hill2}
          filter="url(#feltShadow)"
        />

        {/* Subtle warm handmade paper grain across background */}
        <rect
          x={0}
          y={0}
          width={1080}
          height={1920}
          fill="#FFFFFF"
          opacity={0.01}
          filter="url(#paperGrain)"
        />
      </svg>

      {/* Active scene stage */}
      {activeScene.id === 1 && <Scene1Hook localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 2 && <Scene2Cover localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 3 && <Scene3Son localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 4 && <Scene4CauVang localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 5 && <Scene5Entrust localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 6 && <Scene6Twist localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}
      {activeScene.id === 7 && <Scene7Ending localMs={sceneLocalMs} durationMs={sceneDurationMs} t={t} />}

      {/* Falling paper-cut leaves */}
      <FallingLeaves frame={frame} fps={fps} colors={colors} />

      {/* Continuous crimson thread stitching scenes together */}
      <RedThread
        timeMs={timeMs}
        activeScene={activeScene}
        sceneLocalMs={sceneLocalMs}
        sceneDurationMs={sceneDurationMs}
      />

      {/* Soft book edge vignette */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 30 }}
      >
        <rect x={0} y={0} width={1080} height={1920} fill="url(#bookVignette)" />
      </svg>

      {/* Top-left label, pinned title card, bottom white active-word subtitle box */}
      <ThreadChrome
        timeMs={timeMs}
        activeScene={activeScene}
        sceneLocalMs={sceneLocalMs}
        moodAmountNight={colors.moodAmountNight}
      />

      {/* Narration + gentle ducked royalty-free background music */}
      <Audio src={staticFile('narration.wav')} volume={1.0} />
      <Audio src={staticFile('bgm.wav')} volume={0.21} />
    </AbsoluteFill>
  );
};
