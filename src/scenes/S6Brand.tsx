import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CL, FONT, WT, TL, easeOut, prog, useLayout} from '../theme';
import {COPY, FOOTAGE} from '../content';
import {AnimatedHeadline, FadeUp, Logo, NavyBackground} from '../components/ui';
import {Icon} from '../components/icons';
import {FootageOr, HighwaySide} from '../components/Shots';

const S0 = TL.scenes.brand[0];
const CLOSE = TL.cues.closeReveal - S0;

const TruckShot: React.FC = () => {
  const L = useLayout();
  return (
    <AbsoluteFill>
      <FootageOr src={FOOTAGE.brand}>
        <HighwaySide horizon={L.v ? 0.52 : 0.56} truckX={L.v ? 0.44 : 0.5} roadPos={L.v ? 0.42 : 0.5} truckWidth={L.v ? L.W * 1.08 : L.W * 0.95} push={[1.0, 1.12]} />
      </FootageOr>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,11,28,0.85) 0%, rgba(2,11,28,0.35) 45%, transparent 60%)'}} />
      <div style={{position: 'absolute', left: L.padL, right: L.padR, top: L.v ? L.top : L.top}}>
        <AnimatedHeadline lines={COPY.brand.headline} accentWords={['STRONGER', 'LOGISTICS']} start={TL.cues.brandHeadline - S0} size={L.v ? 74 : 66} stagger={4} style={{textShadow: '0 8px 30px rgba(0,0,0,0.5)'}} />
      </div>
    </AbsoluteFill>
  );
};

// faint oversized strokes echoing the logo mark
const BrandStrokes: React.FC = () => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const p = prog(f, 0, 40);
  const s = Math.max(W, H);
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}} viewBox={`0 0 ${W} ${H}`}>
      <g opacity={0.12} transform={`translate(${W * 0.5} ${H * 0.62 + (1 - p) * 60}) scale(${s / 1100})`} strokeLinecap="round" fill="none">
        <path d="M-480 420 L0 -340 L60 -250" stroke={C.blue} strokeWidth={38} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
        <path d="M-260 280 L-30 -80" stroke={C.blueLight} strokeWidth={30} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
        <path d="M110 -150 L480 420" stroke={C.blue} strokeWidth={38} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
        <path d="M170 -260 L420 140" stroke={C.slate2} strokeWidth={34} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      </g>
    </svg>
  );
};

const Closing: React.FC = () => {
  const f = useCurrentFrame(); // local to closing
  const {fps} = useVideoConfig();
  const L = useLayout();
  const c = COPY.brand;
  const logoStart = TL.cues.logoReveal - TL.cues.closeReveal;
  const finalStart = TL.cues.finalMessage - TL.cues.closeReveal;
  const ls = spring({frame: f - logoStart, fps, config: {damping: 16, stiffness: 110}});
  const reveal = prog(f, logoStart, 26, easeOut);
  const glow = interpolate(f, [logoStart, logoStart + 20, logoStart + 60], [0, 1, 0.45], CL);
  const logoH = L.v ? 330 : 230;
  const finalP = prog(f, finalStart, 18);
  const lineW = prog(f, finalStart + 6, 24);
  return (
    <AbsoluteFill>
      <NavyBackground grid={0.05} glowX={50} glowY={30} />
      <BrandStrokes />
      <div style={{position: 'absolute', left: L.padL, right: L.v ? L.padL : L.padR, top: L.v ? L.top - 70 : 70, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <div style={{position: 'relative', transform: `scale(${0.82 + 0.18 * ls})`, opacity: reveal, clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`}}>
          <div style={{position: 'absolute', left: '50%', top: '45%', width: logoH * 2.2, height: logoH * 1.6, transform: 'translate(-50%,-50%)', background: `radial-gradient(ellipse, rgba(91,141,230,${0.45 * glow}), transparent 65%)`}} />
          <Logo height={logoH} style={{position: 'relative'}} />
        </div>
        <AnimatedHeadline lines={L.v ? c.headline : ['SMARTER OPERATIONS.', 'STRONGER LOGISTICS BUSINESSES.']} align="center" accentWords={['STRONGER', 'LOGISTICS']} start={logoStart + 18} size={L.v ? 64 : 44} stagger={3} style={{marginTop: L.v ? 44 : 26}} />
        <FadeUp start={logoStart + 36} style={{marginTop: L.v ? 24 : 14}}>
          <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 32 : 26, color: C.blueLight}}>{c.tagline}</div>
        </FadeUp>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: L.v ? 14 : 12, marginTop: L.v ? 44 : 28, maxWidth: L.v ? L.cw : 900}}>
          {c.capabilities.map((cap, i) => {
            const p = prog(f, logoStart + 48 + i * 6, 14);
            return (
              <div key={cap} style={{display: 'flex', alignItems: 'center', gap: 10, padding: L.v ? '14px 22px' : '10px 18px', borderRadius: 40, background: 'rgba(91,141,230,0.12)', border: '1.5px solid rgba(168,200,248,0.28)', opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
                <Icon name="check" size={L.v ? 24 : 20} color={C.blue} />
                <span style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 27 : 21, color: C.white, whiteSpace: 'nowrap'}}>{cap}</span>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: L.v ? 70 : 40, opacity: finalP, transform: `translateY(${(1 - finalP) * 24}px)`}}>
          <div style={{fontFamily: FONT, fontWeight: WT.xbold, fontSize: L.v ? 48 : 38, color: C.white, letterSpacing: '0.01em', lineHeight: 1.15}}>
            {L.v ? (
              <>
                LET&apos;S BUILD MORE
                <br />
                EFFICIENT OPERATIONS.
              </>
            ) : (
              c.final
            )}
          </div>
          <div style={{height: 6, borderRadius: 3, margin: '18px auto 0', width: `${lineW * 70}%`, background: `linear-gradient(90deg, ${C.blueLight}, ${C.blue}, ${C.slate2})`}} />
        </div>
      </div>
      <FadeUp start={finalStart + 10} style={{position: 'absolute', left: L.padL, right: L.padR, bottom: L.v ? L.H - L.bottom - 40 : 34, textAlign: 'center'}}>
        <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 19 : 15, color: C.text3}}>{COPY.source}</div>
      </FadeUp>
    </AbsoluteFill>
  );
};

export const S6Brand: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={CLOSE}>
      <TruckShot />
    </Sequence>
    <Sequence from={CLOSE}>
      <Closing />
    </Sequence>
  </AbsoluteFill>
);
