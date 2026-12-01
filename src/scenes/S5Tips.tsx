import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CL, FONT, WT, TL, prog, useLayout} from '../theme';
import {COPY, FOOTAGE} from '../content';
import {AnimatedHeadline, Kicker} from '../components/ui';
import {Icon} from '../components/icons';
import {FootageOr, HighwayAerial, HighwaySide, TerminalAerial} from '../components/Shots';

const S0 = TL.scenes.tips[0];
const SCENE_LEN = TL.scenes.tips[1] - S0;
const CUT = 54;

const Shot: React.FC<{i: number}> = ({i}) => {
  const L = useLayout();
  const src = FOOTAGE.tips[i] ?? null;
  const shots = [
    <HighwayAerial key="a" zoom={[1.3, 1.4]} rotate={[8, 12]} seed="t1" speed={30} />,
    <TerminalAerial key="b" seed="t2" pan={1.4} rotate={-8} zoom={1.0} />,
    <HighwaySide key="c" horizon={L.v ? 0.5 : 0.55} truckX={0.42} roadPos={0.5} push={[1.15, 1.25]} />,
    <HighwayAerial key="d" zoom={[1.7, 1.85]} rotate={[-28, -24]} seed="t4" speed={34} truckY={60} />,
    <TerminalAerial key="e" seed="t5" pan={-1.2} rotate={6} zoom={1.25} />,
  ];
  return <FootageOr src={src}>{shots[i % shots.length]}</FootageOr>;
};

const TipRow: React.FC<{n: number; text: string; icon: string; start: number}> = ({n, text, icon, start}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = useLayout();
  const p = prog(f, start, 16);
  const ck = spring({frame: f - start - 8, fps, config: {damping: 12, stiffness: 170}});
  const draw = prog(f, start + 8, 12);
  const tile = L.v ? 78 : 64;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: L.v ? 24 : 20, opacity: p, transform: `translateX(${(1 - p) * 50}px)`}}>
      <div style={{width: tile, height: tile, borderRadius: 16, flexShrink: 0, background: 'rgba(91,141,230,0.18)', border: '1.5px solid rgba(168,200,248,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
        <Icon name={icon} size={tile * 0.62} />
        <div style={{position: 'absolute', top: -10, left: -10, width: 30, height: 30, borderRadius: 30, background: C.blue, color: C.white, fontFamily: FONT, fontWeight: WT.bold, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      </div>
      <div style={{flex: 1, fontFamily: FONT, fontWeight: WT.medium, fontSize: L.v ? 36 : 30, lineHeight: 1.22, color: C.white, textShadow: '0 2px 12px rgba(0,0,0,0.5)'}}>{text}</div>
      <div style={{width: L.v ? 56 : 48, height: L.v ? 56 : 48, borderRadius: 60, flexShrink: 0, background: C.up, transform: `scale(${ck})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 24px ${C.up}66`}}>
        <svg width="62%" height="62%" viewBox="0 0 48 48">
          <path d="M11 25l9 9 17-19" fill="none" stroke="#03160C" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
        </svg>
      </div>
    </div>
  );
};

export const S5Tips: React.FC = () => {
  const f = useCurrentFrame();
  const L = useLayout();
  const c = COPY.tips;
  const tipStart = TL.cues.tipStart - S0;
  const cuts = Math.ceil(SCENE_LEN / CUT);
  const flash = interpolate(f % CUT, [0, 2, 6], [0.22, 0.12, 0], CL);
  const panelP = prog(f, 4, 18);
  return (
    <AbsoluteFill>
      {Array.from({length: cuts}).map((_, i) => (
        <Sequence key={i} from={i * CUT} durationInFrames={CUT}>
          <Shot i={i} />
        </Sequence>
      ))}
      <AbsoluteFill style={{background: f > 4 ? `rgba(168,200,248,${flash})` : 'transparent'}} />
      <AbsoluteFill style={{background: `linear-gradient(${L.v ? 180 : 90}deg, rgba(2,11,28,0.93) 0%, rgba(2,11,28,0.86) 60%, rgba(2,11,28,0.7) 100%)`, opacity: 0.55 + 0.45 * panelP}} />
      <div style={{position: 'absolute', left: L.padL, top: L.v ? L.top : L.top + 4, width: L.cw}}>
        <Kicker text={c.kicker} start={4} size={L.v ? 24 : 20} />
        <AnimatedHeadline lines={L.v ? ['6 WAYS TO', 'PROTECT YOUR', 'PROFIT'] : c.title} accentWords={['PROFIT']} start={6} size={L.v ? 84 : 60} style={{marginTop: 14}} />
        <div style={{display: 'flex', flexDirection: 'column', gap: L.v ? 40 : 26, marginTop: L.v ? 56 : 36}}>
          {c.items.map((it, i) => (
            <TipRow key={i} n={i + 1} text={it.text} icon={it.icon} start={tipStart + i * TL.cues.tipGap} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
