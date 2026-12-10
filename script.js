{
/* ===== 連絡先：フォームの送り先メールアドレスをここに入れてください（FormSubmit で届きます） ===== */
const CONTACT_TO = "b77e149f4f852a73fc33c6c7420860cd"; /* FormSubmit のランダム文字列（Gmail アドレスの代わり。ソースにアドレスを出さないため） */

/* ===== CONTACT の下に出すリンク：URL を入れたものだけ表示されます（空のままなら出ません） ===== */
const SNS = [
  { label: 'INSTAGRAM', url: 'https://www.instagram.com/shek_shekk/' },
  { label: 'X', url: 'https://x.com/ciffonoff' },
  { label: 'BOOTH', url: 'https://shek.booth.pm/' }
];

const VV = 'https://d1910q5d06bt1f.cloudfront.net/c!/w=1256,a=0,q=100,f=auto/uploads/work_item/opus_image/';
const WORKS = [
  /* ---------- Team Works ---------- */
  {
    section: 'team', badge: 'TEAM / MOVIE',
    title: 'THE TINKER',
    tags: ['3DCGアニメーション', '3DCGモデル', 'キャラクターデザイン', '映像'],
    text: 'チームで制作した3DCGアニメーション作品。',
    youtube: '522wUF2bgmg',
    imgs: [
      '3566229/3d6dadf2-898a-4284-9a69-1718e598e1ff.png', '3566231/2f75ec96-e910-4c64-abcc-b2567db10365.png',
      '3566234/61fc959b-e1ea-4b49-9202-2859f1a6801c.png', '3566236/3efb7afc-f780-4218-be4b-d112ad22353b.png',
      '3566238/735ef259-eacc-4f53-8d6e-e017fa34c71f.png', '3566239/835cabed-1e3a-4916-b44c-763fc819979d.png',
      '3566241/51723e02-b726-4171-96d3-04e5656b0a2d.png', '3566242/9b33fbac-0f6b-43fc-b3d5-4905d7b42c54.png',
      '3566243/ab662fe6-b974-4305-a848-126e65580379.png', '3566244/d51123ab-a677-4a23-bde9-fc6aa009d031.png',
      '3566245/d3d78cfe-7fa5-4286-9c0d-fc7dd21a1df6.png', '3566246/224a9bad-65b4-41ca-b7bc-7eb484558150.png'
    ],
    link: 'https://www.vivivit.com/works/1176520'
  },
  {
    section: 'team', badge: 'TEAM / AD',
    title: 'THE TINKER 広報（キャラクター）',
    tags: ['3DCGアニメーション', '3DCGモデル', '広告'],
    text: '「THE TINKER」の広報用に制作したキャラクターポスター全8種。Lunny、Yudy、Amber、Charoa、Chura、4ngel、Opside、Raz の各キャラクターを、それぞれのテーマカラーで表現しました。',
    imgs: [
      'images/tinker-lunny.jpg', 'images/tinker-yudy.jpg', 'images/tinker-amber.jpg', 'images/tinker-charoa.jpg',
      'images/tinker-chura.jpg', 'images/tinker-4ngel.jpg', 'images/tinker-opside.jpg', 'images/tinker-raz.jpg'
    ],
    link: 'https://www.vivivit.com/works/1146945'
  },
  {
    section: 'team', badge: 'TEAM / ANIME',
    title: 'Liberator',
    tags: ['3DCGアニメーション', '3DCGモデル', 'キャラクターデザイン'],
    text: 'Bass（ロボット）とAzel（人間）のバトルアニメーションを3人のグループで制作しました。物語の企画から3人で行い、私は背景のモデリングとポスターの制作に力を入れました。',
    imgs: [
      'images/liberator-1.jpg', 'images/liberator-2.jpg', 'images/liberator-3.jpg', 'images/liberator-4.jpg',
      'images/liberator-poster.jpg'
    ],
    link: 'https://www.vivivit.com/works/1077850'
  },

  /* ---------- Personal Works ---------- */
  {
    section: 'personal', badge: 'INTERACTIVE',
    title: 'Phantom Signal',
    tags: ['インタラクションデザイン', '3DCGアニメーション', 'VFX', 'Blender', 'TouchDesigner'],
    text: 'Blender と TouchDesigner を組み合わせたインタラクティブな映像作品。',
    youtube: 'CcpUdxYLpeQ',
    imgs: [
      'images/phantom-signal-1.jpg', 'images/phantom-signal-2.jpg', 'images/phantom-signal-3.jpg', 'images/phantom-signal-4.jpg'
    ],
    link: 'https://www.vivivit.com/works/1139946'
  },
  {
    section: 'personal', badge: '3DCG',
    title: 'Neon Vein',
    tags: ['3DCGモデル', 'Blender'],
    text: 'Blenderでネオンが光るサイバーパンクな路地裏を表現しました。光と影が映える配置にし、看板はすべてオリジナルで制作。水溜まりの反射や霧で、見ていてワクワクする作品に仕上げました。',
    imgs: [
      'images/neon-vein.jpg', 'images/neon-vein-2.jpg', 'images/neon-vein-3.jpg', 'images/neon-vein-4.jpg',
      'images/neon-vein-5.jpg', 'images/neon-vein-sign.jpg'
    ],
    link: 'https://www.vivivit.com/works/1016405'
  },
  {
    section: 'personal', badge: 'CHARACTER',
    title: 'Cyan Iris',
    tags: ['3DCGモデル', 'オリジナルキャラクター'],
    text: 'オリジナルキャラクターの3DCGモデル。きれいなトポロジーを心がけ、髪はUVを整理したうえでノードでテクスチャを制作し、色やハイライトを値で調整できるようにしました。目はテクスチャペイントで色を重ね、どの角度からも美しく見えるよう工夫しています。',
    imgs: [
      'images/cyan-iris-1.jpg', 'images/cyan-iris-2.jpg', 'images/cyan-iris-3.jpg'
    ],
    link: 'https://www.vivivit.com/works/1038137'
  },
  {
    section: 'personal', badge: '3DCG',
    title: '幻灯京',
    tags: ['グラフィック', '3DCGモデル', 'Blender', 'Photoshop'],
    text: '誰も見たことのない新しい東京。伝統的な和と近未来が融合した都市を描きました。和の要素として「花札」を選び、画像からネオン広告を自動生成する独自ノードを作って効率化。手前に2Dの雲を置き、被写界深度で視線を誘導しています。',
    imgs: [
      'images/gentoukyo.jpg', 'images/gentoukyo-hanafuda.jpg'
    ],
    link: 'https://www.vivivit.com/works/1050387'
  },
  {
    section: 'personal', badge: '3DCG',
    title: 'Awakening Robot',
    tags: ['3DCGモデル', 'デジタルアート'],
    text: 'リアル調でありながらアニメのようなテイストで、子供部屋のワクワクを表現しました。あえて小物の並びをずらして3DCG感を抜き、HDRIやボリュームの散乱で自然なライティングを目指しました。',
    imgs: ['images/awakening-robot.jpg'],
    link: 'https://www.vivivit.com/works/1026775'
  },
  {
    section: 'personal', badge: '3DCG',
    title: 'Bass',
    tags: ['3DCGモデル', 'Blender', 'Substance 3D Painter', 'Photoshop'],
    text: '好きなバンドのベースを3DCGで再現しました。弦の太さやピックアップの金属部分、背面の細部までモデリング。Blenderでモデリング、Substance 3D Painterでテクスチャ、Photoshopでレタッチを行い、メープル材の質感と塗装の艶にこだわりました。',
    imgs: [
      'images/bass-1.jpg', 'images/bass-2.jpg', 'images/bass-3.jpg', 'images/bass-4.jpg',
      'images/bass-5.jpg', 'images/bass-6.jpg', 'images/bass-7.jpg'
    ],
    link: 'https://www.vivivit.com/works/1038957'
  },
  {
    section: 'personal', badge: '3DCG',
    title: 'Nebula library',
    tags: ['グラフィック', '3DCGモデル'],
    text: 'ショッピングモールの構図を模倣して3DCG作品に落とし込みました。日常に潜む、通路が立体的に交差する魅力的な構図を写真で切り取り、新たな空間として作り上げています。',
    imgs: [
      'images/nebula-library.jpg', 'images/nebula-library-2.jpg', 'images/nebula-library-3.jpg'
    ],
    link: 'https://www.vivivit.com/works/1022572'
  },
  {
    section: 'personal', badge: '3DCG',
    title: 'VIRTUAL RESONANCE',
    tags: ['グラフィック', '3DCGモデル', '3DCGレイアウト', 'Blender'],
    text: 'Blenderで制作した3DCGグラフィック作品。',
    imgs: ['3489972/1e6e1d91-5dff-47d5-9853-3044555b3574.jpg'],
    link: 'https://www.vivivit.com/works/1132119'
  },
  {
    section: 'personal', badge: 'FAN ART',
    title: 'アヤナミ　レイ（仮称）',
    tags: ['3DCGモデル', 'キャラクター', 'Blender'],
    text: '『ヱヴァンゲリヲン新劇場版：Q』に登場するアヤナミ　レイ（仮称）のモデリングと背景を制作しました。プラグスーツのボディラインがきれいに見えるよう、トポロジーとリムライトを調整しています。',
    imgs: ['images/rei.jpg'],
    link: 'https://www.vivivit.com/works/1054016'
  },
  {
    section: 'personal', badge: 'MOVIE',
    title: 'boxel',
    tags: ['3DCGモデル', '3Dエフェクト', '空間デザイン'],
    text: '3DCGによる空間デザインの映像作品。',
    youtube: 'BOCRvg5fI18',
    link: 'https://www.vivivit.com/works/1109145'
  },
  {
    section: 'personal', badge: 'MOVIE',
    title: 'アジア競技大会PR動画',
    tags: ['グラフィック', '映像'],
    text: 'アジア競技大会のPR映像。',
    youtube: 'gR1EBN4rlx4',
    link: 'https://www.vivivit.com/works/1047031'
  },
  {
    section: 'personal', badge: 'MOVIE',
    title: '自己PR動画',
    tags: ['モーショングラフィックス', '映像'],
    text: 'モーショングラフィックスで制作した自己紹介動画と、自己PRポスター。',
    youtube: 'GbEOeHqFzaQ',
    imgs: ['images/self-pr.jpg'],
    link: 'https://www.vivivit.com/works/1087271'
  },

  /* ---------- LOGO ---------- */
  {
    section: 'other', badge: 'LOGO',
    title: 'LOGO',
    tags: ['タイポグラフィ'],
    text: 'ロゴデザイン。',
    imgs: ['3499741/de443eb3-2219-4ac2-9e72-7c272b988556.png'],
    link: 'https://www.vivivit.com/works/1138765'
  },

  /* ---------- DRAWING ---------- */
  {
    section: 'other', badge: 'DRAWING',
    title: '接合部100枚デッサン',
    tags: ['デッサン', 'プロダクトデザイン', '立体'],
    text: 'プロダクトの接合部を100枚デッサンしました。',
    imgs: [
      'images/dessin-1.jpg', 'images/dessin-2.jpg', 'images/dessin-3.jpg', 'images/dessin-4.jpg', 'images/dessin-5.jpg',
      'images/dessin-6.jpg', 'images/dessin-7.jpg', 'images/dessin-8.jpg', 'images/dessin-9.jpg'
    ],
    link: 'https://www.vivivit.com/works/1077841'
  },
  {
    section: 'other', badge: 'GRAPHIC',
    title: 'Do you know our honey?',
    tags: ['グラフィック', 'デジタルアート'],
    text: 'グラフィック作品。',
    imgs: ['3474050/395f6564-214f-44e2-8da8-10afe9c62005.png'],
    link: 'https://www.vivivit.com/works/1120712'
  }
];


const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function imgUrl(p, w) {
  if (p.startsWith('images/')) return p.replace('images/', 'img/').replace(/\.(jpg|png)$/, '.webp');
  if (/^(https?:|\.\/)/.test(p)) return p;
  const u = VV + p; return w ? u.replace('w=1256', 'w=' + w) : u;
}
function thumbOf(w) {
  if (w.imgs && w.imgs.length) return imgUrl(w.imgs[0], 720);
  if (w.youtube) return 'https://img.youtube.com/vi/' + w.youtube + '/hqdefault.jpg';
  return '';
}

/* ---- hero: random local work each visit ---- */
const pool = WORKS.map((w, i) => ({ w, i })).filter(o => o.w.section !== 'other' && o.w.imgs && o.w.imgs.some(p => p.startsWith('images/')) && o.w.title !== '自己PR動画');
/* 横長の画面には横長の作品、縦長の画面には縦長の作品を出して、切り抜きすぎないようにする */
const LAND = /neon-vein|awakening-robot|nebula-library|liberator|phantom-signal|cyan-iris|bass/, wide = matchMedia('(min-width: 901px)').matches;
const fitPool = pool.filter(o => LAND.test(o.w.imgs.find(p => p.startsWith('images/'))) === wide);
const pick = (fitPool.length ? fitPool : pool)[Math.floor(Math.random() * (fitPool.length || pool.length))];
const heroSrc = pick.w.imgs.find(p => p.startsWith('images/'));
if ($('top')) {
$('heroPhoto').src = imgUrl(heroSrc); $('heroPhoto').alt = pick.w.title;
}

/* ---- halftone dots that swell near the cursor ---- */
if ($('dots')) {
  const cv = $('dots'), hero = $('top'), ctx = cv.getContext('2d');
  let W = 0, H = 0, mx = -9999, my = -9999, sx = -9999, sy = -9999, vis = true;
  const size = () => { const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener('pointerleave', () => { mx = my = -9999; });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(hero);
  let dotC; const tint = () => { dotC = `color-mix(in srgb,${TINKER.color('--cream')} 75%,transparent)`; }; tint(); document.addEventListener('tinker', tint);
  const draw = now => {
    requestAnimationFrame(draw);
    if (!vis) return;
    const t = now / 1000; sx += (mx - sx) * .18; sy += (my - sy) * .18;
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = dotC;
    for (let y = 24; y < H; y += 24) for (let x = 24; x < W; x += 24) {
      let r = Math.max(0, 1 - Math.hypot(x - sx, y - sy) / 220) * 8;
      /* ゆらゆら波打つ網点は赤い部分だけ。写真の上はマウスの周りだけ膨らむ */
      const m = W > 900 ? Math.max(0, Math.min(1, (W * .42 - x) / (W * .12))) : Math.max(0, Math.min(1, (y - H * .55) / (H * .15)));
      if (!reduce) r += Math.max(0, Math.sin(x * .012 + y * .008 - t * 1.4)) * 1.3 * m;
      if (r > .35) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    }
  };
  requestAnimationFrame(draw);
}

/* ---- tool cards ---- */
const ITEMS = [
  { name: 'Blender', rank: 'A', suit: '♠', desc: 'メインウェポン。モデリング・ライティング・アニメーションまで。' },
  { name: 'Photoshop', rank: 'K', suit: '♦', desc: 'レタッチと仕上げに。ポスターやビジュアルの最終調整。' },
  { name: 'Substance 3D Painter', rank: 'Q', suit: '♣', desc: 'テクスチャ制作。木の質感や塗装の艶を表現。' },
  { name: 'TouchDesigner', rank: 'J', suit: '♥', desc: 'インタラクティブな映像表現に挑戦中。' },
  { name: 'Illustrator', rank: '10', suit: '♦', desc: 'ロゴやグラフィックのデザインに。' },
  { name: 'After Effects', rank: '9', suit: '♣', desc: 'モーショングラフィックスや映像の編集に。' },
  { name: 'C#', rank: '8', suit: '♠', desc: 'ゲーム制作のプログラミングに。' }
];
if ($('hand')) {
ITEMS.forEach(it => {
  const red = (it.suit === '♦' || it.suit === '♥') ? ' red' : '';
  const b = document.createElement('button'); b.type = 'button'; b.className = 'card';
  b.innerHTML = '<span class="cr tl' + red + '">' + it.rank + '<br>' + it.suit + '</span><span class="cs' + red + '">' + it.suit + '</span><span class="cn">' + esc(it.name) + '</span><span class="cr br' + red + '">' + it.rank + '<br>' + it.suit + '</span>';
  const show = () => { document.querySelectorAll('.card').forEach(c => c.classList.remove('sel')); b.classList.add('sel');
  };
  b.addEventListener('mouseenter', show); b.addEventListener('focus', show); b.addEventListener('click', show);
  $('hand').appendChild(b);
});
$('hand').insertAdjacentHTML('beforeend', '<div class="card back" aria-hidden="true"><span class="cs">?</span><span class="cn">NEXT CARD</span></div>');
}

/* ---- works rows ---- */
let dragMoved = false;
const counts = {};
WORKS.forEach((w, i) => {
  const grid = $('grid-' + w.section); if (!grid) return;
  counts[w.section] = (counts[w.section] || 0) + 1;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'work';
  b.setAttribute('aria-label', w.title + ' の詳細を開く');
  const src = thumbOf(w);
  b.innerHTML = '<span class="n">' + String(counts[w.section]).padStart(2, '0') + '</span><div class="th">' + (src ? '' : '<span class="ph">' + esc(w.title) + '</span>') +
    (src ? '<img src="' + src + '" alt="" loading="lazy" draggable="false" onerror="this.remove()">' : '') +
    (w.youtube ? '<span class="play" aria-hidden="true">▶</span>' : '') + '</div><div class="meta"><span class="badge">' + esc(w.badge || '') + '</span><span class="t">' + esc(w.title) + '</span></div>';
  b.addEventListener('click', () => { if (!dragMoved) openModal(i); });
  grid.appendChild(b);
});

const carousels = [];
document.querySelectorAll('.track').forEach(g => {
  const c = { g, pos: 0, dir: 1, hover: false, resumeAt: 0, vis: false }; carousels.push(c);
  g.addEventListener('mouseenter', () => c.hover = true);
  g.addEventListener('mouseleave', () => { c.hover = false; c.resumeAt = performance.now() + 800; });
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => g.addEventListener(ev, () => c.resumeAt = performance.now() + 4000, { passive: true }));
  g.addEventListener('focusin', () => c.hover = true); g.addEventListener('focusout', () => c.hover = false);
  new IntersectionObserver(e => c.vis = e[0].isIntersecting).observe(g);
  /* drag to scroll with the mouse */
  let down = false, sx = 0, sl = 0;
  g.addEventListener('mousedown', e => { down = true; dragMoved = false; sx = e.pageX; sl = g.scrollLeft; });
  addEventListener('mouseup', () => { down = false; setTimeout(() => dragMoved = false, 0); });
  g.addEventListener('mousemove', e => { if (!down) return; const d = e.pageX - sx; if (Math.abs(d) > 5) dragMoved = true; g.scrollLeft = sl - d; });
  const row = g.closest('.row');
  row.querySelectorAll('.arrows button').forEach(btn => btn.addEventListener('click', () => {
    c.resumeAt = performance.now() + 4000;
    g.scrollBy({ left: +btn.dataset.d * g.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
  }));
});
const arrows = () => carousels.forEach(c => c.g.closest('.row').classList.toggle('few', c.g.scrollWidth - c.g.clientWidth <= 4));
addEventListener('resize', arrows); addEventListener('load', arrows); arrows();
const flow = now => {
  requestAnimationFrame(flow);
  if (reduce || document.body.classList.contains('modal-open')) return;
  carousels.forEach(c => {
    const g = c.g;
    if (Math.abs(g.scrollLeft - c.pos) > 2) c.pos = g.scrollLeft;
    if (!c.vis || c.hover || now < c.resumeAt) return;
    const max = g.scrollWidth - g.clientWidth; if (max <= 4) return;
    c.pos += .35 * c.dir;
    if (c.pos >= max) { c.pos = max; c.dir = -1; c.resumeAt = now + 1800; }
    if (c.pos <= 0) { c.pos = 0; c.dir = 1; c.resumeAt = now + 1800; }
    g.scrollLeft = c.pos;
  });
};
requestAnimationFrame(flow);

/* ---- modal ---- */
const modal = $('modal'), mimg = $('mimg'), mthumbs = $('mthumbs'), mmedia = $('mmedia');
let lastFocus = null;
function showMedia(w, idx) {
  const old = mmedia.querySelector('.mvideo'); if (old) old.remove();
  if (idx === 'video') {
    mimg.hidden = true;
    const box = document.createElement('div'); box.className = 'mvideo';
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(w.youtube) + '?autoplay=1" title="' + esc(w.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    mmedia.insertBefore(box, mthumbs);
  } else { mimg.hidden = false; mimg.src = imgUrl(w.imgs[idx]); mimg.alt = w.title; }
  mthumbs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.idx === String(idx)));
}
function openModal(i) {
  const w = WORKS[i]; lastFocus = document.activeElement;
  $('mbadge').textContent = w.badge || ''; $('mtitle').textContent = w.title; $('mtext').textContent = w.text || '';
  $('mtags').innerHTML = (w.tags || []).map(t => '<span>' + esc(t) + '</span>').join('');
  const L = [];
  if (w.youtube) L.push('<a href="https://youtu.be/' + esc(w.youtube) + '" target="_blank" rel="noopener">▶ YouTubeで見る</a>');
  if (w.link) L.push('<a href="' + esc(w.link) + '" target="_blank" rel="noopener">' + (w.link.includes('vivivit') ? 'ViViViTで詳しく見る ↗' : '動画を見る ↗') + '</a>');
  $('mlinks').innerHTML = L.join('');
  const T = [];
  if (w.youtube) T.push('<button type="button" data-idx="video" aria-label="動画"><img src="https://img.youtube.com/vi/' + esc(w.youtube) + '/default.jpg" alt=""><span>▶</span></button>');
  (w.imgs || []).forEach((p, k) => T.push('<button type="button" data-idx="' + k + '" aria-label="画像' + (k + 1) + '"><img src="' + imgUrl(p, 200) + '" alt=""></button>'));
  mthumbs.innerHTML = T.length > 1 ? T.join('') : '';
  mthumbs.querySelectorAll('button').forEach(b => b.addEventListener('click', () => showMedia(w, b.dataset.idx === 'video' ? 'video' : +b.dataset.idx)));
  showMedia(w, (w.imgs && w.imgs.length) ? 0 : 'video');
  modal.classList.add('active'); document.body.classList.add('modal-open'); $('mclose').focus();
}
function closeModal() {
  modal.classList.remove('active'); document.body.classList.remove('modal-open');
  const v = mmedia.querySelector('.mvideo'); if (v) v.remove();
  if (lastFocus) lastFocus.focus();
}
$('mclose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });

/* ---- contact links ---- */
if ($('sns')) {
  const list = SNS.filter(s => /^https:\/\//.test(s.url));
  $('sns').innerHTML = list.map(s => '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + ' <span aria-hidden="true">↗</span></a>').join('');
  $('sns').hidden = !list.length;
}

/* ---- contact (FormSubmit) ---- */
if ($('cform')) $('cform').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, st = $('status'), d = Object.fromEntries(new FormData(f));
  /* 見えない欄（_honey）が埋まっていたらボットなので、送ったふりをして何もしない */
  if (d._honey) { st.textContent = '送信しました。ありがとうございます！'; f.reset(); return; }
  if (!d.name || !d.email || !d.message) { st.textContent = 'お名前・メールアドレス・メッセージをすべて入力してください。'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { st.textContent = 'メールアドレスの形を確認してください。'; return; }
  st.textContent = '送信中…';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + CONTACT_TO, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...d, _subject: 'HPからのおたより' }) });
    const j = await r.json().catch(() => ({}));
    /* FormSubmit は「まだ有効化されていない」ときも 200 を返すので、中身の success も見る */
    if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status);
    st.textContent = '送信しました。ありがとうございます！'; f.reset();
  } catch (err) {
    console.warn('FormSubmit:', err.message);
    /* 公開サイトから初めて送ったときは「有効化が必要」と返る（有効化メールは送られている） */
    st.textContent = /activat/i.test(err.message) ? 'まだフォームが有効化されていません。サイトの持ち主に有効化メールが届いています。' : '送信できませんでした。時間をおいてもう一度お試しください。';
  }
});

/* ---- loading (top page only, once per visit) ---- */
let seen = false; try { seen = sessionStorage.getItem('jk-loaded') === '1'; sessionStorage.setItem('jk-loaded', '1'); } catch (e) {}
if ($('loading') && seen) $('loading').remove();
if ($('loading')) {
  document.body.classList.add('loading');
  const segs = [...document.querySelectorAll('.ld-bar i')], fill = $('ldFill'), num = $('ldNum');
  let shown = 0, target = 30, loaded = false; const t0 = performance.now();
  addEventListener('load', () => { loaded = true; });
  const step = () => {
    const el = performance.now() - t0;
    target = loaded ? 100 : Math.min(90, 30 + el / 30);
    shown += (target - shown) * (reduce ? 1 : .12);
    const v = Math.round(shown); num.textContent = v;
    fill.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
    segs.forEach((s, i) => s.classList.toggle('on', v >= (i + 1) * 10));
    if (v >= 100 && el > (reduce ? 0 : 1400)) { $('loading').classList.add('done'); document.body.classList.remove('loading'); return; }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- arriving from the title page (main.html#works など): JS で作品を並べ終えてから位置を合わせ直す ---- */
if (location.hash && !$('top')) {
  const jump = () => { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ behavior: 'instant' }); };
  requestAnimationFrame(jump); addEventListener('load', jump);
}

/* ---- section flip：スクロールすると、前のセクションの色の方眼マスがパラパラめくれて次の背景色になる（文字や作品は覆わない） ---- */
if (!$('top') && !reduce) {
  const C = 48;
  const blocks = [...document.querySelectorAll('main > .sec, .foot')];
  const layers = [];
  blocks.forEach((el, n) => {
    if (n === 0) return;
    const cv = document.createElement('canvas'); cv.className = 'flip-layer'; cv.setAttribute('aria-hidden', 'true');
    el.prepend(cv);
    layers.push({ el, cv, ctx: cv.getContext('2d'), color: getComputedStyle(blocks[n - 1]).backgroundColor, cells: [], last: -1 });
  });
  const size = () => layers.forEach(L => {
    const d = Math.min(devicePixelRatio || 1, 2);
    L.w = L.el.clientWidth; L.h = Math.min(L.el.offsetHeight, innerHeight);
    L.cv.width = L.w * d; L.cv.height = L.h * d; L.cv.style.height = L.h + 'px'; L.ctx.setTransform(d, 0, 0, d, 0, 0);
    const cols = Math.ceil(L.w / C), rows = Math.ceil(L.h / C); L.cells = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) L.cells.push({ i, j, t: (j / rows) * .5 + Math.random() * .5 });
    L.last = -1;
  });
  const draw = () => layers.forEach(L => {
    const top = L.el.getBoundingClientRect().top;
    /* ページの最後まで行っても届かないセクション（フッターなど）は、一番下に着いた時点でめくり終わるようにする */
    const maxY = document.documentElement.scrollHeight - innerHeight, elY = top + scrollY;
    const startY = elY - innerHeight * .95, endY = Math.max(startY + 1, Math.min(elY - innerHeight * .2, maxY));
    const p = Math.max(0, Math.min(1, (scrollY - startY) / (endY - startY)));
    if (Math.abs(p - L.last) < .002) return; L.last = p;
    L.ctx.clearRect(0, 0, L.w, L.h); L.ctx.fillStyle = L.color;
    L.cells.forEach(c => {
      const k = 1 - Math.max(0, Math.min(1, (p - c.t * .8) / .2)); if (k <= 0) return;
      const s = C * k; L.ctx.fillRect(c.i * C + (C - s) / 2, c.j * C + (C - s) / 2, s + .5, s + .5);
    });
  });
  let queued = false;
  const tick = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; draw(); }); };
  size(); draw();
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', () => { size(); draw(); });
  addEventListener('load', () => { size(); draw(); });
}

/* ---- nav highlight + reveal ---- */
const secs = ['works', 'about', 'contact'];
addEventListener('scroll', () => {
  let on = ''; secs.forEach(s => { if ($(s) && $(s).getBoundingClientRect().top < innerHeight * .4) on = s; });
  document.querySelectorAll('.bar nav a').forEach(a => a.classList.toggle('on', a.dataset.s === on));
}, { passive: true });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---- 3D toy box ---- */
(function () {
  const canvas = $('three'), box = $('bubble');
  if (!canvas) return;
  if (typeof THREE === 'undefined') { box.classList.add('loaded'); box.querySelector('.ld').textContent = ''; return; }
  const W = () => Math.max(1, box.clientWidth), H = () => Math.max(1, box.clientHeight);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W(), H(), false);
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, W() / H(), .1, 100); camera.position.set(0, .25, 7.2); camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xf0c9c6, .5));
  const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(3, 5, 6); scene.add(key);
  /* 縁の光はキャラの配色のメイン色 */
  const rim = new THREE.DirectionalLight(0xff3a44, 2.2); rim.position.set(-5, 2, -4); scene.add(rim);
  const rimTint = () => rim.color.set(TINKER.color('--red')); rimTint(); document.addEventListener('tinker', rimTint);
  const rim2 = new THREE.DirectionalLight(0xffd0c8, 1.0); rim2.position.set(5, -1, -3); scene.add(rim2);
  const pivot = new THREE.Group(); scene.add(pivot);
  let mixer = null;
  const fit = o => { const b = new THREE.Box3().setFromObject(o), s3 = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), s = 2.85 / Math.max(s3.y, s3.x * .9, s3.z); o.scale.setScalar(s); o.position.sub(c.multiplyScalar(s)); };
  /* 素体：Blender の「レイヤーウェイト(Facing) → カラーランプ」をそのまま計算する（値は tools/bake_web.py が glb に入れる） */
  const ramp = mat => {
    let r; try { r = JSON.parse(mat.userData.tinker_ramp); } catch (e) { return; }
    const st = r.stops.slice(0, 8), S = [];
    for (let i = 0; i < 8; i++) { const p = st[Math.min(i, st.length - 1)]; S.push(new THREE.Vector4(p[0], p[1], p[2], p[3])); }
    const bl = Math.min(Math.max(r.blend, 0), 1 - 1e-5);
    // shortcut: "fresnel" mode is treated like facing; all 8 characters use facing
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { rS: { value: S }, rN: { value: st.length }, rI: { value: { EASE: 1, CONSTANT: 2 }[r.interp] || 0 },
        rP: { value: bl < .5 ? 2 * bl : .5 / (1 - bl) }, rE: { value: r.emit }, rBase: { value: r.base ? 1 : 0 } });
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform vec4 rS[8]; uniform int rN; uniform int rI; uniform float rP, rE, rBase;
vec3 rampAt(float t) { vec3 c = rS[0].yzw;
  for (int i = 1; i < 8; i++) { if (i >= rN) break; vec4 a = rS[i - 1], b = rS[i];
    if (t >= b.x) { c = b.yzw; continue; }
    if (t > a.x) { float f = (t - a.x) / max(b.x - a.x, 1e-5); if (rI == 1) f = f * f * (3. - 2. * f); if (rI == 2) f = 0.; c = mix(a.yzw, b.yzw, f); }
    break; }
  return c; }`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
vec3 rc = rampAt(1. - pow(abs(dot(normalize(vViewPosition), normal)), rP));
diffuseColor.rgb = rc * rBase; totalEmissiveRadiance = rc * rE;`);
    };
    mat.needsUpdate = true;
  };
  let model = null;
  const prep = g => { const m = g.scene; if (!m.userData.ready) { m.traverse(o => { if (o.material && o.material.userData.tinker_ramp) ramp(o.material); }); fit(m); m.userData.ready = true; } return g; };
  const onLoad = g => { const m = prep(g).scene; if (model) pivot.remove(model); model = m; pivot.add(m); mixer = null; if (g.animations && g.animations.length) { mixer = new THREE.AnimationMixer(m); g.animations.forEach(a => mixer.clipAction(a).play()); } box.classList.add('loaded'); };
  const fallback = () => { const geo = new THREE.IcosahedronGeometry(1.1, 1), g = new THREE.Group(); g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xc32f35, metalness: .3, roughness: .35 }))); g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x3f2327, wireframe: true, transparent: true, opacity: .3 }))); pivot.add(g); box.classList.add('loaded'); };
  /* 金属に映り込ませる部屋の環境。読めなくてもモデルは出る */
  const env = document.createElement('script');
  env.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/environments/RoomEnvironment.js';
  env.integrity = 'sha384-UpJYDNQ/8wDmBlzh4lZ9VMbunag9yRAOGFiBWYVaf6/FCnrwc9qlto25EZVLhpph'; env.crossOrigin = 'anonymous'; /* 外部ファイルが書き換えられていたら読まない */
  env.onload = () => { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new THREE.RoomEnvironment(), .04).texture; pm.dispose(); };
  document.head.appendChild(env);
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js';
  s.integrity = 'sha384-fljlqkjWlmSFjkESkQvm77heIZpoWmXEOzlCA7kOpGUH+95Zk0yGfQieWM2q136E'; s.crossOrigin = 'anonymous';
  s.onload = () => {
    const loader = new THREE.GLTFLoader();
    /* THE TINKER の8体。最初はランダム、◀▶で切り替え。最初の1体が読めなければ model.glb（YUDY）、次に model.txt（base64） */
    const CHARS = ['4ngel', 'amber', 'charoa', 'chura', 'lunny', 'opside', 'raz', 'yudy'];
    const nameEl = document.querySelector('.ph1 b'), numEl = $('selN'), cache = {};
    const get = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); });
    const parse = buf => new Promise((res, rej) => loader.parse(buf, '', res, rej));
    let cur = Math.max(0, CHARS.indexOf(TINKER.cur)), shown = -1, token = 0;
    const label = i => { if (nameEl) nameEl.textContent = CHARS[i].toUpperCase(); if (numEl) numEl.textContent = (i + 1) + ' / ' + CHARS.length; };
    const show = i => {
      cur = (i + CHARS.length) % CHARS.length; const my = ++token, n = CHARS[cur];
      label(cur); TINKER.set(n); box.classList.remove('loaded');
      return (cache[n] = cache[n] || get('models/' + n + '.glb').then(parse))
        .then(g => { if (my === token) { onLoad(g); shown = cur; } })
        .catch(e => { delete cache[n]; if (my === token && shown >= 0) { cur = shown; label(cur); TINKER.set(CHARS[cur]); box.classList.add('loaded'); } throw e; });
    };
    document.querySelectorAll('.sel button').forEach(b => b.addEventListener('click', () => show(cur + +b.dataset.d).catch(err => console.warn(err))));
    show(cur).then(() => null)
      .catch(() => { if (nameEl) nameEl.textContent = 'YUDY'; TINKER.set('yudy'); return get('model.glb'); })
      .catch(() => fetch('model.txt').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(b64 => { const bin = atob(b64.trim()), u = new Uint8Array(bin.length); for (let k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k); return u.buffer; }))
      .then(buf => buf && loader.parse(buf, '', onLoad, err => { console.warn(err); fallback(); }))
      .catch(err => { console.warn(err); fallback(); });
  };
  s.onerror = fallback; document.head.appendChild(s);
  let dragging = false, lastX = 0, vel = 0, rotY = -.4, auto = true, vis = false;
  const tilt = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  const down = x => { dragging = true; lastX = x; vel = 0; auto = false; box.classList.add('grab'); };
  const move = x => { if (!dragging) return; vel = (x - lastX) * .008; rotY += vel; lastX = x; };
  const up = () => { if (!dragging) return; dragging = false; box.classList.remove('grab'); };
  canvas.addEventListener('mousedown', e => down(e.clientX));
  addEventListener('mousemove', e => { move(e.clientX); target.x = (e.clientY / innerHeight - .5) * .25; target.y = (e.clientX / innerWidth - .5) * .35; });
  addEventListener('mouseup', up);
  canvas.addEventListener('touchstart', e => down(e.touches[0].clientX), { passive: true });
  canvas.addEventListener('touchmove', e => move(e.touches[0].clientX), { passive: true });
  canvas.addEventListener('touchend', up);
  canvas.addEventListener('dblclick', () => { rotY = -.4; vel = 0; auto = true; });
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(box);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop);
    const dt = clock.getDelta(), t = clock.elapsedTime; if (!vis) return;
    if (!dragging) { if (auto) rotY += reduce ? 0 : .006; else { vel *= .94; rotY += vel; if (Math.abs(vel) < .0004) auto = true; } }
    tilt.x += (target.x - tilt.x) * .05; tilt.y += (target.y - tilt.y) * .05;
    pivot.rotation.set(tilt.x, rotY + tilt.y, 0); pivot.position.y = reduce ? 0 : Math.sin(t * 1.1) * .06;
    if (mixer) mixer.update(dt);
    renderer.render(scene, camera);
  })();
  const resize = () => { renderer.setSize(W(), H(), false); camera.aspect = W() / H(); camera.updateProjectionMatrix(); };
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(box); else addEventListener('resize', resize);
})();
}
