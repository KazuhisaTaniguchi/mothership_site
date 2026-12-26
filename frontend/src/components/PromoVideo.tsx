"use client";

// トップの紹介動画（日本語。2026-12-27）。PC は横長、スマホ（縦向き）は縦長の動画を出す
// ・英語のトップは、同じ動きを mock/design_en/script.js の「promo-video」に書いてある（sync-en.py が public/en/en.js に写す）。動きを直すときは両方を直す
// ・表紙と枠の形は CSS のメディアクエリ（lp.css の .promo）、動画のファイルは再生を押した時点の画面で選ぶ。押すまで動画は読み込まない
// ・押したあとに向きが変わっても、動画は替えない（data-shape で枠の形も固定する）
// ・ページの中の [data-promo-play]（1 画面目の「60秒の動画で見る」）を押すと、ここへ移動して再生が始まる
// ・字幕が動画の下のほうにあるので、操作は動画の下に出す（見た目は components.css の .sv-*。ヘルプの SetupVideo.tsx と同じ）
// ・JavaScript が動かないときは、ブラウザーの再生バー（controls）で見られる
// ・GA に送るもの：video_start・video_progress（半分）・video_complete・video_cta_click（同意の扱いは Analytics.tsx）
// ・動画の作り方：mock/design/tools/promo-video/README.md。差し替えるときはファイル名の番号を上げる（サーバーが 7 日間キャッシュするため）
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

const PORTRAIT = "(max-width: 640px) and (orientation: portrait)";   // lp.css の .promo と同じ条件
const FILE = { h: "/videos/promo-h-v3", v: "/videos/promo-v-v3" } as const;
const TITLE = { h: "紹介動画（日本語・横）", v: "紹介動画（日本語・縦）" } as const;
const DURATION = 60;
type Shape = keyof typeof FILE;
type PhoneVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void; webkitExitFullscreen?: () => void; webkitDisplayingFullscreen?: boolean; webkitSupportsFullscreen?: boolean };

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const spoken = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}分${Math.floor(s % 60)}秒` : `${Math.floor(s)}秒`);
const noop = () => () => {};
const shapeNow = (): Shape => (matchMedia(PORTRAIT).matches ? "v" : "h");
const track = (name: string, shape: Shape, extra: Record<string, unknown> = {}) => {
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", name, { video_title: TITLE[shape], video_provider: "self", ...extra });
};

export function PromoVideo() {
  const player = useRef<HTMLDivElement>(null);
  const video = useRef<PhoneVideo>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const picked = useRef<Shape | null>(null);          // 読み込んだ動画の形
  const sent = useRef({ start: false, half: false, complete: false });
  // JavaScript が動いているときだけ、自前の操作に切り替える（サーバーで作る HTML は controls 付き）
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [shape, setShape] = useState<Shape | null>(null);
  const [phase, setPhase] = useState<"idle" | "loading" | "started">("idle");
  const [failed, setFailed] = useState(false);
  const [seekable, setSeekable] = useState(false);     // 長さが分かるまで、位置と全画面は押せない（iPhone は、その前に全画面にするとエラーになる）
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [full, setFull] = useState(false);

  // 再生する。iPhone は、押した処理の中で play() を呼ばないと音つきで始まらないので、待たずに呼ぶ
  const play = () => {
    const el = video.current;
    if (!el) return;
    if (!picked.current) {
      const s = shapeNow();
      picked.current = s;
      el.src = `${FILE[s]}.mp4`;
      setShape(s);
      setPhase("loading");
      setFailed(false);
    }
    void el.play().catch(() => {});
  };
  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) play();
    else el.pause();
  };

  useEffect(() => {
    const onFull = () => {
      const on = !!player.current && document.fullscreenElement === player.current;
      setFull(on);
      if (on) return;
      // Android では、全画面を閉じるとページの先頭に戻ることがある。動画が画面の外なら、動画と試すボタンが見える位置へ戻す
      const back = () => { const r = player.current?.getBoundingClientRect(); if (r && (r.bottom < 0 || r.top > innerHeight)) player.current?.scrollIntoView({ block: "start", behavior: "instant" }); };
      requestAnimationFrame(back);
      setTimeout(back, 400);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.("[data-promo-cta]")) {
        const at = video.current?.currentTime ?? 0;
        track("video_cta_click", picked.current ?? shapeNow(), { video_percent: Math.round((at / DURATION) * 100) });
        return;
      }
      // 別のタブで開く操作（⌘・Ctrl・Shift・Alt を押しながら）は、ふつうのリンクのまま
      if (!target?.closest?.("[data-promo-play]") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      play();
      requestAnimationFrame(() => {
        player.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        playButton.current?.focus({ preventScroll: true });
      });
    };
    document.addEventListener("fullscreenchange", onFull);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("fullscreenchange", onFull); document.removeEventListener("click", onClick); };
  }, []);

  const toggleFull = () => {
    const box = player.current, el = video.current;
    if (!box || !el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (box.requestFullscreen) void box.requestFullscreen().catch(() => {});
    else if (el.webkitSupportsFullscreen) el.webkitEnterFullscreen?.();   // iPhone：動画だけを全画面にできる（操作は iOS のもの）
  };
  const onTime = (t: number) => {
    setTime(t);
    if (picked.current && t >= DURATION / 2 && !sent.current.half) { sent.current.half = true; track("video_progress", picked.current, { video_percent: 50 }); }
  };
  const onPlaying = () => {
    setPhase("started");
    if (picked.current && !sent.current.start) { sent.current.start = true; track("video_start", picked.current); }
  };
  const onEnded = () => {
    const el = video.current;
    setPlaying(false);
    // 見終わったら全画面を閉じて、すぐ下の「14日間無料で試す」が見えるようにする
    if (document.fullscreenElement === player.current) void document.exitFullscreen().catch(() => {});
    else if (el?.webkitDisplayingFullscreen) el.webkitExitFullscreen?.();
    if (picked.current && !sent.current.complete) { sent.current.complete = true; track("video_complete", picked.current); }
  };
  // 読み込めなかったら表紙に戻す（もう一度押すと、読み込みからやり直す）
  const onError = () => {
    if (!picked.current) return;
    const back = !!document.activeElement?.closest(".promo-video .sv-bar");   // 操作バーは消えるので、押していた場所を表紙のボタンへ戻す
    picked.current = null;
    setShape(null); setPhase("idle"); setFailed(true); setSeekable(false); setPlaying(false); setTime(0);
    if (back) requestAnimationFrame(() => startButton.current?.focus({ preventScroll: true }));
  };

  const now = Math.min(time, DURATION);
  const waiting = phase === "loading" && playing;      // 読み込み中に止めたときや、再生を断られたときは、表紙からもう一度押せる
  return (
    <figure className="promo-video">
      <div className="sv-player" ref={player} data-ready={ready ? "" : undefined} data-shape={shape ?? undefined} data-full={full ? "" : undefined}>
        <div className="sv-frame">
          <video
            ref={video}
            controls={!ready}
            playsInline
            preload="none"
            aria-label="MOTHERSHIPの紹介動画。家のMacで待っているAIの確認に、手もとの端末から「許可する」を押し、声で次の指示を出す。はじめ方の3ステップ、使える端末、料金まで。ナレーションと字幕つき"
            onClick={ready ? toggle : undefined}
            onLoadedMetadata={() => setSeekable(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onPlaying={onPlaying}
            onTimeUpdate={(e) => onTime(e.currentTarget.currentTime)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onEnded={onEnded}
            onError={onError}
          >
            <source src={`${FILE.v}.mp4`} type="video/mp4" media={PORTRAIT} />
            <source src={`${FILE.h}.mp4`} type="video/mp4" />
          </video>
          {phase !== "started" && (
            <>
              <picture className="promo-poster">
                <source media={PORTRAIT} srcSet={`${FILE.v}-poster.jpg`} width={900} height={1600} />
                <img src={`${FILE.h}-poster.jpg`} alt="" width={1600} height={900} loading="lazy" decoding="async" />
              </picture>
              {ready && (
                <button type="button" className="sv-start" ref={startButton} onClick={() => { play(); requestAnimationFrame(() => playButton.current?.focus({ preventScroll: true })); }} disabled={waiting} aria-label={waiting || failed ? undefined : "動画を再生：MOTHERSHIPの紹介動画（60秒・音が出ます）"}>
                  <span className="sv-start-pill">
                    {waiting ? "読み込んでいます…" : <><span className="sv-ico-play" aria-hidden="true"></span>{failed ? "もう一度再生" : "動画を見る"}<small>{failed ? "読み込めませんでした" : "60秒・音が出ます"}</small></>}
                  </span>
                </button>
              )}
            </>
          )}
        </div>
        {/* 読み上げソフト向け。表紙の札は消えたり戻ったりするので、知らせる場所はいつも置いておく */}
        <p className="promo-status" role="status">{waiting ? "読み込んでいます…" : failed ? "読み込めませんでした" : ""}</p>
        {phase !== "idle" && (
          <div className="sv-bar">
            <button type="button" className="sv-btn" ref={playButton} onClick={toggle} aria-label={playing ? "一時停止" : "再生"}>
              <span className={playing ? "sv-ico-pause" : "sv-ico-play"} aria-hidden="true"></span>
            </button>
            <input
              type="range"
              className="sv-seek"
              min={0}
              max={DURATION}
              step={0.1}
              value={now}
              disabled={!seekable}
              onChange={(e) => { const t = parseFloat(e.currentTarget.value); if (video.current) { video.current.currentTime = t; setTime(t); } }}
              aria-label="再生位置"
              aria-valuetext={`${spoken(now)}／${spoken(DURATION)}`}
              style={{ "--sv-pos": `${(now / DURATION) * 100}%` } as CSSProperties}
            />
            <span className="sv-time" aria-hidden="true">{clock(now)} / {clock(DURATION)}</span>
            <button type="button" className="sv-btn" onClick={() => { if (video.current) video.current.muted = !video.current.muted; }} aria-label="音を消す" aria-pressed={muted}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8v4h3l4 3.5v-11L6 8z" />{muted ? <path d="M13.5 8l4 4M17.5 8l-4 4" /> : <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15.3 5a7 7 0 0 1 0 10" />}
              </svg>
            </button>
            <button type="button" className="sv-btn" onClick={toggleFull} disabled={!seekable} aria-label={full ? "全画面をやめる" : "全画面で見る"}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {full ? <path d="M7 3v4H3M13 3v4h4M7 17v-4H3M13 17v-4h4" /> : <path d="M3 7V3h4M17 7V3h-4M3 13v4h4M17 13v4h-4" />}
              </svg>
            </button>
          </div>
        )}
      </div>
    </figure>
  );
}
