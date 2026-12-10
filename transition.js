/* ===== キャラごとの配色 =====
   [メイン, 暗い色, 明るい色]。YUDY は style.css の元の色そのまま。
   トップは開くたびにランダム（◀▶で変更）、main.html は最後に選んだキャラの色 */
window.TINKER = (() => {
  const T = { '4ngel': ['#6e6a74', '#2a282e', '#f2f0f3'], amber: ['#ea9a1f', '#3e2a14', '#f8efe2'], charoa: ['#7a2fd0', '#261a3a', '#f0eaf7'],
    chura: ['#d2307e', '#3e1a2c', '#f8e9f0'], lunny: ['#6cbd2b', '#1e2e14', '#eef4e5'], opside: ['#1e6e4a', '#13261d', '#e7f2ec'],
    raz: ['#2e4ed0', '#1b2140', '#e8ebf8'], yudy: null };
  const names = Object.keys(T), st = document.documentElement.style;
  const set = n => {
    if (!(n in T)) n = 'yudy';
    const c = T[n], v = c && { '--red': c[0], '--maroon': c[1], '--cream': c[2], '--red-d': `color-mix(in srgb,${c[0]} 86%,#000)`,
      '--ink': `color-mix(in srgb,${c[1]} 80%,#000)`, '--cream2': `color-mix(in srgb,${c[2]} 92%,${c[1]})`, '--mute': `color-mix(in srgb,${c[1]} 75%,${c[2]})` };
    ['--red', '--maroon', '--cream', '--red-d', '--ink', '--cream2', '--mute'].forEach(k => v ? st.setProperty(k, v[k]) : st.removeProperty(k));
    try { localStorage.setItem('tinker', n); } catch (e) {}
    tk.cur = n; document.dispatchEvent(new CustomEvent('tinker', { detail: n }));
  };
  const color = k => getComputedStyle(document.documentElement).getPropertyValue(k).trim();
  const tk = { names, set, color, cur: 'yudy' };
  let saved = null; try { saved = localStorage.getItem('tinker'); } catch (e) {}
  set(/main.html$/.test(location.pathname) ? saved : names[Math.floor(Math.random() * names.length)]);
  return tk;
})();

/* ===== ページ遷移の演出（A: 斜めワイプ / B: 網点 / C: 方眼マス） ===== */
window.PageFx = (() => {
  const RED = 'var(--red)', MAROON = 'var(--maroon)', CREAM = 'var(--cream)';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `
#pfx{position:fixed;inset:0;z-index:200;pointer-events:none;overflow:hidden}
#pfx.on{pointer-events:auto}
#pfx canvas{position:absolute;inset:0;width:100%;height:100%}
#pfx .slab{position:absolute;left:-25%;width:150%;height:56%;transform:skewY(-8deg);transition:transform .42s cubic-bezier(.7,0,.2,1)}
#pfx .s1{top:-6%;background:${RED};transform:skewY(-8deg) translateX(-105%)}
#pfx .s2{bottom:-6%;background:${MAROON};transform:skewY(-8deg) translateX(105%);transition-delay:.05s}
#pfx.cover .s1,#pfx.cover .s2{transform:skewY(-8deg) translateX(0)}
#pfx.leave .s1{transform:skewY(-8deg) translateX(105%)}
#pfx.leave .s2{transform:skewY(-8deg) translateX(-105%)}
#pfx .lbl{position:absolute;inset:0;display:grid;place-items:center;font-family:"Anton",Impact,sans-serif;font-size:clamp(64px,16vw,220px);color:${CREAM};
  text-shadow:6px 6px 0 ${MAROON};transform:skewX(-12deg) scale(1.6);opacity:0;transition:transform .3s cubic-bezier(.2,1.6,.4,1),opacity .15s;letter-spacing:.01em}
#pfx.cover .lbl{transform:skewX(-12deg) scale(1);opacity:1;transition-delay:.28s}
#pfx.leave .lbl{transform:skewX(-12deg) translateX(30vw);opacity:0;transition-delay:0s}`;
  let root, cv, ctx;
  const setup = () => {
    if (root) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    root = document.createElement('div'); root.id = 'pfx'; root.setAttribute('aria-hidden', 'true');
    (document.body || document.documentElement).appendChild(root);
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const frames = (dur, draw) => new Promise(res => {
    const t0 = performance.now(); let done = false;
    const end = () => { if (done) return; done = true; draw(1); res(); };
    const f = now => { if (done) return; const p = Math.min(1, (now - t0) / dur); if (p >= 1) return end(); draw(p); requestAnimationFrame(f); };
    requestAnimationFrame(f);
    setTimeout(end, dur + 150); /* タブが裏にあって描画が止まっていても、必ず最後まで進める */
  });
  const canvas = () => {
    root.innerHTML = ''; cv = document.createElement('canvas'); root.appendChild(cv);
    const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d;
    ctx = cv.getContext('2d'); ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* --- A: 斜めワイプ --- */
  const wipeOut = async label => {
    root.innerHTML = '<div class="slab s1"></div><div class="slab s2"></div><div class="lbl"></div>';
    root.querySelector('.lbl').textContent = label || '';
    root.getBoundingClientRect(); root.className = 'on cover';
    await wait(780);
  };
  const wipeIn = async label => {
    root.innerHTML = '<div class="slab s1"></div><div class="slab s2"></div><div class="lbl"></div>';
    root.querySelector('.lbl').textContent = label || '';
    root.style.transition = 'none'; root.className = 'on cover';
    root.querySelectorAll('*').forEach(el => el.style.transition = 'none');
    root.getBoundingClientRect();
    root.querySelectorAll('*').forEach(el => el.style.transition = '');
    await wait(120); root.className = 'leave';
    await wait(560); root.innerHTML = ''; root.className = '';
  };

  /* --- B: 網点 --- */
  const G = 26;
  const dotsDraw = (p, ox, oy) => {
    const W = innerWidth, H = innerHeight, far = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + 40;
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = TINKER.color('--red');
    const front = p * (far + 260);
    for (let y = 0; y <= H + G; y += G) for (let x = (y / G) % 2 ? G / 2 : 0; x <= W + G; x += G) {
      const k = Math.max(0, Math.min(1, (front - Math.hypot(x - ox, y - oy)) / 260));
      if (k <= 0) continue;
      const r = k * G * .78;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    }
  };
  const dotsOut = async (label, x, y) => { canvas(); root.className = 'on'; await frames(650, p => dotsDraw(ease(p), x, y)); };
  const dotsIn = async () => {
    canvas(); root.className = 'on'; const W = innerWidth, H = innerHeight; dotsDraw(1, W / 2, H / 2);
    await frames(650, p => dotsDraw(1 - ease(p), W / 2, H / 2));
    root.innerHTML = ''; root.className = '';
  };

  /* --- C: 方眼マス --- */
  const C = 48; let order = null;
  const gridPrep = () => {
    const cols = Math.ceil(innerWidth / C), rows = Math.ceil(innerHeight / C);
    order = []; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) order.push({ i, j, t: (i / cols) * .55 + Math.random() * .45 });
  };
  const gridDraw = (p, flip) => {
    const W = innerWidth, H = innerHeight, red = TINKER.color('--red'), maroon = TINKER.color('--maroon'); ctx.clearRect(0, 0, W, H);
    order.forEach(c => {
      const local = Math.max(0, Math.min(1, (p - c.t * .75) / .25)), k = flip ? 1 - local : local;
      if (k <= 0) return;
      const s = C * k, x = c.i * C + (C - s) / 2, y = c.j * C + (C - s) / 2;
      ctx.fillStyle = (c.i + c.j) % 7 === 0 ? maroon : red; ctx.fillRect(x, y, s + .5, s + .5);
    });
  };
  const gridOut = async () => { canvas(); gridPrep(); root.className = 'on'; await frames(700, p => gridDraw(p, false)); };
  const gridIn = async () => {
    canvas(); gridPrep(); root.className = 'on'; gridDraw(0, true);
    await frames(700, p => gridDraw(p, true)); root.innerHTML = ''; root.className = '';
  };

  const OUT = { wipe: wipeOut, dots: dotsOut, grid: gridOut }, IN = { wipe: wipeIn, dots: dotsIn, grid: gridIn };
  const api = {
    out(type, label, x = innerWidth / 2, y = innerHeight / 2) { setup(); return reduce ? Promise.resolve() : OUT[type](label, x, y); },
    in(type, label) { setup(); return reduce ? Promise.resolve() : IN[type](label); }
  };

  /* ---- 行き先ごとの割り当て：WORKS=斜めワイプ / ABOUT=網点 / CONTACT=方眼マス / トップへ戻る=斜めワイプ ---- */
  const pick = url => {
    if (/(^|\/)(index\.html)?$/.test(url.pathname)) return { type: 'wipe', label: 'TITLE' };
    const h = url.hash.slice(1);
    if (h === 'about') return { type: 'dots', label: 'ABOUT' };
    if (h === 'contact') return { type: 'grid', label: 'CONTACT' };
    return { type: 'wipe', label: 'WORKS' };
  };
  const KEY = 'jk-fx';
  let pending = null;
  try { pending = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
  if (pending && !reduce) {
    /* 着いたページが一瞬見えないよう、最初の描画から赤で覆っておく */
    const st = document.createElement('style');
    st.textContent = 'html.pfx-pending::after{content:"";position:fixed;inset:0;z-index:199;background:' + RED + '}';
    document.head.appendChild(st); document.documentElement.classList.add('pfx-pending');
  }
  let busy = false;
  document.addEventListener('click', async e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || busy || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !/\.html$|\/$/.test(url.pathname)) return;
    const fx = pick(url);
    if (fx.label === 'TITLE' && pick(location).label === 'TITLE') return;
    e.preventDefault(); busy = true;
    await api.out(fx.type, fx.label, e.clientX || innerWidth / 2, e.clientY || innerHeight / 2);
    try { sessionStorage.setItem(KEY, JSON.stringify(fx)); } catch (err) {}
    location.href = url.href;
  });
  const arrive = async () => {
    if (!pending || reduce) return;
    setup();
    /* 作品が並んで位置合わせが終わるまで少し待つ（最大0.6秒） */
    await new Promise(r => { if (document.readyState === 'complete') return r(); addEventListener('load', r, { once: true }); setTimeout(r, 600); });
    const run = api.in(pending.type, pending.label);
    document.documentElement.classList.remove('pfx-pending'); /* 演出の覆いが出たので仮の赤を外す */
    await run;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrive); else arrive();
  /* ブラウザの「戻る」でページが復元されたときは覆いを外す */
  addEventListener('pageshow', e => { if (e.persisted && root) { root.innerHTML = ''; root.className = ''; busy = false; document.documentElement.classList.remove('pfx-pending'); } });
  return api;
})();
