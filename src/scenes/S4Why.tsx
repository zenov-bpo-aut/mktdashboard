import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, CL, FONT, WT, TL, easeInOut, prog, useLayout} from '../theme';
import {COPY} from '../content';
import {AnimatedHeadline, FadeUp, NavyBackground, glass} from '../components/ui';
import {PostsBar} from '../components/DataViz';
import {USMap} from '../components/USMap';

const S0 = TL.scenes.why[0];

export const S4Why: React.FC = () => {
  const f = useCurrentFrame();
  const L = useLayout();
  const c = COPY.why;
  const barStart = TL.cues.barStart - S0;
  const textStart = TL.cues.whyText - S0;
  // map: big & bright first, then recedes behind the data
  const recede = interpolate(f, [barStart - 22, barStart + 4], [0, 1], {...CL, easing: easeInOut});
  const mapW = L.v ? L.cw + 60 : 900;
  const mapTop = L.v ? interpolate(recede, [0, 1], [L.top + 330, L.top + 300]) : interpolate(recede, [0, 1], [330, 300]);
  const textP = prog(f, textStart, 20);
  return (
    <AbsoluteFill>
      <NavyBackground grid={0.05} glowX={50} glowY={55} />
      <div style={{position: 'absolute', left: (L.W - mapW) / 2, top: mapTop, opacity: interpolate(recede, [0, 1], [1, 0.32]), transform: `scale(${interpolate(recede, [0, 1], [1, 1.08])})`}}>
        <USMap width={mapW} start={4} />
      </div>
      <div style={{position: 'absolute', left: L.padL, top: L.v ? L.top : L.top + 4, width: L.cw}}>
        <AnimatedHeadline lines={c.title} start={2} size={L.v ? 82 : 60} accentWords={['INCREASING?']} />
        <FadeUp start={14} style={{marginTop: 14}}>
          <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 30 : 25, color: C.text2}}>{c.sub}</div>
        </FadeUp>
      </div>
      <div style={{position: 'absolute', left: L.padL, top: L.v ? L.top + 360 : 360, width: L.cw, display: 'flex', flexDirection: 'column', gap: L.v ? 56 : 34}}>
        {c.bars.map((b, i) => (
          <PostsBar key={b.key} label={b.label} desc={b.desc} pct={b.pct} icon={i === 0 ? 'truck' : 'box'} color={i === 0 ? C.blue : C.blueLight} start={barStart + i * TL.cues.barGap} w={L.cw} scale={L.v ? 1.18 : 1} />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: L.padL,
          width: L.cw,
          bottom: L.v ? L.H - L.bottom + 10 : L.H - 980,
          ...glass(20),
          padding: L.v ? '34px 36px' : '26px 30px',
          display: 'flex',
          gap: 22,
          opacity: textP,
          transform: `translateY(${(1 - textP) * 30}px)`,
          borderLeft: `6px solid ${C.blue}`,
        }}
      >
        <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 35 : 28, lineHeight: 1.4, color: C.white}}>{c.explanation}</div>
      </div>
    </AbsoluteFill>
  );
};
