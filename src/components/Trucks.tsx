import React from 'react';
import {C} from '../theme';

// Unbranded American conventional semi (long-hood tractor + 53' dry van), side view, facing right.
const Wheel: React.FC<{cx: number; cy: number; angle: number; id: string}> = ({cx, cy, angle}) => (
  <g transform={`translate(${cx} ${cy})`}>
    <circle r={22} fill="#0A0E15" />
    <circle r={21} fill="none" stroke="#1C2330" strokeWidth={3} />
    <circle r={12.5} fill="url(#semi-rim)" />
    <g transform={`rotate(${angle})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 8} cy={Math.sin((a * Math.PI) / 180) * 8} r={1.6} fill="#3B4556" />
      ))}
    </g>
    <circle r={4} fill="#5E6A7E" />
  </g>
);

export const SemiSide: React.FC<{width: number; wheelAngle?: number; style?: React.CSSProperties}> = ({width, wheelAngle = 0, style}) => (
  <svg width={width} height={(width * 185) / 770} viewBox="0 0 770 185" style={{display: 'block', overflow: 'visible', ...style}}>
    <defs>
      <linearGradient id="semi-trailer" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F7F9FD" />
        <stop offset="0.55" stopColor="#D3DCEA" />
        <stop offset="1" stopColor="#9DAAC0" />
      </linearGradient>
      <linearGradient id="semi-cab" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A4F92" />
        <stop offset="0.45" stopColor={C.navy} />
        <stop offset="1" stopColor="#04132E" />
      </linearGradient>
      <linearGradient id="semi-chrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F4F7FB" />
        <stop offset="0.5" stopColor="#8D9BB0" />
        <stop offset="1" stopColor="#E3E9F2" />
      </linearGradient>
      <radialGradient id="semi-rim">
        <stop offset="0" stopColor="#E7ECF3" />
        <stop offset="1" stopColor="#7D8AA0" />
      </radialGradient>
      <linearGradient id="semi-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={C.blueLight} />
        <stop offset="0.6" stopColor="#2B4E8C" />
        <stop offset="1" stopColor="#0B1F44" />
      </linearGradient>
      <radialGradient id="semi-headglow">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
        <stop offset="0.3" stopColor={C.blueLight} stopOpacity="0.5" />
        <stop offset="1" stopColor={C.blueLight} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={385} cy={176} rx={385} ry={9} fill="#000" opacity={0.5} />
    {/* trailer */}
    <rect x={8} y={8} width={522} height={124} rx={5} fill="url(#semi-trailer)" />
    {Array.from({length: 19}).map((_, i) => (
      <line key={i} x1={8 + (i + 1) * 26} y1={14} x2={8 + (i + 1) * 26} y2={126} stroke="#5A6B85" strokeOpacity={0.22} strokeWidth={2} />
    ))}
    <rect x={8} y={8} width={522} height={6} rx={3} fill="#FFFFFF" />
    <rect x={8} y={125} width={522} height={9} fill="#5D6B80" />
    <rect x={9} y={104} width={6} height={14} fill={C.down} />
    <rect x={146} y={134} width={8} height={24} fill="#3A4252" />
    <rect x={139} y={156} width={22} height={4} fill="#2A303C" />
    <rect x={405} y={134} width={110} height={10} fill="#232A36" />
    <rect x={505} y={140} width={6} height={26} fill="#0A0D12" />
    {/* tractor chassis */}
    <rect x={520} y={132} width={230} height={12} fill="#1A202B" />
    <rect x={522} y={127} width={40} height={6} fill="#2C3340" />
    {/* sleeper + cab + hood */}
    <path d="M548 130 L548 32 Q548 18 562 18 L624 18 L624 130 Z" fill="url(#semi-cab)" />
    <path d="M624 130 L624 22 L661 22 Q669 22 672 30 L686 74 L686 130 Z" fill="url(#semi-cab)" />
    <path d="M686 74 L738 80 Q750 82 751 94 L752 130 L686 130 Z" fill="url(#semi-cab)" />
    <path d="M630 32 L659 32 Q664 32 666 38 L677 70 L630 70 Z" fill="url(#semi-glass)" />
    <rect x={566} y={40} width={44} height={22} rx={4} fill="#081A3A" opacity={0.7} />
    <path d="M548 98 L752 104 L752 108 L548 102 Z" fill={C.blue} opacity={0.55} />
    <line x1={624} y1={24} x2={624} y2={128} stroke="#020A1A" strokeWidth={2} opacity={0.6} />
    <line x1={686} y1={76} x2={686} y2={128} stroke="#020A1A" strokeWidth={1.5} opacity={0.5} />
    {/* grille, bumper, lights */}
    <rect x={745} y={86} width={9} height={40} rx={2} fill="url(#semi-chrome)" />
    <rect x={738} y={126} width={22} height={13} rx={4} fill="url(#semi-chrome)" />
    <circle cx={756} cy={104} r={60} fill="url(#semi-headglow)" opacity={0.7} />
    <rect x={744} y={100} width={11} height={7} rx={2} fill="#FFFFFF" />
    <rect x={683} y={88} width={7} height={5} rx={1} fill="#FFB347" />
    {/* exhaust stack, mirror, tank, steps */}
    <rect x={617} y={-2} width={7} height={92} rx={2} fill="url(#semi-chrome)" />
    <rect x={688} y={40} width={4} height={28} rx={1} fill="#0B0F16" />
    <rect x={632} y={130} width={48} height={18} rx={9} fill="url(#semi-chrome)" />
    {/* fenders */}
    <path d="M688 146 Q690 120 712 120 Q734 120 736 146" fill="none" stroke="#0B1A36" strokeWidth={6} />
    {/* wheels */}
    <Wheel id="w1" cx={438} cy={152} angle={wheelAngle} />
    <Wheel id="w2" cx={483} cy={152} angle={wheelAngle} />
    <Wheel id="w3" cx={570} cy={152} angle={wheelAngle} />
    <Wheel id="w4" cx={614} cy={152} angle={wheelAngle} />
    <Wheel id="w5" cx={712} cy={152} angle={wheelAngle} />
  </svg>
);

// Top-down semi (aerial shots), nose pointing up.
export const SemiTop: React.FC<{width: number; style?: React.CSSProperties; beams?: boolean}> = ({width, style, beams = true}) => (
  <svg width={width} height={(width * 300) / 64} viewBox="0 0 64 300" style={{display: 'block', overflow: 'visible', ...style}}>
    <defs>
      <linearGradient id="top-trailer" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#AEBBD0" />
        <stop offset="0.3" stopColor="#F4F7FC" />
        <stop offset="0.7" stopColor="#F4F7FC" />
        <stop offset="1" stopColor="#AEBBD0" />
      </linearGradient>
      <linearGradient id="top-cab" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#061A3A" />
        <stop offset="0.5" stopColor="#2A4F92" />
        <stop offset="1" stopColor="#061A3A" />
      </linearGradient>
      <linearGradient id="top-beam" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
        <stop offset="1" stopColor={C.blueLight} stopOpacity="0" />
      </linearGradient>
    </defs>
    {beams && <path d="M10 6 L-30 -170 L94 -170 L54 6 Z" fill="url(#top-beam)" />}
    <rect x={10} y={16} width={56} height={290} rx={6} fill="#000" opacity={0.45} />
    <rect x={4} y={70} width={56} height={226} rx={3} fill="url(#top-trailer)" />
    {Array.from({length: 17}).map((_, i) => (
      <line key={i} x1={6} x2={58} y1={80 + i * 12.6} y2={80 + i * 12.6} stroke="#7F8FA8" strokeOpacity={0.35} strokeWidth={1.2} />
    ))}
    <rect x={7} y={6} width={50} height={60} rx={10} fill="url(#top-cab)" />
    <rect x={11} y={10} width={42} height={10} rx={3} fill={C.blueLight} opacity={0.85} />
    <rect x={10} y={30} width={44} height={32} rx={5} fill="#0B2852" />
    <rect x={1} y={16} width={6} height={5} rx={1} fill="#0B0F16" />
    <rect x={57} y={16} width={6} height={5} rx={1} fill="#0B0F16" />
    <rect x={10} y={3} width={8} height={3} rx={1} fill="#FFFFFF" />
    <rect x={46} y={3} width={8} height={3} rx={1} fill="#FFFFFF" />
    <rect x={6} y={292} width={10} height={4} fill={C.down} />
    <rect x={48} y={292} width={10} height={4} fill={C.down} />
  </svg>
);

export const CarTop: React.FC<{color: string; facingUp: boolean}> = ({color, facingUp}) => (
  <svg width={46} height={92} viewBox="0 0 46 92" style={{display: 'block', overflow: 'visible', transform: facingUp ? undefined : 'rotate(180deg)'}}>
    <path d="M8 8 L-14 -90 L60 -90 L38 8 Z" fill="#FFFFFF" opacity={0.10} />
    <rect x={3} y={2} width={40} height={88} rx={12} fill={color} />
    <rect x={8} y={20} width={30} height={14} rx={4} fill="#0A1426" opacity={0.85} />
    <rect x={9} y={64} width={28} height={10} rx={3} fill="#0A1426" opacity={0.7} />
    <rect x={6} y={1} width={8} height={4} rx={2} fill="#FFFFFF" />
    <rect x={32} y={1} width={8} height={4} rx={2} fill="#FFFFFF" />
    <rect x={6} y={86} width={8} height={4} rx={2} fill={C.down} />
    <rect x={32} y={86} width={8} height={4} rx={2} fill={C.down} />
  </svg>
);
