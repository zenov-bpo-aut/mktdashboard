import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, CL, FONT, WT, TL, useLayout} from '../theme';
import {COPY} from '../content';
import {Logo, Tri} from './ui';

// Persistent news-style chrome: corner logo, "market update" badge and a bottom data ticker.
export const HUD: React.FC = () => {
  const f = useCurrentFrame();
  const L = useLayout();
  const end = TL.cues.closeReveal;
  const inP = interpolate(f, [4, 22], [0, 1], CL);
  const outP = interpolate(f, [end - 6, end - 2], [1, 0], CL);
  const o = inP * outP;
  if (o <= 0) return null;
  const logoH = L.v ? 118 : 92;
  const tick = L.v ? 25 : 21;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: o}}>
      {/* top bar */}
      <div style={{position: 'absolute', left: L.padL, top: L.hudY, transform: `translateY(${(1 - inP) * -20}px)`}}>
        <Logo height={logoH} style={{filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.45))'}} />
      </div>
      <div style={{position: 'absolute', right: L.padR, top: L.hudY + (L.v ? 18 : 12), textAlign: 'right', transform: `translateY(${(1 - inP) * -20}px)`}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: C.blue, color: C.white, fontFamily: FONT, fontWeight: WT.bold, fontSize: L.v ? 22 : 18, letterSpacing: '0.14em', padding: L.v ? '9px 18px' : '7px 14px', borderRadius: 6}}>
          <div style={{width: 9, height: 9, borderRadius: 9, background: C.white, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 8))}} />
          {COPY.hud.badge}
        </div>
        <div style={{marginTop: 10, fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 21 : 17, letterSpacing: '0.12em', color: C.text2}}>{COPY.hud.sub}</div>
      </div>

      {/* ticker */}
      <div
        style={{
          position: 'absolute',
          left: L.v ? L.padL - 20 : 0,
          right: L.v ? L.padR - 20 : 0,
          top: L.tickerY,
          height: L.tickerH,
          display: 'flex',
          overflow: 'hidden',
          borderRadius: L.v ? 10 : 0,
          background: 'rgba(3,14,34,0.88)',
          borderTop: `2px solid ${C.blue}`,
          transform: `translateY(${(1 - inP) * 30}px)`,
        }}
      >
        <div style={{flexShrink: 0, zIndex: 2, display: 'flex', alignItems: 'center', padding: '0 18px', background: C.blue, fontFamily: FONT, fontWeight: WT.xbold, fontSize: tick, color: C.white, letterSpacing: '0.08em'}}>{COPY.hud.tickerLabel}</div>
        <div style={{position: 'relative', flex: 1, overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', transform: `translateX(${-f * 2.4}px)`}}>
            {[0, 1, 2].flatMap((rep) =>
              COPY.ticker.map((t, i) => (
                <div key={`${rep}-${i}`} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '0 26px', fontFamily: FONT, fontSize: tick, borderRight: '1px solid rgba(168,200,248,0.18)'}}>
                  <span style={{fontWeight: WT.bold, color: C.blueLight, letterSpacing: '0.06em'}}>{t.label}</span>
                  <span style={{fontWeight: WT.bold, color: C.white}}>{t.value}</span>
                  {t.dir && <Tri dir={t.dir} size={tick * 0.6} />}
                  {t.change && <span style={{fontWeight: WT.bold, color: t.dir === 'down' ? C.down : C.up}}>{t.change}</span>}
                </div>
              )),
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
