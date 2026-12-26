# トップの紹介動画（2026-12-27。同日に液体ガラスの v3 へ差し替え）

LP のトップ（`/`・`/en/`）の 2 段目「紹介動画」に出す、60 秒の動画。PC・タブレットは横長、スマホ（幅 640px 以下で縦向き）は縦長を出す。ナレーション（AI 音声）と字幕つき。

| 動画 | サイト用（`frontend/public/videos/`） | 大きさ |
|---|---|---|
| 日本語・横 | `promo-h-v3.mp4`・`promo-h-v3-poster.jpg` | 1920×1080、約 27 MB |
| 日本語・縦 | `promo-v-v3.mp4`・`promo-v-v3-poster.jpg` | 720×1280、約 14 MB |
| 英語・横 | `promo-en-h-v3.mp4`・`promo-en-h-v3-poster.jpg` | 1920×1080、約 27 MB |
| 英語・縦 | `promo-en-v-v3.mp4`・`promo-en-v-v3-poster.jpg` | 720×1280、約 14 MB |

表紙は 5.625 秒目のコマ（「AIが、確認を待っています」）。モックには動画を複製せず、`frontend/public/` を見る。

元の動画（1 本 約 150 MB。GitHub の 1 ファイル 100 MB の上限を超えるので、リポジトリには入れない）と作り直しの道具は、Mac mini の `~/Desktop/MOTHERSHIP紹介動画/`（`液体ガラス_60秒/`、作り方 `液体ガラス_60秒/作り直し用/はじめに読む.md`。v1 は宇宙の絵の 64 秒版で、この変更の前の Git の履歴にある）。

## 動画を差し替えるとき

サーバーが動画を 7 日間キャッシュするので、**同じ名前で上書きせず、番号（いまは `v3`。`v2` は音だけ直した宇宙の絵の版に使ったので、とばした）を上げる**。

```bash
swiftc -O compress.swift -o /tmp/compress
# 横
/tmp/compress video <元.mp4> promo-h-v4.mp4 1920 1080 60 3500000 128000
/tmp/compress still <元.mp4> promo-h-v4-poster.jpg 5.625 1600 0.8
# 縦
/tmp/compress video <元.mp4> promo-v-v4.mp4 720 1280 60 1700000 128000
/tmp/compress still <元.mp4> promo-v-v4-poster.jpg 5.625 900 0.75
```

番号を直す所：

- 日本語の本番：`frontend/src/components/PromoVideo.tsx` の `FILE`
- モック：`mock/design/index.html`・`mock/design_en/index.html`（英語の本番は、直したあとに `frontend` で `python3 scripts/sync-en.py`）
- 検索向けの情報：`frontend/src/lib/seo.ts` の `promoVideoLd`（`uploadDate` も）
- 長さが変わったら、`DURATION`（`PromoVideo.tsx` と 2 つの `script.js`）、「60秒」の文、`promoVideoLd` の `duration`

**Android 版を公開したら差し替える**（動画の中で「近日公開」「Coming soon」と言っている）。値段・対応端末を変えたときも同じ。

## 計測（GA4）

`video_start`（再生）・`video_progress`（半分まで）・`video_complete`（最後まで）・`video_cta_click`（動画の下の試すボタン）。`video_title` で、日本語／英語と、横／縦を分けて見られる。
