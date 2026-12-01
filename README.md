# Zenov BPO — US Trucking Market Update (Thanksgiving Week 2026)

Motion graphics campaign built with **Remotion + React**, rendered with FFmpeg (H.264 / AAC).

## Deliverables (`out/`)

| File | Format | Spec |
|---|---|---|
| `zenov_trucking_market_update_square.mp4` | 1:1 | 1080×1080, 30 fps, 45 s, H.264 (CRF 16) + AAC 320k |
| `zenov_trucking_market_update_reel.mp4` | 9:16 | 1080×1920, 30 fps, 45 s, H.264 (CRF 16) + AAC 320k |
| `zenov_trucking_market_update_thumbnail.png` | 9:16 | 1080×1920 PNG reel cover |
| `zenov_trucking_market_update_thumbnail_square.png` | 1:1 | 1080×1080 PNG feed cover |

## Commands

```bash
npm install
npm run audio          # regenerate the soundtrack + SFX (scripts/make-audio.mjs)
npm run render         # render all three deliverables into ./out (reel uses the glitch-verified pipeline)
npm run remux-audio    # swap a regenerated soundtrack into the rendered MP4s without re-rendering video
npm run studio         # open Remotion Studio to preview / tweak
node scripts/render-all.mjs stills   # QA frames into out/qa
```

## Project structure

```
src/
  timeline.json        single source of truth for scene timings + animation/SFX cues (shared with audio script)
  content.ts           ALL on-screen copy and figures, plus optional stock-footage slots
  theme.ts             brand palette (sampled from the official logo), Poppins loading, easing, layout/safe zones
  MarketUpdate.tsx     master composition (used by both 1:1 and 9:16 — layouts are responsive, not cropped)
  Thumbnail.tsx        reel cover still
  Root.tsx             compositions: Square, Reel, Thumbnail
  components/
    ui.tsx             AnimatedHeadline, Counter, ChangePill, Kicker, backgrounds, grain, logo
    DataViz.tsx        DataCard, StatStrip, PostsBar (week-over-week chart)
    RiseArrow.tsx      market arrow
    USMap.tsx          dot-matrix US logistics network map
    BrandWipe.tsx      transition built from the logo's three strokes
    HUD.tsx            corner logo, "Market Update" badge, data ticker
    Shots.tsx          illustrated cinematic shots (aerial interstate, side tracking shot, freight terminal) + FootageOr slot
    Trucks.tsx         unbranded semi-truck illustrations
    icons.tsx          line icons
  scenes/              S1Hook … S6Brand
public/
  brand/               official Zenov BPO logo (white + colour) and mark crops
  fonts/               Poppins 500 / 700 / 800 (OFL)
  audio/               generated soundtrack (original, royalty-free)
scripts/               render + audio generation
```

## Swapping in real footage

The "cinematic" shots are illustrated in SVG/CSS (no stock footage was available in the project).
To use licensed clips, drop MP4s into `public/footage/` and set their names in `FOOTAGE` in
`src/content.ts` (hook, five tips cuts, brand shot). Everything else stays the same.

## Data & accuracy

All figures are in `src/content.ts` and attributed on-screen to DAT. Verify against DAT's original
weekly report before publishing. See the note on the Scene 4 explanation line in `content.ts`.

## Notes

- **Audio:** original soundtrack synthesised by `scripts/make-audio.mjs` (no licensing needed). Transition
  whoosh sounds were removed on request; remaining SFX are the opening impact, counter ticks, pops, list
  "dings", risers and the logo shimmer, all timed from `src/timeline.json`.
- **Glitch-safe rendering:** headless Chromium occasionally returns a corrupted (tiled) capture for 9:16
  frames. `scripts/render-verified.mjs` renders an image sequence, automatically detects those frames,
  re-renders them, and only then encodes with FFmpeg, so the delivered reel is verified frame by frame.
