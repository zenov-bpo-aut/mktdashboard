import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, CL, FONT, WT, prog, easeInOut} from '../theme';
import type {Dir} from '../content';
import {ChangePill, Counter, glass} from './ui';
import {Icon} from './icons';

// ---------------------------------------------------------------- Market data card (equipment rate)
export const DataCard: React.FC<{
  label: string;
  icon: string;
  value: number;
  change: string;
  dir: Dir;
  start: number;
  w: number;
  h: number;
  horizontal?: boolean;
}> = ({label, icon, value, change, dir, start, w, h, horizontal}) => {
  const f = useCurrentFrame();
  const p = prog(f, start, 22);
  const col = dir === 'up' ? C.up : C.down;
  const base: React.CSSProperties = {
    ...glass(24),
    width: w,
    height: h,
    position: 'relative',
    overflow: 'hidden',
    opacity: p,
    transform: `translateY(${(1 - p) * 60}px) scale(${0.94 + 0.06 * p})`,
  };
  const accent = <div style={{position: 'absolute', left: 0, top: 0, bottom: horizontal ? 0 : undefined, right: horizontal ? undefined : 0, width: horizontal ? 7 : undefined, height: horizontal ? undefined : 6, background: `linear-gradient(${horizontal ? 180 : 90}deg, ${col}, ${col}55)`}} />;
  if (horizontal) {
    return (
      <div style={{...base, display: 'flex', alignItems: 'center', padding: '0 36px 0 40px', gap: 26}}>
        {accent}
        <div style={{width: 92, height: 92, borderRadius: 20, background: 'rgba(91,141,230,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
          <Icon name={icon} size={62} />
        </div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 30, letterSpacing: '0.1em', color: C.blueLight}}>{label}</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 2}}>
            <Counter to={value} start={start + 4} dur={30} style={{fontSize: 78, color: C.white, lineHeight: 1.05}} />
            <span style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: 26, color: C.text2}}>/ MILE</span>
          </div>
        </div>
        <ChangePill dir={dir} text={change} start={start + 26} size={34} />
      </div>
    );
  }
  return (
    <div style={{...base, padding: '30px 28px'}}>
      {accent}
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 27, letterSpacing: '0.1em', color: C.blueLight}}>{label}</div>
        <Icon name={icon} size={52} />
      </div>
      <div style={{marginTop: 44}}>
        <Counter to={value} start={start + 4} dur={30} style={{fontSize: 70, color: C.white, lineHeight: 1}} />
        <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: 22, color: C.text2, marginTop: 8, letterSpacing: '0.08em'}}>PER MILE</div>
      </div>
      <div style={{position: 'absolute', left: 28, bottom: 30}}>
        <ChangePill dir={dir} text={change} start={start + 26} size={30} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- Stat strip (diesel / linehaul)
export const StatStrip: React.FC<{label: string; icon: string; value: number; decimals: number; unit: string; note: string; start: number; w: number; h: number; big?: boolean}> = ({
  label,
  icon,
  value,
  decimals,
  unit,
  note,
  start,
  w,
  h,
  big,
}) => {
  const f = useCurrentFrame();
  const p = prog(f, start, 20);
  return (
    <div
      style={{
        ...glass(20),
        width: w,
        height: h,
        padding: big ? '24px 30px' : '20px 26px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
        background: 'linear-gradient(160deg, rgba(91,141,230,0.12), rgba(3,14,34,0.85))',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <Icon name={icon} size={big ? 38 : 32} />
        <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: big ? 26 : 22, letterSpacing: '0.1em', color: C.blueLight}}>{label}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 6}}>
        <Counter to={value} decimals={decimals} start={start + 3} dur={28} style={{fontSize: big ? 66 : 54, color: C.white, lineHeight: 1.08}} />
        <span style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: big ? 24 : 20, color: C.text2}}>{unit}</span>
      </div>
      <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: big ? 21 : 17, color: C.text3, marginTop: 2}}>{note}</div>
    </div>
  );
};

// ---------------------------------------------------------------- Week-over-week decline bar
// Visual baseline = previous week (100%). Fill shrinks to (100 + pct)%.
export const PostsBar: React.FC<{label: string; desc: string; pct: number; icon: string; color: string; start: number; w: number; scale?: number}> = ({label, desc, pct, icon, color, start, w, scale = 1}) => {
  const f = useCurrentFrame();
  const appear = prog(f, start - 10, 16);
  const shrink = interpolate(f, [start + 6, start + 40], [0, 1], {...CL, easing: easeInOut});
  const remain = 100 + pct;
  const fillPct = 100 - (100 - remain) * shrink;
  const shown = Math.round(pct * shrink);
  const lostO = interpolate(f, [start + 6, start + 20, start + 70], [0, 0.9, 0.45], CL);
  const s = scale;
  const barH = 46 * s;
  return (
    <div style={{width: w, opacity: appear, transform: `translateX(${(1 - appear) * -40}px)`}}>
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 * s}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16 * s}}>
          <div style={{width: 64 * s, height: 64 * s, borderRadius: 16 * s, background: `${color}26`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name={icon} size={44 * s} color={color} />
          </div>
          <div>
            <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 29 * s, color: C.white, letterSpacing: '0.06em', lineHeight: 1.1}}>{label}</div>
            <div style={{fontFamily: FONT, fontWeight: WT.medium, fontSize: 19 * s, color: C.text3, marginTop: 2}}>{desc}</div>
          </div>
        </div>
        <div style={{fontFamily: FONT, fontWeight: WT.bold, fontSize: 64 * s, color: C.down, lineHeight: 0.95, whiteSpace: 'nowrap'}}>
          {shown === 0 ? '0%' : `−${Math.abs(shown)}%`}
        </div>
      </div>
      <div style={{position: 'relative', height: barH, borderRadius: barH / 2, background: 'rgba(168,200,248,0.08)', border: '1.5px dashed rgba(168,200,248,0.35)', overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${fillPct}%`,
            right: 0,
            opacity: lostO,
            background: `repeating-linear-gradient(-45deg, ${C.down}66 0 8px, transparent 8px 16px)`,
          }}
        />
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fillPct}%`, borderRadius: barH / 2, background: `linear-gradient(90deg, ${color}aa, ${color})`, boxShadow: `0 0 24px ${color}66`}} />
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8 * s, fontFamily: FONT, fontWeight: WT.medium, fontSize: 17 * s, color: C.text3}}>
        <span>This week</span>
        <span>Previous week</span>
      </div>
    </div>
  );
};
