{
// The things that move on the other pages. Each part only runs on the page that has it.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Season: the robot drives along the line. The line and the robot are separate
// drawings, so moving the robot never redraws the line.
const run = $('.run'), pin = $('.pin'), season = $('.season'), bot = $('.bot'), wheels = $$('.wh');
const x0 = season && +season.dataset.x0, x1 = season && +season.dataset.x1, units = 343;
const gears = $('.grs'), big = $('.gb'), small = $$('.gp');
let asked = 0, pinH, wideW, seasonH;
function measure() { pinH = pin ? pin.clientHeight : 0; wideW = document.documentElement.clientWidth; seasonH = season ? season.clientHeight : 0; }
function tick() { asked ||= requestAnimationFrame(frame); }
function frame() {
  asked = 0;
  const r = run?.getBoundingClientRect(), c = gears?.getBoundingClientRect(), h = innerHeight;
  if (r && r.top < h && r.bottom > 0) {
    // pinH, not innerHeight: a phone's address bar changes innerHeight halfway through a scroll
    const p = clamp(-r.top / (r.height - pinH)), k = seasonH / 72, x = x0 + (x1 - x0 + 4) * clamp((p - .04) / .9);
    const over = Math.max(0, units * k - wideW);
    season.style.transform = `translate3d(${-clamp(x * k - wideW * .42, 0, over).toFixed(1)}px,0,0)`;
    bot.style.transform = `translate3d(${((x - 18) * k).toFixed(1)}px,0,0)`;
    for (const w of wheels) w.setAttribute('transform', `rotate(${((x - x0) / 2 * 57.3 % 360).toFixed(1)})`);
  }
  if (c && c.top < h && c.bottom > 0) {
    const t = c.top * .12;
    big.style.transform = `rotate(${(-t).toFixed(2)}deg)`;
    for (const g of small) g.style.transform = `rotate(${(t * 44 / 12).toFixed(2)}deg)`;
  }
}
if (!calm) {
  if (run || gears) {
    measure(); tick();
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', () => { measure(); tick(); });
    addEventListener('load', () => { measure(); tick(); });
  }
  // Sponsor levels: the bars draw themselves once, when you get to them.
  const bars = $('.scale');
  if (bars) {
    bars.classList.add('shut');
    const seen = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { bars.classList.remove('shut'); seen.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' });
    seen.observe(bars);
  }
}
}
