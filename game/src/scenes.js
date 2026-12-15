// Lantern Twins — the three hand-drawn scenes.
// Each scene draws the same picture twice; the right-hand "twin" is drawn
// with a set of difference ids switched on, and each difference knows the
// circle a click has to land in. All art is plain canvas shapes: no images.

function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}
function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function lantern(ctx, x, y, r, body, glow) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.6);
    g.addColorStop(0, 'rgba(255,205,110,0.5)');
    g.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,40,10,0.35)'; ctx.lineWidth = 1.6;
  for (const f of [-0.5, 0, 0.5]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(r * 0.82 * f) + 0.1, r, 0, 0, Math.PI * 2); ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r - 5, r * 0.68, 7, '#7a4a1e');
  rect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 7, '#7a4a1e');
  line(ctx, x, y + r + 5, x, y + r + 20, '#d94f30', 3);
  circle(ctx, x, y + r + 23, 4, '#d94f30');
}
function cat(ctx, x, y, s, fur, opts = {}) {
  // sitting cat, s = scale; opts: bow, patch, tailUp, eyesClosed
  ctx.strokeStyle = fur; ctx.lineWidth = 11 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  if (opts.tailUp) { ctx.moveTo(x + 34 * s, y + 8 * s); ctx.quadraticCurveTo(x + 62 * s, y - 6 * s, x + 56 * s, y - 44 * s); }
  else { ctx.moveTo(x + 34 * s, y + 10 * s); ctx.quadraticCurveTo(x + 66 * s, y + 16 * s, x + 70 * s, y - 8 * s); }
  ctx.stroke();
  ellipse(ctx, x, y, 36 * s, 30 * s, fur);                       // body
  ellipse(ctx, x, y + 12 * s, 20 * s, 16 * s, 'rgba(255,255,255,0.55)'); // belly
  circle(ctx, x, y - 38 * s, 26 * s, fur);                        // head
  tri(ctx, x - 24 * s, y - 52 * s, x - 20 * s, y - 76 * s, x - 4 * s, y - 60 * s, fur);
  tri(ctx, x + 24 * s, y - 52 * s, x + 20 * s, y - 76 * s, x + 4 * s, y - 60 * s, fur);
  tri(ctx, x - 19 * s, y - 56 * s, x - 17 * s, y - 68 * s, x - 9 * s, y - 59 * s, '#ffb3c2');
  tri(ctx, x + 19 * s, y - 56 * s, x + 17 * s, y - 68 * s, x + 9 * s, y - 59 * s, '#ffb3c2');
  if (opts.patch) ellipse(ctx, x + 13 * s, y - 46 * s, 11 * s, 9 * s, '#5b4a3f');
  if (opts.eyesClosed) {
    line(ctx, x - 15 * s, y - 40 * s, x - 6 * s, y - 40 * s, '#33302e', 2.6 * s);
    line(ctx, x + 6 * s, y - 40 * s, x + 15 * s, y - 40 * s, '#33302e', 2.6 * s);
  } else {
    circle(ctx, x - 10 * s, y - 40 * s, 3.4 * s, '#26221f');
    circle(ctx, x + 10 * s, y - 40 * s, 3.4 * s, '#26221f');
    circle(ctx, x - 9 * s, y - 41.5 * s, 1.2 * s, '#fff');
    circle(ctx, x + 11 * s, y - 41.5 * s, 1.2 * s, '#fff');
  }
  tri(ctx, x - 3.5 * s, y - 33 * s, x + 3.5 * s, y - 33 * s, x, y - 29 * s, '#e2607a');
  ctx.strokeStyle = 'rgba(38,34,31,0.5)'; ctx.lineWidth = 1.6 * s;
  for (const d of [-1, 1]) {
    line(ctx, x + d * 16 * s, y - 32 * s, x + d * 30 * s, y - 34 * s, 'rgba(38,34,31,0.5)', 1.6 * s);
    line(ctx, x + d * 16 * s, y - 28 * s, x + d * 30 * s, y - 25 * s, 'rgba(38,34,31,0.5)', 1.6 * s);
  }
  ellipse(ctx, x - 20 * s, y + 26 * s, 12 * s, 6 * s, fur);
  ellipse(ctx, x + 20 * s, y + 26 * s, 12 * s, 6 * s, fur);
  if (opts.bow) {
    tri(ctx, x + 18 * s, y - 64 * s, x + 34 * s, y - 74 * s, x + 34 * s, y - 54 * s, '#e23b3b');
    tri(ctx, x + 18 * s, y - 64 * s, x + 4 * s, y - 74 * s, x + 4 * s, y - 54 * s, '#e23b3b');
    circle(ctx, x + 18 * s, y - 64 * s, 5 * s, '#b91f1f');
  }
}

// ---------------------------------------------------------------- scene 1
function drawNightMarket(ctx, has) {
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, '#1d2a5e'); sky.addColorStop(0.6, '#33407e'); sky.addColorStop(1, '#5a4a8a');
  rect(ctx, 0, 0, 560, 560, sky);
  const stars = [[40,60],[110,34],[180,80],[250,44],[330,66],[520,40],[70,140],[470,120],[390,36],[150,120]];
  for (const [x, y] of stars) star(ctx, x, y, 5, '#ffe9a8');
  if (has('bigstar')) star(ctx, 300, 120, 13, '#fff3b0');
  // moon
  circle(ctx, 478, 82, 36, '#ffeec2');
  if (!has('moon')) circle(ctx, 494, 70, 32, '#232f66');
  circle(ctx, 464, 92, 6, 'rgba(210,180,110,0.6)');
  // rooftops
  ctx.fillStyle = '#232048';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.lineTo(0, 210); ctx.lineTo(90, 168); ctx.lineTo(180, 210);
  ctx.lineTo(180, 300); ctx.lineTo(300, 300); ctx.lineTo(300, 196); ctx.lineTo(410, 150);
  ctx.lineTo(520, 196); ctx.lineTo(560, 182); ctx.lineTo(560, 300); ctx.closePath(); ctx.fill();
  // windows
  const win = (x, y, lit) => roundRect(ctx, x, y, 26, 34, 4, lit ? '#ffd166' : '#171233');
  win(52, 228, true); win(112, 228, has('window')); win(348, 222, true); win(452, 222, true);
  // lantern strings
  const string = (y0, sag, items) => {
    ctx.strokeStyle = 'rgba(20,16,50,0.8)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(280, y0 + sag * 2, 566, y0); ctx.stroke();
    for (const [x, color, r] of items) {
      const t = x / 560, y = y0 + sag * 2 * 2 * t * (1 - t);
      line(ctx, x, y, x, y + 12, 'rgba(20,16,50,0.8)', 2);
      lantern(ctx, x, y + 12 + r, r, color, true);
    }
  };
  string(96, 34, [[70, '#e23b3b', 24], [170, '#f59e0b', 20], [280, has('lantern') ? '#2ec4b6' : '#e23b3b', 26], [390, '#f59e0b', 20], [492, '#e23b3b', 24]]);
  string(196, 26, [[36, '#f59e0b', 17], [140, '#ff7b54', 19], [440, '#ff7b54', 19], [528, '#f59e0b', 17]]);
  // ground
  rect(ctx, 0, 470, 560, 90, '#3a2c58');
  ellipse(ctx, 280, 512, 300, 34, 'rgba(255,205,110,0.13)');
  // left stall
  rect(ctx, 36, 372, 196, 104, '#6b4226');
  rect(ctx, 36, 372, 196, 14, '#8a5a33');
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#f4ead5' : (has('awning') ? '#2a9d8f' : '#d94f30');
    const x = 24 + i * 37;
    ctx.beginPath();
    ctx.moveTo(x, 372); ctx.lineTo(x + 37, 372);
    ctx.lineTo(x + 30, 326); ctx.lineTo(x + 7, 326);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 18.5, 372, 18.5, 0, Math.PI); ctx.fill();
  }
  rect(ctx, 24, 318, 222, 9, '#7a4a28');
  // bowls on the counter
  const bowl = (x, y, c) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI); ctx.closePath(); ctx.fill();
    ellipse(ctx, x, y, 17, 4.5, '#fff7e6');
    circle(ctx, x - 5, y - 3, 5, '#ffb703'); circle(ctx, x + 6, y - 3, 5, '#fb8500');
  };
  bowl(78, 364, '#2a9d8f'); bowl(128, 364, '#e23b3b');
  if (!has('bowl')) bowl(178, 364, '#4361ee');
  // crates
  rect(ctx, 52, 424, 52, 44, '#9c6b3c'); rect(ctx, 112, 424, 52, 44, '#8a5a33');
  for (const cx of [66, 84, 126, 144]) circle(ctx, cx, 420, 10, '#fb8500');
  // right stall with sign
  rect(ctx, 356, 384, 172, 92, '#5d3a20');
  rect(ctx, 356, 384, 172, 13, '#7a4a28');
  tri(ctx, 340, 384, 442, 318, 544, 384, '#7c3f58');
  tri(ctx, 368, 384, 442, 334, 516, 384, '#93506e');
  roundRect(ctx, 402, 392, 80, 44, 6, '#f4ead5');
  if (has('sign')) star(ctx, 442, 414, 16, '#d94f30');
  else { circle(ctx, 442, 414, 15, '#d94f30'); circle(ctx, 442, 414, 8, '#f4ead5'); }
  // dumpling steamer stack
  for (let i = 0; i < 3; i++) roundRect(ctx, 372, 356 - i * 17, 56, 15, 6, i % 2 ? '#c98f4e' : '#b57e3e');
  // cat on the right stall roof edge
  cat(ctx, 512, 448, 0.92, '#f2a65a', { bow: !has('bow'), tailUp: true });
  // hanging banner between stalls
  line(ctx, 246, 330, 344, 330, 'rgba(20,16,50,0.8)', 2.5);
  const flags = ['#e23b3b', '#f59e0b', '#2ec4b6', '#4361ee', '#ff7b54'];
  flags.forEach((c, i) => tri(ctx, 252 + i * 19, 330, 269 + i * 19, 330, 260 + i * 19, 354, c));
  // paper boat / puddle sparkle on ground
  ellipse(ctx, 300, 516, 62, 12, 'rgba(140,170,255,0.35)');
  star(ctx, 282, 514, 6, '#ffe9a8'); star(ctx, 322, 518, 5, '#ffe9a8');
}

// ---------------------------------------------------------------- scene 2
function drawCatCafe(ctx, has) {
  rect(ctx, 0, 0, 560, 560, '#f7e3c3');
  rect(ctx, 0, 452, 560, 108, '#b07a4a');
  for (let i = 0; i < 7; i++) line(ctx, i * 84, 452, i * 84 - 30, 560, 'rgba(90,55,25,0.35)', 3);
  // window with rainy evening
  roundRect(ctx, 330, 56, 190, 238, 14, '#5d3a20');
  const wg = ctx.createLinearGradient(0, 66, 0, 284);
  wg.addColorStop(0, '#2b3a6e'); wg.addColorStop(1, '#6a5a9e');
  roundRect(ctx, 342, 68, 166, 214, 8, wg);
  circle(ctx, 466, 112, 24, '#ffeec2');
  if (!has('winmoon')) circle(ctx, 478, 103, 21, '#2f3d72');
  star(ctx, 380, 100, 6, '#ffe9a8'); star(ctx, 412, 150, 5, '#ffe9a8'); star(ctx, 372, 196, 5, '#ffe9a8');
  ctx.strokeStyle = 'rgba(190,215,255,0.65)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  const rain = [[360,120],[392,180],[430,96],[452,190],[488,150],[372,240],[420,238],[496,226]];
  for (const [x, y] of rain) line(ctx, x, y, x - 7, y + 20, 'rgba(190,215,255,0.65)', 2.4);
  line(ctx, 425, 68, 425, 282, '#5d3a20', 8); line(ctx, 342, 175, 508, 175, '#5d3a20', 8);
  // curtains
  for (const cx of [330, 492]) {
    ctx.fillStyle = '#c94e6d';
    ctx.beginPath(); ctx.moveTo(cx, 52); ctx.lineTo(cx + 28, 52);
    ctx.quadraticCurveTo(cx + 6, 180, cx + 24, 300); ctx.lineTo(cx, 300);
    ctx.closePath(); ctx.fill();
    if (!has('curtain')) { circle(ctx, cx + 13, 110, 5, '#ffd9e2'); circle(ctx, cx + 11, 190, 5, '#ffd9e2'); }
  }
  // clock
  circle(ctx, 120, 118, 52, '#fff7e6');
  ctx.strokeStyle = '#7a4a28'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(120, 118, 52, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 120 + Math.sin(a) * 42, 118 - Math.cos(a) * 42, i % 3 === 0 ? 4 : 2.2, '#7a4a28');
  }
  const hourA = has('clock') ? (10.15 / 12) * Math.PI * 2 : (4.1 / 12) * Math.PI * 2;
  const minA = has('clock') ? (9 / 60) * Math.PI * 2 : (6 / 60) * Math.PI * 2;
  line(ctx, 120, 118, 120 + Math.sin(hourA) * 27, 118 - Math.cos(hourA) * 27, '#33302e', 6);
  line(ctx, 120, 118, 120 + Math.sin(minA) * 40, 118 - Math.cos(minA) * 40, '#33302e', 4);
  circle(ctx, 120, 118, 5, '#d94f30');
  // picture frame
  roundRect(ctx, 206, 76, 92, 74, 6, '#7a4a28');
  roundRect(ctx, 214, 84, 76, 58, 4, '#bfe3f2');
  if (has('picture')) { circle(ctx, 252, 106, 13, '#ffeec2'); star(ctx, 230, 98, 5, '#fff'); star(ctx, 274, 122, 5, '#fff'); }
  else { circle(ctx, 252, 104, 14, '#ffd166'); ellipse(ctx, 252, 136, 40, 10, '#7fb069'); }
  // shelf with cups
  rect(ctx, 44, 262, 240, 10, '#8a5a33');
  const cup = (x, c) => {
    roundRect(ctx, x, 232, 34, 30, 5, c);
    ctx.strokeStyle = c; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x + 40, 247, 9, -1.2, 1.2); ctx.stroke();
    ellipse(ctx, x + 17, 233, 16, 4, '#6f4e37');
  };
  cup(58, '#e23b3b'); cup(122, has('cup') ? '#2ec4b6' : '#4361ee'); cup(186, '#f59e0b');
  // plant
  roundRect(ctx, 248, 238, 34, 26, 4, '#c94e6d');
  ctx.strokeStyle = '#3e8914'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const leaves = [[265,238,244,206],[265,238,265,200],[265,238,288,208]];
  leaves.forEach(([x1,y1,x2,y2], i) => {
    if (has('leaf') && i === 2) return;
    line(ctx, x1, y1, x2, y2, '#3e8914', 5);
    ellipse(ctx, x2, y2 - 4, 11, 6, '#57a639');
  });
  // lamp
  line(ctx, 84, 0, 84, 292, '#7a4a28', 4);
  tri(ctx, 46, 340, 122, 340, 102, 292, has('lamp') ? '#8d99ae' : '#ffb703');
  tri(ctx, 46, 340, 122, 340, 84, 310, has('lamp') ? '#6c757d' : '#fb8500');
  if (!has('lamp')) circle(ctx, 84, 346, 9, '#ffe9a8');
  // table
  ellipse(ctx, 300, 430, 190, 30, '#8a5a33');
  ellipse(ctx, 300, 420, 190, 30, '#a9713f');
  rect(ctx, 288, 438, 24, 66, '#7a4a28');
  ellipse(ctx, 300, 508, 58, 10, '#7a4a28');
  // cake stand
  line(ctx, 196, 420, 196, 392, '#d9d9d9', 6);
  ellipse(ctx, 196, 392, 52, 9, '#eef2f5');
  roundRect(ctx, 158, 356, 76, 34, 8, '#fff0f3');
  roundRect(ctx, 158, 356, 76, 13, 6, '#ff8fab');
  const cherries = has('cherry') ? [176, 216] : [176, 196, 216];
  for (const cx of cherries) { circle(ctx, cx, 350, 8, '#d90429'); line(ctx, cx, 343, cx + 5, 334, '#3e8914', 2.5); }
  // teapot + cup on table
  ellipse(ctx, 330, 398, 34, 24, '#2a9d8f');
  tri(ctx, 300, 392, 278, 380, 302, 406, '#2a9d8f');
  ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(366, 396, 14, -1.1, 1.1); ctx.stroke();
  circle(ctx, 330, 372, 7, '#1d6f65');
  // a steaming mug beside the teapot
  roundRect(ctx, 404, 396, 32, 26, 5, '#ff7b54');
  ctx.strokeStyle = '#ff7b54'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(441, 409, 9, -1.2, 1.2); ctx.stroke();
  ellipse(ctx, 420, 397, 15, 4, '#6f4e37');
  ctx.strokeStyle = 'rgba(150,130,110,0.7)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(414, 388); ctx.quadraticCurveTo(408, 376, 414, 366); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(428, 388); ctx.quadraticCurveTo(422, 376, 428, 366); ctx.stroke();
  // sleeping cat on a cushion
  ellipse(ctx, 120, 496, 86, 24, '#c94e6d');
  ellipse(ctx, 120, 488, 86, 24, '#e2607a');
  cat(ctx, 120, 462, 0.95, '#8d99ae', { patch: has('patch'), eyesClosed: true });
  ctx.fillStyle = '#7a6a9e'; ctx.font = 'bold 26px Trebuchet MS';
  ctx.fillText('z', 168, 420); ctx.font = 'bold 19px Trebuchet MS'; ctx.fillText('z', 186, 402);
}

// ---------------------------------------------------------------- scene 3
function drawRainyGarden(ctx, has) {
  const sky = ctx.createLinearGradient(0, 0, 0, 560);
  sky.addColorStop(0, '#a8d8f0'); sky.addColorStop(0.55, '#d8f0e8'); sky.addColorStop(1, '#eaf7dc');
  rect(ctx, 0, 0, 560, 560, sky);
  // sun
  if (!has('sun')) {
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(ctx, 76 + Math.cos(a) * 44, 80 + Math.sin(a) * 44, 76 + Math.cos(a) * 60, 80 + Math.sin(a) * 60, '#ffb703', 6);
    }
  }
  circle(ctx, 76, 80, 38, '#ffd166');
  circle(ctx, 64, 74, 4, '#8a5a1d'); circle(ctx, 88, 74, 4, '#8a5a1d');
  ctx.strokeStyle = '#8a5a1d'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(76, 84, 13, 0.25, Math.PI - 0.25); ctx.stroke();
  // rainbow
  const bands = ['#ef476f', '#f78c6b', '#ffd166', '#7fb069', '#4cc9f0'];
  bands.forEach((c, i) => {
    if (has('rainbow') && i === 3) return;
    ctx.strokeStyle = c; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.arc(430, 330, 190 - i * 16, Math.PI, Math.PI * 2); ctx.stroke();
  });
  // clouds
  const cloud = (x, y, s) => {
    ellipse(ctx, x, y, 52 * s, 26 * s, '#ffffff');
    ellipse(ctx, x - 34 * s, y + 8 * s, 36 * s, 20 * s, '#ffffff');
    ellipse(ctx, x + 36 * s, y + 8 * s, 38 * s, 21 * s, '#ffffff');
    ellipse(ctx, x + 2 * s, y - 16 * s, 34 * s, 22 * s, '#ffffff');
  };
  cloud(210, 92, 1);
  cloud(452, 70, 0.8);
  if (has('cloud')) cloud(330, 150, 0.62);
  // bird
  if (!has('bird')) {
    ellipse(ctx, 300, 96, 17, 12, '#4361ee');
    circle(ctx, 315, 87, 9, '#4361ee');
    tri(ctx, 323, 87, 335, 90, 323, 94, '#ffb703');
    circle(ctx, 317, 85, 2.4, '#fff');
    ellipse(ctx, 296, 94, 10, 6, '#3a0ca3');
    tri(ctx, 284, 96, 268, 88, 272, 104, '#3a0ca3');
  }
  // hills + ground
  ellipse(ctx, 90, 470, 260, 110, '#8fce6e');
  ellipse(ctx, 500, 480, 260, 116, '#7fb069');
  rect(ctx, 0, 452, 560, 108, '#69a84f');
  ellipse(ctx, 280, 462, 320, 26, '#7cbb5c');
  // fence
  for (let i = 0; i < 9; i++) {
    const x = 18 + i * 62;
    if (has('fence') && i === 6) continue;
    roundRect(ctx, x, 356, 30, 104, 6, '#f4ead5');
    tri(ctx, x, 358, x + 30, 358, x + 15, 336, '#f4ead5');
  }
  rect(ctx, 0, 384, 560, 12, '#e8dcc0');
  rect(ctx, 0, 424, 560, 12, '#e8dcc0');
  // flowers
  const flower = (x, y, petal) => {
    line(ctx, x, y, x, y + 30, '#3e8914', 4);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      circle(ctx, x + Math.cos(a) * 11, y + Math.sin(a) * 11, 8.5, petal);
    }
    circle(ctx, x, y, 7, '#ffd166');
  };
  flower(58, 486, '#ff8fab'); flower(118, 508, has('flower') ? '#4cc9f0' : '#ef476f');
  flower(492, 492, '#c77dff'); flower(528, 518, '#ff8fab'); flower(452, 522, '#f78c6b');
  // puddle with duck
  ellipse(ctx, 392, 512, 88, 20, '#a8d8f0');
  ellipse(ctx, 392, 508, 88, 19, '#c4e6f7');
  if (!has('duck')) {
    ellipse(ctx, 404, 500, 17, 11, '#ffd166');
    circle(ctx, 418, 490, 9, '#ffd166');
    tri(ctx, 426, 490, 437, 493, 426, 497, '#fb8500');
    circle(ctx, 420, 488, 2.2, '#33302e');
  }
  // watering can
  roundRect(ctx, 168, 486, 52, 40, 8, '#2a9d8f');
  tri(ctx, 168, 496, 140, 478, 170, 514, '#2a9d8f');
  circle(ctx, 138, 476, 8, '#1d6f65');
  ctx.strokeStyle = '#2a9d8f'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(194, 484, 20, Math.PI, Math.PI * 2); ctx.stroke();
  // cat with umbrella
  line(ctx, 268, 300, 268, 452, '#7a4a28', 6);
  ctx.fillStyle = has('umbrella') ? '#4361ee' : '#e23b3b';
  ctx.beginPath(); ctx.arc(268, 306, 104, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const f of [-0.66, -0.22, 0.22, 0.66]) {
    ctx.beginPath();
    ctx.moveTo(268, 202);
    ctx.arc(268, 306, 104, Math.PI * (1.5 + f * 0.5) - 0.11, Math.PI * (1.5 + f * 0.5) + 0.11);
    ctx.closePath(); ctx.fill();
  }
  circle(ctx, 268, 198, 7, '#ffd166');
  cat(ctx, 268, 452, 1.05, '#f4ead5', { tailUp: true });
  // raindrops
  ctx.strokeStyle = 'rgba(90,150,220,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const drops = [[40,220],[110,270],[170,190],[420,240],[500,200],[350,300],[70,330],[520,320]];
  for (const [x, y] of drops) line(ctx, x, y, x - 6, y + 18, 'rgba(90,150,220,0.55)', 3);
}

export const SCENES = [
  {
    name: 'Night Market',
    draw: drawNightMarket,
    diffs: [
      { id: 'moon', x: 478, y: 82, r: 44, label: 'the moon changed shape' },
      { id: 'lantern', x: 280, y: 150, r: 40, label: 'a lantern changed colour' },
      { id: 'bigstar', x: 300, y: 120, r: 30, label: 'a big star appeared' },
      { id: 'window', x: 125, y: 245, r: 34, label: 'a window lit up' },
      { id: 'awning', x: 134, y: 347, r: 62, label: 'the awning changed colour' },
      { id: 'bowl', x: 178, y: 364, r: 32, label: 'a bowl went missing' },
      { id: 'sign', x: 442, y: 414, r: 36, label: 'the stall sign changed' },
      { id: 'bow', x: 530, y: 388, r: 34, label: "the cat lost its bow" },
    ],
  },
  {
    name: 'Cat Café',
    draw: drawCatCafe,
    diffs: [
      { id: 'clock', x: 120, y: 118, r: 56, label: 'the clock shows a new time' },
      { id: 'winmoon', x: 466, y: 112, r: 36, label: 'the moon outside changed' },
      { id: 'picture', x: 252, y: 113, r: 46, label: 'the picture changed' },
      { id: 'cup', x: 139, y: 247, r: 36, label: 'a cup changed colour' },
      { id: 'leaf', x: 288, y: 204, r: 34, label: 'the plant lost a leaf' },
      { id: 'lamp', x: 84, y: 320, r: 46, label: 'the lamp went out' },
      { id: 'cherry', x: 196, y: 350, r: 34, label: 'a cherry went missing' },
      { id: 'curtain', x: 343, y: 150, r: 44, label: 'the curtain lost its dots' },
      { id: 'patch', x: 132, y: 418, r: 36, label: 'the cat grew a patch' },
    ],
  },
  {
    name: 'Rainy Garden',
    draw: drawRainyGarden,
    diffs: [
      { id: 'sun', x: 76, y: 80, r: 62, label: 'the sun lost its rays' },
      { id: 'rainbow', x: 430, y: 168, r: 58, label: 'a rainbow band vanished' },
      { id: 'cloud', x: 330, y: 150, r: 48, label: 'an extra cloud drifted in' },
      { id: 'bird', x: 302, y: 94, r: 38, label: 'the bird flew away' },
      { id: 'umbrella', x: 268, y: 256, r: 66, label: 'the umbrella changed colour' },
      { id: 'fence', x: 405, y: 398, r: 42, label: 'a fence plank went missing' },
      { id: 'flower', x: 118, y: 508, r: 34, label: 'a flower changed colour' },
      { id: 'duck', x: 408, y: 498, r: 36, label: 'the duck swam off' },
    ],
  },
];
