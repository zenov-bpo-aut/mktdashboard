import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CL, easeInOut} from '../theme';

// Diagonal wipe built from the logo's three strokes (light blue, blue, slate) around a navy panel.
// Fully covers the frame from at-3 to at+3 so scene cuts are hidden.
export const BrandWipe: React.FC<{at: number; half?: number}> = ({at, half = 11}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  if (f < at - half - 1 || f > at + half + 1) return null;
  const diag = Math.hypot(width, height);
  const panelW = diag * 1.25;
  // position of panel centre along the travel axis
  const x = interpolate(f, [at - half, at - 3, at + 3, at + half], [-diag * 1.35, 0, 0, diag * 1.35], {...CL, easing: easeInOut});
  const stripe = (w: number, color: string, offset: number) => (
    <div style={{position: 'absolute', top: 0, bottom: 0, width: w, left: offset, background: color, borderRadius: w}} />
  );
  return (
    <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: width / 2 - panelW / 2,
          top: height / 2 - diag,
          width: panelW,
          height: diag * 2,
          transform: `rotate(-32deg) translateX(${x}px)`,
        }}
      >
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${C.navy}, ${C.bg1} 50%, ${C.navy})`}} />
        {/* leading edge */}
        {stripe(46, C.blue, panelW + 18)}
        {stripe(22, C.blueLight, panelW + 86)}
        {stripe(30, C.slate2, panelW + 130)}
        {/* trailing edge */}
        {stripe(46, C.blue, -64)}
        {stripe(22, C.blueLight, -108)}
        {stripe(30, C.slate2, -160)}
      </div>
    </AbsoluteFill>
  );
};
