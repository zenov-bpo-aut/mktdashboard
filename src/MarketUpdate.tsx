import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {C, TL} from './theme';
import {HUD} from './components/HUD';
import {BrandWipe} from './components/BrandWipe';
import {Grain, Vignette} from './components/ui';
import {S1Hook} from './scenes/S1Hook';
import {S2BigNumber} from './scenes/S2BigNumber';
import {S3Breakdown} from './scenes/S3Breakdown';
import {S4Why} from './scenes/S4Why';
import {S5Tips} from './scenes/S5Tips';
import {S6Brand} from './scenes/S6Brand';

const SCENES: [keyof typeof TL.scenes, React.FC][] = [
  ['hook', S1Hook],
  ['bigNumber', S2BigNumber],
  ['breakdown', S3Breakdown],
  ['why', S4Why],
  ['tips', S5Tips],
  ['brand', S6Brand],
];

// One composition, two responsive layouts (1:1 and 9:16) driven by useLayout().
export const MarketUpdate: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: C.bg0}}>
    {SCENES.map(([key, Comp]) => {
      const [a, b] = TL.scenes[key];
      return (
        <Sequence key={key} from={a} durationInFrames={b - a} name={key}>
          <Comp />
        </Sequence>
      );
    })}
    <Vignette strength={0.5} />
    <HUD />
    {TL.wipes.map((w) => (
      <BrandWipe key={w} at={w} />
    ))}
    <Grain opacity={0.06} />
    {withAudio && <Audio src={staticFile('audio/zenov_market_update_mix.wav')} />}
  </AbsoluteFill>
);
