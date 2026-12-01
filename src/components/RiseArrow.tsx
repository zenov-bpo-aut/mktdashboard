import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, prog, easeInOut} from '../theme';

// Decorative "market up" arrow (illustrative, not a data series).
const PTS: [number, number][] = [
  [0, 560],
  [210, 430],
  [330, 490],
  [560, 270],
  [665, 335],
  [930, 70],
];

export const RiseArrow: React.FC<{start?: number; dur?: number; width: number; height: number; progress?: number; strokeWidth?: number; style?: React.CSSProperties}> = ({
  start = 0,
  dur = 34,
  width,
  height,
  progress,
  strokeWidth = 26,
  style,
}) => {
  const f = useCurrentFrame();
  const p = progress ?? prog(f, start, dur, easeInOut);
  const d = PTS.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]} ${pt[1]}`).join(' ');
  const area = `${d} L930 600 L0 600 Z`;
  const [x1, y1] = PTS[PTS.length - 2];
  const [x2, y2] = PTS[PTS.length - 1];
  const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const headP = Math.max(0, (p - 0.86) / 0.14);
  return (
    <svg width={width} height={height} viewBox="-20 -20 1020 640" preserveAspectRatio="xMidYMid meet" style={{overflow: 'visible', ...style}}>
      <defs>
        <linearGradient id="ra-stroke" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={C.blueMid} />
          <stop offset="0.55" stopColor={C.blue} />
          <stop offset="1" stopColor={C.up} />
        </linearGradient>
        <linearGradient id="ra-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.blue} stopOpacity="0.38" />
          <stop offset="1" stopColor={C.blue} stopOpacity="0" />
        </linearGradient>
        <clipPath id="ra-clip">
          <rect x="-20" y="-20" width={1040 * p} height="660" />
        </clipPath>
        <filter id="ra-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <path d={area} fill="url(#ra-area)" clipPath="url(#ra-clip)" />
      <path d={d} fill="none" stroke={C.blue} strokeWidth={strokeWidth * 1.6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={0.55} filter="url(#ra-glow)" />
      <path d={d} fill="none" stroke="url(#ra-stroke)" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      <g transform={`translate(${x2} ${y2}) rotate(${ang}) scale(${headP})`} opacity={headP}>
        <path d={`M ${strokeWidth * 1.2} 0 L ${-strokeWidth * 2.2} ${-strokeWidth * 2} L ${-strokeWidth * 1.4} 0 L ${-strokeWidth * 2.2} ${strokeWidth * 2} Z`} fill={C.up} stroke={C.up} strokeWidth={strokeWidth * 0.4} strokeLinejoin="round" />
      </g>
    </svg>
  );
};
