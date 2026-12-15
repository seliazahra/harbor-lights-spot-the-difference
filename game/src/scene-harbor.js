// Level 1 — Harbor at Dusk. `alt` holds the ids of differences planted
// in the right-hand panel; the left panel is painted with an empty set.
import {
  W, H, seeded, sky, circle, ellipse, rect, roundRect, poly, line, glow,
  stars, cloud, bird, lampPost, litWindow, catSilhouette, barrel, crate, stringLights,
} from './helpers.js';

export const harborDifferences = [
  { id: 'flag', x: 478, y: 219, label: 'The mast flag changed colour' },
  { id: 'cat', x: 110, y: 330, label: 'The harbour cat wandered off' },
  { id: 'lamp', x: 316, y: 266, label: 'The middle dock lamp went dark' },
  { id: 'sail', x: 216, y: 264, label: 'The big sail lost its stripe' },
  { id: 'barrel', x: 464, y: 382, label: 'An extra barrel appeared' },
];

function house(ctx, x, y, w, h, wall, roof, windows) {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 7, y - h], [x + w + 7, y - h], [x + w / 2, y - h - 30]], roof);
  for (const [wx, wy, lit] of windows) litWindow(ctx, x + wx, y - h + wy, 15, 19, lit);
}

function boat(ctx, x, y, scale, hull, sailColor, stripe) {
  // Hull with a painted waterline, mast, triangular sail and rigging.
  poly(ctx, [[x - 52 * scale, y], [x + 56 * scale, y], [x + 38 * scale, y + 20 * scale], [x - 34 * scale, y + 20 * scale]], hull);
  rect(ctx, x - 52 * scale, y - 4 * scale, 108 * scale, 5 * scale, '#f4ecd9');
  line(ctx, x, y, x, y - 118 * scale, '#3a2a1a', 4 * scale);
  poly(ctx, [[x + 4 * scale, y - 114 * scale], [x + 4 * scale, y - 10 * scale], [x + 46 * scale, y - 10 * scale]], sailColor);
  if (stripe) {
    poly(ctx, [[x + 4 * scale, y - 62 * scale], [x + 4 * scale, y - 44 * scale], [x + 27 * scale, y - 44 * scale], [x + 19 * scale, y - 62 * scale]], '#ff6b5e');
  }
  poly(ctx, [[x - 4 * scale, y - 104 * scale], [x - 4 * scale, y - 10 * scale], [x - 36 * scale, y - 10 * scale]], '#efe3c8');
  line(ctx, x, y - 118 * scale, x + 54 * scale, y, 'rgba(30,30,45,0.65)', 1.6);
  line(ctx, x, y - 118 * scale, x - 50 * scale, y, 'rgba(30,30,45,0.65)', 1.6);
  // Reflection shimmer under the hull.
  const rnd = seeded(Math.round(x));
  for (let i = 0; i < 7; i++) {
    const ry = y + 26 * scale + i * 6 * scale;
    const rw = (44 - i * 4) * scale * (0.6 + rnd() * 0.6);
    rect(ctx, x - rw / 2 + (rnd() - 0.5) * 12, ry, rw, 2.4, 'rgba(255, 190, 120, 0.35)');
  }
}

export function paintHarbor(ctx, alt) {
  sky(ctx, [[0, '#2b2a55'], [0.34, '#7b4a72'], [0.58, '#e2703a'], [0.72, '#f7a54b'], [1, '#f7a54b']]);
  stars(ctx, 11, 46, 120, 0.65);

  // Low sun and its halo, half sunk behind the headland.
  glow(ctx, 392, 268, 130, 'rgba(255, 190, 90, 0.55)');
  circle(ctx, 392, 268, 44, '#ffd98a');
  circle(ctx, 392, 268, 36, '#fff0bc');

  cloud(ctx, 120, 74, 1.05, 'rgba(84, 58, 102, 0.85)');
  cloud(ctx, 470, 58, 0.85, 'rgba(84, 58, 102, 0.8)');
  cloud(ctx, 300, 116, 0.7, 'rgba(196, 110, 96, 0.75)');
  cloud(ctx, 540, 140, 0.62, 'rgba(196, 110, 96, 0.7)');
  bird(ctx, 168, 128, 1, '#2c2440');
  bird(ctx, 212, 108, 0.8, '#2c2440');
  bird(ctx, 492, 168, 0.9, '#2c2440');

  // Headlands left and right.
  poly(ctx, [[0, 292], [0, 208], [86, 238], [168, 292]], '#3d3358');
  poly(ctx, [[600, 292], [600, 196], [512, 232], [438, 292]], '#463a5e');
  poly(ctx, [[0, 292], [120, 258], [250, 292]], '#322a4c');

  // Water.
  const water = ctx.createLinearGradient(0, 292, 0, H);
  water.addColorStop(0, '#c65f3d');
  water.addColorStop(0.25, '#7c4a63');
  water.addColorStop(1, '#2c3558');
  ctx.fillStyle = water;
  ctx.fillRect(0, 292, W, H - 292);
  const rnd = seeded(42);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W;
    const y = 298 + rnd() * 140;
    const len = 8 + rnd() * 30;
    const nearSun = Math.abs(x - 392) < 70;
    rect(ctx, x, y, len, 2, nearSun ? 'rgba(255, 214, 140, 0.55)' : 'rgba(255, 180, 140, 0.22)');
  }

  // Quayside houses on the left shore.
  house(ctx, 26, 300, 64, 92, '#8a5a44', '#4c3049', [[10, 18, true], [36, 18, true], [10, 52, false], [36, 52, true]]);
  house(ctx, 98, 300, 54, 72, '#a06a4a', '#5d3750', [[9, 16, true], [30, 16, false], [19, 44, true]]);
  rect(ctx, 44, 268, 16, 32, '#3a2a20'); // door
  circle(ctx, 56, 285, 2, '#ffd98a');

  // Dock planks across the foreground.
  rect(ctx, 0, 356, W, 94, '#4c3626');
  for (let x = 0; x < W; x += 46) line(ctx, x, 356, x - 14, H, 'rgba(30, 20, 12, 0.55)', 3);
  rect(ctx, 0, 356, W, 7, '#6b4c32');
  for (const px of [60, 210, 360, 510]) rect(ctx, px, 344, 12, 26, '#3a2a1a');

  // Boats: the big striped sail in the middle, a small one to the right.
  boat(ctx, 208, 318, 1, '#7a3b2e', '#f7ecd2', !alt.has('sail'));
  boat(ctx, 468, 330, 0.72, '#2e5a66', '#f2e4c4', true);
  // Flag on the right boat's mast.
  line(ctx, 468, 330 - 85, 468, 330 - 118, '#3a2a1a', 3);
  poly(ctx, [[468, 212], [492, 219], [468, 227]], alt.has('flag') ? '#2ec4b6' : '#ff6b5e');

  // Dock lamps; the middle one is a difference.
  lampPost(ctx, 158, 372, 96, true);
  lampPost(ctx, 300, 378, 110, !alt.has('lamp'));
  lampPost(ctx, 552, 374, 100, true);
  stringLights(ctx, 174, 282, 300, 272, 30, 7, ['#ffd166', '#ff8fa3', '#8df5e4'], 7);
  stringLights(ctx, 316, 272, 552, 280, 36, 9, ['#ffd166', '#ff8fa3', '#8df5e4'], 9);

  // Crates, barrels and the harbour cat.
  crate(ctx, 78, 402, 58, 46, '#8a6238', '#5d4023');
  crate(ctx, 88, 356, 40, 34, '#9c7040', '#5d4023');
  if (!alt.has('cat')) catSilhouette(ctx, 108, 356, 0.95, '#241c2e');
  barrel(ctx, 392, 408, 34, 48, '#7a4a2c', '#3a2a1a');
  barrel(ctx, 428, 410, 30, 42, '#8a5634', '#3a2a1a');
  if (alt.has('barrel')) barrel(ctx, 464, 406, 32, 48, '#7a4a2c', '#3a2a1a');
  crate(ctx, 500, 416, 44, 34, '#8a6238', '#5d4023');

  // Coiled rope and a bucket in the near corner.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(252, 424 - i * 5, 26 - i * 5, 8 - i * 1.4, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  poly(ctx, [[566, 402], [592, 402], [588, 430], [570, 430]], '#5a6b8a');
  rect(ctx, 566, 402, 26, 5, '#7e90b4');

  // Warm vignette so the scene feels painted, not flat.
  const v = ctx.createRadialGradient(300, 215, 190, 300, 225, 430);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(24, 12, 30, 0.34)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
