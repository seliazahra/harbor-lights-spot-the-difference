// The four scenes, in order. Later scenes hide more differences,
// give less time, and accept a tighter click.
import { paintHarbor, harborDifferences } from './scene-harbor.js';
import { paintMarket, marketDifferences } from './scene-market.js';
import { paintCabin, cabinDifferences } from './scene-cabin.js';
import { paintLighthouse, lighthouseDifferences } from './scene-lighthouse.js';

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    tagline: 'Fishing boats, dock lamps and one harbour cat.',
    paint: paintHarbor,
    differences: harborDifferences,
    seconds: 180,
    hitRadius: 46,
    hints: 3,
  },
  {
    id: 'market',
    name: 'The Night Market',
    tagline: 'Lanterns, fruit stalls and a bicycle full of flowers.',
    paint: paintMarket,
    differences: marketDifferences,
    seconds: 170,
    hitRadius: 42,
    hints: 3,
  },
  {
    id: 'cabin',
    name: 'Mountain Cabin Morning',
    tagline: 'Snow, a deer, and a snowman with strong opinions.',
    paint: paintCabin,
    differences: cabinDifferences,
    seconds: 160,
    hitRadius: 39,
    hints: 2,
  },
  {
    id: 'lighthouse',
    name: 'Lighthouse in the Storm',
    tagline: 'Rain, waves and eight changes hiding in the dark.',
    paint: paintLighthouse,
    differences: lighthouseDifferences,
    seconds: 150,
    hitRadius: 36,
    hints: 2,
  },
];
