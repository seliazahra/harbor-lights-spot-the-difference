// Level 3 — Mountain Cabin Morning. Snow, pine trees and a snowman.
import {
  W, H, seeded, sky, circle, ellipse, rect, roundRect, poly, line, glow,
  cloud, bird, pine, litWindow,
} from './helpers.js';

export const cabinDifferences = [
  { id: 'scarf', x: 476, y: 318, label: 'The snowman swapped his scarf' },
  { id: 'smoke', x: 362, y: 148, label: 'The chimney smoke drifted away' },
  { id: 'antler', x: 174, y: 262, label: 'The deer lost an antler' },
  { id: 'curtain', x: 345, y: 292, label: 'The cabin curtains changed colour' },
  { id: 'fence', x: 558, y: 346, label: 'A fence post went missing' },
  { id: 'bird', x: 438, y: 146, label: 'An extra bird landed on the branch' },
  { id: 'star', x: 66, y: 150, label: 'The pine lost its star' },
];

function mountain(ctx, x, y, w, h, rock, snow) {
  poly(ctx, [[x, y], [x + w / 2, y - h], [x + w, y]], rock);
  const capW = w * 0.30;
  const capY = y - h + h * 0.30;
  poly(ctx, [
    [x + w / 2 - capW / 2, capY], [x + w / 2, y - h], [x + w / 2 + capW / 2, capY],
    [x + w / 2 + capW * 0.22, capY - 9], [x + w / 2, capY + 4], [x + w / 2 - capW * 0.24, capY - 8],
  ], snow);
  poly(ctx, [[x + w / 2, y - h], [x + w, y], [x + w / 2, y]], 'rgba(40, 50, 90, 0.18)');
}

function deer(ctx, x, y, antlers) {
  const body = '#8a5a3a';
  const dark = '#6e452a';
  ellipse(ctx, x, y - 44, 40, 24, body);
  ellipse(ctx, x - 6, y - 40, 30, 17, '#9c6a44');
  for (const [lx, bend] of [[-26, 3], [-14, -2], [20, 2], [32, -3]]) {
    line(ctx, x + lx, y - 30, x + lx + bend, y, dark, 6);
    rect(ctx, x + lx + bend - 4, y - 4, 9, 4, '#3a2a1a');
  }
  // Neck and head, turned toward the viewer.
  poly(ctx, [[x + 26, y - 58], [x + 44, y - 92], [x + 58, y - 86], [x + 42, y - 48]], body);
  ellipse(ctx, x + 54, y - 92, 17, 12, body, -0.35);
  ellipse(ctx, x + 67, y - 86, 8, 6, '#c9a075', -0.35);
  circle(ctx, x + 73, y - 88, 3.2, '#2a1c12');
  circle(ctx, x + 52, y - 96, 3, '#241812');
  ellipse(ctx, x + 40, y - 102, 9, 4.5, dark, -0.7); // ear
  const antler = (sx, flip) => {
    ctx.strokeStyle = '#d9c39a';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, y - 102);
    ctx.quadraticCurveTo(sx + flip * 8, y - 126, sx + flip * 20, y - 134);
    ctx.stroke();
    line(ctx, sx + flip * 7, y - 120, sx + flip * 4, y - 136, '#d9c39a', 2.8);
    line(ctx, sx + flip * 14, y - 129, sx + flip * 15, y - 145, '#d9c39a', 2.8);
  };
  antler(x + 48, -1);
  if (antlers > 1) antler(x + 60, 1);
  // White spots and a tail.
  const rnd = seeded(4);
  for (let i = 0; i < 8; i++) circle(ctx, x - 30 + rnd() * 58, y - 56 + rnd() * 22, 3, 'rgba(250,244,230,0.75)');
  poly(ctx, [[x - 38, y - 58], [x - 50, y - 40], [x - 34, y - 38]], dark);
}

function snowman(ctx, x, y, scarf) {
  ellipse(ctx, x, y + 4, 40, 9, 'rgba(120, 150, 210, 0.35)');
  circle(ctx, x, y - 26, 30, '#f7fbff');
  circle(ctx, x, y - 72, 21, '#ffffff');
  circle(ctx, x, y - 106, 15, '#ffffff');
  circle(ctx, x - 5, y - 110, 2.4, '#26314d');
  circle(ctx, x + 5, y - 110, 2.4, '#26314d');
  poly(ctx, [[x, y - 104], [x + 20, y - 100], [x, y - 97]], '#f4842c');
  ctx.strokeStyle = '#26314d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 100, 8, Math.PI * 0.15, Math.PI * 0.8);
  ctx.stroke();
  circle(ctx, x, y - 78, 3, '#26314d');
  circle(ctx, x, y - 64, 3, '#26314d');
  // Scarf: a band plus a hanging tail with fringe.
  roundRect(ctx, x - 16, y - 96, 32, 11, 5, scarf);
  roundRect(ctx, x + 4, y - 88, 11, 34, 4, scarf);
  for (let i = 0; i < 3; i++) line(ctx, x + 6 + i * 4, y - 54, x + 6 + i * 4, y - 46, scarf, 2.4);
  // Twig arms; one holds a tiny lantern.
  line(ctx, x - 18, y - 76, x - 48, y - 96, '#5d4023', 4);
  line(ctx, x - 40, y - 90, x - 50, y - 104, '#5d4023', 2.6);
  line(ctx, x + 18, y - 76, x + 46, y - 88, '#5d4023', 4);
  line(ctx, x + 46, y - 88, x + 46, y - 76, '#3a2a1a', 2);
  glow(ctx, x + 46, y - 66, 30, 'rgba(255, 205, 110, 0.5)');
  roundRect(ctx, x + 38, y - 76, 16, 20, 3, '#3a2c1e');
  rect(ctx, x + 41, y - 72, 10, 12, '#ffd98a');
  // Bobble hat.
  ctx.fillStyle = '#e05252';
  ctx.beginPath();
  ctx.arc(x, y - 114, 15, Math.PI, 0);
  ctx.fill();
  roundRect(ctx, x - 16, y - 117, 32, 7, 3, '#f4ecd9');
  circle(ctx, x, y - 131, 6, '#f4ecd9');
}

export function paintCabin(ctx, alt) {
  sky(ctx, [[0, '#8fc3e8'], [0.45, '#cfe6f5'], [0.72, '#fdf0d5'], [1, '#fdf0d5']]);
  glow(ctx, 512, 74, 92, 'rgba(255, 230, 160, 0.65)');
  circle(ctx, 512, 74, 30, '#fff3c4');
  cloud(ctx, 140, 66, 0.95, 'rgba(255,255,255,0.92)');
  cloud(ctx, 360, 46, 0.7, 'rgba(255,255,255,0.85)');
  bird(ctx, 250, 96, 0.9, '#4a5a78');
  bird(ctx, 292, 78, 0.7, '#4a5a78');

  mountain(ctx, -60, 300, 330, 210, '#7d94b8', '#ffffff');
  mountain(ctx, 180, 300, 360, 250, '#6d86ad', '#ffffff');
  mountain(ctx, 400, 300, 300, 190, '#849cbd', '#ffffff');

  // Snowfield with drifts and sparkle.
  rect(ctx, 0, 298, W, H - 298, '#eef5fc');
  const rnd = seeded(15);
  for (let i = 0; i < 26; i++) {
    ellipse(ctx, rnd() * W, 312 + rnd() * 128, 30 + rnd() * 60, 8 + rnd() * 8, 'rgba(190, 214, 240, 0.5)');
  }
  for (let i = 0; i < 60; i++) circle(ctx, rnd() * W, 306 + rnd() * 138, 1.3, 'rgba(255,255,255,0.95)');

  // Frozen pond in the foreground.
  ellipse(ctx, 300, 424, 190, 24, '#bcd9ef');
  ellipse(ctx, 300, 420, 168, 18, '#d4e9f7');
  line(ctx, 190, 424, 300, 416, 'rgba(255,255,255,0.8)', 2.4);
  line(ctx, 320, 430, 430, 422, 'rgba(255,255,255,0.7)', 2.4);

  // Back pines.
  pine(ctx, 36, 322, 130, '#2e5a4c', '#3a7260');
  pine(ctx, 556, 326, 142, '#2e5a4c', '#3a7260');
  pine(ctx, 500, 314, 104, '#356854', '#44806a');
  // The decorated pine on the left, star on top (or not).
  pine(ctx, 66, 356, 196, '#26503f', '#33705a');
  const orn = seeded(6);
  for (let i = 0; i < 16; i++) {
    const t = orn();
    const oy = 356 - 30 - t * 150;
    const spread = 52 * (1 - t * 0.75);
    circle(ctx, 66 + (orn() - 0.5) * 2 * spread * 0.8, oy, 4, ['#e05252', '#ffc857', '#2ec4b6', '#ff8fa3'][i % 4]);
  }
  if (!alt.has('star')) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 7 : 16;
      pts.push([66 + Math.cos(a) * r, 150 + Math.sin(a) * r]);
    }
    glow(ctx, 66, 150, 34, 'rgba(255, 215, 120, 0.55)');
    poly(ctx, pts, '#ffd166');
  }

  // The cabin: log walls, snowy roof, chimney.
  const cx = 196;
  const cy = 356;
  rect(ctx, cx, cy - 108, 190, 108, '#8a5f3d');
  for (let i = 0; i < 7; i++) {
    rect(ctx, cx, cy - 108 + i * 16, 190, 3, 'rgba(70, 44, 24, 0.55)');
    circle(ctx, cx + 4, cy - 100 + i * 16, 5, '#a97c50');
    circle(ctx, cx + 186, cy - 100 + i * 16, 5, '#a97c50');
  }
  poly(ctx, [[cx - 22, cy - 104], [cx + 212, cy - 104], [cx + 95, cy - 176]], '#6e452a');
  poly(ctx, [[cx - 22, cy - 104], [cx + 212, cy - 104], [cx + 196, cy - 118], [cx - 6, cy - 118]], '#ffffff');
  poly(ctx, [[cx + 40, cy - 146], [cx + 150, cy - 146], [cx + 95, cy - 176]], 'rgba(255,255,255,0.9)');
  rect(ctx, cx + 138, cy - 178, 26, 52, '#7a6a5e');
  rect(ctx, cx + 134, cy - 184, 34, 9, '#5d5044');
  if (!alt.has('smoke')) {
    ellipse(ctx, cx + 152, cy - 200, 11, 8, 'rgba(255,255,255,0.85)');
    ellipse(ctx, cx + 163, cy - 219, 15, 11, 'rgba(255,255,255,0.72)');
    ellipse(ctx, cx + 180, cy - 241, 20, 13, 'rgba(255,255,255,0.55)');
    ellipse(ctx, cx + 202, cy - 262, 25, 15, 'rgba(255,255,255,0.38)');
  }
  // Door with a wreath, and windows; one has curtains.
  roundRect(ctx, cx + 78, cy - 76, 38, 76, 6, '#5d3a22');
  circle(ctx, cx + 108, cy - 38, 3.4, '#ffd166');
  ctx.strokeStyle = '#2e6b4f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx + 97, cy - 58, 11, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, cx + 97, cy - 47, 4, '#e05252');
  litWindow(ctx, cx + 22, cy - 84, 34, 40, true);
  litWindow(ctx, cx + 132, cy - 84, 34, 40, true);
  const curtain = alt.has('curtain') ? '#2ec4b6' : '#e05252';
  poly(ctx, [[cx + 132, cy - 84], [cx + 146, cy - 84], [cx + 140, cy - 44], [cx + 132, cy - 44]], curtain);
  poly(ctx, [[cx + 166, cy - 84], [cx + 152, cy - 84], [cx + 158, cy - 44], [cx + 166, cy - 44]], curtain);
  // Wood pile and sled beside the door.
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 4 - r; i++) {
      circle(ctx, cx + 156 + i * 17 + r * 8, cy - 10 - r * 15, 8, '#a97c50');
      circle(ctx, cx + 156 + i * 17 + r * 8, cy - 10 - r * 15, 4, '#c9a075');
    }
  }

  // Deer on the left, snowman on the right.
  deer(ctx, 118, 398, alt.has('antler') ? 1 : 2);
  snowman(ctx, 472, 398, alt.has('scarf') ? '#3a7bd5' : '#e05252');

  // Fence running off to the right; one post is a difference.
  for (let i = 0; i < 5; i++) {
    const fx = 506 + i * 24;
    const fy = 356 + i * 7;
    if (alt.has('fence') && i === 2) continue;
    rect(ctx, fx, fy - 44, 8, 46, '#7a5a3a');
    poly(ctx, [[fx - 2, fy - 44], [fx + 10, fy - 44], [fx + 4, fy - 54]], '#8a6a44');
    rect(ctx, fx - 2, fy - 50, 12, 5, '#ffffff');
  }
  line(ctx, 504, 330, 600, 356, '#7a5a3a', 5);
  line(ctx, 504, 348, 600, 374, '#7a5a3a', 5);

  // Bare branch top-right with a robin; a second bird joins in the copy.
  ctx.strokeStyle = '#4a3a2c';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(600, 118);
  ctx.quadraticCurveTo(520, 138, 452, 158);
  ctx.stroke();
  line(ctx, 520, 134, 492, 108, '#4a3a2c', 4);
  const robin = (x, y) => {
    ellipse(ctx, x, y, 13, 10, '#7a6a5e', -0.25);
    circle(ctx, x + 10, y - 7, 7.5, '#8a7a6a');
    circle(ctx, x + 12, y - 4, 5, '#e05252');
    poly(ctx, [[x + 17, y - 8], [x + 24, y - 6], [x + 17, y - 3]], '#3a2c1e');
    poly(ctx, [[x - 11, y + 2], [x - 26, y + 12], [x - 8, y + 9]], '#5d5044');
    circle(ctx, x + 12, y - 9, 1.8, '#1c1410');
  };
  robin(486, 140);
  if (alt.has('bird')) robin(438, 152);

  const v = ctx.createRadialGradient(300, 215, 210, 300, 225, 450);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(50, 80, 130, 0.20)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
