{
const $ = id => document.getElementById(id), put = (id, a, f) => { $(id).innerHTML = a.map(f).join(''); };
const tags = (s, c = '') => `<ul class="tags ${c}">${s.split(/, (?![^(]*\))/).map(t => `<li>${t}</li>`).join('')}</ul>`;
const links = l => `<div class="go">${l.map(([n, u]) => `<a href="${u}">${n} →</a>`).join('')}</div>`;
const kinds = { all: 'All', language: 'Language models', learning: 'Machine learning', maths: 'Maths and finance', data: 'Data apps' };

put('interests', DATA.interests, t => `<li>${t}</li>`);
put('skills', DATA.skills, ([t, s]) => `<div><p class="label">${t}</p>${tags(s)}</div>`);
put('health', DATA.health, h => `<li class="card"><h3>${h.t}</h3><p>${h.d}</p>${tags(h.s, 'mint')}</li>`);
const [first, ...rest] = DATA.projects;
$('feat').innerHTML = `<article class="card feat"><span class="flag">Featured</span><a href="${first.i}"><img src="${first.i}" alt="${first.ia}"></a><div><p class="kind" style="margin:0">${kinds[first.k]}</p><h3>${first.t}</h3><p>${first.d}</p>${links([['See the code', first.u]])}</div></article>`;
const show = k => {
  put('pick', Object.entries(kinds), ([i, n]) => `<button type="button" data-k="${i}" aria-pressed="${i === k}">${n}</button>`);
  put('proj', rest.filter(p => k === 'all' || p.k === k), p => `<li class="card">${p.i ? `<a href="${p.i}"><img src="${p.i}" alt="${p.ia}" loading="lazy" style="margin-bottom:12px"></a>` : ''}<p class="kind" style="margin:0">${kinds[p.k]}</p><h3>${p.t}</h3><p>${p.d}</p>${tags(p.s, 'mint')}${links([['Code', p.u], ...(p.x ? [['Live app', p.x]] : [])])}</li>`);
};
show('all');
$('pick').onclick = e => { const k = e.target.dataset.k; if (k) { show(k); $('pick').querySelector(`[data-k=${k}]`).focus(); } };

const line = r => `<div class="line"><div class="y">${r.y}</div><div class="x"><h3>${r.t}</h3><p class="w">${r.w}</p>${r.d ? `<p class="d">${r.d}</p>` : ''}</div></div>`;
put('jobs', DATA.jobs, line); put('studies', DATA.studies, line);
const frame = ([f, alt]) => `<figure class="pol ${/poster|strategy/.test(f) ? 'fit' : /challenge|training/.test(f) ? 'tall' : ''}"><a href="${f}"><img src="${f}" alt="${alt}" loading="lazy"></a></figure>`;
put('momlist', DATA.moments, m => `<article class="mom"><div class="pics">${m.i.map(frame).join('')}</div><div><p class="kind" style="margin:0">${m.k}, ${m.y}</p><h3 style="font-size:24px">${m.t}</h3><p class="accent">${m.w}</p><p class="soft">${m.d}</p>${m.u ? links([['Notes and notebooks', m.u]]) : ''}</div></article>`);
put('papers', DATA.papers, p => `<article class="res"><div class="y">${p.y}</div><div><h3>${p.t}</h3><p class="w">${p.w}</p><p class="d">${p.d}</p></div>${links(p.l)}</article>`);

// Sidebar: mobile menu and current section.
const side = $('side'), menu = $('menu'), nav = [...document.querySelectorAll('#nav a')];
const open = o => { side.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
menu.onclick = () => open(!side.classList.contains('open'));
nav.forEach(a => a.onclick = () => open(false));
const secs = nav.map(a => document.querySelector(a.hash));
const mark = () => { const i = Math.max(0, secs.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * .4)); nav.forEach((a, j) => { a.classList.toggle('on', i === j); i === j ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); };
addEventListener('scroll', mark, { passive: true }); mark();

// Typed role.
const roles = ['Data Scientist', 'Applied Mathematician', 'Researcher', 'AI Trainer'];
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let r = 0, n = roles[0].length, back = true;
  const tick = () => {
    n += back ? -1 : 1; $('role').textContent = roles[r].slice(0, n) || '​';
    let wait = back ? 45 : 85;
    if (back && n === 0) { back = false; r = (r + 1) % roles.length; } else if (!back && n === roles[r].length) { back = true; wait = 2400; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 2400);
}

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
}
