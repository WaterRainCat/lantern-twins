// Lantern Twins — spot the difference.
// Two near-identical pictures sit side by side; seven differences hide in
// the twin. Click a difference in either picture to ring it on both.
// Three hand-drawn scenes, a hint lantern, a keyboard ring, and a score
// that rewards sharp eyes and punishes wild clicking.

import { SCENES } from './scenes.js';
import { sfx } from './audio.js';

const SIZE = 560;
const PER_LEVEL = 7;
const $ = (id) => document.getElementById(id);
const left = $('leftPanel'), right = $('rightPanel');
const lctx = left.getContext('2d'), rctx = right.getContext('2d');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let seed = Number(params.get('seed') || (Date.now() % 100000));
function rand() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const game = {
  level: 0, diffs: [], found: new Set(), score: 0, mistakes: 0,
  hints: 3, hintId: null, hintUntil: 0, startedAt: 0, elapsed: 0,
  over: false, ring: { x: 280, y: 280, show: false }, flashes: [],
};

function startLevel(level, keepScore = true) {
  game.level = level;
  const scene = SCENES[level];
  game.diffs = shuffled(scene.diffs).slice(0, PER_LEVEL);
  game.found = new Set();
  game.mistakes = 0;
  game.hints = 3;
  game.hintId = null;
  game.over = false;
  game.elapsed = 0;
  game.startedAt = performance.now();
  if (!keepScore) game.score = 0;
  $('overlay').classList.remove('show');
  say(`Level ${level + 1}: ${scene.name} — find all ${PER_LEVEL} differences!`);
  updateHud();
}

function remaining() { return game.diffs.length - game.found.size; }

function updateHud() {
  const scene = SCENES[game.level];
  $('levelPill').innerHTML = `Level <b>${game.level + 1}</b> · ${scene.name}`;
  $('remainingPill').innerHTML = `🔍 <b>${remaining()}</b> difference${remaining() === 1 ? '' : 's'} remain`;
  $('foundPill').innerHTML = `Found <b>${game.found.size} / ${game.diffs.length}</b>`;
  $('scorePill').innerHTML = `Score <b>${game.score}</b>`;
  $('hintBtn').textContent = `💡 Hint (${game.hints})`;
  $('hintBtn').disabled = game.hints <= 0 || game.over;
}
function say(text) { $('message').textContent = text; }
function fmtTime(s) { return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; }

function drawPanel(ctx, isTwin, now) {
  const scene = SCENES[game.level];
  const active = new Set(isTwin ? game.diffs.map((d) => d.id) : []);
  scene.draw(ctx, (id) => active.has(id));
  // hint pulse on both panels
  if (game.hintId && now < game.hintUntil) {
    const d = game.diffs.find((x) => x.id === game.hintId);
    if (d && !game.found.has(d.id)) {
      const pulse = 0.55 + 0.45 * Math.sin(now / 160);
      ctx.strokeStyle = `rgba(255,209,102,${pulse})`;
      ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 14, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // found markers: bright double ring + check badge
  for (const d of game.diffs) {
    if (!game.found.has(d.id)) continue;
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e2603a'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 + 5, 0, Math.PI * 2); ctx.stroke();
    const bx = d.x + d.r * 0.62, by = d.y - d.r * 0.62;
    ctx.fillStyle = '#2a9d8f';
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5); ctx.stroke();
  }
  // wrong-click flashes on the clicked panel only
  for (const f of game.flashes) {
    if (f.twin !== isTwin) continue;
    const age = (now - f.at) / 550;
    if (age >= 1) continue;
    ctx.strokeStyle = `rgba(230,57,70,${1 - age})`;
    ctx.lineWidth = 6; ctx.lineCap = 'round';
    const r = 16 + age * 10;
    ctx.beginPath();
    ctx.moveTo(f.x - r, f.y - r); ctx.lineTo(f.x + r, f.y + r);
    ctx.moveTo(f.x + r, f.y - r); ctx.lineTo(f.x - r, f.y + r);
    ctx.stroke();
  }
  // keyboard ring lives on the twin
  if (isTwin && game.ring.show && !game.over) {
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(game.ring.x, game.ring.y, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#e2603a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(game.ring.x, game.ring.y, 35, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e2603a';
    ctx.beginPath(); ctx.arc(game.ring.x, game.ring.y, 3.6, 0, Math.PI * 2); ctx.fill();
  }
}

function frame(now) {
  if (!game.over && !shot) {
    game.elapsed = (now - game.startedAt) / 1000;
    $('timePill').innerHTML = `⏱ <b>${fmtTime(game.elapsed)}</b>`;
  }
  game.flashes = game.flashes.filter((f) => now - f.at < 600);
  drawPanel(lctx, false, now);
  drawPanel(rctx, true, now);
  requestAnimationFrame(frame);
}

function guess(x, y, isTwin) {
  if (game.over) return;
  const hit = game.diffs.find((d) => !game.found.has(d.id) &&
    Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 30));
  if (hit) {
    game.found.add(hit.id);
    if (game.hintId === hit.id) game.hintId = null;
    const points = Math.max(40, 120 - game.mistakes * 5);
    game.score += points;
    sfx.found();
    if (remaining() === 0) return levelComplete();
    say(`✔ Found it — ${hit.label}! +${points} · ${remaining()} to go.`);
  } else {
    game.mistakes++;
    game.score = Math.max(0, game.score - 15);
    game.flashes.push({ x, y, twin: isTwin, at: performance.now() });
    sfx.wrong();
    say(`✘ No difference there. −15 · ${remaining()} still hiding…`);
  }
  updateHud();
}

function levelComplete() {
  game.over = true;
  const timeBonus = Math.max(0, 300 - Math.floor(game.elapsed) * 2);
  game.score += timeBonus;
  sfx.win();
  updateHud();
  const last = game.level === SCENES.length - 1;
  const stars = game.mistakes <= 1 ? '★★★' : game.mistakes <= 4 ? '★★☆' : '★☆☆';
  $('overlayStars').textContent = stars;
  $('overlayTitle').textContent = last ? '🏮 Twin Master!' : 'Level complete!';
  $('overlayLine').textContent = last
    ? 'You spotted every difference in all three scenes!'
    : `All ${PER_LEVEL} differences found in ${SCENES[game.level].name}.`;
  $('overlayStats').textContent =
    `Time ${fmtTime(game.elapsed)} · Mistakes ${game.mistakes} · Time bonus +${timeBonus} · Score ${game.score}`;
  $('overlayBtn').textContent = last ? 'Play again ↺' : 'Next level →';
  say('🎉 Every difference found!');
  setTimeout(() => $('overlay').classList.add('show'), shot ? 0 : 650);
}

function useHint() {
  if (game.over || game.hints <= 0) return;
  const left = game.diffs.filter((d) => !game.found.has(d.id));
  if (!left.length) return;
  game.hints--;
  game.hintId = left[Math.floor(rand() * left.length)].id;
  game.hintUntil = performance.now() + 2600;
  game.score = Math.max(0, game.score - 30);
  sfx.hint();
  say('💡 The lantern glows near one difference… −30');
  updateHud();
}

function panelPos(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * SIZE,
    y: ((ev.clientY - r.top) / r.height) * SIZE,
  };
}
left.addEventListener('click', (ev) => { const p = panelPos(left, ev); guess(p.x, p.y, false); });
right.addEventListener('click', (ev) => { const p = panelPos(right, ev); guess(p.x, p.y, true); });
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { sfx.click(); startLevel(game.level); });
$('overlayBtn').addEventListener('click', () => {
  sfx.click();
  if (game.level === SCENES.length - 1) startLevel(0, false);
  else startLevel(game.level + 1);
});
window.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 8 : 24;
  const k = ev.key;
  if (k.startsWith('Arrow')) {
    game.ring.show = true;
    if (k === 'ArrowLeft') game.ring.x = Math.max(20, game.ring.x - step);
    if (k === 'ArrowRight') game.ring.x = Math.min(SIZE - 20, game.ring.x + step);
    if (k === 'ArrowUp') game.ring.y = Math.max(20, game.ring.y - step);
    if (k === 'ArrowDown') game.ring.y = Math.min(SIZE - 20, game.ring.y + step);
    ev.preventDefault();
  } else if (k === 'Enter' || k === ' ') {
    game.ring.show = true;
    guess(game.ring.x, game.ring.y, true);
    ev.preventDefault();
  } else if (k === 'h' || k === 'H') useHint();
  else if (k === 'r' || k === 'R') startLevel(game.level);
});

// Screenshot states: pre-find some differences so markers, the remaining
// counter and several still-unfound differences all show at a glance.
function setupShot() {
  const plan = {
    cover: { level: 0, found: 3, score: 340, time: 47 },
    play: { level: 1, found: 2, score: 720, time: 83 },
    hint: { level: 2, found: 4, score: 1180, time: 121, hint: true },
    win: { level: 0, found: PER_LEVEL, score: 1640, time: 96 },
  }[shot];
  if (!plan) return;
  startLevel(plan.level, false);
  game.score = plan.score;
  game.elapsed = plan.time;
  $('timePill').innerHTML = `⏱ <b>${fmtTime(plan.time)}</b>`;
  for (let i = 0; i < plan.found; i++) game.found.add(game.diffs[i].id);
  if (plan.hint) {
    game.hints = 2;
    game.hintId = game.diffs[plan.found].id;
    game.hintUntil = performance.now() + 60000;
    say('💡 The lantern glows near one difference…');
  } else if (plan.found < PER_LEVEL) {
    say(`✔ Found it! ${remaining()} differences still hiding…`);
  }
  updateHud();
  if (plan.found >= PER_LEVEL) levelComplete();
}

startLevel(0, false);
if (shot) setupShot();
requestAnimationFrame(frame);
