{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The opening is a set of pictures on a canvas. Upright screens get frames/tall,
// wide ones frames/wide. Files stay in memory compressed. Only the ones near where
// you are get unpacked, on another thread, so scrolling never waits for a picture.
const film = $('.film'), stage = $('.stage'), canvas = $('canvas'), pen = canvas.getContext('2d', { alpha: false });
const says = $$('.say'), top = $('.top');
// Pictures are evenly spaced along the scroll, except twice as close while the camera
// tilts: [first, start of the tilt, end of it, last], in steps.
const sets = { tall: [5, 14, 40, 118], wide: [6, 15, 42, 123] }, KEY = 12, AHEAD = 12, BEHIND = 5;
const spot = ([a, b, c, z], t) => { const k = clamp(t * z, a, z); return k - a + clamp(k - b, 0, c - b); };
const net = navigator.connection, thrifty = !!net && (net.saveData || /2g|3g/.test(net.effectiveType));
let set, count, files, ready, busy, pos = 0, way = 1, rate = 0, shown = '', started = false, gen = 0, gone = false;

const crew = [];
try {
  const url = URL.createObjectURL(new Blob(['onmessage=async e=>{const[n,b]=e.data;try{const m=await createImageBitmap(b);postMessage([n,m],[m])}catch(x){postMessage([n])}}']));
  for (let i = 0; i < 2; i++) {
    const w = new Worker(url);
    w.jobs = new Map();
    w.onmessage = e => { const [n, m] = e.data, go = w.jobs.get(n); w.jobs.delete(n); go(m); };
    w.onerror = () => { crew.length = 0; for (const go of w.jobs.values()) go(); w.jobs.clear(); };
    crew.push(w);
  }
} catch (e) { crew.length = 0; }
let job = 0;
async function unpack(blob) {
  const w = crew[job % crew.length], n = job++;
  const m = w && await new Promise(go => { w.jobs.set(n, go); w.postMessage([n, blob]); });
  return m || createImageBitmap(blob);
}

const name = i => `frames/${set}/${String(i).padStart(3, '0')}.webp`;
async function fetchOne(i) {
  const g = gen, f = files;
  f[i] = 1;
  try {
    if (location.protocol === 'file:') throw 0;
    const r = await fetch(name(i));
    if (!r.ok) throw 0;
    f[i] = await r.blob();
  } catch (e) { f[i] = name(i); }   // opened from a folder: let an <img> load it
  if (g === gen) stock(gone);
}
// every 12th picture first, then the gaps, four at a time
async function loadAll() {
  if (started) return;
  started = true;
  const g = gen, order = [];
  for (const s of thrifty ? [KEY, 4] : [KEY, 6, 3, 1]) for (let i = 0; i < count; i += s) if (!order.includes(i)) order.push(i);
  if (!order.includes(count - 1)) order.splice(4, 0, count - 1);
  const one = async () => { while (order.length && g === gen) { const i = order.shift(); if (!files[i]) await fetchOne(i); } };
  for (let i = 0; i < 4; i++) one();
}
const key = i => i % KEY === 0 || i === count - 1;
// unpack what's needed next, let go of what isn't
function stock(away) {
  const at = Math.round(pos);
  for (const [i, m] of ready) {
    const d = (i - at) * way;
    if (!key(i) && (away || d > AHEAD + 3 || d < -BEHIND - 3)) { m.close?.(); ready.delete(i); }
  }
  // on a fast flick, skip some rather than fall behind
  const next = [], skip = clamp(Math.ceil(rate / 75), 1, 6);
  if (!away) for (let d = 0; d <= AHEAD; d++) { next.push(at + d * way); if (d && d <= BEHIND) next.push(at - d * way); }
  for (let i = 0; i < count; i += KEY) next.push(i);
  next.push(count - 1);
  for (const i of next) {
    if (busy.size >= 4) break;
    if (i < 0 || i >= count || (i % skip && !key(i)) || ready.has(i) || busy.has(i) || !files[i] || files[i] === 1) continue;
    busy.add(i);
    const g = gen, src = files[i];
    (typeof src === 'string' ? (async () => { const m = new Image(); m.src = src; await m.decode(); return m; })() : unpack(src)).then(m => {
      if (g !== gen) return m.close?.();
      busy.delete(i); ready.set(i, m); tick(); stock(gone);
    }, () => { if (g === gen) { busy.delete(i); files[i] = 0; } });
  }
}
function pick() {
  const s = innerWidth >= innerHeight ? 'wide' : 'tall';
  if (s === set) return;
  const share = set ? pos / (count - 1) : 0, go = started;
  if (ready) for (const m of ready.values()) m.close?.();
  gen++; set = s; count = spot(sets[s], 1) + 1; files = []; ready = new Map(); busy = new Set(); started = false; shown = '';
  pos = share * (count - 1);
  fetchOne(0);
  if (go) loadAll();
}
function put(m, a) {
  if (canvas.width !== m.width) { canvas.width = m.width; canvas.height = m.height; }
  pen.globalAlpha = a; pen.drawImage(m, 0, 0); canvas.style.visibility = 'visible';
}
function paint() {
  let a = Math.min(Math.floor(pos), count - 1), t = pos - a;
  t = clamp((t - .25) / .5); t = rate > 60 ? Math.round(t) : Math.round(t * t * (3 - 2 * t) * 16) / 16;
  if (t === 1) { a++; t = 0; }
  if (!ready.has(a) || (t && !ready.has(a + 1))) {
    let best = -1;
    for (const i of ready.keys()) if (best < 0 || Math.abs(i - pos) < Math.abs(best - pos)) best = i;
    if (best < 0) return;
    a = best; t = 0;
  }
  const now = a + ' ' + t;
  if (now === shown) return;
  shown = now;
  put(ready.get(a), 1);
  if (t) put(ready.get(a + 1), t);
}

const when = [[-1, .055], [.085, .25], [.29, .56], [.60, .78], [.83, 2]], old = [];
function fade(el, n, o, y) {
  o = Math.round(o * 100) / 100;
  if (old[n] === o) return;
  old[n] = o;
  el.style.opacity = o; el.style.visibility = o ? 'visible' : 'hidden';
  if (y) el.style.transform = `translate3d(0,${((1 - o) * 14).toFixed(1)}px,0)`;
}
let asked = 0, before = 0, moved = -1e4, stageH;
function measure() { stageH = stage.clientHeight; }
function tick() { asked ||= requestAnimationFrame(frame); }
function frame(now) {
  asked = 0;
  const dt = Math.min(now - before, 50); before = now;
  const f = film.getBoundingClientRect();
  if (f.bottom > 0) {
    // stageH, not innerHeight: a phone's address bar changes innerHeight halfway through a scroll
    const p = clamp(-f.top / (f.height - stageH)), idle = now - moved > 100;
    // when you stop, it settles on one whole picture
    let want = spot(sets[set], clamp(p / .95));
    if (idle) want = Math.round(want);
    if (Math.abs(want - pos) > .5) way = want > pos ? 1 : -1;
    const was = Math.round(pos), from = pos;
    pos += (want - pos) * (1 - Math.exp(-dt / 40)); if (Math.abs(want - pos) < .02) pos = want;
    if (dt) rate += (Math.abs(pos - from) / dt * 1000 - rate) * .25;
    paint();
    if (gone || pos !== from || idle) { gone = false; stock(); }
    says.forEach((s, i) => { const [a, b] = when[i]; fade(s, i, clamp(Math.min((p - a) / .03, (b - p) / .03)), 1); });
    fade(top, 9, clamp((.27 - p) / .06));
    if (!idle || pos !== want) tick(); else rate = 0;
  } else if (!gone) { gone = true; stock(true); }
}
if (!calm) {
  measure(); pick();
  addEventListener('scroll', () => { moved = performance.now(); loadAll(); tick(); }, { passive: true });
  addEventListener('resize', () => { measure(); pick(); tick(); });
  if (document.readyState === 'complete') loadAll(); else addEventListener('load', () => { measure(); if (!thrifty) loadAll(); });
  tick();
}
}
