import React from 'react';
import {Composition, Still} from 'remotion';
import {TL} from './theme';
import {MarketUpdate} from './MarketUpdate';
import {Thumbnail, ThumbnailSquare} from './Thumbnail';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Square" component={MarketUpdate} width={1080} height={1080} fps={TL.fps} durationInFrames={TL.durationInFrames} defaultProps={{withAudio: true}} />
    <Composition id="Reel" component={MarketUpdate} width={1080} height={1920} fps={TL.fps} durationInFrames={TL.durationInFrames} defaultProps={{withAudio: true}} />
    <Still id="Thumbnail" component={Thumbnail} width={1080} height={1920} />
    <Still id="ThumbnailSquare" component={ThumbnailSquare} width={1080} height={1080} />
  </>
);
