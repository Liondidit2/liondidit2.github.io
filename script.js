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
    sum.textContent = `${p.dataset.name} — $${p.dataset.price}`;
    info.textContent = m.dataset.info;
    msg.value = `Plan: ${p.dataset.name} ($${p.dataset.price})\nPayment method: ${m.dataset.name}\nI've paid — proof of payment attached.`;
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
  const make = top => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: Math.random() * 2.6 + 1, v: Math.random() * .9 + .5, s: Math.random() * 6.28, a: Math.random() * .5 + .5 });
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
