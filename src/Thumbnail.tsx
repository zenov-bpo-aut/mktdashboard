import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, WT} from './theme';
import {COPY} from './content';
import {Digits, Grain, Logo, Tri, Vignette} from './components/ui';
import {RiseArrow} from './components/RiseArrow';
import {HighwaySide} from './components/Shots';

// 1080x1920 reel cover. Key content kept inside the centre 1080x1440 (3:4 profile-grid crop).
export const Thumbnail: React.FC = () => {
  const t = COPY.thumbnail;
  return (
    <AbsoluteFill style={{background: C.bg0}}>
      <HighwaySide horizon={0.66} truckX={0.17} roadPos={0.6} truckWidth={1720} push={[1, 1]} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,11,28,0.97) 0%, rgba(4,18,44,0.9) 40%, rgba(6,26,58,0.6) 60%, rgba(2,11,28,0.1) 68%, rgba(2,11,28,0.05) 86%, rgba(2,11,28,0.75) 100%)'}} />
      <div style={{position: 'absolute', left: 30, top: 520, opacity: 0.9}}>
        <RiseArrow width={1030} height={650} progress={1} strokeWidth={30} />
      </div>
      <Vignette strength={0.55} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 262, display: 'flex', justifyContent: 'center'}}>
        <Logo height={150} style={{filter: 'drop-shadow(0 6px 18px rgba(0,0,0,0.5))'}} />
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 460}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: C.blue, color: C.white, fontFamily: FONT, fontWeight: WT.bold, fontSize: 32, letterSpacing: '0.12em', padding: '12px 26px', borderRadius: 8}}>{t.sub}</div>
        <div style={{fontFamily: FONT, fontWeight: WT.xbold, fontSize: 138, lineHeight: 0.98, color: C.white, letterSpacing: '-0.015em', marginTop: 34, textShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>
          {t.lines.map((l) => (
            <div key={l} style={{whiteSpace: 'nowrap', color: l === 'SURGED!' ? C.blueLight : undefined}}>{l}</div>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: 40}}>
          <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 196, lineHeight: 0.9, color: C.white, letterSpacing: '-0.02em', textShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>
            $<Digits text={t.stat.toFixed(2)} />
          </div>
          <div style={{paddingBottom: 14}}>
            <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 52, color: C.blueLight, letterSpacing: '0.08em', lineHeight: 1}}>/ MILE</div>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 14, padding: '8px 18px', borderRadius: 40, background: C.up, color: '#03160C', fontFamily: FONT, fontWeight: WT.bold, fontSize: 34}}>
              <Tri dir="up" size={24} color="#03160C" />
              +$0.10
            </div>
          </div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: 30, color: C.text2, marginTop: 22, letterSpacing: '0.04em'}}>NATIONAL DRY VAN SPOT RATE</div>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, bottom: 120, textAlign: 'center', fontFamily: FONT, fontWeight: WT.medium, fontSize: 22, color: C.text3}}>Source: DAT · Market update</div>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};
