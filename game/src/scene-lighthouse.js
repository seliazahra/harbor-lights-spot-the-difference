// Level 4 — Lighthouse in the Storm. The hardest hunt: eight changes.
import {
  W, H, seeded, sky, circle, ellipse, rect, roundRect, poly, line, glow,
  stars, cloud, bird, litWindow,
} from './helpers.js';

export const lighthouseDifferences = [
  { id: 'band', x: 148, y: 294, label: 'A lighthouse band changed colour' },
  { id: 'beam', x: 500, y: 112, label: 'The light beam reaches less far' },
  { id: 'window', x: 148, y: 176, label: 'A tower window went dark' },
  { id: 'buoy', x: 466, y: 386, label: 'The buoy changed colour' },
  { id: 'shipflag', x: 396, y: 240, label: 'The ship lost its flag' },
  { id: 'gull', x: 300, y: 176, label: 'A gull flew away' },
  { id: 'cottage-smoke', x: 548, y: 276, label: 'The cottage chimney stopped smoking' },
  { id: 'foam', x: 252, y: 374, label: 'A foam crest is missing from the waves' },
];

function waveBand(ctx, y, amp, color, seed, foamSpots) {
  const rnd = seeded(seed);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, y);
  for (let x = 0; x <= W; x += 24) {
    ctx.quadraticCurveTo(x + 12, y - amp - rnd() * amp, x + 24, y);
  }
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  for (const fx of foamSpots) {
    ellipse(ctx, fx, y - amp * 0.7, 20, 5.5, 'rgba(240, 248, 255, 0.9)');
    ellipse(ctx, fx + 14, y - amp * 0.45, 12, 4, 'rgba(240, 248, 255, 0.75)');
  }
}

function ship(ctx, x, y, flag) {
  poly(ctx, [[x - 58, y], [x + 62, y], [x + 42, y + 24], [x - 38, y + 24]], '#4a2e22');
  rect(ctx, x - 58, y - 6, 120, 7, '#6e452a');
  for (const px of [-34, -6, 22]) litWindow(ctx, x + px, y + 4, 11, 12, true, '#2a1c12');
  line(ctx, x - 16, y, x - 16, y - 96, '#2e2018', 4);
  line(ctx, x + 26, y, x + 26, y - 78, '#2e2018', 4);
  poly(ctx, [[x - 12, y - 92], [x - 12, y - 14], [x + 20, y - 14]], '#e9dfc8');
  poly(ctx, [[x - 20, y - 84], [x - 20, y - 14], [x - 46, y - 14]], '#ddd0b2');
  poly(ctx, [[x + 30, y - 74], [x + 30, y - 14], [x + 54, y - 14]], '#e9dfc8');
  line(ctx, x - 16, y - 96, x + 60, y, 'rgba(20,20,35,0.6)', 1.6);
  line(ctx, x - 16, y - 96, x - 56, y, 'rgba(20,20,35,0.6)', 1.6);
  if (flag) poly(ctx, [[x - 16, y - 96], [x + 8, y - 90], [x - 16, y - 82]], '#e05252');
  ellipse(ctx, x, y + 30, 62, 7, 'rgba(240,248,255,0.5)');
}

export function paintLighthouse(ctx, alt) {
  sky(ctx, [[0, '#141c38'], [0.5, '#27355c'], [0.78, '#3d4a72'], [1, '#3d4a72']]);
  stars(ctx, 41, 60, 150, 0.55);
  glow(ctx, 76, 62, 52, 'rgba(240, 235, 200, 0.3)');
  circle(ctx, 76, 62, 22, '#f0e8c8');
  circle(ctx, 66, 56, 19, '#182242');
  cloud(ctx, 240, 54, 1.15, 'rgba(30, 40, 72, 0.95)');
  cloud(ctx, 470, 76, 1.0, 'rgba(34, 45, 80, 0.95)');
  cloud(ctx, 360, 128, 0.75, 'rgba(44, 56, 96, 0.9)');
  cloud(ctx, 96, 140, 0.7, 'rgba(44, 56, 96, 0.85)');

  // Sea.
  const sea = ctx.createLinearGradient(0, 318, 0, H);
  sea.addColorStop(0, '#2c4a72');
  sea.addColorStop(1, '#16294d');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 318, W, H - 318);
  waveBand(ctx, 344, 9, '#33567f', 51, [90, 300, 520]);
  waveBand(ctx, 382, 11, '#27476e', 53, alt.has('foam') ? [120, 430] : [120, 252, 430]);
  waveBand(ctx, 420, 12, '#1c375c', 57, [60, 340, 560]);

  // Rain streaks, slanting with the wind.
  const rain = seeded(61);
  ctx.strokeStyle = 'rgba(190, 215, 245, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 130; i++) {
    const x = rain() * (W + 60) - 30;
    const y = rain() * 360;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7, y + 17);
  }
  ctx.stroke();

  // Rocky island.
  poly(ctx, [[36, 402], [70, 348], [150, 330], [238, 352], [262, 402], [230, 428], [70, 428]], '#39445e');
  poly(ctx, [[70, 348], [150, 330], [196, 344], [120, 368], [64, 380]], '#4a5878');
  poly(ctx, [[196, 344], [238, 352], [262, 402], [210, 398]], '#2e3850');
  ellipse(ctx, 120, 414, 66, 9, 'rgba(240,248,255,0.65)');
  ellipse(ctx, 238, 404, 34, 7, 'rgba(240,248,255,0.55)');

  // The beam, sweeping right; shorter in the copy.
  const beamEnd = alt.has('beam') ? 408 : 592;
  const beam = ctx.createLinearGradient(148, 108, beamEnd, 108);
  beam.addColorStop(0, 'rgba(255, 236, 170, 0.62)');
  beam.addColorStop(1, 'rgba(255, 236, 170, 0.02)');
  ctx.fillStyle = beam;
  poly(ctx, [[156, 96], [beamEnd, 52], [beamEnd, 176], [156, 122]], beam);
  glow(ctx, 148, 108, 58, 'rgba(255, 230, 160, 0.6)');

  // Tower: tapered, banded, gallery and lamp room.
  const tx = 148;
  const bands = ['#e8e2d2', '#d64545', '#e8e2d2', alt.has('band') ? '#2ec4b6' : '#d64545', '#e8e2d2'];
  bands.forEach((color, i) => {
    const yTop = 140 + i * 44;
    const wTop = 46 + i * 5;
    const wBot = 46 + (i + 1) * 5;
    poly(ctx, [
      [tx - wTop / 2, yTop], [tx + wTop / 2, yTop],
      [tx + wBot / 2, yTop + 44], [tx - wBot / 2, yTop + 44],
    ], color);
  });
  rect(ctx, tx - 34, 126, 68, 12, '#26314d'); // gallery floor
  for (let i = 0; i < 7; i++) line(ctx, tx - 30 + i * 10, 126, tx - 30 + i * 10, 112, '#26314d', 2.6);
  rect(ctx, tx - 34, 108, 68, 5, '#26314d');
  rect(ctx, tx - 17, 84, 34, 30, '#ffd98a'); // lamp room glass
  circle(ctx, tx, 99, 10, '#fff6d8');
  poly(ctx, [[tx - 24, 84], [tx + 24, 84], [tx, 58]], '#26314d');
  circle(ctx, tx, 54, 4.5, '#ffd166');
  // Tower windows and door.
  litWindow(ctx, tx - 8, 166, 16, 20, !alt.has('window'), '#26314d');
  litWindow(ctx, tx - 8, 254, 16, 20, true, '#26314d');
  roundRect(ctx, tx - 13, 322, 26, 40, 9, '#4a3220');
  circle(ctx, tx + 7, 343, 2.8, '#ffd166');
  glow(ctx, tx, 330, 30, 'rgba(255, 205, 110, 0.35)');

  // Keeper's cottage on the rocks.
  const kx = 470;
  const ky = 392;
  rect(ctx, kx, ky - 62, 92, 62, '#7a5a44');
  poly(ctx, [[kx - 10, ky - 60], [kx + 102, ky - 60], [kx + 46, ky - 98]], '#4c3049');
  rect(ctx, kx + 64, ky - 100, 17, 34, '#6a5a50');
  if (!alt.has('cottage-smoke')) {
    ellipse(ctx, kx + 74, ky - 112, 10, 8, 'rgba(235,240,250,0.9)');
    ellipse(ctx, kx + 88, ky - 130, 14, 10, 'rgba(235,240,250,0.75)');
    ellipse(ctx, kx + 106, ky - 150, 18, 12, 'rgba(235,240,250,0.55)');
  }
  litWindow(ctx, kx + 12, ky - 48, 20, 24, true);
  litWindow(ctx, kx + 58, ky - 48, 20, 24, true);
  roundRect(ctx, kx + 38, ky - 40, 20, 40, 4, '#3a2a20');
  poly(ctx, [[kx - 16, ky + 2], [kx + 108, ky + 2], [kx + 88, ky + 26], [kx + 4, ky + 26]], '#39445e');
  ellipse(ctx, kx + 46, ky + 24, 58, 7, 'rgba(240,248,255,0.55)');

  // Ship riding the swell, buoy bobbing nearby.
  ship(ctx, 404, 330, !alt.has('shipflag'));
  const buoyColor = alt.has('buoy') ? '#e8b34b' : '#d64545';
  poly(ctx, [[448, 400], [484, 400], [476, 376], [456, 376]], buoyColor);
  poly(ctx, [[452, 392], [480, 392], [478, 384], [454, 384]], '#f4ecd9');
  ellipse(ctx, 466, 400, 18, 4.5, 'rgba(20, 30, 55, 0.55)');
  line(ctx, 466, 374, 466, 360, '#26314d', 3.4);
  glow(ctx, 466, 356, 22, 'rgba(255, 120, 100, 0.55)');
  circle(ctx, 466, 356, 5, '#ff8a75');
  ellipse(ctx, 466, 402, 26, 5.5, 'rgba(240,248,255,0.7)');

  // Gulls wheeling in the wind.
  bird(ctx, 262, 150, 1.1, '#dfe8f5');
  if (!alt.has('gull')) bird(ctx, 300, 176, 0.95, '#dfe8f5');
  bird(ctx, 344, 138, 0.8, '#dfe8f5');
  bird(ctx, 520, 168, 0.9, '#dfe8f5');

  const v = ctx.createRadialGradient(300, 210, 200, 300, 225, 450);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(4, 8, 22, 0.45)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
}
