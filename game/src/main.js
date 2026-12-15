// Harbor Lights — boot, DOM wiring, input and the frame loop.
import { Game, FOUND_MESSAGES, renderScene, drawPanel } from './game.js';
import { LEVELS } from './levels.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { applyShotPreset } from './shots.js';
import { W, H } from './helpers.js';

const $ = (id) => document.getElementById(id);
const canvasLeft = $('canvas-left');
const canvasRight = $('canvas-right');
const ctxLeft = canvasLeft.getContext('2d');
const ctxRight = canvasRight.getContext('2d');

const game = new Game();
let sceneLeft = null;
let sceneRight = null;
let messageTimer = 0;

function loadScenes() {
  sceneLeft = renderScene(game.level, false);
  sceneRight = renderScene(game.level, true);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
  clearTimeout(messageTimer);
  if (kind) {
    messageTimer = setTimeout(() => {
      el.textContent = defaultMessage();
      el.className = '';
    }, 3200);
  }
}

function defaultMessage() {
  if (game.status === 'menu') return 'Four scenes, twenty-six changes. How fast can you find them all?';
  if (game.remaining === 1) return 'One last difference is hiding somewhere…';
  return `Find the ${game.remaining} changes hiding in the right-hand picture.`;
}

function refreshHud() {
  $('level-name').textContent = `Level ${game.levelIndex + 1} · ${game.level.name}`;
  $('scene-left').textContent = game.level.name;
  $('scene-right').textContent = `${game.level.differences.length} changes planted`;
  $('foot-level').textContent = `Scene ${game.levelIndex + 1} of ${LEVELS.length} — ${game.level.tagline}`;
  $('remaining').textContent = game.remaining;
  $('timer').textContent = formatTime(game.timeLeft);
  $('timer').parentElement.classList.toggle('danger', game.status === 'playing' && game.timeLeft <= 30);
  $('score').textContent = game.score.toLocaleString('en-US');
  $('streak').textContent = `×${game.streak}`;
  $('hints-left').textContent = game.hintsLeft;
  $('hint-btn').disabled = game.status !== 'playing' || game.hintsLeft <= 0;
  const fill = $('timer-fill');
  fill.style.width = `${(game.timeLeft / game.level.seconds) * 100}%`;
  fill.classList.toggle('low', game.timeLeft <= 30);
  const dots = $('found-dots');
  dots.innerHTML = '';
  for (const diff of game.level.differences) {
    const dot = document.createElement('span');
    dot.className = game.found.has(diff.id) ? 'dot found' : 'dot';
    dots.appendChild(dot);
  }
}

// ---------- overlay screens ----------
function showOverlay({ kicker, title, text, mainLabel, onMain, altLabel, onAlt, levelCards }) {
  $('overlay-kicker').textContent = kicker;
  $('overlay-title').textContent = title;
  $('overlay-text').innerHTML = text;
  const main = $('overlay-main-btn');
  main.textContent = mainLabel;
  main.onclick = () => { sfx.click(); onMain(); };
  const alt = $('overlay-alt-btn');
  alt.hidden = !altLabel;
  if (altLabel) {
    alt.textContent = altLabel;
    alt.onclick = () => { sfx.click(); onAlt(); };
  }
  const cards = $('level-cards');
  cards.innerHTML = '';
  if (levelCards) {
    LEVELS.forEach((level, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'level-card';
      btn.innerHTML =
        `<span class="lv-num">Scene ${i + 1}</span>` +
        `<span class="lv-name">${level.name}</span>` +
        `<span class="lv-meta">${level.differences.length} differences · ${formatTime(level.seconds)}</span>`;
      btn.onclick = () => { sfx.click(); beginRun(i); };
      cards.appendChild(btn);
    });
  }
  $('overlay').hidden = false;
}

function hideOverlay() {
  $('overlay').hidden = true;
}

function showMenu() {
  game.status = 'menu';
  loadScenes();
  refreshHud();
  setMessage(defaultMessage());
  showOverlay({
    kicker: 'A quiet little hunt',
    title: 'Harbor Lights',
    text: 'Two pictures, side by side — but the right one has been <strong>quietly changed</strong>. ' +
      'Click every difference before the light runs out. Wrong clicks cost 5 seconds, ' +
      'and a streak multiplies your score.',
    mainLabel: 'Start hunting',
    onMain: () => beginRun(0),
    levelCards: true,
  });
}

function beginRun(levelIndex) {
  game.startRun(levelIndex);
  loadScenes();
  hideOverlay();
  refreshHud();
  setMessage(defaultMessage());
}

function showComplete(bonus) {
  const next = LEVELS[game.levelIndex + 1];
  showOverlay({
    kicker: `Scene ${game.levelIndex + 1} cleared`,
    title: 'Every change found!',
    text: `Time bonus <strong>+${bonus}</strong> · Score <strong>${game.score.toLocaleString('en-US')}</strong>` +
      (game.mistakes ? ` · ${game.mistakes} wrong click${game.mistakes === 1 ? '' : 's'}` : ' · flawless hunt') +
      `<br>Next: <strong>${next.name}</strong> — ${next.tagline}`,
    mainLabel: `Next scene: ${next.name}`,
    onMain: () => {
      game.resetLevel(game.levelIndex + 1);
      game.status = 'playing';
      loadScenes();
      hideOverlay();
      refreshHud();
      setMessage(defaultMessage());
    },
    altLabel: 'Back to menu',
    onAlt: showMenu,
  });
}

function showWin() {
  showOverlay({
    kicker: 'All four scenes cleared',
    title: 'Master of the harbour 🏆',
    text: `Final score <strong>${game.score.toLocaleString('en-US')}</strong> · ` +
      `${game.totalMistakes} wrong clicks · ${game.totalHints} hints used.<br>` +
      'The lamps are lit, the cat is home, and not one change escaped you.',
    mainLabel: 'Play again',
    onMain: () => beginRun(0),
    altLabel: 'Back to menu',
    onAlt: showMenu,
  });
}

function showGameOver() {
  const left = game.remaining;
  showOverlay({
    kicker: 'The light ran out',
    title: 'So close…',
    text: `<strong>${left} difference${left === 1 ? '' : 's'}</strong> still hiding in ` +
      `<strong>${game.level.name}</strong>. Score so far <strong>${game.score.toLocaleString('en-US')}</strong>.`,
    mainLabel: 'Try this scene again',
    onMain: () => {
      game.resetLevel(game.levelIndex);
      game.status = 'playing';
      loadScenes();
      hideOverlay();
      refreshHud();
      setMessage(defaultMessage());
    },
    altLabel: 'Back to menu',
    onAlt: showMenu,
  });
}

function showPaused() {
  showOverlay({
    kicker: 'Paused',
    title: 'Taking a breath',
    text: `The clock is stopped with <strong>${formatTime(game.timeLeft)}</strong> left and ` +
      `<strong>${game.remaining} differences</strong> still hiding.`,
    mainLabel: 'Keep hunting',
    onMain: () => {
      game.status = 'playing';
      hideOverlay();
      refreshHud();
    },
    altLabel: 'Back to menu',
    onAlt: showMenu,
  });
}

// ---------- guessing ----------
function handleGuess(x, y, isRight) {
  const now = performance.now();
  const before = game.status;
  const outcome = game.guess(x, y, now);
  if (outcome.result === 'found') {
    sfx.found(game.streak);
    if (outcome.finished) {
      sfx.complete();
      refreshHud();
      setTimeout(() => (game.status === 'win' ? showWin() : showComplete(outcome.bonus)), 900);
      setMessage(`${outcome.diff.label}. Scene cleared!`, 'good');
    } else {
      setMessage(`${FOUND_MESSAGES[Math.floor(Math.random() * FOUND_MESSAGES.length)]} +${outcome.points} — ${outcome.diff.label.toLowerCase()}.`, 'good');
    }
  } else if (outcome.result === 'already') {
    setMessage('You already found that one — keep looking.', '');
  } else if (outcome.result === 'wrong') {
    sfx.wrong();
    const mark = game.wrongMarks[game.wrongMarks.length - 1];
    if (mark) mark.right = isRight;
    const panel = isRight ? $('panel-right') : $('panel-left');
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    setMessage('Not there — that costs 5 seconds.', 'bad');
    if (before === 'playing' && game.status === 'gameover') {
      sfx.gameOver();
      setTimeout(showGameOver, 700);
    }
  }
  refreshHud();
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const [canvas, isRight] of [[canvasLeft, false], [canvasRight, true]]) {
  canvas.addEventListener('pointermove', (event) => {
    const p = canvasPoint(canvas, event);
    game.cursor = { x: p.x, y: p.y, visible: true };
  });
  canvas.addEventListener('pointerleave', () => {
    game.cursor.visible = false;
  });
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    game.cursor = { x: p.x, y: p.y, visible: true };
    handleGuess(p.x, p.y, isRight);
  });
}

// ---------- buttons & keys ----------
function useHint() {
  const target = game.useHint(performance.now());
  if (target) {
    sfx.hint();
    setMessage('A hint glimmers around one hiding change… (−50)', '');
    refreshHud();
  }
}

function togglePause() {
  if (game.status === 'playing') {
    game.status = 'paused';
    showPaused();
    refreshHud();
  } else if (game.status === 'paused') {
    game.status = 'playing';
    hideOverlay();
    refreshHud();
  }
}

function restartLevel() {
  if (game.status === 'menu') return;
  game.resetLevel(game.levelIndex);
  game.status = 'playing';
  loadScenes();
  hideOverlay();
  refreshHud();
  setMessage(defaultMessage());
}

$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', restartLevel);
$('mute-btn').addEventListener('click', () => {
  const muted = setMuted(!isMuted());
  $('mute-btn').textContent = muted ? '🔇' : '🔊';
  if (!muted) sfx.click();
});

const held = new Set();
window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
  if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'r') restartLevel();
  else if (key === 'm') $('mute-btn').click();
  else if ((key === 'enter' || key === ' ') && game.status === 'playing') {
    game.cursor.visible = true;
    handleGuess(game.cursor.x, game.cursor.y, true);
  } else held.add(key);
});
window.addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));

function moveCursor(dt) {
  const speed = 340 * dt;
  let moved = false;
  if (held.has('arrowleft') || held.has('a')) { game.cursor.x -= speed; moved = true; }
  if (held.has('arrowright') || held.has('d')) { game.cursor.x += speed; moved = true; }
  if (held.has('arrowup') || held.has('w')) { game.cursor.y -= speed; moved = true; }
  if (held.has('arrowdown') || held.has('s')) { game.cursor.y += speed; moved = true; }
  if (moved) {
    game.cursor.x = Math.min(W - 4, Math.max(4, game.cursor.x));
    game.cursor.y = Math.min(H - 4, Math.max(4, game.cursor.y));
    game.cursor.visible = true;
  }
}

// ---------- frame loop ----------
let lastFrame = performance.now();
let hudSecond = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  moveCursor(dt);
  if (game.update(dt)) sfx.tick();
  if (game.status === 'gameover' && $('overlay').hidden) {
    sfx.gameOver();
    showGameOver();
  }
  const second = Math.ceil(game.timeLeft);
  if (second !== hudSecond) {
    hudSecond = second;
    refreshHud();
  }
  drawPanel(ctxLeft, sceneLeft, game, now, false);
  drawPanel(ctxRight, sceneRight, game, now, true);
  requestAnimationFrame(frame);
}

// Boot: a screenshot preset jumps straight into a mid-hunt scene,
// otherwise the menu opens over the first scene.
loadScenes();
if (applyShotPreset(game, performance.now())) {
  loadScenes();
  hideOverlay();
  refreshHud();
  setMessage(defaultMessage());
} else {
  showMenu();
}
requestAnimationFrame(frame);
