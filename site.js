{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The opening is a set of pictures on a canvas, one per scroll position.
// Upright screens get the 60 in frames/p, wide ones the 42 in frames/l.
const film = $('.film'), stage = $('.stage'), canvas = $('canvas'), pen = canvas.getContext('2d');
const says = $$('.say'), top = $('.top');
let set, count, frames, last, pos = 0, started = false;
const thrifty = navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType));

function load(i) {
  if (frames[i]) return frames[i].wait;
  const g = new Image(), mine = frames, f = mine[i] = { g };
  g.src = `frames/${set}/${String(i).padStart(2, '0')}.webp`;
  return f.wait = g.decode().then(() => { f.ok = true; if (mine === frames) paint(true); }, () => {});
}
// every 8th picture first, then the gaps, four at a time
async function loadAll() {
  if (started) return;
  started = true;
  const step = thrifty ? 3 : 1, order = [], mine = frames;
  for (const s of [8, 4, 2, 1]) for (let i = 0; i < count; i += s) if (s >= step && !order.includes(i)) order.push(i);
  if (!order.includes(count - 1)) order.splice(8, 0, count - 1);
  for (let i = 0; i < order.length && mine === frames; i += 4) await Promise.all(order.slice(i, i + 4).map(load));
}
function size() {
  const s = innerWidth >= innerHeight ? 'l' : 'p';
  if (s !== set) { set = s; count = s === 'l' ? 42 : 60; frames = []; const go = started; started = false; if (go) loadAll(); }
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = stage.clientWidth * d; canvas.height = stage.clientHeight * d; last = -1;
}
function nearest(i) {
  for (let k = 0; k < count; k++) { if (frames[i - k]?.ok) return i - k; if (frames[i + k]?.ok) return i + k; }
  return -1;
}
function paint(force) {
  const i = nearest(Math.round(pos * (count - 1)));
  if (i < 0 || (!force && i === last)) return;
  last = i;
  const g = frames[i].g, w = canvas.width, h = canvas.height, k = Math.max(w / g.width, h / g.height), W = g.width * k, H = g.height * k;
  const wide = set === 'l';
  pen.drawImage(g, (w - W) * (wide ? .62 : .5), (h - H) * (wide ? .5 : .45), W, H);
}

const when = [[-1, .055], [.085, .25], [.29, .56], [.60, .78], [.83, 2]];
const run = $('.run'), pin = $('.pin'), season = $('.season'), bot = $('.bot'), wheels = $$('.wh');
const x0 = +season.dataset.x0, x1 = +season.dataset.x1, units = season.viewBox.baseVal.width;
const gears = $('.grs'), big = $('.gb'), small = $$('.gp');
let asked = 0;
function tick() { asked ||= requestAnimationFrame(frame); }
function frame() {
  asked = 0;
  const vh = innerHeight;
  let r = film.getBoundingClientRect();
  if (r.bottom > 0) {
    const p = clamp(-r.top / (r.height - vh)), want = clamp(p / .95);
    pos += (want - pos) * .3; if (Math.abs(want - pos) < .002) pos = want;
    paint();
    says.forEach((s, i) => {
      const [a, b] = when[i], o = clamp(Math.min((p - a) / .03, (b - p) / .03));
      s.style.opacity = o; s.style.visibility = o ? 'visible' : 'hidden'; s.style.transform = `translateY(${(1 - o) * 14}px)`;
    });
    top.style.opacity = clamp((.27 - p) / .06); top.style.visibility = p > .27 ? 'hidden' : 'visible';
    if (pos !== want) tick();
  }
  r = run.getBoundingClientRect();
  if (r.top < vh && r.bottom > 0) {
    const p = clamp(-r.top / (r.height - vh)), k = season.clientHeight / 72, x = x0 + (x1 - x0 + 4) * clamp((p - .04) / .9);
    bot.setAttribute('transform', `translate(${x.toFixed(2)} 0)`);
    for (const w of wheels) w.setAttribute('transform', `rotate(${((x - x0) / 2 * 57.3 % 360).toFixed(1)})`);
    const over = Math.max(0, units * k - innerWidth);
    season.style.transform = `translateX(${-clamp(x * k - innerWidth * .42, 0, over).toFixed(1)}px)`;
  }
  r = gears.getBoundingClientRect();
  if (r.top < vh && r.bottom > 0) {
    const t = r.top * .12;
    big.setAttribute('transform', `rotate(${-t})`);
    for (const g of small) g.setAttribute('transform', `rotate(${t * 44 / 12})`);
  }
}
if (calm) {
  bot.setAttribute('transform', `translate(${x0} 0)`);
} else {
  size(); load(0);
  addEventListener('scroll', () => { loadAll(); tick(); }, { passive: true });
  addEventListener('resize', () => { size(); tick(); });
  if (!thrifty) addEventListener('load', () => setTimeout(loadAll, 1200));
  tick();
  const bars = $('.scale');
  bars.style.setProperty('--g', 0);
  const seen = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { bars.style.setProperty('--g', 1); seen.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' });
  seen.observe(bars);
}
}
