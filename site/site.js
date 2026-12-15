{
const $ = id => document.getElementById(id);
const links = l => `<div class="go">${l.map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</div>`;
const row = r => `<div class="row"><div class="y">${r.y}</div><div><h3>${r.t}</h3><p class="w">${r.w}</p>${r.d ? `<p class="d">${r.d}</p>` : ''}</div>${r.l ? links(r.l) : ''}</div>`;
$('nums').innerHTML = DATA.results.map(([n, t, d]) => `<div><b>${n}</b><h3>${t}</h3><p>${d}</p></div>`).join('');
$('healthlist').innerHTML = DATA.health.map(h => `<div><h3>${h.t}</h3><p>${h.d}</p><p class="s">${h.s}</p></div>`).join('');
$('papers').innerHTML = DATA.papers.map(row).join('');
$('jobs').innerHTML = DATA.jobs.map(row).join('');
$('studies').innerHTML = DATA.studies.map(row).join('');
$('skills').innerHTML = DATA.skills.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('');

const kinds = { all: 'All', language: 'Language models', learning: 'Machine learning and vision', maths: 'Maths, finance and optimization', data: 'Data apps' };
const show = k => {
  $('pick').innerHTML = Object.entries(kinds).map(([i, n]) => `<button type="button" data-k="${i}" aria-pressed="${i === k}">${n}</button>`).join('');
  $('proj').innerHTML = DATA.projects.filter(p => k === 'all' || p.k === k).map(p => `<li><h3>${p.t}</h3><p>${p.d}</p><p class="s">${p.s}</p>${links([['Code', p.u], ...(p.x ? [['Live app', p.x]] : [])])}</li>`).join('');
};
show('all');
$('pick').onclick = e => { const k = e.target.dataset.k; if (k) { show(k); $('pick').querySelector(`[data-k=${k}]`).focus(); } };

$('form').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, b = f.querySelector('button'), s = $('status');
  b.disabled = true; s.textContent = 'Sending…';
  try {
    const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    f.reset(); s.textContent = 'Message sent. Thank you!';
  } catch { s.textContent = 'The message was not sent. Please try again, or use the email address.'; }
  b.disabled = false;
};

// Hero: u_t = Δu on a grid, explicit scheme, insulated edges. Initial condition: the name.
const cv = $('heat'), hero = cv.parentElement, name = $('name'), cell = 5;
const ctx = cv.getContext('2d', { willReadFrequently: true }), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stops = [[27, 10, 42], [84, 18, 78], [160, 32, 76], [204, 52, 62], [226, 80, 44]];
const lut = Array.from({ length: 256 }, (_, i) => {
  const x = i / 255 * 4, j = Math.min(3, x | 0);
  return stops[j].map((a, c) => a + (stops[j + 1][c] - a) * (x - j));
});
let W, H, u, v, img, raf = 0, left = 0, seen = true;
const step = () => {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, c = u[i];
    v[i] = c + .22 * (u[x ? i - 1 : i] + u[x < W - 1 ? i + 1 : i] + u[y ? i - W : i] + u[y < H - 1 ? i + W : i] - 4 * c);
  }
  [u, v] = [v, u];
};
const paint = () => {
  const d = img.data;
  for (let i = 0, j = 0; i < u.length; i++, j += 4) { const c = lut[Math.min(255, u[i] * 255) | 0]; d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = 255; }
  ctx.putImageData(img, 0, 0);
};
const loop = () => { raf = 0; if (!seen || left <= 0) return; step(); step(); left--; paint(); raf = requestAnimationFrame(loop); };
const run = n => { left = Math.max(left, n); if (u && !raf && !calm) raf = requestAnimationFrame(loop); };
const start = () => {
  const r = hero.getBoundingClientRect(), n = name.getBoundingClientRect(), cs = getComputedStyle(name);
  W = cv.width = Math.ceil(r.width / cell); H = cv.height = Math.ceil(r.height / cell);
  ctx.save(); ctx.scale(W / r.width, H / r.height); ctx.fillStyle = '#fff';
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; ctx.letterSpacing = cs.letterSpacing; ctx.textBaseline = 'middle';
  ['Géraud', 'Ogounchi'].forEach((t, i) => ctx.fillText(t, n.left - r.left, n.top - r.top + n.height / 2 * (i + .5)));
  ctx.restore();
  const px = ctx.getImageData(0, 0, W, H).data;
  u = new Float32Array(W * H); v = new Float32Array(W * H);
  for (let i = 0; i < u.length; i++) u[i] = px[i * 4 + 3] / 255 * 1.5;
  img = ctx.createImageData(W, H);
  for (let i = 0; i < (calm ? 85 : 25); i++) step();
  paint(); run(1500);
};
hero.addEventListener('pointermove', e => {
  if (calm || !u) return;
  const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W | 0, y = (e.clientY - r.top) / r.height * H | 0;
  for (let b = -3; b < 4; b++) for (let a = -3; a < 4; a++) {
    const p = x + a, q = y + b;
    if (p >= 0 && p < W && q >= 0 && q < H) u[q * W + p] = Math.max(u[q * W + p], Math.min(.62, u[q * W + p] + .25));
  }
  run(500);
});
$('again').onclick = start;
const vis = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) run(1); }); vis.observe(hero);
let last = 0;
const size = new ResizeObserver(() => { if (hero.clientWidth !== last) { last = hero.clientWidth; start(); } });
document.fonts.ready.then(() => size.observe(hero));
}
