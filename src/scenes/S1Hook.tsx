import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT, WT, TL, prog, useLayout} from '../theme';
import {COPY, FOOTAGE} from '../content';
import {AnimatedHeadline, Kicker} from '../components/ui';
import {RiseArrow} from '../components/RiseArrow';
import {FootageOr, HighwayAerial} from '../components/Shots';

const S0 = TL.scenes.hook[0];

export const S1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const L = useLayout();
  const c = COPY.hook;
  const headSize = L.v ? 112 : 100;
  const subSize = L.v ? 33 : 27;
  const subP = prog(f, TL.cues.headline - S0 + 22, 18);
  const arrowW = L.v ? L.cw + 40 : 640;
  const arrowH = arrowW * 0.62;
  return (
    <AbsoluteFill>
      <FootageOr src={FOOTAGE.hook}>
        <HighwayAerial zoom={[1.18, 1.02]} rotate={[-20, -14]} truckY={L.v ? -120 : -40} />
      </FootageOr>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(2,11,28,0.55) 0%, rgba(2,11,28,0.1) 30%, rgba(2,11,28,0.55) 55%, rgba(2,11,28,0.96) 100%)`}} />
      {/* rising market arrow */}
      <div style={{position: 'absolute', right: L.v ? L.padR - 20 : 40, top: L.v ? L.top + 10 : 150, width: arrowW, height: arrowH}}>
        <RiseArrow start={TL.cues.arrowDraw - S0} width={arrowW} height={arrowH} strokeWidth={L.v ? 30 : 26} />
      </div>
      {/* text block anchored to the bottom of the safe area */}
      <div style={{position: 'absolute', left: L.padL, right: L.padR, bottom: L.v ? L.H - L.bottom : L.H - 975, display: 'flex', flexDirection: 'column', gap: L.v ? 26 : 20}}>
        <Kicker text={c.kicker} start={8} size={L.v ? 26 : 22} />
        <AnimatedHeadline lines={c.lines} accentWords={c.accent} start={TL.cues.headline - S0} size={headSize} lineHeight={0.98} style={{textShadow: '0 8px 30px rgba(0,0,0,0.5)'}} />
        <div style={{display: 'flex', gap: 18, alignItems: 'stretch', opacity: subP, transform: `translateY(${(1 - subP) * 20}px)`, marginTop: 6}}>
          <div style={{width: 6, borderRadius: 3, background: C.blue, flexShrink: 0}} />
          <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: subSize, lineHeight: 1.32, color: C.white, letterSpacing: '0.02em'}}>
            {c.sub.map((s) => (
              <div key={s} style={{whiteSpace: 'nowrap'}}>{s}</div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
