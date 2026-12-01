import React, {useMemo} from 'react';
import {AbsoluteFill, OffthreadVideo, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C} from '../theme';
import {CarTop, SemiSide, SemiTop} from './Trucks';

// Illustrated "cinematic" shots used in place of stock footage. If a footage file is
// configured (src/content.ts → FOOTAGE) it is used instead.
export const FootageOr: React.FC<{src: string | null | undefined; children: React.ReactNode; startFrom?: number}> = ({src, children, startFrom = 0}) =>
  src ? (
    <AbsoluteFill>
      <OffthreadVideo src={staticFile(src)} muted startFrom={startFrom} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </AbsoluteFill>
  ) : (
    <>{children}</>
  );

const mod = (a: number, n: number) => ((a % n) + n) % n;

// ---------------------------------------------------------------- Aerial interstate (night, top-down drone shot)
export const HighwayAerial: React.FC<{zoom?: [number, number]; rotate?: [number, number]; speed?: number; seed?: string; truckY?: number}> = ({
  zoom = [1.05, 1.2],
  rotate = [-16, -10],
  speed = 24,
  seed = 'hw',
  truckY = 0,
}) => {
  const f = useCurrentFrame();
  const {width: W, height: H, durationInFrames} = useVideoConfig();
  const S = Math.ceil(Math.max(W, H) * 1.9);
  const t = Math.min(1, f / 240);
  const z = zoom[0] + (zoom[1] - zoom[0]) * t;
  const r = rotate[0] + (rotate[1] - rotate[0]) * t;
  const off = f * speed;
  const cx = S / 2 - 220; // road centre (truck rides in middle NB lane at x=+220)
  const TILE = 2400;

  const fields = useMemo(() => {
    const out: {x: number; y: number; w: number; h: number; c: string}[] = [];
    for (let side = -1; side <= 1; side += 2) {
      let y = 0;
      let i = 0;
      while (y < TILE) {
        const h = 160 + random(`${seed}f${side}${i}`) * 380;
        const cols = 3;
        for (let k = 0; k < cols; k++) {
          const w = 260 + random(`${seed}w${side}${i}${k}`) * 300;
          const x = side > 0 ? 470 + k * 330 : -470 - (k + 1) * 330;
          const shade = random(`${seed}c${side}${i}${k}`);
          out.push({x, y, w, h: h - 14, c: shade > 0.66 ? '#0F2038' : shade > 0.33 ? '#0B1A30' : '#132642'});
        }
        y += h;
        i++;
      }
    }
    return out;
  }, [seed]);

  const cars = useMemo(
    () =>
      Array.from({length: 14}).map((_, i) => {
        const nb = i < 6;
        const lanes = nb ? [100, 340] : [-100, -220, -340];
        return {
          lane: lanes[Math.floor(random(`${seed}l${i}`) * lanes.length)],
          base: random(`${seed}b${i}`) * 4000,
          v: nb ? -(2 + random(`${seed}v${i}`) * 5) : speed * 2 + random(`${seed}v${i}`) * 8,
          color: ['#C9D3E2', '#2E3C55', '#3D6BBE', '#7C8597', '#1A2232', '#E8ECF2'][i % 6],
          nb,
        };
      }),
    [seed, speed],
  );
  const span = 4000;

  return (
    <AbsoluteFill style={{background: '#050C18', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          width: S,
          height: S,
          left: W / 2 - S / 2,
          top: H / 2 - S / 2 + truckY,
          transform: `rotate(${r}deg) scale(${z})`,
        }}
      >
        {/* ground */}
        <div style={{position: 'absolute', inset: 0, background: '#08121F'}} />
        {[0, 1, 2].map((k) => (
          <div key={k} style={{position: 'absolute', left: cx, top: mod(off, TILE) - TILE * k + (S - TILE) / 2 - TILE / 2, width: 0, height: TILE}}>
            {fields.map((p, i) => (
              <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, background: p.c, borderRadius: 6}} />
            ))}
          </div>
        ))}
        {/* road */}
        <div style={{position: 'absolute', left: cx - 460, width: 920, top: 0, bottom: 0, background: 'linear-gradient(90deg, #1A222F, #151C28 8%, #161E2B 50%, #151C28 92%, #1A222F)'}} />
        <div style={{position: 'absolute', left: cx - 36, width: 72, top: 0, bottom: 0, background: '#0E1622'}} />
        <div style={{position: 'absolute', left: cx - 4, width: 8, top: 0, bottom: 0, background: '#4A5568'}} />
        {[-44, 40].map((x) => (
          <div key={x} style={{position: 'absolute', left: cx + x, width: 5, top: 0, bottom: 0, background: '#E7B53B', opacity: 0.85}} />
        ))}
        {[-404, 400].map((x) => (
          <div key={x} style={{position: 'absolute', left: cx + x, width: 5, top: 0, bottom: 0, background: '#E9EEF6', opacity: 0.85}} />
        ))}
        {[-282, -162, 158, 278].map((x) => (
          <div
            key={x}
            style={{
              position: 'absolute',
              left: cx + x,
              width: 5,
              top: 0,
              bottom: 0,
              backgroundImage: 'repeating-linear-gradient(to bottom, rgba(240,244,250,0.9) 0 70px, transparent 70px 190px)',
              backgroundPositionY: `${off}px`,
            }}
          />
        ))}
        {/* median light poles */}
        {Array.from({length: Math.ceil(S / 700) + 2}).map((_, i) => {
          const y = mod(off + i * 700, (Math.ceil(S / 700) + 2) * 700) - 700;
          return (
            <div key={i} style={{position: 'absolute', left: cx - 340, top: y - 340, width: 680, height: 680, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,200,248,0.20), rgba(168,200,248,0.06) 45%, transparent 70%)', mixBlendMode: 'screen'}} />
          );
        })}
        {/* traffic */}
        {cars.map((c, i) => {
          const y = mod(c.base + f * (c.nb ? c.v : c.v), span) - span / 2 + S / 2;
          return (
            <div key={i} style={{position: 'absolute', left: cx + c.lane - 23, top: y - 46}}>
              <CarTop color={c.color} facingUp={c.nb} />
            </div>
          );
        })}
        {/* hero truck */}
        <div style={{position: 'absolute', left: cx + 220 - 46, top: S / 2 - 160}}>
          <SemiTop width={92} />
        </div>
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,26,58,0.35), rgba(6,26,58,0.05) 40%, rgba(2,11,28,0.55))'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, rgba(91,141,230,0.10), transparent 60%)`, mixBlendMode: 'screen'}} />
      {durationInFrames < 0 && null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Side-on highway at dusk (tracking shot)
const ridgePath = (P: number, base: number, amp: number, freqs: number[], phase: number, h: number) => {
  let d = `M0 ${h}`;
  for (let x = 0; x <= P * 3; x += 12) {
    let y = 0;
    freqs.forEach((fr, i) => (y += Math.sin((x / P) * Math.PI * 2 * fr + phase + i * 1.7) / (i + 1)));
    d += ` L${x} ${base - amp * y}`;
  }
  return d + ` L${P * 3} ${h} Z`;
};

export const HighwaySide: React.FC<{horizon?: number; truckWidth?: number; truckX?: number; roadPos?: number; speed?: number; push?: [number, number]}> = ({
  horizon = 0.58,
  truckWidth,
  truckX = 0.5,
  roadPos = 0.55,
  speed = 30,
  push = [1, 1.08],
}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const hy = H * horizon;
  const roadY = hy + (H - hy) * roadPos;
  const tw = truckWidth ?? W * 0.92;
  const P = 1400;
  const far = useMemo(() => ridgePath(P, hy * 0.86, hy * 0.07, [2, 5, 11], 0.3, hy + 2), [hy]);
  const mid = useMemo(() => ridgePath(P, hy * 0.97, hy * 0.035, [3, 13, 37, 61], 1.1, hy + 2), [hy]);
  const z = push[0] + (push[1] - push[0]) * Math.min(1, f / 200);
  const bounce = Math.sin(f * 0.8) * 1.2;
  const poleGap = 560;
  const poleOff = mod(-f * speed * 0.55, poleGap);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: C.bg0}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${truckX * 100}% ${(roadY / H) * 100}%`}}>
        {/* sky */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: hy + 4, background: `linear-gradient(180deg, #020A1A 0%, #071D44 38%, #1D4790 72%, #5B8DE6 92%, #A8C8F8 100%)`}} />
        <div style={{position: 'absolute', left: W * 0.62, top: hy - 260, width: 700, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(226,236,252,0.55), rgba(168,200,248,0.18) 35%, transparent 70%)'}} />
        <svg width={P * 3} height={hy + 4} style={{position: 'absolute', left: -mod(f * speed * 0.05, P), top: 0}}>
          <path d={far} fill="#0D2550" opacity={0.9} />
        </svg>
        <svg width={P * 3} height={hy + 4} style={{position: 'absolute', left: -mod(f * speed * 0.18, P), top: 0}}>
          <path d={mid} fill="#06162F" />
        </svg>
        {/* power poles */}
        <svg width={W + poleGap * 2} height={hy + 20} style={{position: 'absolute', left: poleOff - poleGap, top: 0}}>
          {Array.from({length: Math.ceil(W / poleGap) + 3}).map((_, i) => {
            const x = i * poleGap;
            return (
              <g key={i} stroke="#030B19" strokeWidth={4}>
                <line x1={x} y1={hy - hy * 0.34} x2={x} y2={hy + 14} />
                <line x1={x - 26} y1={hy - hy * 0.31} x2={x + 26} y2={hy - hy * 0.31} />
                <path d={`M${x - 24} ${hy - hy * 0.31} Q${x + poleGap / 2} ${hy - hy * 0.25} ${x + poleGap - 24} ${hy - hy * 0.31}`} fill="none" strokeWidth={1.4} />
                <path d={`M${x + 24} ${hy - hy * 0.31} Q${x + poleGap / 2} ${hy - hy * 0.24} ${x + poleGap + 24} ${hy - hy * 0.31}`} fill="none" strokeWidth={1.4} />
              </g>
            );
          })}
        </svg>
        {/* road */}
        <div style={{position: 'absolute', left: 0, right: 0, top: hy, bottom: 0, background: 'linear-gradient(180deg, #0B1322 0%, #141C2B 30%, #0E1521 100%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: hy + (roadY - hy) * 0.35, height: 3, background: '#C9D4E6', opacity: 0.5}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: roadY + (H - roadY) * 0.42, height: 7, backgroundImage: 'repeating-linear-gradient(90deg, rgba(240,244,250,0.85) 0 110px, transparent 110px 260px)', backgroundPositionX: `${-f * speed}px`}} />
        {/* reflection of sky glow on road */}
        <div style={{position: 'absolute', left: W * 0.5, top: hy, width: W * 0.8, height: (H - hy) * 0.6, background: 'radial-gradient(ellipse at 50% 0%, rgba(168,200,248,0.16), transparent 70%)'}} />
        {/* speed streaks */}
        {Array.from({length: 7}).map((_, i) => {
          const y = roadY - tw * 0.18 * (0.2 + random(`sk${i}`) * 0.8);
          const x = mod(-f * speed * 2.2 + random(`sx${i}`) * 3000, W + 800) - 400;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: 260 + random(`sw${i}`) * 200, height: 2, background: 'linear-gradient(90deg, transparent, rgba(168,200,248,0.35), transparent)'}} />;
        })}
        {/* truck */}
        <div style={{position: 'absolute', left: W * truckX - tw / 2, top: roadY - (tw * 176) / 770 + bounce}}>
          <SemiSide width={tw} wheelAngle={f * 24} />
        </div>
        {/* foreground guardrail */}
        <div style={{position: 'absolute', left: 0, right: 0, top: H - (H - roadY) * 0.28, height: 16, background: 'linear-gradient(180deg, rgba(75,88,112,0) 0%, #4B5870 25%, #232B3A 80%, rgba(35,43,58,0) 100%)'}} />
        {Array.from({length: Math.ceil(W / 160) + 2}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: mod(-f * speed * 1.5 + i * 160, W + 160) - 80, top: H - (H - roadY) * 0.28 - 4, width: 14, height: (H - roadY) * 0.3, background: 'linear-gradient(90deg, rgba(27,34,48,0), #1B2230 35%, #1B2230 65%, rgba(27,34,48,0))'}} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(2,11,28,0.25), transparent 35%, transparent 70%, rgba(2,11,28,0.6))'}} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Freight terminal / distribution centre (aerial pan)
export const TerminalAerial: React.FC<{seed?: string; pan?: number; rotate?: number; zoom?: number}> = ({seed = 'term', pan = 1.1, rotate = -9, zoom = 1.1}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const S = Math.ceil(Math.max(W, H) * 2.2);
  const dockY = S * 0.4;
  const doors = Math.floor(S / 76);
  const items = useMemo(
    () =>
      Array.from({length: doors}).map((_, i) => ({
        trailer: random(`${seed}t${i}`) > 0.22,
        tractor: random(`${seed}c${i}`) > 0.75,
        len: 250 + random(`${seed}l${i}`) * 40,
        yard: random(`${seed}y${i}`) > 0.3,
      })),
    [doors, seed],
  );
  const movingX = mod(f * 6, S + 600) - 300;
  return (
    <AbsoluteFill style={{background: '#070F1C', overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: S, height: S, left: W / 2 - S / 2 - f * pan + 120, top: H / 2 - S / 2, transform: `rotate(${rotate}deg) scale(${zoom + f * 0.0006})`}}>
        <div style={{position: 'absolute', inset: 0, background: '#0D1727'}} />
        {/* roof */}
        <div style={{position: 'absolute', left: 0, right: 0, top: dockY - 620, height: 620, background: 'linear-gradient(180deg, #24324C, #2E3C55)', backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 42px), linear-gradient(180deg, #24324C, #2E3C55)'}} />
        {Array.from({length: Math.floor(S / 300)}).map((_, i) => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 80 + i * 300, top: dockY - 480, width: 70, height: 46, background: '#3B4A66', boxShadow: '10px 12px 0 rgba(0,0,0,0.35)', borderRadius: 3}} />
            <div style={{position: 'absolute', left: 190 + i * 300, top: dockY - 260, width: 46, height: 46, background: '#3B4A66', boxShadow: '10px 12px 0 rgba(0,0,0,0.35)', borderRadius: 3}} />
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: dockY - 8, height: 10, background: C.blue, opacity: 0.55}} />
        {/* docked trailers */}
        {items.map((it, i) => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 20 + i * 76, top: dockY + 2, width: 56, height: 8, background: '#05090F'}} />
            {it.trailer && (
              <div style={{position: 'absolute', left: 22 + i * 76, top: dockY + 8}}>
                <div style={{width: 52, height: it.len, borderRadius: 3, background: 'linear-gradient(90deg, #AEBBD0, #F2F5FA 30%, #F2F5FA 70%, #AEBBD0)', backgroundImage: 'repeating-linear-gradient(180deg, rgba(110,125,150,0.35) 0 1.5px, transparent 1.5px 13px), linear-gradient(90deg, #AEBBD0, #F2F5FA 30%, #F2F5FA 70%, #AEBBD0)', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)'}} />
                {it.tractor && <div style={{width: 46, height: 58, marginLeft: 3, marginTop: 4, borderRadius: 9, background: 'linear-gradient(90deg, #061A3A, #2A4F92, #061A3A)'}} />}
              </div>
            )}
            {it.yard && <div style={{position: 'absolute', left: 30 + i * 76, top: dockY + 540, width: 52, height: 260, borderRadius: 3, background: 'linear-gradient(90deg, #8E9BB2, #D7DEEA 40%, #D7DEEA 60%, #8E9BB2)', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)', opacity: 0.92}} />}
          </React.Fragment>
        ))}
        {/* yard markings */}
        <div style={{position: 'absolute', left: 0, right: 0, top: dockY + 420, height: 4, backgroundImage: 'repeating-linear-gradient(90deg, rgba(231,181,59,0.8) 0 60px, transparent 60px 120px)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: dockY + 530, height: 3, background: 'rgba(240,244,250,0.3)'}} />
        {/* moving rig */}
        <div style={{position: 'absolute', left: movingX, top: dockY + 345, transform: 'rotate(90deg)', transformOrigin: '0 0'}}>
          <SemiTop width={56} />
        </div>
        {Array.from({length: Math.floor(S / 500)}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: i * 500 - 200, top: dockY + 180, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,200,248,0.16), transparent 65%)', mixBlendMode: 'screen'}} />
        ))}
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,26,58,0.3), rgba(2,11,28,0.55))'}} />
    </AbsoluteFill>
  );
};
