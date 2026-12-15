// Small canvas painting helpers shared by every scene painter.
// All scenes are drawn from code at runtime: no image files, no network.

export const W = 600;
export const H = 450;

// Deterministic pseudo-random generator so both panels (and every visit)
// render the exact same picture; only the planted differences change.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function stars(ctx, seed, count, maxY, alpha = 0.9) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = rnd() * maxY;
    const r = 0.7 + rnd() * 1.5;
    ctx.globalAlpha = (0.35 + rnd() * 0.65) * alpha;
    circle(ctx, x, y, r, '#fff7dd');
  }
  ctx.globalAlpha = 1;
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 46 * scale, 15 * scale, color);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 30 * scale, 11 * scale, color);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 32 * scale, 12 * scale, color);
  ellipse(ctx, x + 4 * scale, y - 10 * scale, 28 * scale, 13 * scale, color);
}

export function bird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y, 7 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * scale, y, 7 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pine(ctx, x, y, h, dark, light) {
  rect(ctx, x - 3, y - h * 0.16, 6, h * 0.16, '#4a3220');
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h * 0.12 - (h * 0.82 * i) / tiers;
    const half = (h * 0.30) * (1 - i / (tiers + 0.6));
    poly(ctx, [[x - half, ty], [x + half, ty], [x, ty - h * 0.30]], i % 2 ? light : dark);
  }
}

export function lampPost(ctx, x, y, h, lit) {
  line(ctx, x, y, x, y - h, '#1c2438', 5);
  line(ctx, x, y - h, x + 14, y - h - 4, '#1c2438', 4);
  if (lit) glow(ctx, x + 16, y - h - 2, 42, 'rgba(255, 205, 110, 0.55)');
  circle(ctx, x + 16, y - h - 2, 7, lit ? '#ffe6a3' : '#39445e');
  poly(ctx, [[x + 6, y - h - 10], [x + 26, y - h - 10], [x + 16, y - h - 19]], '#1c2438');
}

export function litWindow(ctx, x, y, w, h, lit, frame = '#2a1f16') {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd98a' : '#26314d');
  if (lit) glow(ctx, x + w / 2, y + h / 2, w * 1.5, 'rgba(255, 205, 110, 0.35)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}

export function catSilhouette(ctx, x, y, scale, color) {
  // Sitting cat: body, head, ears, curled tail.
  ellipse(ctx, x, y - 14 * scale, 13 * scale, 16 * scale, color);
  circle(ctx, x + 2 * scale, y - 34 * scale, 10 * scale, color);
  poly(ctx, [[x - 6 * scale, y - 40 * scale], [x - 4 * scale, y - 50 * scale], [x + 1 * scale, y - 42 * scale]], color);
  poly(ctx, [[x + 5 * scale, y - 42 * scale], [x + 10 * scale, y - 50 * scale], [x + 12 * scale, y - 39 * scale]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 14 * scale, y - 6 * scale, 10 * scale, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  ellipse(ctx, x + 8 * scale, y - 2 * scale, 10 * scale, 4 * scale, color);
}

export function barrel(ctx, x, y, w, h, body, band) {
  roundRect(ctx, x - w / 2, y - h, w, h, 7, body);
  rect(ctx, x - w / 2, y - h * 0.78, w, 5, band);
  rect(ctx, x - w / 2, y - h * 0.30, w, 5, band);
  ellipse(ctx, x, y - h, w / 2, 5, band);
}

export function crate(ctx, x, y, w, h, body, edge) {
  rect(ctx, x, y - h, w, h, body);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y - h + 2, w - 4, h - 4);
  line(ctx, x + 3, y - h + 3, x + w - 3, y - 3, edge, 2.5);
  line(ctx, x + w - 3, y - h + 3, x + 3, y - 3, edge, 2.5);
}

export function stringLights(ctx, x1, y1, x2, y2, sag, count, colors, seed) {
  const rnd = seeded(seed);
  ctx.strokeStyle = 'rgba(20, 24, 40, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + sag;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const color = colors[Math.floor(rnd() * colors.length)];
    line(ctx, x, y, x, y + 7, 'rgba(20,24,40,0.9)', 2);
    glow(ctx, x, y + 12, 15, 'rgba(255, 210, 120, 0.30)');
    circle(ctx, x, y + 12, 4.6, color);
  }
}
