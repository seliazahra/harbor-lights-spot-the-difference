// Game state and rules for Harbor Lights, plus the marker layer that is
// drawn over each painted scene (found rings, hint pulse, wrong marks).
import { LEVELS } from './levels.js';
import { W, H } from './helpers.js';

export const FOUND_MESSAGES = [
  'Found it! Sharp eyes.',
  'Yes — that one was hiding well.',
  'Got it. Keep hunting.',
  'Nice spot!',
  'That change never stood a chance.',
];

export class Game {
  constructor() {
    this.levelIndex = 0;
    this.score = 0;
    this.totalMistakes = 0;
    this.totalHints = 0;
    this.status = 'menu'; // menu | playing | paused | complete | gameover | win
    this.resetLevel(0);
  }

  get level() {
    return LEVELS[this.levelIndex];
  }

  get remaining() {
    return this.level.differences.length - this.found.size;
  }

  resetLevel(index) {
    this.levelIndex = index;
    this.found = new Set();
    this.foundAt = new Map(); // id -> timestamp, for the pop animation
    this.mistakes = 0;
    this.streak = 1;
    this.hintsLeft = this.level.hints;
    this.timeLeft = this.level.seconds;
    this.hintTarget = null; // {x, y, until}
    this.wrongMarks = []; // {x, y, until}
    this.particles = []; // {x, y, vx, vy, born, color}
    this.cursor = { x: W / 2, y: H / 2, visible: false };
    this.lastTickSecond = Math.ceil(this.timeLeft);
  }

  startRun(fromLevel = 0) {
    this.score = 0;
    this.totalMistakes = 0;
    this.totalHints = 0;
    this.resetLevel(fromLevel);
    this.status = 'playing';
  }

  // Returns 'found' | 'already' | 'wrong' and the difference when relevant.
  guess(x, y, now) {
    if (this.status !== 'playing') return { result: 'ignored' };
    let nearest = null;
    let nearestDist = Infinity;
    for (const diff of this.level.differences) {
      const dist = Math.hypot(diff.x - x, diff.y - y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = diff;
      }
    }
    if (nearest && nearestDist <= this.level.hitRadius) {
      if (this.found.has(nearest.id)) return { result: 'already', diff: nearest };
      this.found.add(nearest.id);
      this.foundAt.set(nearest.id, now);
      const points = 100 * this.streak;
      this.score += points;
      this.streak = Math.min(this.streak + 1, 5);
      this.burst(nearest.x, nearest.y, now);
      if (this.hintTarget && Math.hypot(this.hintTarget.x - nearest.x, this.hintTarget.y - nearest.y) < 4) {
        this.hintTarget = null;
      }
      if (this.remaining === 0) {
        const bonus = Math.ceil(this.timeLeft) * 5;
        this.score += bonus;
        this.status = this.levelIndex === LEVELS.length - 1 ? 'win' : 'complete';
        return { result: 'found', diff: nearest, points, bonus, finished: true };
      }
      return { result: 'found', diff: nearest, points };
    }
    this.mistakes += 1;
    this.totalMistakes += 1;
    this.streak = 1;
    this.timeLeft = Math.max(0, this.timeLeft - 5);
    this.wrongMarks.push({ x, y, until: now + 650 });
    if (this.timeLeft <= 0) this.status = 'gameover';
    return { result: 'wrong' };
  }

  useHint(now) {
    if (this.status !== 'playing' || this.hintsLeft <= 0) return null;
    const unfound = this.level.differences.filter((d) => !this.found.has(d.id));
    if (unfound.length === 0) return null;
    const target = unfound[Math.floor(Math.random() * unfound.length)];
    this.hintsLeft -= 1;
    this.totalHints += 1;
    this.score = Math.max(0, this.score - 50);
    this.hintTarget = { x: target.x, y: target.y, until: now + 1600 };
    return target;
  }

  burst(x, y, now) {
    const colors = ['#2ec4b6', '#ffd166', '#ff8fa3', '#ffffff'];
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 0.05 + Math.random() * 0.11;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.03,
        born: now,
        color: colors[i % colors.length],
      });
    }
  }

  // Advances the clock; returns true when the final seconds should tick.
  update(dtSeconds) {
    if (this.status !== 'playing') return false;
    this.timeLeft = Math.max(0, this.timeLeft - dtSeconds);
    const second = Math.ceil(this.timeLeft);
    const shouldTick = second !== this.lastTickSecond && second <= 10 && second > 0;
    this.lastTickSecond = second;
    if (this.timeLeft <= 0) this.status = 'gameover';
    return shouldTick;
  }
}

// Paints one scene into an off-screen canvas so the frame loop only has
// to blit it and draw the marker layer on top.
export function renderScene(level, altered) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const alt = altered ? new Set(level.differences.map((d) => d.id)) : new Set();
  level.paint(ctx, alt);
  return canvas;
}

function foundRing(ctx, x, y, radius, pop) {
  const r = radius * (1 + 0.35 * pop);
  ctx.save();
  ctx.strokeStyle = '#2ec4b6';
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(46, 196, 182, 0.9)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r + 3.5, 0, Math.PI * 2);
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  ctx.shadowBlur = 6;
  ctx.fillStyle = '#2ec4b6';
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.stroke();
  ctx.restore();
}

// Draws the scene plus every marker for one panel.
export function drawPanel(ctx, sceneCanvas, game, now, isRight) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(sceneCanvas, 0, 0);

  // Hint pulse: expanding golden rings around one unfound difference.
  if (game.hintTarget && now < game.hintTarget.until) {
    const { x, y } = game.hintTarget;
    for (let i = 0; i < 3; i++) {
      const phase = ((now / 520) + i / 3) % 1;
      ctx.save();
      ctx.globalAlpha = 0.95 * (1 - phase);
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 4;
      ctx.shadowColor = 'rgba(255, 209, 102, 0.9)';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(x, y, 16 + phase * 46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const diff of game.level.differences) {
    if (!game.found.has(diff.id)) continue;
    const age = now - (game.foundAt.get(diff.id) || 0);
    const pop = age < 320 ? Math.sin((age / 320) * Math.PI) : 0;
    foundRing(ctx, diff.x, diff.y, Math.min(game.level.hitRadius * 0.78, 31), pop);
  }

  // Wrong-click crosses fade out on the panel that was clicked.
  game.wrongMarks = game.wrongMarks.filter((m) => now < m.until);
  for (const mark of game.wrongMarks) {
    if (mark.right !== isRight) continue;
    const alpha = Math.max(0, (mark.until - now) / 650);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#ff6b5e';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255, 107, 94, 0.8)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(mark.x - 13, mark.y - 13);
    ctx.lineTo(mark.x + 13, mark.y + 13);
    ctx.moveTo(mark.x + 13, mark.y - 13);
    ctx.lineTo(mark.x - 13, mark.y + 13);
    ctx.stroke();
    ctx.restore();
  }

  // Celebration particles on both panels.
  game.particles = game.particles.filter((p) => now - p.born < 750);
  for (const p of game.particles) {
    const age = now - p.born;
    const px = p.x + p.vx * age;
    const py = p.y + p.vy * age + 0.00012 * age * age;
    ctx.save();
    ctx.globalAlpha = 1 - age / 750;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(px, py, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Keyboard / hover ring, mirrored on both pictures.
  if (game.cursor.visible && game.status === 'playing') {
    const { x, y } = game.cursor;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.95)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
