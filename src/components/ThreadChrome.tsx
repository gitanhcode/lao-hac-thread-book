import React from 'react';
import { Easing, interpolate } from 'remotion';
import { COLORS, FONTS } from '../theme';
import { SceneTiming, SubtitleChunk } from '../types';

interface ThreadChromeProps {
  timeMs: number;
  activeScene: SceneTiming;
  sceneLocalMs: number;
  moodAmountNight: number;
}

/**
 * Top-left persistent label: "Lão Hạc - Nam Cao"
 */
export const CornerLabel: React.FC<{ moodAmountNight: number }> = ({ moodAmountNight }) => {
  const isNight = moodAmountNight > 0.5;
  return (
    <div
      style={{
        position: 'absolute',
        left: 52,
        top: 66,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 20px',
        backgroundColor: isNight ? 'rgba(244, 232, 206, 0.94)' : 'rgba(253, 249, 240, 0.92)',
        borderRadius: 6,
        border: '1.5px solid rgba(120, 92, 68, 0.25)',
        boxShadow: '0 6px 16px rgba(34, 22, 12, 0.2)',
        transform: 'rotate(-1.2deg)',
        zIndex: 40,
      }}
    >
      {/* tiny stitched red dot/knot */}
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: COLORS.threadRed,
          boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.35)',
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.serif,
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: 0.4,
          color: COLORS.inkDark,
          lineHeight: 1.15,
        }}
      >
        Lão Hạc - Nam Cao
      </span>
    </div>
  );
};

/**
 * Short stitched title card pinned at the top of the frame.
 */
export const TitleCard: React.FC<{
  title: string;
  sceneLocalMs: number;
  sceneDurationMs: number;
}> = ({ title, sceneLocalMs, sceneDurationMs }) => {
  const enter = interpolate(sceneLocalMs, [0, 380], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.25)),
  });
  const exit = interpolate(sceneLocalMs, [sceneDurationMs - 320, sceneDurationMs], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(enter, exit);
  const translateY = (1 - enter) * -28;

  return (
    <div
      style={{
        position: 'absolute',
        top: 158,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          position: 'relative',
          padding: '16px 46px',
          backgroundColor: COLORS.paperWhite,
          borderRadius: 10,
          border: '2px dashed rgba(180, 35, 44, 0.55)',
          boxShadow: '0 10px 26px rgba(32, 20, 10, 0.24), inset 0 0 0 4px #F7EFE0',
          transform: 'rotate(0.6deg)',
        }}
      >
        {/* Two tiny red stitches holding the card like pinned paper */}
        <span
          style={{
            position: 'absolute',
            left: 16,
            top: -8,
            width: 4,
            height: 20,
            borderRadius: 2,
            backgroundColor: COLORS.threadRed,
            transform: 'rotate(-14deg)',
          }}
        />
        <span
          style={{
            position: 'absolute',
            right: 16,
            top: -8,
            width: 4,
            height: 20,
            borderRadius: 2,
            backgroundColor: COLORS.threadRed,
            transform: 'rotate(14deg)',
          }}
        />
        <div
          style={{
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 40,
            letterSpacing: 3.2,
            color: COLORS.inkDark,
            lineHeight: 1.2,
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};

/**
 * Bottom white paper subtitle box with active word highlighted in crimson red.
 */
export const SubtitleBox: React.FC<{
  timeMs: number;
  activeScene: SceneTiming;
}> = ({ timeMs, activeScene }) => {
  const chunks = activeScene.chunks;
  if (!chunks || chunks.length === 0) return null;

  // Choose active chunk (hold last chunk slightly during trailing pause)
  let currentChunk: SubtitleChunk | null = null;
  for (let i = 0; i < chunks.length; i++) {
    const ch = chunks[i];
    const nextStart = chunks[i + 1]?.startMs ?? activeScene.endMs + 200;
    if (timeMs >= ch.startMs - 140 && timeMs < nextStart - 40) {
      currentChunk = ch;
      break;
    }
  }
  if (!currentChunk) {
    if (timeMs < chunks[0].startMs && timeMs >= activeScene.startMs + 100) {
      currentChunk = chunks[0];
    } else if (timeMs >= activeScene.audioEndMs - 50 && activeScene.id === 7) {
      currentChunk = chunks[chunks.length - 1];
    } else {
      return null;
    }
  }

  const chunkFadeIn = interpolate(timeMs, [currentChunk.startMs - 140, currentChunk.startMs + 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boxScale = interpolate(timeMs, [currentChunk.startMs - 140, currentChunk.startMs + 100], [0.97, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Only show fade-out at scene end if not the final frame hold
  const fadeOut =
    activeScene.id === 7
      ? 1
      : interpolate(timeMs, [activeScene.endMs - 240, activeScene.endMs], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

  // Determine strictly ONE active word index at any given timestamp
  let activeWordIdx = -1;
  for (let i = 0; i < currentChunk.words.length; i++) {
    const w = currentChunk.words[i];
    const nextW = currentChunk.words[i + 1];
    const endWindow = nextW ? Math.min(w.endMs + 120, nextW.startMs - 1) : w.endMs + 220;
    if (timeMs >= w.startMs - 20 && timeMs <= endWindow) {
      activeWordIdx = i;
      break;
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        bottom: 132,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50,
        opacity: Math.min(chunkFadeIn, fadeOut),
        transform: `scale(${boxScale})`,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 968,
          minHeight: 158,
          padding: '26px 40px',
          backgroundColor: 'rgba(255, 253, 248, 0.96)',
          borderRadius: 18,
          border: '2px solid rgba(130, 102, 76, 0.22)',
          boxShadow: '0 14px 34px rgba(24, 15, 8, 0.28), inset 0 0 0 6px rgba(244, 232, 206, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Subtle stitched inner corner line */}
        <div
          style={{
            position: 'absolute',
            inset: 9,
            borderRadius: 12,
            border: '1.5px dashed rgba(180, 35, 44, 0.28)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 40,
            lineHeight: 1.48,
            fontWeight: 600,
            textAlign: 'center',
            color: '#2E231B',
            wordBreak: 'keep-all',
            textWrap: 'balance',
          }}
        >
          {currentChunk.words.map((w, idx) => {
            const isActive = idx === activeWordIdx;
            const isPast = activeWordIdx !== -1 ? idx < activeWordIdx : timeMs > w.endMs;
            return (
              <span
                key={`${w.startMs}-${idx}`}
                style={{
                  display: 'inline-block',
                  marginRight: idx < currentChunk!.words.length - 1 ? 11 : 0,
                  color: isActive ? COLORS.threadRed : isPast ? '#2A2018' : '#4E4137',
                  fontWeight: isActive ? 800 : 600,
                  transform: isActive ? 'scale(1.06)' : 'scale(1)',
                  transition: 'none',
                  textShadow: isActive ? '0 2px 10px rgba(180, 35, 44, 0.22)' : 'none',
                  borderBottom: isActive ? `3.5px solid ${COLORS.threadRed}` : '3.5px solid transparent',
                  paddingBottom: 2,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ThreadChrome: React.FC<ThreadChromeProps> = ({
  timeMs,
  activeScene,
  sceneLocalMs,
  moodAmountNight,
}) => {
  const sceneDur = activeScene.endMs - activeScene.startMs;
  return (
    <>
      <CornerLabel moodAmountNight={moodAmountNight} />
      <TitleCard
        title={activeScene.titleCard}
        sceneLocalMs={sceneLocalMs}
        sceneDurationMs={sceneDur}
      />
      <SubtitleBox timeMs={timeMs} activeScene={activeScene} />
    </>
  );
};
