// ====== EDIT THESE ======
const CONFIG = { discord: "https://discord.gg/P4acFmENDA" };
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
    sum.textContent = `${p.dataset.name} — $${(+p.dataset.price).toFixed(2)}`;
    info.textContent = m.dataset.info;
    msg.value = `Plan: ${p.dataset.name} ($${(+p.dataset.price).toFixed(2)})\nPayment method: ${m.dataset.name}\nI've paid — proof of payment attached.`;
  };
  document.querySelectorAll('input[name=plan],input[name=pay]').forEach(i => i.addEventListener('change', upd));
  upd();
  const cp = document.getElementById('copy');
  cp.onclick = async () => {
    try { await navigator.clipboard.writeText(msg.value); } catch { msg.select(); document.execCommand('copy'); }
    cp.textContent = 'Copied'; setTimeout(() => cp.textContent = 'Copy message', 1800);
  };
}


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
})();


// ===== Christmas: hanging ornaments (scroll away with the header) =====
(() => {
  const n = Math.min(9, Math.floor(innerWidth / 160)), cols = ['#e5252f', '#ffc857', '#fff1e6', '#ff3b4a'];
  for (let k = 0; k < n; k++) {
    if (Math.abs((k + .5) * innerWidth / n - innerWidth / 2) < 150) continue;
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

// ===== Christmas: hanging string lights (swags, drops, side strands) =====
(() => {
  const cols = ['#ff3b4a', '#fff1d6', '#ffc857'];
  const swag = document.createElement('div'); swag.className = 'swag';
  const drops = document.createElement('div'); drops.className = 'drops';
  swag.setAttribute('aria-hidden', 'true'); drops.setAttribute('aria-hidden', 'true');
  document.body.append(swag, drops);
  const build = () => {
    const w = innerWidth, seg = w / Math.max(2, Math.round(w / 190));
    let svg = `<svg width="${w}" height="34" viewBox="0 0 ${w} 34">`, dots = '', k = 0;
    for (let x0 = 0; x0 < w - 1; x0 += seg) {
      const x1 = x0 + seg, xm = x0 + seg / 2;
      svg += `<path d="M${x0} 0Q${xm} 40 ${x1} 0" fill="none" stroke="#4a1218" stroke-width="2"/>`;
      for (let b = 1; b <= 6; b++) {
        const t = b / 7, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1, y = 80 * t * (1 - t) + 5, c = cols[k % 3];
        dots += `<g class="b" style="--n:${k++}"><circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity=".28"/><circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/></g>`;
      }
    }
    swag.innerHTML = svg + dots + '</svg>';
    drops.innerHTML = ''; let j = 0;
    for (let x = 22; x < w - 10; x += 38 + Math.random() * 18) {
      if (Math.abs(x - w / 2) < 140) continue;
      const t = (x % seg) / seg, d = document.createElement('div'); d.className = 'drop';
      d.style.cssText = `left:${x}px;top:${80 * t * (1 - t) + 6}px;--len:${8 + Math.random() * 20}px;--c:${cols[j++ % 3]};--d:${-Math.random() * 2}s;animation-duration:${2 + Math.random() * 2}s;animation-delay:${-Math.random() * 3}s`;
      d.innerHTML = '<i></i><b></b>'; drops.appendChild(d);
    }
  };
  build(); let tm; addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(build, 150); });
  if (innerWidth >= 1240) ['left', 'right'].forEach(side => {
    const s = document.createElement('div'); s.className = 'side ' + side; s.setAttribute('aria-hidden', 'true');
    for (let k = 0; k < 9; k++) { const i = document.createElement('i'); i.style.cssText = `--n:${k};--c:${cols[(k + (side === 'left' ? 0 : 1)) % 3]}`; s.appendChild(i); }
    document.body.appendChild(s);
  });
})();
