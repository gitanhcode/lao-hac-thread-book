import React from 'react';
import { Composition } from 'remotion';
import { LaoHacVideo, timings } from './LaoHacVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LaoHac"
      component={LaoHacVideo}
      durationInFrames={timings.totalFrames}
      fps={timings.fps}
      width={1080}
      height={1920}
    />
  );
};
