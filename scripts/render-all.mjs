// Renders all three deliverables into ./out
// Usage: node scripts/render-all.mjs [square|reel|thumb|stills ...]
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'out');
fs.mkdirSync(out, {recursive: true});
const browserExecutable = process.env.CHROME_PATH || (fs.existsSync('/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell') ? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell' : undefined);
const args = process.argv.slice(2);
const want = (k) => args.length === 0 || args.includes(k);

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const common = {serveUrl, browserExecutable, chromiumOptions: {gl: 'swangle'}};

const video = async (id, file) => {
  const composition = await selectComposition({...common, id, inputProps: {}});
  const t0 = Date.now();
  await renderMedia({
    ...common,
    composition,
    codec: 'h264',
    crf: 16,
    x264Preset: 'slow',
    pixelFormat: 'yuv420p',
    audioCodec: 'aac',
    audioBitrate: '320k',
    imageFormat: 'jpeg',
    jpegQuality: 95,
    concurrency: Number(process.env.CONCURRENCY || 4),
    outputLocation: path.join(out, file),
    onProgress: ({progress}) => process.stdout.write(`\r${id} ${(progress * 100).toFixed(1)}%   `),
  });
  console.log(`\n${file} done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
};

if (want('square')) await video('Square', 'zenov_trucking_market_update_square.mp4');
if (want('reel')) await video('Reel', 'zenov_trucking_market_update_reel.mp4');
if (want('thumb')) {
  const composition = await selectComposition({...common, id: 'Thumbnail'});
  await renderStill({...common, composition, output: path.join(out, 'zenov_trucking_market_update_thumbnail.png'), imageFormat: 'png'});
  console.log('thumbnail done');
}
if (want('thumbsq')) {
  const composition = await selectComposition({...common, id: 'ThumbnailSquare'});
  await renderStill({...common, composition, output: path.join(out, 'zenov_trucking_market_update_thumbnail_square.png'), imageFormat: 'png'});
  console.log('square thumbnail done');
}
if (args.includes('stills')) {
  // QA contact frames
  const frames = (process.env.FRAMES || '75,140,240,320,400,520,640,760,900,1040,1110,1300').split(',').map(Number);
  fs.mkdirSync(path.join(out, 'qa'), {recursive: true});
  for (const id of (process.env.IDS || 'Square,Reel').split(',')) {
    const composition = await selectComposition({...common, id, inputProps: {withAudio: false}});
    for (const frame of frames) {
      await renderStill({...common, composition, frame, inputProps: {withAudio: false}, output: path.join(out, 'qa', `${id}_${String(frame).padStart(4, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 80});
    }
    console.log(`${id} stills done`);
  }
}
