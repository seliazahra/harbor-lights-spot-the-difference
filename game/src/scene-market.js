// Level 2 — The Night Market. Lanterns, fruit stalls and one bicycle.
import {
  W, H, seeded, sky, circle, ellipse, rect, roundRect, poly, line, glow,
  stars, cloud, catSilhouette, crate, stringLights,
} from './helpers.js';

export const marketDifferences = [
  { id: 'lantern', x: 150, y: 118, label: 'The big lantern changed colour' },
  { id: 'awning', x: 490, y: 242, label: 'A stall awning changed its stripes' },
  { id: 'melon', x: 248, y: 342, label: 'A watermelon vanished from the pile' },
  { id: 'sign', x: 514, y: 146, label: 'The hanging sign swapped its symbol' },
  { id: 'basket', x: 122, y: 358, label: 'The bicycle basket lost its flowers' },
  { id: 'moon', x: 528, y: 62, label: 'The crescent moon filled in' },
];

function lantern(ctx, x, y, r, color, rib) {
  line(ctx, x, y - r - 26, x, y - r + 2, 'rgba(15,18,34,0.9)', 2.5);
  glow(ctx, x, y, r * 2.5, 'rgba(255, 190, 100, 0.34)');
  ellipse(ctx, x, y, r * 0.82, r, color);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.6;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r * 1.5 + 1, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, '#8a5a1e');
  rect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, '#8a5a1e');
  line(ctx, x, y + r + 4, x, y + r + 20, '#e8b34b', 3);
  circle(ctx, x, y + r + 23, 3.4, '#e8b34b');
}

function stall(ctx, x, y, w, awningA, awningB, counter) {
  // Posts, a sloped striped canopy with a scalloped valance, counter.
  rect(ctx, x + 6, y - 128, 7, 128, '#4a3220');
  rect(ctx, x + w - 13, y - 128, 7, 128, '#4a3220');
  glow(ctx, x + w / 2, y - 96, 66, 'rgba(255, 205, 110, 0.30)');
  const stripes = 8;
  const topY = y - 172;
  const edgeY = y - 134;
  for (let i = 0; i < stripes; i++) {
    const t0 = i / stripes;
    const t1 = (i + 1) / stripes;
    const color = i % 2 ? awningB : awningA;
    poly(ctx, [
      [x + 14 + (w - 28) * t0, topY],
      [x + 14 + (w - 28) * t1, topY],
      [x - 10 + (w + 20) * t1, edgeY],
      [x - 10 + (w + 20) * t0, edgeY],
    ], color);
    // Valance flap hanging from the canopy edge.
    const vx = x - 10 + (w + 20) * t0;
    const vw = (w + 20) / stripes;
    rect(ctx, vx, edgeY, vw, 13, color);
    circle(ctx, vx + vw / 2, edgeY + 13, vw / 2, color);
  }
  rect(ctx, x + 10, topY - 5, w - 20, 7, '#4a3220');
  rect(ctx, x, y - 58, w, 58, counter);
  rect(ctx, x - 5, y - 66, w + 10, 10, '#6b4c32');
  // Plank lines and a painted sign board on the counter front.
  for (let i = 1; i < 4; i++) line(ctx, x + (w / 4) * i, y - 54, x + (w / 4) * i, y - 4, 'rgba(40, 26, 16, 0.45)', 2.5);
  roundRect(ctx, x + w / 2 - 30, y - 46, 60, 22, 5, '#3a2c4e');
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + w / 2 - 30, y - 46, 60, 22, 5);
  ctx.stroke();
  circle(ctx, x + w / 2, y - 35, 6, '#ffd98a');
}

function fruitPile(ctx, x, y, colors, seed, skipTop = false) {
  const rnd = seeded(seed);
  const rows = [5, 4, 3];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      if (skipTop && row === 2 && i === 1) continue;
      const fx = x + (i - (count - 1) / 2) * 21 + (rnd() - 0.5) * 3;
      const fy = y - row * 17;
      circle(ctx, fx, fy, 11, colors[Math.floor(rnd() * colors.length)]);
      circle(ctx, fx - 3.5, fy - 3.5, 3.2, 'rgba(255,255,255,0.5)');
    }
  });
}

function watermelons(ctx, x, y, skipOne) {
  const spots = [[-34, 0], [-11, 0], [12, 0], [35, 0], [-22, -19], [1, -19], [24, -19], [-10, -38], [13, -38]];
  spots.forEach(([dx, dy], i) => {
    if (skipOne && i === 7) return;
    ellipse(ctx, x + dx, y + dy, 15, 12, '#2e7d4f');
    ctx.strokeStyle = '#1d5736';
    ctx.lineWidth = 2.4;
    for (const f of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.ellipse(x + dx + f * 0.4, y + dy, 5, 11, 0, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  });
}

export function paintMarket(ctx, alt) {
  sky(ctx, [[0, '#101736'], [0.55, '#26305e'], [1, '#3a3568']]);
  stars(ctx, 23, 110, 210);

  // Moon: crescent on the left panel, full on the right.
  glow(ctx, 528, 62, 62, 'rgba(240, 235, 200, 0.35)');
  circle(ctx, 528, 62, 26, '#f6efce');
  if (!alt.has('moon')) circle(ctx, 516, 54, 23, '#141b3d');
  cloud(ctx, 120, 52, 0.8, 'rgba(38, 46, 92, 0.9)');
  cloud(ctx, 360, 40, 0.65, 'rgba(38, 46, 92, 0.85)');

  // Rooftop silhouettes behind the stalls.
  poly(ctx, [[0, 300], [0, 190], [70, 158], [140, 190], [140, 300]], '#1a2145');
  poly(ctx, [[430, 300], [430, 176], [515, 140], [600, 176], [600, 300]], '#1a2145');
  for (const [wx, wy] of [[34, 216], [84, 232], [470, 206], [540, 224]]) {
    rect(ctx, wx, wy, 16, 20, '#ffca7a');
    glow(ctx, wx + 8, wy + 10, 24, 'rgba(255, 200, 110, 0.35)');
  }

  // Ground: cobbles catching lantern light.
  rect(ctx, 0, 386, W, H - 386, '#232a4d');
  const rnd = seeded(8);
  for (let i = 0; i < 70; i++) {
    ellipse(ctx, rnd() * W, 392 + rnd() * 52, 13 + rnd() * 16, 4.5, 'rgba(140, 160, 220, 0.13)');
  }
  glow(ctx, 300, 412, 260, 'rgba(255, 190, 100, 0.14)');

  // String lights zig-zagging over the lane.
  stringLights(ctx, 6, 96, 300, 74, 44, 11, ['#ffd166', '#ff8fa3', '#8df5e4', '#c3a6ff'], 31);
  stringLights(ctx, 300, 74, 594, 104, 44, 11, ['#ffd166', '#ff8fa3', '#8df5e4', '#c3a6ff'], 37);

  // Three stalls.
  stall(ctx, 36, 392, 150, '#2ec4b6', '#f4ecd9', '#5d4030');
  stall(ctx, 222, 398, 156, '#e8a13a', '#f4ecd9', '#66452e');
  stall(ctx, 414, 392, 152, alt.has('awning') ? '#7b5ea7' : '#e05252', '#f4ecd9', '#5d4030');

  // Goods: jars and bread on the left stall, fruit in the middle, cloth right.
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 52 + i * 32, 300, 22, 30, 6, ['#c96f4a', '#7fa653', '#d9a441', '#9a6bc0'][i]);
    rect(ctx, 56 + i * 32, 294, 14, 8, '#4a3220');
  }
  fruitPile(ctx, 272, 330, ['#ff9f43', '#ffb35e', '#f4842c'], 5);
  fruitPile(ctx, 338, 330, ['#d64545', '#e85d5d', '#b93434'], 6);
  watermelons(ctx, 258, 380, alt.has('melon'));
  crate(ctx, 316, 392, 52, 34, '#8a6238', '#5d4023');
  fruitPile(ctx, 342, 352, ['#a8d45e', '#8fbf4d'], 7);
  for (let i = 0; i < 4; i++) {
    const cx = 434 + i * 33;
    poly(ctx, [[cx, 330], [cx + 26, 330], [cx + 20, 292], [cx + 6, 292]],
      ['#e05252', '#2ec4b6', '#e8a13a', '#7b5ea7'][i]);
    line(ctx, cx + 4, 312, cx + 22, 312, 'rgba(255,255,255,0.55)', 3);
  }

  // The big lantern over the left stall, and two smaller friends.
  lantern(ctx, 150, 118, 34, alt.has('lantern') ? '#2ec4b6' : '#ff6b5e', 'rgba(90, 20, 20, 0.45)');
  lantern(ctx, 300, 150, 24, '#ffb35e', 'rgba(120, 60, 10, 0.45)');
  lantern(ctx, 452, 128, 20, '#ff8fa3', 'rgba(120, 30, 50, 0.45)');

  // Hanging sign on the right: a star, or a moon.
  line(ctx, 514, 96, 514, 118, '#141a30', 3);
  roundRect(ctx, 486, 118, 56, 56, 10, '#3a2c4e');
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(486, 118, 56, 56, 10);
  ctx.stroke();
  if (alt.has('sign')) {
    circle(ctx, 514, 146, 15, '#ffd98a');
    circle(ctx, 506, 140, 13, '#3a2c4e');
  } else {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 8 : 18;
      pts.push([514 + Math.cos(a) * r, 146 + Math.sin(a) * r]);
    }
    poly(ctx, pts, '#ffd98a');
  }

  // Bicycle leaning by the left stall, basket of flowers (or not).
  const bx = 66;
  const by = 424;
  ctx.strokeStyle = '#c8d2e8';
  ctx.lineWidth = 3.4;
  for (const wx of [bx, bx + 62]) {
    ctx.beginPath();
    ctx.arc(wx, by - 18, 18, 0, Math.PI * 2);
    ctx.stroke();
    for (let s = 0; s < 6; s++) {
      const a = (s * Math.PI) / 3;
      line(ctx, wx, by - 18, wx + Math.cos(a) * 17, by - 18 + Math.sin(a) * 17, 'rgba(200,210,232,0.55)', 1.4);
    }
  }
  line(ctx, bx, by - 18, bx + 26, by - 44, '#e05252', 4);
  line(ctx, bx + 26, by - 44, bx + 54, by - 46, '#e05252', 4);
  line(ctx, bx + 54, by - 46, bx + 62, by - 18, '#e05252', 4);
  line(ctx, bx + 26, by - 44, bx + 30, by - 18, '#e05252', 4);
  line(ctx, bx + 30, by - 18, bx + 62, by - 18, '#e05252', 3);
  line(ctx, bx + 54, by - 46, bx + 58, by - 58, '#c8d2e8', 3.4);
  line(ctx, bx + 50, by - 58, bx + 66, by - 58, '#c8d2e8', 3.4);
  rect(ctx, bx + 16, by - 52, 18, 5, '#3a2a1a'); // saddle
  poly(ctx, [[bx + 44, by - 56], [bx + 72, by - 56], [bx + 67, by - 38], [bx + 49, by - 38]], '#a97c50');
  if (!alt.has('basket')) {
    const frnd = seeded(3);
    for (let i = 0; i < 9; i++) {
      const fx = bx + 48 + frnd() * 20;
      const fy = by - 58 - frnd() * 9;
      circle(ctx, fx, fy, 4.6, ['#ff8fa3', '#ffd166', '#c3a6ff'][i % 3]);
      circle(ctx, fx, fy, 1.8, '#fff3c4');
    }
  }

  // A cat asleep on the cloth stall's counter.
  catSilhouette(ctx, 548, 334, 0.8, '#1c1830');
  ellipse(ctx, 548, 336, 26, 5, '#e8a13a');

  const v = ctx.createRadialGradient(300, 210, 200, 300, 225, 440);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(6, 8, 24, 0.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
