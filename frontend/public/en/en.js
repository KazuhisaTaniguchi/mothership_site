// 英語ページ（/en/…）の動き。scripts/sync-en.py が書き出したもの。手で直さない
// HERO のアニメ：一時停止のボタン
document.querySelectorAll('[data-hx-pause]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const paused = btn.closest('.hx').classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  });
});
// お問い合わせフォーム：入力の確認と送信
// ・送る前に、必須の項目とメールアドレスの形を確かめ、エラーをその項目の下に出す
// ・添付ファイル（任意）は、JPEG・PNG・PDF だけ、1 つ 5MB まで、3 つまで。送るときに your-file-1〜3 として付ける
// ・送信先は WordPress の Contact Form 7 の REST API（フォームの data-cf7-id にフォームの ID を入れる）
//     POST https://api.mothershipremote.com/wp-json/contact-form-7/v1/contact-forms/{ID}/feedback
//   ID が空のとき（このモック）は送らずに、送信できたときの表示だけを見せる
(() => {
  const form = document.getElementById('contact-form');
  const done = document.getElementById('form-done');
  if (!form || !done) return;
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');
  const API_BASE = 'https://api.mothershipremote.com/wp-json/contact-form-7/v1/contact-forms/';
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // reCAPTCHA v3（迷惑メールの送信を防ぐ）。フォームの data-recaptcha-key にサイトキーがあるときだけ読み込む。
  // 送るときに、受け取ったトークンを _wpcf7_recaptcha_response として付ける（判定は Contact Form 7 が行う）
  const RECAPTCHA_KEY = form.dataset.recaptchaKey || '';
  if (RECAPTCHA_KEY) {
    const s = document.createElement('script');
    s.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_KEY)}`;
    s.async = true;
    document.head.appendChild(s);
  }
  const recaptchaToken = () => new Promise((resolve) => {
    const g = window.grecaptcha;
    if (!RECAPTCHA_KEY || !g) { resolve(''); return; }
    const timer = setTimeout(() => resolve(''), 8000);
    g.ready(() => g.execute(RECAPTCHA_KEY, { action: 'contactform' }).then(
      (token) => { clearTimeout(timer); resolve(token); },
      () => { clearTimeout(timer); resolve(''); },
    ));
  });

  // 同意のチェックが入っているときだけ、送信ボタンを押せるようにする
  const agree = form.querySelector('[name="acceptance-privacy"]');
  const submitNote = document.getElementById('submit-note');
  let sending = false;
  const updateSubmit = () => {
    const agreed = agree.checked;
    submit.disabled = !agreed || sending;
    submit.classList.toggle('is-sending', sending);
    submitNote.classList.toggle('is-locked', !agreed);
    submitNote.textContent = agreed
      ? 'We\'ll send a confirmation email when you submit.'
      : 'Agree to the Terms of Service and Privacy Policy to send your message.';
  };
  agree.addEventListener('change', updateSubmit);
  updateSubmit();

  // ---- 添付ファイル（JPEG・PNG・PDF、1 つ 5MB まで、3 つまで）----
  // 拡張子と、ファイルの先頭の数バイト（中身の種類）の両方を確かめる。WordPress の側でも、もう一度確かめる
  const MAX_FILES = 3;
  const MAX_BYTES = 5 * 1024 * 1024;
  const KINDS = { jpg: 'jpeg', jpeg: 'jpeg', png: 'png', pdf: 'pdf' };
  const attachInput = document.getElementById('attach-input');
  const attachList = document.getElementById('attach-list');
  const attachCount = document.getElementById('attach-count');
  const attachError = document.getElementById('attach-error');
  const attachField = document.getElementById('attach-field');
  let files = [];   // { file, url }
  const sizeText = (n) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
  const sniff = async (file) => {
    const b = new Uint8Array(await file.slice(0, 8).arrayBuffer());
    if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
    if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
    if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return 'pdf';   // %PDF
    return '';
  };
  const showAttachError = (messages) => {
    attachError.textContent = messages.join('\n');
    attachField.classList.toggle('is-invalid', messages.length > 0);
  };
  const renderAttach = () => {
    attachList.textContent = '';
    files.forEach((f, i) => {
      const li = document.createElement('li');
      li.className = 'attach-item';
      const thumb = document.createElement('span');
      thumb.className = 'attach-thumb';
      if (f.url) { const img = document.createElement('img'); img.alt = ''; img.onerror = () => { thumb.textContent = 'IMG'; }; img.src = f.url; thumb.append(img); } else thumb.textContent = 'PDF';
      const meta = document.createElement('span');
      meta.className = 'attach-meta';
      meta.innerHTML = '<span class="attach-name"></span><span class="attach-size"></span>';
      meta.firstChild.textContent = f.file.name;
      meta.lastChild.textContent = sizeText(f.file.size);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'attach-remove';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${f.file.name}`);
      remove.addEventListener('click', () => {
        if (files[i].url) URL.revokeObjectURL(files[i].url);
        files.splice(i, 1);
        showAttachError([]);
        renderAttach();
        attachInput.focus();
      });
      li.append(thumb, meta, remove);
      attachList.append(li);
    });
    attachCount.textContent = `${files.length} / ${MAX_FILES}`;
    attachInput.disabled = files.length >= MAX_FILES;
  };
  attachInput.addEventListener('change', async () => {
    const picked = [...attachInput.files];
    attachInput.value = '';   // 同じファイルを、外したあとにもう一度選べるように
    const errors = [];
    for (const file of picked) {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      if (files.some((f) => f.file.name === file.name && f.file.size === file.size)) continue;
      if (files.length >= MAX_FILES) { errors.push(`You can attach up to ${MAX_FILES} files.`); break; }
      if (!KINDS[ext]) { errors.push(`“${file.name}”: only JPEG, PNG, and PDF files can be attached.`); continue; }
      if (file.size > MAX_BYTES) { errors.push(`“${file.name}”: this file is larger than 5 MB and can't be attached (${sizeText(file.size)}).`); continue; }
      if ((await sniff(file)) !== KINDS[ext]) { errors.push(`“${file.name}”: this file doesn't appear to be a JPEG, PNG, or PDF.`); continue; }
      files.push({ file, url: KINDS[ext] === 'pdf' ? '' : URL.createObjectURL(file) });
    }
    showAttachError(errors);
    renderAttach();
  });
  renderAttach();

  const wrapOf = (el) => el.closest('.field, .agree-wrap');
  const isValid = (el) => {
    if (el.type === 'checkbox') return el.checked;
    const value = el.value.trim();
    if (!value) return false;
    if (el.type === 'email') return EMAIL.test(value);
    return true;
  };
  const check = (el) => {
    const ok = isValid(el);
    wrapOf(el)?.classList.toggle('is-invalid', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  const required = () => [...form.querySelectorAll('[required]')];

  // 一度エラーになった項目は、直したらすぐにエラーを消す
  form.addEventListener('input', (e) => {
    if (e.target.matches('[required]') && wrapOf(e.target)?.classList.contains('is-invalid')) check(e.target);
  });
  form.addEventListener('change', (e) => {
    if (e.target.matches('[required]') && wrapOf(e.target)?.classList.contains('is-invalid')) check(e.target);
  });

  const showDone = () => {
    form.hidden = true;
    done.hidden = false;
    done.focus();
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.classList.remove('is-error');
    const invalid = required().filter((el) => !check(el));
    if (invalid.length) {
      invalid[0].focus();
      status.textContent = `Please check the highlighted ${invalid.length === 1 ? 'field' : 'fields'} (${invalid.length}).`;
      status.classList.add('is-error');
      return;
    }

    const id = form.dataset.cf7Id;
    if (!id) {            // フォームの ID がまだ無い：送らない（「送信しました」と見せかけない）
      status.textContent = 'The form is being set up. Please try again a little later.';
      status.classList.add('is-error');
      return;
    }

    sending = true;
    updateSubmit();
    try {
      const body = new FormData(form);
      body.append('_wpcf7_unit_tag', `wpcf7-f${id}-o1`);   // Contact Form 7 の 5.8 以降で必要
      files.forEach((f, i) => body.append(`your-file-${i + 1}`, f.file));   // Contact Form 7 のファイルの項目（your-file-1〜3）
      const token = await recaptchaToken();
      if (token) body.append('_wpcf7_recaptcha_response', token);
      const res = await fetch(`${API_BASE}${id}/feedback`, { method: 'POST', body });
      const json = await res.json();
      if (json.status === 'mail_sent') {
        showDone();
      } else {
        // 項目ごとのエラー（Contact Form 7 の判定）を、その項目の下に出す
        (json.invalid_fields || []).forEach((f) => {
          if (/^your-file-/.test(f.field)) { showAttachError([f.message]); return; }   // 添付ファイルのエラー
          const el = form.querySelector(`[name="${f.field}"], [name="${f.field}[]"]`);
          if (el) check(el) || wrapOf(el)?.classList.add('is-invalid');
        });
        // 原因を調べられるように、Contact Form 7 の結果の種類（spam・mail_failed など）も出す
        throw new Error(`${json.message || "Your message couldn't be sent."} [${json.status || 'unknown'}]`);
      }
    } catch (err) {
      status.textContent = `Your message couldn't be sent. Please wait a moment and try again. (${err.message})`;
      status.classList.add('is-error');
    } finally {
      sending = false;
      updateSubmit();
    }
  });
})();

// ---- setup-video:start ----
// セットアップ動画（英語版。2026-11-27）：figure[data-setup-video] のプレーヤー。日本語のモック（../design/script.js）と同じ動きで、文だけ英語。
// ここから「setup-video:end」までを、frontend/scripts/sync-en.py が本番の public/en/en.js に写す（再生の開始と終わりを GA に送る行は、本番だけで効く）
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
  const spoken = (s) => (s >= 60 ? `${Math.floor(s / 60)} min ${Math.floor(s % 60)} sec` : `${Math.floor(s)} sec`);
  const el = (tag, cls, attrs = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const FULL = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V3h4M17 7V3h-4M3 13v4h4M17 13v4h-4"/></svg>';
  const UNFULL = FULL.replace(/d="[^"]+"/, 'd="M7 3v4H3M13 3v4h4M7 17v-4H3M13 17v-4h4"');

  video.controls = false;
  player.setAttribute('data-ready', '');

  const start = el('button', 'sv-start', { type: 'button', 'aria-label': `Play video: ${title} (${length})` });
  start.innerHTML = `<span class="sv-start-pill"><span class="sv-ico-play" aria-hidden="true"></span>Watch the video<small>${length}</small></span>`;
  frame.appendChild(start);

  const bar = el('div', 'sv-bar');
  const playBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': 'Play' });
  const playIco = el('span', 'sv-ico-play', { 'aria-hidden': 'true' });
  playBtn.appendChild(playIco);
  const range = el('input', 'sv-seek', { type: 'range', min: '0', max: String(duration), step: '0.1', value: '0', 'aria-label': 'Playback position' });
  const timeText = el('span', 'sv-time', { 'aria-hidden': 'true' });
  const fullBtn = el('button', 'sv-btn', { type: 'button', 'aria-label': 'Full screen' });
  fullBtn.innerHTML = FULL;
  bar.append(playBtn, range, timeText, fullBtn);

  const list = el('ol', 'sv-chapters', { 'aria-label': 'Jump to a step' });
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
    range.setAttribute('aria-valuetext', `${spoken(x)} of ${spoken(Math.round(duration))}`);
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
  const setPlaying = (on) => { playIco.className = on ? 'sv-ico-pause' : 'sv-ico-play'; playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play'); };

  start.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  playBtn.addEventListener('click', toggle);
  range.addEventListener('input', () => seek(parseFloat(range.value), false));
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach((o) => { if (o !== video) o.pause(); });   // ほかの動画は止める
    if (start.isConnected && window.gtag) window.gtag('event', 'video_start', { video_title: title, video_provider: 'self' });
    start.remove();
    setPlaying(true);
  });
  video.addEventListener('pause', () => setPlaying(false));
  video.addEventListener('ended', () => { setPlaying(false); if (window.gtag) window.gtag('event', 'video_complete', { video_title: title, video_provider: 'self' }); });
  video.addEventListener('timeupdate', () => show(video.currentTime));
  fullBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (player.requestFullscreen) player.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();   // iPhone：動画だけを全画面にできる（操作は iOS のもの）
  });
  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === player;
    fullBtn.innerHTML = on ? UNFULL : FULL;
    fullBtn.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen');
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
    start: 'Play video: a tour of MOTHERSHIP (64 seconds, with sound)', watch: 'Watch the video', length: '64 sec · With sound', loading: 'Loading…', again: 'Play again', failed: 'Couldn’t load the video',
    play: 'Play', pause: 'Pause', position: 'Playback position', mute: 'Mute', full: 'Full screen', unfull: 'Exit full screen', of: ' of ',
    spoken: (s) => (s >= 60 ? `${Math.floor(s / 60)} min ${Math.floor(s % 60)} sec` : `${Math.floor(s)} sec`),
  } : {
    title: { h: '紹介動画（日本語・横）', v: '紹介動画（日本語・縦）' },
    start: '動画を再生：MOTHERSHIPの紹介動画（64秒・音が出ます）', watch: '動画を見る', length: '64秒・音が出ます', loading: '読み込んでいます…', again: 'もう一度再生', failed: '読み込めませんでした',
    play: '再生', pause: '一時停止', position: '再生位置', mute: '音を消す', full: '全画面で見る', unfull: '全画面をやめる', of: '／',
    spoken: (s) => (s >= 60 ? `${Math.floor(s / 60)}分${Math.floor(s % 60)}秒` : `${Math.floor(s)}秒`),
  };
  const PORTRAIT = '(max-width: 640px) and (orientation: portrait)', DURATION = 64;   // 条件は styles.css の .promo と同じ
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
