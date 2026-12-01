import {continueRender, delayRender, cancelRender, staticFile, useVideoConfig, Easing, interpolate} from 'remotion';
import timeline from './timeline.json';

export const TL = timeline;

// Brand palette sampled from the official Zenov BPO logo.
export const C = {
  bg0: '#020B1C',
  bg1: '#061A3A',
  navy: '#0B2852', // wordmark navy
  slate: '#2E3C55', // dark stroke
  slate2: '#384860',
  blue: '#5B8DE6', // primary stroke
  blueMid: '#3D6BBE',
  blueLight: '#A8C8F8', // light accent stroke
  white: '#FFFFFF',
  text2: 'rgba(255,255,255,0.78)',
  text3: 'rgba(255,255,255,0.55)',
  line: 'rgba(168,200,248,0.20)',
  // functional market colours (up / down indicators only)
  up: '#2BD47D',
  down: '#FF4F5E',
};

export const FONT = "'Poppins', 'Helvetica Neue', Arial, sans-serif";
export const WT = {medium: 500, bold: 700, xbold: 800};

// ---------- fonts ----------
const FONT_FILES: [string, string][] = [
  ['500', 'poppins-latin-500-normal.woff2'],
  ['700', 'poppins-latin-700-normal.woff2'],
  ['800', 'poppins-latin-800-normal.woff2'],
];
let fontsRequested = false;
export const ensureFonts = () => {
  if (fontsRequested || typeof document === 'undefined') return;
  fontsRequested = true;
  const handle = delayRender('Loading Poppins');
  Promise.all(
    FONT_FILES.map(([weight, file]) =>
      new FontFace('Poppins', `url(${staticFile('fonts/' + file)}) format('woff2')`, {weight})
        .load()
        .then((ff) => {
          (document.fonts as unknown as {add: (f: FontFace) => void}).add(ff);
        }),
    ),
  )
    .then(() => continueRender(handle))
    .catch((e) => cancelRender(e));
};
ensureFonts();

// ---------- animation helpers ----------
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const prog = (f: number, start: number, dur: number, easing = easeOut) =>
  interpolate(f, [start, start + dur], [0, 1], {...CL, easing});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- layout ----------
export type Layout = {
  W: number;
  H: number;
  v: boolean; // vertical (9:16)
  padL: number;
  padR: number;
  cw: number; // content width
  hudY: number;
  top: number; // first content line
  bottom: number; // last content line
  tickerY: number;
  tickerH: number;
};

export const useLayout = (): Layout => {
  const {width: W, height: H} = useVideoConfig();
  const v = H > W;
  if (v) {
    // Reels/TikTok safe zone: keep text clear of top ~200px and bottom ~380px UI, right-side buttons.
    const padL = 84;
    const padR = 100;
    return {W, H, v, padL, padR, cw: W - padL - padR, hudY: 196, top: 360, bottom: 1440, tickerY: 1470, tickerH: 62};
  }
  const padL = 72;
  const padR = 72;
  return {W, H, v, padL, padR, cw: W - padL - padR, hudY: 34, top: 150, bottom: 990, tickerY: 1024, tickerH: 56};
};
