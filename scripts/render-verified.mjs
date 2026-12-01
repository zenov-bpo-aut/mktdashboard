// Glitch-safe render: frames -> automatic check for Chromium capture tiling -> re-render bad frames -> FFmpeg encode.
// Usage: node scripts/render-verified.mjs Reel out/zenov_trucking_market_update_reel.mp4
import path from 'node:path';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {renderFrames, renderStill, selectComposition} from '@remotion/renderer';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [id = 'Reel', outFile = 'out/zenov_trucking_market_update_reel.mp4'] = process.argv.slice(2);
const HS = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const browserExecutable = process.env.CHROME_PATH || (fs.existsSync(HS) ? HS : undefined);
const frameDir = path.join(root, 'out', `.frames_${id}`);
fs.rmSync(frameDir, {recursive: true, force: true});
fs.mkdirSync(frameDir, {recursive: true});

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const common = {serveUrl, browserExecutable, chromiumOptions: {gl: 'swangle'}};
const inputProps = {withAudio: false};
const composition = await selectComposition({...common, id, inputProps});
const name = (i) => path.join(frameDir, `f${String(i).padStart(5, '0')}.jpeg`);

await renderFrames({
  ...common,
  composition,
  inputProps,
  imageFormat: 'jpeg',
  jpegQuality: 97,
  concurrency: Number(process.env.CONCURRENCY || 4),
  outputDir: frameDir,
  onStart: () => {},
  onFrameUpdate: (n) => process.stdout.write(`\r${id} frames ${n}/${composition.durationInFrames}   `),
});
// normalise file names (Remotion names them element-<n>.jpeg)
for (const f of fs.readdirSync(frameDir)) {
  const m = f.match(/(\d+)\.jpe?g$/);
  if (m && !f.startsWith('f')) fs.renameSync(path.join(frameDir, f), name(Number(m[1])));
}
console.log('');

// Detector: the capture glitch repeats the top-left screen region as tiles. Flag frames whose
// top band reappears (near-identical) one and two tile-heights lower.
const check = () => {
  const py = `
import sys, os, numpy as np
from PIL import Image
d=sys.argv[1]; bad=[]
for f in sorted(os.listdir(d)):
    im=np.asarray(Image.open(os.path.join(d,f)).convert('L').resize((108,192)),dtype=float)
    for per in range(10,96):
        b1=im[4:4+per//2]; b2=im[4+per:4+per+per//2]; b3=im[4+2*per:4+2*per+per//2]
        if b3.shape[0]<per//2: break
        if b1.std()>3 and abs(b1-b2).mean()<2.5 and abs(b1-b3).mean()<2.5: bad.append(int(f[1:6])); break
print(','.join(map(str,bad)))`;
  const outp = execFileSync('python3', ['-I', '-c', py, frameDir]).toString().trim();
  return outp ? outp.split(',').map(Number) : [];
};

let bad = check();
for (let pass = 1; bad.length && pass <= 5; pass++) {
  console.log(`pass ${pass}: re-rendering ${bad.length} glitched frame(s): ${bad.join(' ')}`);
  for (const frame of bad) {
    await renderStill({...common, composition, inputProps, frame, output: name(frame), imageFormat: 'jpeg', jpegQuality: 97});
  }
  bad = check();
}
if (bad.length) throw new Error(`frames still glitched after retries: ${bad}`);
console.log('all frames verified clean');

execFileSync('ffmpeg', [
  '-loglevel', 'error', '-y',
  '-framerate', String(composition.fps), '-i', path.join(frameDir, 'f%05d.jpeg'),
  '-i', path.join(root, 'public/audio/zenov_market_update_mix.wav'),
  '-map', '0:v', '-map', '1:a',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(composition.fps),
  '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-shortest', '-movflags', '+faststart',
  path.join(root, outFile),
]);
fs.rmSync(frameDir, {recursive: true, force: true});
console.log(`${outFile} written`);
