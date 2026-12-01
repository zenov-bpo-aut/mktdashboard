import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, CL, FONT, WT, TL, prog, useLayout} from '../theme';
import {COPY} from '../content';
import {ChangePill, Counter, FadeUp, NavyBackground} from '../components/ui';

const S0 = TL.scenes.bigNumber[0];

const Bracket: React.FC<{size: number; pos: 'tl' | 'tr' | 'bl' | 'br'; p: number}> = ({size, pos, p}) => {
  const st: React.CSSProperties = {position: 'absolute', width: size, height: size, opacity: p, borderColor: C.blue, borderStyle: 'solid', borderWidth: 0};
  if (pos[0] === 't') st.top = 0;
  else st.bottom = 0;
  if (pos[1] === 'l') st.left = 0;
  else st.right = 0;
  st[pos[0] === 't' ? 'borderTopWidth' : 'borderBottomWidth'] = 4;
  st[pos[1] === 'l' ? 'borderLeftWidth' : 'borderRightWidth'] = 4;
  return <div style={st} />;
};

// cascading up-chevrons
const Chevrons: React.FC<{size: number}> = ({size}) => {
  const f = useCurrentFrame();
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" style={{overflow: 'visible'}}>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 10) % 30) / 30;
        return <path key={i} d="M10 60 L50 20 L90 60" transform={`translate(0 ${80 - i * 36 - t * 12})`} fill="none" stroke={C.up} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={(0.35 + i * 0.3) * (1 - t * 0.4)} />;
      })}
    </svg>
  );
};

export const S2BigNumber: React.FC = () => {
  const f = useCurrentFrame();
  const L = useLayout();
  const c = COPY.big;
  const panelP = prog(f, 0, 22);
  const cStart = TL.cues.counterStart - S0;
  const cDur = TL.cues.counterEnd - TL.cues.counterStart;
  const settle = interpolate(f, [cStart + cDur - 4, cStart + cDur + 4, cStart + cDur + 14], [1, 1.05, 1], CL);
  const numSize = L.v ? 270 : 230;
  const panelW = L.cw + (L.v ? 0 : 0);
  const panelTop = L.v ? L.top + 90 : L.top + 10;
  const panelH = L.v ? 980 : 820;
  return (
    <AbsoluteFill>
      <NavyBackground grid={0.09} glowX={50} glowY={45} />
      <div style={{position: 'absolute', left: L.padL, top: panelTop, width: panelW, height: panelH, transform: `scale(${0.96 + 0.04 * panelP})`, opacity: panelP}}>
        <Bracket size={46} pos="tl" p={panelP} />
        <Bracket size={46} pos="tr" p={panelP} />
        <Bracket size={46} pos="bl" p={panelP} />
        <Bracket size={46} pos="br" p={panelP} />
        <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <FadeUp start={6}>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontWeight: WT.bold, fontSize: L.v ? 22 : 18, letterSpacing: '0.18em', color: C.text3}}>
              <div style={{width: 10, height: 10, borderRadius: 10, background: C.up, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 7))}} />
              {c.header}
            </div>
          </FadeUp>
          <FadeUp start={12} style={{marginTop: L.v ? 34 : 24}}>
            <div style={{fontFamily: FONT, fontWeight: WT.xbold, fontSize: L.v ? 52 : 44, color: C.white, letterSpacing: '0.01em', lineHeight: 1.1}}>
              {L.v ? (
                <>
                  NATIONAL DRY VAN
                  <br />
                  SPOT RATE
                </>
              ) : (
                c.title
              )}
            </div>
          </FadeUp>
          <div style={{position: 'relative', marginTop: L.v ? 40 : 18, transform: `scale(${settle})`}}>
            <div style={{position: 'absolute', left: '50%', top: '50%', width: numSize * 3, height: numSize * 1.6, transform: 'translate(-50%,-50%)', background: `radial-gradient(ellipse, rgba(91,141,230,0.35), transparent 65%)`}} />
            <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
              <Counter to={c.value} start={cStart} dur={cDur} style={{fontSize: numSize, color: C.white, lineHeight: 1, letterSpacing: '-0.02em', textShadow: '0 10px 40px rgba(0,0,0,0.45)'}} />
            </div>
            <div style={{position: 'relative', fontFamily: FONT, fontWeight: WT.bold, fontSize: L.v ? 54 : 46, color: C.blueLight, letterSpacing: '0.12em', marginTop: L.v ? 4 : 0, opacity: prog(f, cStart + 6, 14)}}>/ MILE</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: L.v ? 54 : 34, opacity: prog(f, TL.cues.changePop - S0 - 2, 6)}}>
            <Chevrons size={L.v ? 64 : 52} />
            <ChangePill dir="up" text={c.change} start={TL.cues.changePop - S0} size={L.v ? 46 : 40} solid />
          </div>
          <FadeUp start={TL.cues.changePop - S0 + 12} style={{marginTop: L.v ? 40 : 26}}>
            <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 26 : 22, color: C.text2}}>{c.note}</div>
          </FadeUp>
        </div>
      </div>
    </AbsoluteFill>
  );
};
