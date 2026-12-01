import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TL, useLayout} from '../theme';
import {COPY} from '../content';
import {AnimatedHeadline, Kicker, NavyBackground} from '../components/ui';
import {DataCard, StatStrip} from '../components/DataViz';

const S0 = TL.scenes.breakdown[0];

export const S3Breakdown: React.FC = () => {
  const L = useLayout();
  const cardStart = TL.cues.cardStart - S0;
  const stripStart = TL.cues.stripStart - S0;
  const gap = L.v ? 24 : 20;
  const cardW = L.v ? L.cw : (L.cw - gap * 2) / 3;
  const cardH = L.v ? 196 : 330;
  const stripW = (L.cw - gap) / 2;
  const stripH = L.v ? 200 : 158;
  return (
    <AbsoluteFill>
      <NavyBackground grid={0.06} glowX={20} glowY={10} />
      <div style={{position: 'absolute', left: L.padL, top: L.v ? L.top : L.top + 4, width: L.cw}}>
        <Kicker text={COPY.breakdown.kicker} start={2} size={L.v ? 24 : 20} />
        <AnimatedHeadline
          lines={L.v ? ['TRUCKING MARKET', 'BREAKDOWN'] : [COPY.breakdown.title]}
          start={4}
          size={L.v ? 70 : 52}
          accentWords={['BREAKDOWN']}
          style={{marginTop: 14}}
        />
        <div style={{display: 'flex', flexDirection: L.v ? 'column' : 'row', gap, marginTop: L.v ? 46 : 36}}>
          {COPY.cards.map((c, i) => (
            <DataCard key={c.key} label={c.label} icon={c.key} value={c.value} change={c.change} dir={c.dir} start={cardStart + i * TL.cues.cardGap} w={cardW} h={cardH} horizontal={L.v} />
          ))}
        </div>
        <div style={{display: 'flex', gap, marginTop: L.v ? 40 : gap}}>
          <StatStrip label={COPY.diesel.label} icon="fuel" value={COPY.diesel.value} decimals={COPY.diesel.decimals} unit={COPY.diesel.unit} note={COPY.diesel.note} start={stripStart} w={stripW} h={stripH} big={L.v} />
          <StatStrip label={COPY.linehaul.label} icon="road" value={COPY.linehaul.value} decimals={COPY.linehaul.decimals} unit={COPY.linehaul.unit} note={COPY.linehaul.note} start={stripStart + TL.cues.stripGap} w={stripW} h={stripH} big={L.v} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
