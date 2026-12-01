// All on-screen copy and figures live here so they can be checked / edited in one place.
// FIGURES: DAT One / DAT iQ, Thanksgiving week 2026 (week ending Nov 27, 2026), as supplied in the brief.
// Verify against DAT's original weekly report before publishing.

export type Dir = 'up' | 'down';

export const COPY = {
  hook: {
    kicker: 'MARKET ALERT',
    lines: ['US TRUCKING', 'RATES JUST', 'SURGED!'],
    accent: ['SURGED!'],
    sub: ['BIGGEST THANKSGIVING-WEEK VAN RATE', 'INCREASE SINCE AT LEAST 2016'],
  },
  big: {
    header: 'DAT · SPOT MARKET · NATIONAL AVERAGE',
    title: 'NATIONAL DRY VAN SPOT RATE',
    value: 3.18,
    change: '+$0.10 PER MILE',
    note: 'Spot rate · includes fuel surcharge',
  },
  breakdown: {
    kicker: 'SPOT RATES · PER MILE',
    title: 'TRUCKING MARKET BREAKDOWN',
  },
  cards: [
    {key: 'van', label: 'DRY VAN', value: 3.18, change: '+$0.10', dir: 'up' as Dir},
    {key: 'reefer', label: 'REEFER', value: 3.76, change: '+$0.06', dir: 'up' as Dir},
    {key: 'flatbed', label: 'FLATBED', value: 3.56, change: '−$0.01', dir: 'down' as Dir},
  ],
  diesel: {label: 'DIESEL', value: 5.695, decimals: 3, unit: '/ GALLON', note: 'Per gallon'},
  linehaul: {label: 'VAN LINEHAUL', value: 2.4, decimals: 2, unit: '/ MILE', note: 'Excludes fuel surcharge'},
  why: {
    title: ['WHY ARE RATES', 'INCREASING?'],
    sub: 'Compared with the previous week.',
    bars: [
      {key: 'equipment', label: 'EQUIPMENT POSTS', desc: 'Trucks posted as available', pct: -31},
      {key: 'loads', label: 'LOAD POSTS', desc: 'Loads posted by shippers & brokers', pct: -43},
    ],
    // NOTE: The brief's original sentence was:
    //   "Truck availability dropped faster than freight demand, creating a tighter market
    //    and giving carriers more negotiating power."
    // That contradicts the figures shown on the same screen (equipment posts -31% vs
    // load posts -43%, i.e. loads fell faster week over week), so the line below keeps the
    // message (tight capacity -> carrier leverage) without the inaccurate comparison.
    // Swap it back here if DAT's report supports the original wording.
    explanation:
      'Both trucks and loads pulled back for the holiday, but capacity stayed tight — giving carriers more negotiating power and pushing spot rates up.',
  },
  tips: {
    kicker: 'FOR OWNER-OPERATORS',
    title: ['6 WAYS TO PROTECT', 'YOUR PROFIT'],
    items: [
      {icon: 'negotiate', text: 'Negotiate better rates with brokers.'},
      {icon: 'calculator', text: 'Calculate operating costs before accepting loads.'},
      {icon: 'route', text: 'Reduce unnecessary deadhead miles.'},
      {icon: 'fuel', text: 'Compare linehaul rates and fuel surcharges.'},
      {icon: 'document', text: 'Confirm detention fees in writing.'},
      {icon: 'shield', text: 'Avoid accepting unprofitable loads.'},
    ],
  },
  brand: {
    headline: ['SMARTER OPERATIONS.', 'STRONGER LOGISTICS', 'BUSINESSES.'],
    tagline: 'Your Business Process Outsourcing Partner',
    capabilities: [
      'Back-office Operations',
      'Administrative Support',
      'Documentation & Data Management',
      'Business Process Support',
      'Operational Assistance',
    ],
    final: "LET'S BUILD MORE EFFICIENT OPERATIONS.",
  },
  hud: {badge: 'MARKET UPDATE', sub: 'THANKSGIVING WEEK 2026', tickerLabel: 'DAT SPOT'},
  ticker: [
    {label: 'DRY VAN', value: '$3.18/mi', change: '+$0.10', dir: 'up' as Dir},
    {label: 'REEFER', value: '$3.76/mi', change: '+$0.06', dir: 'up' as Dir},
    {label: 'FLATBED', value: '$3.56/mi', change: '−$0.01', dir: 'down' as Dir},
    {label: 'DIESEL', value: '$5.695/gal'},
    {label: 'VAN LINEHAUL', value: '$2.40/mi'},
    {label: 'EQUIPMENT POSTS', value: '−31% w/w', dir: 'down' as Dir},
    {label: 'LOAD POSTS', value: '−43% w/w', dir: 'down' as Dir},
  ],
  source: 'Source: DAT One & DAT iQ, Thanksgiving week 2026. Market commentary for information only.',
  thumbnail: {
    lines: ['TRUCKING', 'RATES JUST', 'SURGED!'],
    stat: 3.18,
    sub: 'THANKSGIVING WEEK 2026',
  },
};

// Optional licensed stock footage. Drop MP4s into public/footage/ and set the file names here
// to replace the built-in illustrated "shots" (e.g. 'footage/aerial-interstate.mp4').
export const FOOTAGE: {
  hook: string | null;
  tips: (string | null)[];
  brand: string | null;
} = {
  hook: null,
  tips: [null, null, null, null, null],
  brand: null,
};
