// ====== EDIT THESE ======
// Spin wheel odds: higher number = more likely. They don't need to add up to 100.
const CONFIG = { discord: "https://discord.gg/P4acFmENDA", odds: { day: 25, week: 10, off15: 30, respin: 35 } };
// ========================
document.querySelectorAll('[data-link="discord"]').forEach(a => { a.href = CONFIG.discord; a.target = "_blank"; a.rel = "noopener"; });
document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

const stack = document.querySelector('.stack'), rp = document.querySelector('.replay');
if (stack && rp) rp.onclick = () => { stack.classList.remove('run'); void stack.offsetWidth; stack.classList.add('run'); };

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const sum = document.getElementById('sum');
if (sum) {
  const msg = document.getElementById('msg'), info = document.getElementById('payinfo');
  const upd = () => {
    const p = document.querySelector('input[name=plan]:checked'), m = document.querySelector('input[name=pay]:checked');
    if (!p || !m) return;
    const pr = getPrize(), off = pr && pr.id === 'off15', base = +p.dataset.price, price = off ? Math.round(base * 85) / 100 : base;
    sum.textContent = off ? `${p.dataset.name} — $${price.toFixed(2)} (15% off $${base.toFixed(2)})` : `${p.dataset.name} — $${base.toFixed(2)}`;
    info.textContent = m.dataset.info;
    msg.value = `Plan: ${p.dataset.name} ($${price.toFixed(2)}${off ? ', 15% spin-wheel discount' : ''})\nPayment method: ${m.dataset.name}\n` + (pr && !off ? `Spin-wheel prize: ${pr.label}\n` : '') + `I've paid — proof of payment attached.`;
  };
  document.querySelectorAll('input[name=plan],input[name=pay]').forEach(i => i.addEventListener('change', upd));
  upd();
  const cp = document.getElementById('copy');
  cp.onclick = async () => {
    try { await navigator.clipboard.writeText(msg.value); } catch { msg.select(); document.execCommand('copy'); }
    cp.textContent = 'Copied'; setTimeout(() => cp.textContent = 'Copy message', 1800);
  };
}

// ===== Christmas: twinkling lights =====
(() => {
  const l = document.createElement('div'); l.className = 'lights'; l.setAttribute('aria-hidden', 'true');
  const n = Math.max(10, Math.floor(innerWidth / 48));
  for (let i = 0; i < n; i++) { const d = document.createElement('i'); d.style.setProperty('--n', i); l.appendChild(d); }
  document.body.appendChild(l);
})();

// ===== Christmas: falling snow (top to bottom) =====
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
  document.body.appendChild(c);
  const g = c.getContext('2d'); let w, h, flakes = [];
  const make = top => { const big = Math.random() < .14; return { x: Math.random() * w, y: top ? -10 : Math.random() * h, r: big ? Math.random() * 3 + 4 : Math.random() * 2.4 + 1, v: big ? Math.random() * .8 + 1.5 : Math.random() * .9 + .4, s: Math.random() * 6.28, a: big ? .3 : Math.random() * .5 + .5 }; };
  const size = () => {
    const d = devicePixelRatio || 1; w = innerWidth; h = innerHeight;
    c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.min(140, Math.floor(w / 9));
    while (flakes.length < n) flakes.push(make()); flakes.length = n;
  };
  addEventListener('resize', size); size();
  const tick = () => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.v; f.s += .01; f.x += Math.sin(f.s) * .4;
      if (f.y > h + 5) Object.assign(f, make(true));
      g.globalAlpha = f.a; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.29); g.fill();
    }
    requestAnimationFrame(tick);
  };
  tick();
})();

// ===== Prize storage (one prize per browser) =====
function getPrize() { try { return JSON.parse(localStorage.getItem('zynex_prize')); } catch { return null; } }
function setPrize(p) { try { localStorage.setItem('zynex_prize', JSON.stringify(p)); } catch {} }

// ===== Christmas trees =====
const gift = (s, c, d) => `<svg class="gift" style="animation-delay:${d}s" width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="16" width="32" height="22" rx="2" fill="${c}"/><rect x="3" y="12" width="34" height="7" rx="2" fill="${c}" stroke="#0007"/><rect x="18" y="12" width="4" height="26" fill="#fff1d6"/><path d="M20 12C12 1 5 8 14 12M20 12C28 1 35 8 26 12" fill="none" stroke="#fff1d6" stroke-width="3" stroke-linecap="round"/></svg>`;
const tree = s => {
  const cols = ['#ff3b4a', '#fff', '#ffc857'];
  const bulbs = [[50,36],[40,62],[60,66],[28,96],[50,90],[72,98],[40,108],[62,110]].map(([x, y], i) => `<circle class="b" style="--n:${i}" cx="${x}" cy="${y}" r="3.2" fill="${cols[i % 3]}"/>`).join('');
  return `<svg class="tree" width="${s}" height="${Math.round(s * 1.3)}" viewBox="0 0 100 130" aria-hidden="true"><rect x="44" y="114" width="12" height="12" fill="#7a0f18"/><g fill="#14080a" stroke="#c1121f" stroke-width="2" stroke-linejoin="round"><path d="M50 52L92 116H8Z"/><path d="M50 30L80 84H20Z"/><path d="M50 10L68 48H32Z"/></g><polygon class="b" style="--n:9" fill="#ffc857" points="50,0 53,7 61,7 55,12 57,19 50,15 43,19 45,12 39,7 47,7"/>${bulbs}</svg>`;
};
(() => {
  const f = document.createElement('div'); f.className = 'forest'; f.setAttribute('aria-hidden', 'true');
  f.innerHTML = [70, 100, 64, 120, 80, 110, 66, 96].map((s, i) => tree(s) + (i % 2 ? '' : gift(30 + (i * 5) % 12, ['#c1121f', '#ffc857', '#fff1e6'][i % 3], i * .45))).join('');
  const ft = document.querySelector('footer'); if (ft) ft.before(f);
  const m = document.querySelector('.minis'); if (m) m.innerHTML = [56, 84, 64].map(tree).join('');
})();

// ===== Prize banner on the purchase page =====
(() => {
  const bar = document.getElementById('prizebar'), p = getPrize();
  if (!bar || !p) return;
  bar.hidden = false;
  bar.textContent = p.id === 'off15' ? 'Spin-wheel prize: 15% off is applied to your order below.' : `You won a ${p.label} on the spin wheel. Open a ticket in Discord to claim it.`;
})();

// ===== Spin wheel =====
(() => {
  const wheel = document.getElementById('wheel'); if (!wheel) return;
  const PRIZES = {
    day:    { label: '1 Day Key',  lines: ['1 Day', 'Key'],  fill: '#c1121f', ink: '#fff' },
    week:   { label: '1 Week Key', lines: ['1 Week', 'Key'], fill: '#f2b705', ink: '#1a0a0c' },
    off15:  { label: '15% Off',    lines: ['15%', 'Off'],    fill: '#1a0a0c', ink: '#fff' },
    respin: { label: 'Respin',     lines: ['Respin'],        fill: '#fff1e6', ink: '#1a0a0c' }
  };
  const SEG = ['day', 'respin', 'off15', 'week', 'day', 'respin', 'off15', 'week'];
  const N = SEG.length, A = 360 / N, C = 160, R = 138;
  const pt = (a, r) => { const t = a * Math.PI / 180; return [C + r * Math.sin(t), C - r * Math.cos(t)]; };
  let svg = '<svg viewBox="0 0 320 320" role="img" aria-label="Prize wheel"><circle cx="160" cy="160" r="150" fill="#7a0f18"/>';
  SEG.forEach((id, i) => {
    const p = PRIZES[id], [x0, y0] = pt(i * A, R), [x1, y1] = pt((i + 1) * A, R);
    svg += `<path d="M${C} ${C}L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${p.fill}" stroke="#ffffff44"/>`;
    svg += `<text transform="rotate(${i * A + A / 2} ${C} ${C})" fill="${p.ink}" font-family="Manrope,sans-serif" font-weight="800" font-size="15" text-anchor="middle">` +
      p.lines.map((l, k) => `<tspan x="${C}" y="${(p.lines.length > 1 ? 52 : 62) + k * 17}">${l}</tspan>`).join('') + '</text>';
  });
  const cols = ['#ff3b4a', '#fff', '#ffc857'];
  for (let k = 0; k < 16; k++) { const [x, y] = pt(k * 22.5, 148); svg += `<circle class="b" style="--n:${k}" cx="${x}" cy="${y}" r="4.5" fill="${cols[k % 3]}"/>`; }
  svg += `<circle cx="160" cy="160" r="26" fill="#0a0405" stroke="#ffc857" stroke-width="3"/><text x="160" y="169" text-anchor="middle" font-size="24" font-weight="800" fill="#ffc857" font-family="Unbounded,sans-serif">Z</text></svg>`;
  wheel.innerHTML = svg;

  const btn = document.getElementById('spinBtn'), out = document.getElementById('result');
  if (location.search.includes('reset')) { try { localStorage.removeItem('zynex_prize'); } catch {} }
  const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0, busy = false;

  const show = p => {
    const off = p.id === 'off15';
    out.innerHTML = `<div class="won"><b>${p.label}</b><p>${off ? 'Your 15% discount is applied automatically on the purchase page.' : 'Open a ticket in Discord and paste this message to claim it.'}</p>` +
      (off ? '' : `<textarea readonly aria-label="Claim message">I won a ${p.label} on the Zynex Christmas spin wheel!</textarea>`) +
      `<a class="btn" ${off ? 'href="purchase.html"' : `href="${CONFIG.discord}" target="_blank" rel="noopener"`}>${off ? 'Go to purchase' : 'Open a ticket in Discord'}</a></div>`;
  };
  const burst = () => {
    const box = document.querySelector('.spinner'), colors = ['#e5252f', '#fff', '#ffc857'];
    for (let k = 0; k < 40; k++) {
      const e = document.createElement('i'); e.className = 'cf';
      e.style.cssText = `--dx:${(Math.random() - .5) * 380}px;--dy:${-100 - Math.random() * 220}px;--r:${Math.random() * 720}deg;background:${colors[k % 3]};animation-delay:${Math.random() * .15}s`;
      box.appendChild(e); setTimeout(() => e.remove(), 1900);
    }
  };
  const pick = () => {
    const o = CONFIG.odds; let r = Math.random() * Object.values(o).reduce((a, b) => a + b, 0);
    for (const k in o) { if ((r -= o[k]) < 0) return k; }
    return 'respin';
  };
  const finish = id => {
    busy = false; burst();
    if (id === 'respin') { out.innerHTML = '<div class="won"><b>Respin!</b><p>Lucky you. Spin again.</p></div>'; btn.disabled = false; btn.textContent = 'Spin again'; return; }
    const p = { id, label: PRIZES[id].label }; setPrize(p); btn.textContent = 'Prize won'; show(p);
  };
  btn.onclick = () => {
    if (busy) return; busy = true; btn.disabled = true; out.innerHTML = '';
    const id = pick(), idx = SEG.map((s, i) => s === id ? i : -1).filter(i => i >= 0), i = idx[Math.floor(Math.random() * idx.length)];
    const jitter = (Math.random() - .5) * (A - 12);
    cur = Math.ceil(cur / 360) * 360 + 360 * 5 - (i * A + A / 2) + jitter;
    wheel.style.transform = `rotate(${cur}deg)`;
    setTimeout(() => finish(id), quick ? 100 : 5200);
  };
  const won = getPrize();
  if (won) { btn.disabled = true; btn.textContent = 'Already spun'; show(won); }
})();

// ===== Christmas: hanging ornaments (scroll away with the header) =====
(() => {
  const n = Math.min(9, Math.floor(innerWidth / 160)), cols = ['#e5252f', '#ffc857', '#fff1e6', '#ff3b4a'];
  for (let k = 0; k < n; k++) {
    const o = document.createElement('div'); o.className = 'orn'; o.setAttribute('aria-hidden', 'true');
    o.style.cssText = `left:${(k + .5) * innerWidth / n + (Math.random() - .5) * 40}px;--len:${14 + Math.random() * 10}px;--c:${cols[k % 4]};animation-delay:${-Math.random() * 3.6}s;animation-duration:${3 + Math.random() * 2}s`;
    o.innerHTML = '<i></i><b></b>'; document.body.appendChild(o);
  }
})();

// ===== Christmas: Santa's sleigh flies past, candy-cane scroll bar, countdown =====
(() => {
  const s = document.createElement('div'); s.className = 'sleigh'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<span>🛷🦌🦌</span>'; document.body.appendChild(s);
  const b = document.createElement('div'); b.className = 'candy'; b.setAttribute('aria-hidden', 'true'); document.body.appendChild(b);
  const u = () => { const m = document.documentElement.scrollHeight - innerHeight; b.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener('scroll', u, { passive: true }); u();
  const x = document.getElementById('xmas');
  if (x) {
    const t = new Date(), d = Math.ceil((new Date(t.getFullYear(), 11, 25) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
    if (d > 0) x.textContent = `❄ ${d} day${d > 1 ? 's' : ''} until Christmas`; else if (d === 0) x.textContent = '🎄 Merry Christmas!'; else x.hidden = true;
  }
})();

// ===== Christmas: sparkle trail, click flurry, 3D tilt =====
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#ff3b4a', '#fff', '#ffc857'];
  const fx = (x, y, ch, n, spread, size) => {
    for (let k = 0; k < n; k++) {
      const e = document.createElement('span'); e.className = 'sp'; e.textContent = ch;
      e.style.cssText = `left:${x}px;top:${y}px;--c:${cols[k % 3]};--s:${size + Math.random() * 8}px;--dx:${(Math.random() - .5) * spread}px;--dy:${(Math.random() - .3) * spread}px`;
      document.body.appendChild(e); setTimeout(() => e.remove(), 950);
    }
  };
  let last = 0;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.timeStamp - last < 45) return; last = e.timeStamp; fx(e.clientX, e.clientY, '✦', 1, 40, 10); });
  addEventListener('pointerdown', e => fx(e.clientX, e.clientY, '❄', 12, 220, 12));
  document.querySelectorAll('.stage,.spinner,.order').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return; const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
      el.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 10 + 'deg');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
  });
})();
