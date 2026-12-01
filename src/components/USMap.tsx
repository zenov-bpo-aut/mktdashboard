import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {C, prog} from '../theme';

// Simplified outline of the contiguous United States (lon, lat) – stylised for a dot-matrix map.
const OUTLINE: [number, number][] = [
  [-124.7, 48.4], [-123.2, 49.0], [-95.2, 49.0], [-94.6, 48.7], [-91.0, 48.2], [-89.5, 48.0], [-88.0, 47.4], [-84.8, 46.5],
  [-83.5, 46.0], [-82.4, 43.0], [-83.1, 42.0], [-82.5, 41.7], [-79.8, 42.3], [-79.0, 43.3], [-76.3, 43.5], [-75.0, 44.8],
  [-71.5, 45.0], [-70.0, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67.0, 44.8], [-70.2, 43.6], [-70.8, 42.6], [-70.0, 41.7],
  [-71.9, 41.3], [-74.0, 40.6], [-74.0, 39.7], [-74.9, 38.9], [-75.9, 37.1], [-76.3, 36.9], [-75.5, 35.3], [-76.5, 34.7],
  [-77.9, 33.9], [-79.2, 33.2], [-80.8, 32.1], [-81.4, 30.6], [-80.6, 28.4], [-80.0, 26.7], [-80.4, 25.2], [-81.1, 25.1],
  [-81.8, 26.5], [-82.7, 28.0], [-82.8, 29.2], [-84.0, 30.0], [-85.4, 29.7], [-86.5, 30.4], [-88.1, 30.4], [-89.6, 30.2],
  [-89.4, 29.2], [-90.2, 29.1], [-91.8, 29.5], [-93.8, 29.7], [-95.0, 29.2], [-96.8, 28.2], [-97.4, 27.3], [-97.2, 25.9],
  [-99.1, 26.4], [-100.3, 28.0], [-101.4, 29.8], [-102.7, 29.7], [-103.2, 29.0], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8],
  [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34.0], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8],
  [-123.7, 39.0], [-124.2, 40.4], [-124.2, 42.0], [-124.5, 43.0], [-124.0, 46.3], [-124.7, 48.4],
];

const HUBS: Record<string, [number, number]> = {
  SEA: [-122.3, 47.6], LAX: [-118.2, 34.05], PHX: [-112.1, 33.4], DEN: [-104.99, 39.74], DAL: [-96.8, 32.78],
  HOU: [-95.37, 29.76], KC: [-94.58, 39.1], CHI: [-87.63, 41.88], MEM: [-90.05, 35.15], ATL: [-84.39, 33.75],
  COL: [-82.99, 39.96], NJ: [-74.17, 40.73], SLC: [-111.9, 40.76],
};
const ROUTES: [string, string][] = [
  ['LAX', 'PHX'], ['PHX', 'DAL'], ['DAL', 'ATL'], ['LAX', 'SLC'], ['SLC', 'DEN'], ['DEN', 'KC'], ['KC', 'CHI'], ['CHI', 'COL'],
  ['COL', 'NJ'], ['SEA', 'SLC'], ['HOU', 'DAL'], ['DAL', 'KC'], ['MEM', 'CHI'], ['DAL', 'MEM'], ['ATL', 'NJ'], ['MEM', 'ATL'], ['SEA', 'CHI'],
];

const VW = 1000;
const proj = ([lon, lat]: [number, number]): [number, number] => {
  const k = VW / ((-66.5 + 125) * 0.79);
  return [(lon + 125) * 0.79 * k, (49.6 - lat) * k];
};
const VH = proj([-100, 24.4])[1];

const inside = (x: number, y: number, poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

export const USMap: React.FC<{width: number; start?: number; opacity?: number; style?: React.CSSProperties}> = ({width, start = 0, opacity = 1, style}) => {
  const f = useCurrentFrame();
  const {dots, routes} = useMemo(() => {
    const poly = OUTLINE.map(proj);
    const step = 15;
    const ds: [number, number][] = [];
    for (let y = step / 2; y < VH; y += step) for (let x = step / 2; x < VW; x += step) if (inside(x, y, poly)) ds.push([x, y]);
    const rs = ROUTES.map(([a, b]) => {
      const [x1, y1] = proj(HUBS[a]);
      const [x2, y2] = proj(HUBS[b]);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.18;
      return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
    });
    return {dots: ds, routes: rs};
  }, []);
  const reveal = prog(f, start, 30);
  return (
    <svg width={width} height={(width * VH) / VW} viewBox={`0 0 ${VW} ${VH}`} style={{overflow: 'visible', opacity, ...style}}>
      <defs>
        <radialGradient id="hub-glow">
          <stop offset="0" stopColor={C.blueLight} stopOpacity="0.9" />
          <stop offset="1" stopColor={C.blue} stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map(([x, y], i) => {
        const d = (x / VW) * 0.8;
        const o = Math.max(0, Math.min(1, (reveal - d) * 5));
        return <circle key={i} cx={x} cy={y} r={3.1} fill={C.blueLight} opacity={0.26 * o} />;
      })}
      {routes.map((d, i) => {
        const rp = prog(f, start + 10 + i * 2, 30);
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={C.blue} strokeWidth={2.6} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rp} opacity={0.85} />
            <path d={d} fill="none" stroke={C.white} strokeWidth={3.4} strokeLinecap="round" pathLength={1} strokeDasharray="0.05 0.95" strokeDashoffset={-((f * 0.012 + i * 0.13) % 1)} opacity={rp * 0.9} />
          </g>
        );
      })}
      {Object.entries(HUBS).map(([k, pt], i) => {
        const [x, y] = proj(pt);
        const hp = prog(f, start + 14 + i * 2, 16);
        const pulse = ((f + i * 7) % 40) / 40;
        return (
          <g key={k} opacity={hp}>
            <circle cx={x} cy={y} r={10 + pulse * 26} fill="none" stroke={C.blueLight} strokeWidth={2} opacity={(1 - pulse) * 0.6} />
            <circle cx={x} cy={y} r={20} fill="url(#hub-glow)" />
            <circle cx={x} cy={y} r={6.5} fill={C.white} />
          </g>
        );
      })}
    </svg>
  );
};
