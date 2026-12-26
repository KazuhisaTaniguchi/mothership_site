// メニューの開閉（スマホ）
(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!button || !nav) return;
  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    nav.classList.toggle('is-open', open);
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setOpen(false); });
})();

// ヘッダー：スクロールしたら背景を付ける
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// HERO：自作のアニメ（イメージ）と、本物の動画への切り替え
// ・ふだんは .demo のアニメを繰り返す（約 22 秒で 1 周）。画面の状態は時刻 t だけで決まる（render）
// ・media/hero-demo.mp4 が読めたら、アニメの代わりに動画を再生する
// ・「視差効果を減らす」の設定では動かさず、Mac の画面が映った場面で止めておく（ボタンで再生できる）
// ・画面の外に出たら止める
(() => {
  const player = document.querySelector('[data-hero-player]');
  if (!player) return;
  const demo = player.querySelector('.demo');
  const video = player.querySelector('video');
  const toggle = player.querySelector('.video-toggle');
  const label = player.querySelector('.d-label');
  const typed = demo.querySelector('.m-text');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LENGTH = 22000;
  const SCENES = [[0, 'つなぐ'], [3000, 'Macの画面が、手元に'], [7000, 'キーボードで操作'], [11000, '声で入力'], [16000, '向きを変えても、ぴったり']];
  const TEXT = 'あしたの打ち合わせは、15時からに変更でお願いします。';
  const between = (t, a, b) => t >= a && t < b;

  const render = (t) => {
    let scene = 0;
    SCENES.forEach(([start], i) => { if (t >= start) scene = i; });
    demo.dataset.scene = player.dataset.scene = String(scene + 1);
    label.textContent = SCENES[scene][1];
    demo.classList.toggle('is-tap', between(t, 900, 1700));
    demo.classList.toggle('is-connecting', between(t, 1700, 3000));
    demo.classList.toggle('is-finger', between(t, 4000, 6100));
    demo.classList.toggle('is-scrolled', between(t, 4500, 7000));
    demo.classList.toggle('is-cmd', between(t, 8100, 8900) || between(t, 9700, 10300));
    demo.classList.toggle('is-sheet', between(t, 8700, 10100));
    demo.classList.toggle('is-mic', between(t, 11600, 14900));
    // 向きを変える：枠が回る → Mac の画面がその形に作り直される（横向き → 縦向きに戻す）
    player.classList.toggle('is-rot', between(t, 16500, 19800));
    demo.classList.toggle('is-land', between(t, 17500, 20800));
    demo.classList.toggle('is-reflow', between(t, 17250, 17500) || between(t, 20550, 20800));
    const n = Math.max(0, Math.min(TEXT.length, Math.floor((t - 12300) / 90)));
    const text = t >= 11000 ? TEXT.slice(0, n) : '';
    if (typed.textContent !== text) typed.textContent = text;
  };

  let mode = 'demo';          // 'demo' か 'video'
  let userPaused = reduce;
  let visible = true;
  let elapsed = reduce ? 3800 : 0;
  let last = null;
  let raf = 0;

  const frame = (now) => {
    if (last !== null) elapsed += now - last;
    last = now;
    if (elapsed >= LENGTH) {            // 1 周したら、動きを付けずに最初へ戻す
      elapsed %= LENGTH;
      demo.classList.add('is-snap');
      render(elapsed);
      void demo.offsetWidth;
      demo.classList.remove('is-snap');
    } else {
      render(elapsed);
    }
    raf = requestAnimationFrame(frame);
  };
  const demoRunning = () => raf !== 0;
  const startDemo = () => { if (!raf) { last = null; raf = requestAnimationFrame(frame); } demo.classList.remove('is-paused'); };
  const stopDemo = () => { cancelAnimationFrame(raf); raf = 0; demo.classList.add('is-paused'); };

  const isPlaying = () => (mode === 'video' ? !video.paused : demoRunning());
  const renderToggle = () => {
    const what = mode === 'video' ? '動画' : 'アニメーション';
    toggle.setAttribute('aria-label', isPlaying() ? `${what}を一時停止` : `${what}を再生`);
    toggle.classList.toggle('is-paused', !isPlaying());
  };
  const apply = () => {
    const shouldPlay = !userPaused && visible;
    if (mode === 'video') {
      stopDemo();
      if (shouldPlay) video.play().catch(() => {}).finally(renderToggle); else video.pause();
    } else if (shouldPlay) startDemo(); else stopDemo();
    renderToggle();
  };

  toggle.addEventListener('click', () => { userPaused = isPlaying(); apply(); });
  video.addEventListener('loadeddata', () => { mode = 'video'; player.classList.add('has-video'); apply(); });
  video.addEventListener('play', renderToggle);
  video.addEventListener('pause', renderToggle);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; apply(); }, { threshold: 0.2 }).observe(player);
  }
  document.addEventListener('visibilitychange', () => { last = null; });

  demo.classList.add('is-snap');
  render(elapsed);
  void demo.offsetWidth;
  demo.classList.remove('is-snap');
  apply();

  // 確認用：場面を時刻で指定して止める（例：__heroDemo.seek(8800)、または URL に ?demo=8800）
  const at = Number(new URLSearchParams(location.search).get('demo'));
  if (at > 0) { userPaused = true; elapsed = at; demo.classList.add('is-snap'); apply(); render(at); }
  window.__heroDemo = { seek: (t) => { userPaused = true; elapsed = t; apply(); render(t); }, time: () => elapsed, length: LENGTH };
})();

// HERO のアニメ（Fold7、2026-11-21）：一時停止のボタン。押すと .hx に is-paused を付け外しする（アニメは CSS だけで動く）
document.querySelectorAll('[data-hx-pause]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const hx = btn.closest('.hx');
    const paused = hx.classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'アニメーションを再生' : 'アニメーションを一時停止');
  });
});

// 図の動き（2026-11-21）：画面の外にある図は止める。動く図が見えている間だけ、左下に「図の動きを止める」ボタンを出す
// ・動く図のある節（HERO 以外）に data-motion、画面の外にある間は data-offscreen を付ける（止めるのは CSS：designSystem/components.css）
// ・ボタンで止めると html に motion-paused を付け、localStorage に覚える（次に開いたときも止まったまま）
// ・「視差効果を減らす」の設定では、図はもともと止まっているので、ボタンは出さない（CSS で隠す）
(() => {
  if (!('IntersectionObserver' in window)) return;
  const en = document.documentElement.lang.startsWith('en');
  const KEY = 'mothership-motion-paused';
  const label = (paused) => (paused ? (en ? 'Play animations' : '図を動かす') : (en ? 'Pause animations' : '図の動きを止める'));
  const sections = [...document.querySelectorAll('main section, main aside')].filter((s) => !s.closest('.hero') && (!s.getAnimations || s.getAnimations({ subtree: true }).length > 0));
  if (!sections.length) return;
  let paused = false;
  try { paused = localStorage.getItem(KEY) === '1'; } catch (e) { /* 保存できない環境では覚えない */ }
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'motion-toggle';
  btn.innerHTML = '<span class="motion-toggle-icon" aria-hidden="true"></span><span class="motion-toggle-text"></span>';
  const render = () => { document.documentElement.classList.toggle('motion-paused', paused); btn.querySelector('.motion-toggle-text').textContent = label(paused); };
  btn.addEventListener('click', () => { paused = !paused; try { localStorage.setItem(KEY, paused ? '1' : '0'); } catch (e) { /* 何もしない */ } render(); });
  render();
  document.body.appendChild(btn);
  const visible = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { e.target.toggleAttribute('data-offscreen', !e.isIntersecting); if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
    btn.classList.toggle('is-shown', visible.size > 0);
  }, { rootMargin: '0px 0px -15% 0px' });
  sections.forEach((s) => { s.setAttribute('data-motion', ''); io.observe(s); });
})();

// セットアップ動画（2026-11-27）：figure[data-setup-video] のプレーヤー。本番は frontend/src/components/SetupVideo.tsx（同じ動き）
// ・動画のテロップは下の端にある。ブラウザーの再生バーはそこに重なるので、操作は動画の下に自前で出す（JavaScript が動かないときは controls のまま）
// ・data-chapters="秒:名前|秒:名前…" のボタンで、そのステップへ飛ぶ（秒は tools/setup-video/stage.html の場面の頭）
// ・モックは 1280×720 だけ。本番は、広い画面で 1920×1080 も使う
document.querySelectorAll('figure[data-setup-video]').forEach((fig) => {
  const player = fig.querySelector('.sv-player'), frame = fig.querySelector('.sv-frame'), video = fig.querySelector('video');
  if (!player || !frame || !video) return;
  const { title, length } = fig.dataset;
  const duration = parseFloat(fig.dataset.duration);
  const chapters = fig.dataset.chapters.split('|').map((c) => { const i = c.indexOf(':'); return { t: parseFloat(c.slice(0, i)), label: c.slice(i + 1) }; });
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const spoken = (s) => (s >= 60 ? `${Math.floor(s / 60)}分${Math.floor(s % 60)}秒` : `${Math.floor(s)}秒`);
  const el = (tag, cls, attrs = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const FULL = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V3h4M17 7V3h-4M3 13v4h4M17 13v4h-4"/></svg>';
  const UNFULL = FULL.replace(/d="[^"]+"/, 'd="M7 3v4H3M13 3v4h4M7 17v-4H3M13 17v-4h4"');

  video.controls = false;
  player.setAttribute('data-ready', '');

  const start = el('button', 'sv-start', { type: 'button', 'aria-label': `動画を再生：${title}（${length}）` });
  start.innerHTML = `<span class="sv-start-pill"><span class="sv-ico-play" aria-hidden="true"></span>動画を見る<small>${length}</small></span>`;
  frame.appendChild(start);

  const bar = el('div', 'sv-bar');
  const playBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': '再生' });
  const playIco = el('span', 'sv-ico-play', { 'aria-hidden': 'true' });
  playBtn.appendChild(playIco);
  const range = el('input', 'sv-seek', { type: 'range', min: '0', max: String(duration), step: '0.1', value: '0', 'aria-label': '再生位置' });
  const timeText = el('span', 'sv-time', { 'aria-hidden': 'true' });
  const fullBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': '全画面で見る' });
  fullBtn.innerHTML = FULL;
  bar.append(playBtn, range, timeText, fullBtn);

  const list = el('ol', 'sv-chapters', { 'aria-label': '見たいところから再生' });
  const chips = chapters.map((c) => {
    const li = el('li'), b = el('button', '', { type: 'button' });
    b.textContent = c.label;
    b.addEventListener('click', () => seek(c.t, true));
    li.appendChild(b); list.appendChild(li);
    return b;
  });
  player.append(bar, list);

  const show = (t) => {
    const x = Math.min(t, duration);
    range.value = String(x);
    range.style.setProperty('--sv-pos', `${(x / duration) * 100}%`);
    range.setAttribute('aria-valuetext', `${spoken(x)}／${spoken(Math.round(duration))}`);
    timeText.textContent = `${clock(x)} / ${clock(Math.round(duration))}`;
    const cur = chapters.reduce((found, c, i) => (x >= c.t - 0.05 ? i : found), -1);
    chips.forEach((b, i) => { if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  };
  const toggle = () => { if (video.paused) video.play().catch(() => {}); else video.pause(); };
  // まだ読み込んでいない動画は、長さが分かってから位置を合わせる
  function seek(t, play) {
    const set = () => { video.currentTime = t; };
    if (video.readyState >= 1) set(); else video.addEventListener('loadedmetadata', set, { once: true });
    show(t);
    if (play) video.play().catch(() => {}); else if (video.readyState < 1) video.load();
  }
  const setPlaying = (on) => { playIco.className = on ? 'sv-ico-pause' : 'sv-ico-play'; playBtn.setAttribute('aria-label', on ? '一時停止' : '再生'); };

  start.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  playBtn.addEventListener('click', toggle);
  range.addEventListener('input', () => seek(parseFloat(range.value), false));
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach((o) => { if (o !== video) o.pause(); });   // ほかの動画は止める
    start.remove();
    setPlaying(true);
  });
  video.addEventListener('pause', () => setPlaying(false));
  video.addEventListener('ended', () => setPlaying(false));
  video.addEventListener('timeupdate', () => show(video.currentTime));
  fullBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (player.requestFullscreen) player.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();   // iPhone：動画だけを全画面にできる（操作は iOS のもの）
  });
  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === player;
    fullBtn.innerHTML = on ? UNFULL : FULL;
    fullBtn.setAttribute('aria-label', on ? '全画面をやめる' : '全画面で見る');
  });
  show(0);
});

// ---- promo-video:start ----
// トップの紹介動画（2026-12-27）：figure[data-promo-video] のプレーヤー。PC は横長、スマホ（縦向き）は縦長の動画を出す
// 日本語の本番は frontend/src/components/PromoVideo.tsx（同じ動き）。英語の本番は、ここから「promo-video:end」までを frontend/scripts/sync-en.py が public/en/en.js に写す
// このまとまりは、日本語と英語のモック（design/script.js・design_en/script.js）で同じ中身にする。文は <html lang> で選ぶ
// ・動画のファイルは、再生を押した時点の画面で選ぶ。押すまで読み込まない。押したあとに向きが変わっても替えない（data-shape で枠の形も固定する）
// ・ページの中の [data-promo-play] を押すと、ここへ移動して再生が始まる。見終わったら全画面を閉じる
// ・initPromoVideo は、英語の本番で別のページから戻ってきたとき（en.js は読み直されない）にも、src/components/EnPromoInit.tsx が呼ぶ
window.initPromoVideo = () => document.querySelectorAll('figure[data-promo-video]').forEach((fig) => {
  const player = fig.querySelector('.sv-player'), frame = fig.querySelector('.sv-frame'), video = fig.querySelector('video'), poster = fig.querySelector('.promo-poster');
  if (!player || !frame || !video || !poster || player.hasAttribute('data-ready')) return;
  const T = document.documentElement.lang === 'en' ? {
    title: { h: 'Promo video (English, landscape)', v: 'Promo video (English, portrait)' },
    start: 'Play video: a tour of MOTHERSHIP (60 seconds, with sound)', watch: 'Watch the video', length: '60 sec · With sound', loading: 'Loading…', again: 'Play again', failed: 'Couldn’t load the video',
    play: 'Play', pause: 'Pause', position: 'Playback position', mute: 'Mute', full: 'Full screen', unfull: 'Exit full screen', of: ' of ',
    spoken: (s) => (s >= 60 ? `${Math.floor(s / 60)} min ${Math.floor(s % 60)} sec` : `${Math.floor(s)} sec`),
  } : {
    title: { h: '紹介動画（日本語・横）', v: '紹介動画（日本語・縦）' },
    start: '動画を再生：MOTHERSHIPの紹介動画（60秒・音が出ます）', watch: '動画を見る', length: '60秒・音が出ます', loading: '読み込んでいます…', again: 'もう一度再生', failed: '読み込めませんでした',
    play: '再生', pause: '一時停止', position: '再生位置', mute: '音を消す', full: '全画面で見る', unfull: '全画面をやめる', of: '／',
    spoken: (s) => (s >= 60 ? `${Math.floor(s / 60)}分${Math.floor(s % 60)}秒` : `${Math.floor(s)}秒`),
  };
  const PORTRAIT = '(max-width: 640px) and (orientation: portrait)', DURATION = 60;   // 条件は styles.css の .promo と同じ
  const file = { v: video.querySelector('source[media]').getAttribute('src'), h: video.querySelector('source:not([media])').getAttribute('src') };
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const el = (tag, cls, attrs = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const svg = (d) => `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d.map((x) => `<path d="${x}"/>`).join('')}</svg>`;
  const SPEAKER = 'M3 8v4h3l4 3.5v-11L6 8z', SOUND = svg([SPEAKER, 'M13 7.5a3.5 3.5 0 0 1 0 5M15.3 5a7 7 0 0 1 0 10']), SILENT = svg([SPEAKER, 'M13.5 8l4 4M17.5 8l-4 4']);
  const FULL = svg(['M3 7V3h4M17 7V3h-4M3 13v4h4M17 13v4h-4']), UNFULL = svg(['M7 3v4H3M13 3v4h4M7 17v-4H3M13 17v-4h4']);
  const shapeNow = () => (matchMedia(PORTRAIT).matches ? 'v' : 'h');
  const track = (name, shape, extra) => { if (window.gtag) window.gtag('event', name, { video_title: T.title[shape], video_provider: 'self', ...extra }); };
  const sent = {};
  let picked = null;          // 読み込んだ動画の形
  let failed = false;

  video.controls = false;
  player.setAttribute('data-ready', '');

  const start = el('button', 'sv-start', { type: 'button', 'aria-label': T.start }), pill = el('span', 'sv-start-pill');
  const status = el('p', 'promo-status', { role: 'status' });   // 読み上げソフト向け。表紙の札は消えたり戻ったりするので、知らせる場所はいつも置いておく
  player.appendChild(status);
  start.appendChild(pill);
  frame.appendChild(start);

  const bar = el('div', 'sv-bar');
  const playBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': T.play }), playIco = el('span', 'sv-ico-play', { 'aria-hidden': 'true' });
  playBtn.appendChild(playIco);
  const range = el('input', 'sv-seek', { type: 'range', min: '0', max: String(DURATION), step: '0.1', value: '0', 'aria-label': T.position });
  const timeText = el('span', 'sv-time', { 'aria-hidden': 'true' });
  const muteBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': T.mute, 'aria-pressed': 'false' });
  const fullBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': T.full });
  range.disabled = fullBtn.disabled = true;   // 長さが分かるまで、位置と全画面は押せない（iPhone は、その前に全画面にするとエラーになる）
  muteBtn.innerHTML = SOUND;
  fullBtn.innerHTML = FULL;
  bar.append(playBtn, range, timeText, muteBtn, fullBtn);

  const show = (t) => {
    const x = Math.min(t, DURATION);
    range.value = String(x);
    range.style.setProperty('--sv-pos', `${(x / DURATION) * 100}%`);
    range.setAttribute('aria-valuetext', `${T.spoken(x)}${T.of}${T.spoken(DURATION)}`);
    timeText.textContent = `${clock(x)} / ${clock(DURATION)}`;
  };
  // 再生する。iPhone は、押した処理の中で play() を呼ばないと音つきで始まらないので、待たずに呼ぶ
  const play = () => {
    if (!picked) {
      picked = shapeNow();
      video.src = file[picked];
      player.setAttribute('data-shape', picked);
      failed = false;
      player.appendChild(bar);
    }
    video.play().catch(() => {});
  };
  const toggle = () => { if (video.paused) play(); else video.pause(); };
  // 表紙の札。読み込み中に止めたときや、再生を断られたときは、表紙からもう一度押せる
  const showStart = (waiting) => {
    start.disabled = waiting;
    status.textContent = waiting && start.isConnected ? T.loading : failed ? T.failed : '';
    if (waiting || failed) start.removeAttribute('aria-label'); else start.setAttribute('aria-label', T.start);
    pill.innerHTML = waiting ? T.loading : `<span class="sv-ico-play" aria-hidden="true"></span>${failed ? T.again : T.watch}<small>${failed ? T.failed : T.length}</small>`;
  };
  const setPlaying = (on) => { playIco.className = on ? 'sv-ico-pause' : 'sv-ico-play'; playBtn.setAttribute('aria-label', on ? T.pause : T.play); showStart(on); };

  start.addEventListener('click', () => { play(); playBtn.focus({ preventScroll: true }); });
  video.addEventListener('click', toggle);
  playBtn.addEventListener('click', toggle);
  range.addEventListener('input', () => { const t = parseFloat(range.value); video.currentTime = t; show(t); });
  video.addEventListener('loadedmetadata', () => { range.disabled = fullBtn.disabled = false; });
  muteBtn.addEventListener('click', () => { video.muted = !video.muted; });
  video.addEventListener('volumechange', () => { muteBtn.innerHTML = video.muted ? SILENT : SOUND; muteBtn.setAttribute('aria-pressed', String(video.muted)); });
  video.addEventListener('play', () => setPlaying(true));
  video.addEventListener('pause', () => setPlaying(false));
  video.addEventListener('playing', () => {
    start.remove();
    poster.remove();
    status.textContent = '';
    if (picked && !sent.start) { sent.start = true; track('video_start', picked); }
  });
  video.addEventListener('timeupdate', () => {
    show(video.currentTime);
    if (picked && video.currentTime >= DURATION / 2 && !sent.half) { sent.half = true; track('video_progress', picked, { video_percent: 50 }); }
  });
  video.addEventListener('ended', () => {
    setPlaying(false);
    // 見終わったら全画面を閉じて、すぐ下の試すボタンが見えるようにする
    if (document.fullscreenElement === player) document.exitFullscreen().catch(() => {});
    else if (video.webkitDisplayingFullscreen && video.webkitExitFullscreen) video.webkitExitFullscreen();
    if (picked && !sent.complete) { sent.complete = true; track('video_complete', picked); }
  });
  // 読み込めなかったら表紙に戻す（もう一度押すと、読み込みからやり直す）
  video.addEventListener('error', () => {
    if (!picked) return;
    const back = bar.contains(document.activeElement);   // 操作バーは消えるので、押していた場所を表紙のボタンへ戻す
    picked = null;
    failed = true;
    range.disabled = fullBtn.disabled = true;
    player.removeAttribute('data-shape');
    frame.append(poster, start);
    bar.remove();
    setPlaying(false);
    show(0);
    if (back) start.focus({ preventScroll: true });
  });
  fullBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (player.requestFullscreen) player.requestFullscreen().catch(() => {});
    else if (video.webkitSupportsFullscreen) video.webkitEnterFullscreen();   // iPhone：動画だけを全画面にできる（操作は iOS のもの）
  });
  document.addEventListener('fullscreenchange', function onFull() {
    if (!fig.isConnected) { document.removeEventListener('fullscreenchange', onFull); return; }   // 別のページへ移ったあと
    const on = document.fullscreenElement === player;
    fullBtn.innerHTML = on ? UNFULL : FULL;
    fullBtn.setAttribute('aria-label', on ? T.unfull : T.full);
    if (on) return;
    // Android では、全画面を閉じるとページの先頭に戻ることがある。動画が画面の外なら、動画と試すボタンが見える位置へ戻す
    const back = () => { const r = player.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) player.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    requestAnimationFrame(back);
    setTimeout(back, 400);
  });
  document.addEventListener('click', function onClick(e) {
    if (!fig.isConnected) { document.removeEventListener('click', onClick); return; }   // 別のページへ移ったあと
    if (e.target.closest('[data-promo-cta]')) { track('video_cta_click', picked || shapeNow(), { video_percent: Math.round((video.currentTime / DURATION) * 100) }); return; }
    // 別のタブで開く操作（⌘・Ctrl・Shift・Alt を押しながら）は、ふつうのリンクのまま
    if (!e.target.closest('[data-promo-play]') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    play();
    player.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    playBtn.focus({ preventScroll: true });
  });
  setPlaying(false);
  show(0);
});
window.initPromoVideo();
// ---- promo-video:end ----
