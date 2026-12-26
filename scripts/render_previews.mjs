import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const outDir = path.resolve('out/previews');
fs.mkdirSync(outDir, { recursive: true });

const frames = [
  { name: 's1_hook.png', frame: 215 },
  { name: 's2_cover.png', frame: 445 },
  { name: 's3_son.png', frame: 660 },
  { name: 's4a_vang.png', frame: 895 },
  { name: 's4b_cry.png', frame: 1120 },
  { name: 's5_entrust.png', frame: 1405 },
  { name: 's6a_binhtu.png', frame: 1560 },
  { name: 's6b_truth.png', frame: 1785 },
  { name: 's7a_question.png', frame: 1930 },
  { name: 's7b_outro.png', frame: 2100 },
];

console.log('Bundling Remotion project...');
const bundleLocation = await bundle({
  entryPoint: path.resolve('src/index.ts'),
  onProgress: (p) => {
    if (p === 100) console.log('Bundle ready.');
  },
});

const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'LaoHac',
});

console.log(`Composition: ${composition.id} ${composition.width}x${composition.height} @ ${composition.fps}fps (${composition.durationInFrames} frames)`);

for (const item of frames) {
  const outPath = path.join(outDir, item.name);
  await renderStill({
    composition,
    serveUrl: bundleLocation,
    output: outPath,
    frame: item.frame,
    imageFormat: 'png',
    scale: 0.65,
  });
  console.log(`Rendered ${item.name} (frame ${item.frame})`);
}
console.log('ALL_PREVIEWS_DONE');
