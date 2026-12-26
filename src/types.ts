export interface WordTiming {
  text: string;
  startMs: number;
  endMs: number;
}

export interface SubtitleChunk {
  startMs: number;
  endMs: number;
  words: WordTiming[];
}

export type PaletteKey = 'autumn' | 'tragedy' | 'night';

export interface SceneTiming {
  id: number;
  key: string;
  titleCard: string;
  palette: PaletteKey;
  text: string;
  startMs: number;
  audioStartMs: number;
  audioEndMs: number;
  endMs: number;
  audioDurationMs: number;
  wordCount: number;
  words: WordTiming[];
  chunks: SubtitleChunk[];
}

export interface VideoTimings {
  voice: string;
  rate: string;
  fps: number;
  totalDurationMs: number;
  totalDurationS: number;
  totalFrames: number;
  scenes: SceneTiming[];
}
