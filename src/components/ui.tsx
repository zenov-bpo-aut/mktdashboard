import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CL, FONT, WT, prog} from '../theme';
import type {Dir} from '../content';

// ---------------------------------------------------------------- AnimatedHeadline
export const AnimatedHeadline: React.FC<{
  lines: string[];
  start: number;
  size: number;
  weight?: number;
  color?: string;
  accent?: string;
  accentWords?: string[];
  stagger?: number;
  lineHeight?: number;
  align?: 'left' | 'center';
  letterSpacing?: string;
  style?: React.CSSProperties;
}> = ({lines, start, size, weight = WT.xbold, color = C.white, accent = C.blueLight, accentWords = [], stagger = 3, lineHeight = 1.02, align = 'left', letterSpacing = '-0.01em', style}) => {
  const f = useCurrentFrame();
  let idx = 0;
  return (
    <div style={{fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight, color, textAlign: align, letterSpacing, ...style}}>
      {lines.map((line, li) => {
        const words = line.split(' ');
        return (
          <div key={li} style={{whiteSpace: 'nowrap'}}>
            {words.map((word, wi) => {
              const p = prog(f, start + idx++ * stagger, 20);
              return (
                <span
                  key={wi}
                  style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: '0.1em 0.02em', margin: '-0.1em -0.02em', marginRight: wi < words.length - 1 ? '0.24em' : '-0.02em'}}
                >
                  <span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 115}%)`, color: accentWords.includes(word) ? accent : undefined}}>{word}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------- FadeUp
export const FadeUp: React.FC<{start: number; dur?: number; dist?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({start, dur = 18, dist = 28, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, start, dur);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dist}px)`, ...style}}>{children}</div>;
};

// ---------------------------------------------------------------- Counter (tabular digits, no jitter)
export const formatNum = (v: number, decimals: number) => v.toFixed(decimals);
export const Digits: React.FC<{text: string; digitWidth?: number}> = ({text, digitWidth = 0.62}) => (
  <>
    {text.split('').map((ch, i) =>
      /[0-9]/.test(ch) ? (
        <span key={i} style={{display: 'inline-block', width: `${digitWidth}em`, textAlign: 'center'}}>{ch}</span>
      ) : (
        <span key={i}>{ch}</span>
      ),
    )}
  </>
);

export const Counter: React.FC<{
  to: number;
  from?: number;
  start: number;
  dur?: number;
  decimals?: number;
  prefix?: string;
  style?: React.CSSProperties;
}> = ({to, from = 0, start, dur = 36, decimals = 2, prefix = '$', style}) => {
  const f = useCurrentFrame();
  const p = prog(f, start, dur);
  const v = from + (to - from) * p;
  return (
    <span style={{fontFamily: FONT, fontWeight: WT.bold, whiteSpace: 'nowrap', ...style}}>
      {prefix}
      <Digits text={formatNum(v, decimals)} />
    </span>
  );
};

// ---------------------------------------------------------------- Triangle indicator
export const Tri: React.FC<{dir: Dir; size: number; color?: string}> = ({dir, size, color}) => (
  <svg width={size} height={size} viewBox="0 0 10 10" style={{display: 'block', flexShrink: 0}}>
    <path d={dir === 'up' ? 'M5 0.8 L9.6 9 L0.4 9Z' : 'M0.4 1 L9.6 1 L5 9.2Z'} fill={color ?? (dir === 'up' ? C.up : C.down)} />
  </svg>
);

// ---------------------------------------------------------------- Change pill
export const ChangePill: React.FC<{dir: Dir; text: string; start: number; size: number; solid?: boolean; style?: React.CSSProperties}> = ({dir, text, start, size, solid, style}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - start, fps, config: {damping: 13, stiffness: 160, mass: 0.7}});
  const col = dir === 'up' ? C.up : C.down;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.32,
        padding: `${size * 0.22}px ${size * 0.5}px`,
        borderRadius: size,
        background: solid ? col : `${col}22`,
        border: `2px solid ${col}${solid ? '' : '88'}`,
        color: solid ? '#03160C' : col,
        fontFamily: FONT,
        fontWeight: WT.bold,
        fontSize: size,
        lineHeight: 1.1,
        whiteSpace: 'nowrap',
        transform: `scale(${s})`,
        transformOrigin: 'left center',
        opacity: Math.min(1, s * 1.5),
        ...style,
      }}
    >
      <Tri dir={dir} size={size * 0.62} color={solid ? '#03160C' : col} />
      {text}
    </div>
  );
};

// ---------------------------------------------------------------- Kicker label
export const Kicker: React.FC<{text: string; start: number; size: number; dot?: boolean; color?: string}> = ({text, start, size, dot = true, color = C.blueLight}) => {
  const f = useCurrentFrame();
  const p = prog(f, start, 16);
  const pulse = 0.55 + 0.45 * Math.abs(Math.sin(f / 9));
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: size * 0.6, opacity: p, transform: `translateX(${(1 - p) * -24}px)`}}>
      {dot && <div style={{width: size * 0.55, height: size * 0.55, borderRadius: 99, background: C.blue, boxShadow: `0 0 ${size}px ${C.blue}`, opacity: pulse}} />}
      <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: size, letterSpacing: '0.16em', color, whiteSpace: 'nowrap'}}>{text}</div>
      <div style={{height: 2, width: size * 3 * p, background: `linear-gradient(90deg, ${C.blue}, transparent)`}} />
    </div>
  );
};

// ---------------------------------------------------------------- Glass panel
export const glass = (radius = 22): React.CSSProperties => ({
  background: 'linear-gradient(160deg, rgba(91,141,230,0.20) 0%, rgba(11,40,82,0.72) 55%, rgba(6,26,58,0.82) 100%)',
  border: '1.5px solid rgba(168,200,248,0.26)',
  borderRadius: radius,
  boxShadow: '0 30px 70px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.10)',
});

// ---------------------------------------------------------------- Backgrounds
export const NavyBackground: React.FC<{grid?: number; glowX?: number; glowY?: number}> = ({grid = 0.07, glowX = 72, glowY = 18}) => {
  const f = useCurrentFrame();
  const drift = f * 0.35;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 70% at ${glowX}% ${glowY}%, #14397A 0%, ${C.bg1} 45%, ${C.bg0} 100%)`}} />
      <AbsoluteFill
        style={{
          opacity: grid,
          backgroundImage: 'linear-gradient(rgba(168,200,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,200,248,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          backgroundPosition: `${drift}px ${drift * 0.4}px`,
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, black 30%, transparent 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
  const f = useCurrentFrame();
  const x = (f * 137) % 512;
  const y = (f * 251) % 512;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
        mixBlendMode: 'overlay',
        backgroundImage: `url(${staticFile('textures/noise.png')})`,
        backgroundPosition: `${x}px ${y}px`,
      }}
    />
  );
};

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.6}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse 75% 70% at 50% 50%, transparent 50%, rgba(1,6,18,${strength}) 100%)`}} />
);

// ---------------------------------------------------------------- Logo
export const Logo: React.FC<{height: number; style?: React.CSSProperties; variant?: 'white' | 'color'}> = ({height, style, variant = 'white'}) => (
  <Img src={staticFile(`brand/zenov_logo_${variant}.png`)} style={{height, width: 'auto', display: 'block', ...style}} />
);

// ---------------------------------------------------------------- Scene fade wrapper
export const SceneFade: React.FC<{dur: number; inF?: number; outF?: number; children: React.ReactNode}> = ({dur, inF = 8, outF = 8, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, inF, dur - outF, dur], [0, 1, 1, 0], CL);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};
