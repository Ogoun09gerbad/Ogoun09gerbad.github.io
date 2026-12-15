{
const $ = id => document.getElementById(id), B = 268, PLUM = '#1b0a2a', HOT = '#c02a45', PALE = '#e9a99d';
const erf = x => { const a = Math.abs(x), t = 1 / (1 + .3275911 * a), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-a * a); return x < 0 ? -y : y; };
const N = x => (1 + erf(x / Math.SQRT2)) / 2;
// Seeded generator: moving a slider compares the same random numbers.
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const path = (xs, ys) => xs.map((x, i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + ys[i].toFixed(1)).join('');
const axis = (w, ticks) => `<path d="M0 ${B}H${w}" stroke="#b9aabd"/>` + ticks.map(([x, l]) => `<text x="${x}" y="${B + 20}" text-anchor="middle">${l}</text>`).join('');
const minus = x => x.toFixed(2).replace('-', '−');

// 1. Exact solution: each block is a difference of error functions.
const blocks = [[-3, -1.5, 1], [1, 2, 1.4]], mass = 2.9;
const mean = blocks.reduce((s, [a, b, h]) => s + h * (b * b - a * a) / 2, 0) / mass;
const second = blocks.reduce((s, [a, b, h]) => s + h * (b ** 3 - a ** 3) / 3, 0) / mass - mean ** 2;
const heat = () => {
  const t = .002 * Math.pow(5000, $('t').value / 100), w = $('s1').clientWidth, L = 20, r = 2 * Math.sqrt(t);
  const xs = Array.from({ length: 801 }, (_, i) => -L + i * L / 400);
  const u = xs.map(x => blocks.reduce((s, [a, b, h]) => s + h / 2 * (erf((x - a) / r) - erf((x - b) / r)), 0));
  const V = 2 * t + second, g = xs.map(x => mass / Math.sqrt(2 * Math.PI * V) * Math.exp(-((x - mean) ** 2) / 2 / V));
  const S = 10, top = Math.max(...u, ...g), X = xs.map(x => (x + S) / 2 / S * w), Y = a => a.map(z => B - z / top * (B - 64));
  $('s1').innerHTML = `<path d="${path(X, Y(u))}Z" fill="${PALE}"/><path d="${path(X, Y(u))}" fill="none" stroke="${HOT}" stroke-width="3"/><path d="${path(X, Y(g))}" fill="none" stroke="${PLUM}" stroke-width="2" stroke-dasharray="6 5"/>` + axis(w, [-5, 0, 5].map(x => [(x + S) / 2 / S * w, String(x).replace('-', '−')])) + `<text x="18" y="24" style="fill:${HOT}">Solution</text><text x="18" y="44">Gaussian (dashed)</text>`;
  const gap = u.reduce((s, z, i) => s + Math.abs(z - g[i]), 0) * L / 800 / mass;
  $('c1').innerHTML = `u0 = blocks([(-3, -1.5, 1.0), (1, 2, 1.4)])\nu = solve_heat(u0, t=<b>${Number(t.toPrecision(2))}</b>)\ndistance(u, gaussian(like=u))`;
  $('o1').textContent = `${(gap * 100).toFixed(1)}% of the heat would have to move to match the Gaussian with the same total, centre and spread. The vertical scale follows the peak.`;
};

// 2. Short a one-year at-the-money call, hedged in the stock, zero interest rate.
const hedge = () => {
  const n = +$('n').value, c = $('cost').value / 10000, S0 = 100, sig = .2, M = 3000, r = rng(7), dt = 1 / n;
  const d1 = (S, T) => (Math.log(S / S0) + sig * sig * T / 2) / sig / Math.sqrt(T), prem = S0 * (2 * N(sig / 2) - 1), out = [];
  for (let m = 0; m < M; m++) {
    let S = S0, pos = 0, cash = prem;
    for (let i = 0; i < n; i++) {
      const d = N(d1(S, 1 - i * dt)), tr = d - pos; cash -= tr * S + c * Math.abs(tr) * S; pos = d;
      S *= Math.exp(-sig * sig * dt / 2 + sig * Math.sqrt(dt) * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()));
    }
    out.push(cash + pos * S - c * pos * S - Math.max(S - S0, 0));
  }
  const mu = out.reduce((a, b) => a + b) / M, sd = Math.sqrt(out.reduce((a, b) => a + (b - mu) ** 2, 0) / M);
  const w = $('s2').clientWidth, lo = -20, hi = 10, K = 60, bins = Array(K).fill(0);
  out.forEach(p => bins[Math.max(0, Math.min(K - 1, Math.floor((p - lo) / (hi - lo) * K)))]++);
  const top = Math.max(...bins), X = p => (p - lo) / (hi - lo) * w;
  $('s2').innerHTML = bins.map((b, i) => `<rect x="${i * w / K}" y="${B - b / top * (B - 48)}" width="${w / K - 1}" height="${b / top * (B - 48)}" fill="${HOT}"/>`).join('') + axis(w, [-15, -10, -5, 0, 5].map(p => [X(p), String(p).replace('-', '−')])) + `<path d="M${X(0)} 30V${B}" stroke="${PLUM}" stroke-dasharray="5 5"/><text x="${X(0)}" y="20" text-anchor="middle">Break-even</text>`;
  $('c2').innerHTML = `pnl = delta_hedge(S0=100, K=100, sigma=0.2, T=1,\n                  dates=<b>${n}</b>, cost=<b>${c.toFixed(4)}</b>, paths=3000)\npnl.mean(), pnl.std()`;
  $('o2').textContent = `Average result: ${minus(mu)}. Risk (standard deviation): ${sd.toFixed(2)}. The option was sold for ${prem.toFixed(2)}, and each trade costs ${(c * 100).toFixed(2)}% of its value. Results beyond the scale are counted in the end bars.`;
};

// 3. SIR, 200 people, 2 infected, recovery rate 1. Gillespie against the ODE.
let seed = 1;
const sir = () => {
  const R0 = $('r0').value / 10, P = 200, T = 20, r = rng(seed * 9973), w = $('s3').clientWidth, runs = []; let died = 0;
  for (let k = 0; k < 20; k++) {
    let S = P - 2, I = 2, t = 0; const ts = [0], is = [2];
    while (I) {
      const a = R0 * S * I / P; t -= Math.log(1 - r()) / (a + I);
      if (t > T) break;
      if (r() * (a + I) < a) { S--; I++; } else I--;
      ts.push(t); is.push(I);
    }
    if (P - S < 20) died++;
    ts.push(T); is.push(I); runs.push([ts, is]);
  }
  let S = P - 2, I = 2; const ot = [], oi = [];
  for (let k = 0; k <= 2000; k++) { if (k % 10 === 0) { ot.push(k * T / 2000); oi.push(I); } const a = R0 * S * I / P; S -= a * T / 2000; I += (a - I) * T / 2000; }
  const top = Math.max(20, ...oi, ...runs.flatMap(q => q[1])), X = a => a.map(t => t / T * w), Y = a => a.map(i => B - i / top * (B - 56));
  $('s3').innerHTML = runs.map(q => `<path d="${path(X(q[0]), Y(q[1]))}" fill="none" stroke="${PALE}" stroke-width="1.5"/>`).join('') + `<path d="${path(X(ot), Y(oi))}" fill="none" stroke="${PLUM}" stroke-width="3"/>` + axis(w, [5, 10, 15].map(t => [t / T * w, 't = ' + t])) + `<text x="${w - 18}" y="24" text-anchor="end">Differential equation (dark)</text><text x="${w - 18}" y="44" text-anchor="end" style="fill:${HOT}">20 random epidemics</text>`;
  $('c3').innerHTML = `runs = [gillespie_sir(R0=<b>${R0.toFixed(1)}</b>, people=200, infected=2)\n        for _ in range(20)]\node = solve_sir(R0=<b>${R0.toFixed(1)}</b>, people=200, infected=2)`;
  $('o3').textContent = `${died} of the 20 random epidemics reached fewer than 20 people by t = 20. The curves show how many people are infected at each time.`;
};

$('t').oninput = heat; $('n').oninput = $('cost').oninput = hedge; $('r0').oninput = sir; $('roll').onclick = () => { seed++; sir(); };
let last = 0;
const ro = new ResizeObserver(() => { const w = $('s1').clientWidth; if (w !== last) { last = w; heat(); hedge(); sir(); } }); ro.observe($('s1'));

const item = (t, d, u) => `<li><strong>${u ? `<a href="${u}">${t}</a>` : t}</strong><br>${d}</li>`;
const proj = p => item(p.t, p.d, p.u), pap = p => item(p.t, `${p.w}, ${p.y.toLowerCase()}`, p.l[0] && p.l[0][1]);
const cmds = {
  projects: () => DATA.projects.map(proj), papers: () => DATA.papers.map(pap),
  experience: () => DATA.jobs.map(j => item(j.t, `${j.w}, ${j.y}`)), skills: () => DATA.skills.map(s => item(...s)),
  contact: () => [item('ogounchigeraud@gmail.com', 'Email', 'mailto:ogounchigeraud@gmail.com'), item('LinkedIn', 'gerogounchi2000', 'https://www.linkedin.com/in/gerogounchi2000'), item('GitHub', 'Ogoun09gerbad', 'https://github.com/Ogoun09gerbad')]
};
const ask = () => {
  const q = $('q').value.trim().toLowerCase(), has = o => [o.t, o.d, o.s, o.w].join(' ').toLowerCase().includes(q);
  const r = !q ? [] : Object.hasOwn(cmds, q) ? cmds[q]() : [...DATA.projects.filter(has).map(proj), ...DATA.papers.filter(has).map(pap)];
  $('log').innerHTML = r.length ? `<ul>${r.join('')}</ul>` : 'Nothing found. Try projects, papers, experience, skills or contact.';
};
$('ask').onsubmit = e => { e.preventDefault(); ask(); }; ask();
}
