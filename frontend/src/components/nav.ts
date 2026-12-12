// ヘッダーとフッターのリンク。LP の各節へは「/#…」で飛ぶ（ほかのページからでも戻れるように）。
// 2026-12-11：LP を短くしたので、「声で入力」の代わりに機能一覧（/features/）、よくある質問は全問のページ（/faq/）へ
export const NAV_ITEMS = [
  { href: "/#features", label: "特長" },
  { href: "/features/", label: "機能一覧" },
  { href: "/#how", label: "使い方" },
  { href: "/#pricing", label: "料金" },
  { href: "/faq/", label: "よくある質問" },
] as const;

// 英語（/en/…）
export const NAV_ITEMS_EN = [
  { href: "/en/#features", label: "Features" },
  { href: "/en/features/", label: "All features" },
  { href: "/en/#how", label: "How it works" },
  { href: "/en/#pricing", label: "Pricing" },
  { href: "/en/faq/", label: "FAQ" },
] as const;

// ダウンロード（/#download）へのリンクの文言（日本語）。ヘッダー・フッター・HERO・404 がここを使う。
// 2026-11-24：iPhone・iPad版をApp Storeで公開したので、「配信予定」から「ダウンロード」に変えた
// App Store の URL は日本のストア（日本語のページ用）。英語のページは下の *_EN を使う
export const DOWNLOAD_LINK = { href: "/#download", label: "ダウンロード", cta: "ダウンロード" } as const;

// iPhone・iPad版（App Store）
export const APP_STORE_URL = "https://apps.apple.com/jp/app/mothership-remote/id6837504217";

// Homebrew の公式サイト（セットアップ動画「声で書く準備」の下と、ヘルプに出す）。日本語と英語で URL がちがう
export const HOMEBREW_URL = { ja: "https://brew.sh/ja/", en: "https://brew.sh" } as const;

// Mac 版（同じアプリ・ユニバーサル購入）。Mac App Store のページを開く
export const MAC_APP_STORE_URL = "https://apps.apple.com/jp/app/mothership-remote/id6837504217?platform=mac";

// 英語のページ用（国コードを指定しない App Store URL）
export const APP_STORE_URL_EN = "https://apps.apple.com/app/mothership-remote/id6837504217";
export const MAC_APP_STORE_URL_EN = "https://apps.apple.com/app/mothership-remote/id6837504217?platform=mac";

// Microsoft Store の掲載ページが公開されたら、apps.microsoft.com の URL を入れる。
export const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9PKLLXBMZSF9";
