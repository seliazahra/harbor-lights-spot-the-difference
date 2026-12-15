// Screenshot presets: ?shot=cover|market|cabin|lighthouse puts the game
// into a real mid-hunt state (some differences found, several still
// hiding, the counter showing what remains) so the maker's screenshots
// show the game exactly as it plays. No state is faked beyond what a
// player could reach by clicking.
const PRESETS = {
  cover: { level: 0, found: ['flag', 'cat'], timeLeft: 134, score: 300, streak: 3, hint: 'lamp' },
  market: { level: 1, found: ['lantern', 'sign', 'moon'], timeLeft: 118, score: 750, streak: 4, hint: null },
  cabin: { level: 2, found: ['scarf', 'star', 'curtain', 'bird'], timeLeft: 96, score: 1400, streak: 5, hint: null },
  lighthouse: { level: 3, found: ['band', 'buoy', 'shipflag'], timeLeft: 87, score: 1900, streak: 4, hint: 'gull' },
};

export function applyShotPreset(game, now) {
  const name = new URLSearchParams(location.search).get('shot');
  const preset = PRESETS[name];
  if (!preset) return false;
  game.startRun(preset.level);
  for (const id of preset.found) {
    game.found.add(id);
    game.foundAt.set(id, now - 5000); // rings settled, no pop mid-shot
  }
  game.timeLeft = preset.timeLeft;
  game.score = preset.score;
  game.streak = preset.streak;
  if (preset.hint) {
    const target = game.level.differences.find((d) => d.id === preset.hint);
    if (target) game.hintTarget = { x: target.x, y: target.y, until: now + 60_000 };
  }
  // A resting cursor ring shows the keyboard play at a glance.
  game.cursor = { x: 300, y: 330, visible: name === 'lighthouse' };
  return true;
}
