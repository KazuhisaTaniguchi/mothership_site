"use client";

// ストアのリンクに「どこから来た人か」の印を付ける（2026-12-12）
// ・サイトに来た元（URL の utm_*、無ければ参照元のサイト、どちらも無ければ direct）を、タブを閉じると消える sessionStorage に覚える
// ・App Store（このアプリのページだけ）には pt（プロバイダトークン）と ct（キャンペーン名）を付ける。
//   App Store Connect → アプリ → アナリティクス → 獲得 → キャンペーン で、ct ごとのダウンロード数・売上が見られる
//   （5 つ以上の Apple アカウントがインストールするまで表示されない）
// ・Google Play には referrer=utm_source=…&utm_medium=…&utm_campaign=… を付ける（Play Console の獲得レポート）
// ・Microsoft Store には、同じキャンペーン名を cid として付ける（Partner Center の獲得レポート）
// ・最初に着いたページの短い名前も付ける（macmini・ipad・top など。ct は site-google-macmini のようになる）
// ・リンクを押した瞬間に書き換えるので、ページごとの印は要らない（英語の HTML・お知らせの本文のリンクも対象）
// ・GA の同意とは関係なく動く。送るのは「x」「google」などの来た元の名前だけで、個人を見分ける値は持たない（プライバシーポリシーの「クッキーとアクセス解析」）
// ・UTM の付け方の決まり：Obsidian の 10_Projects/MotherShipSite/UTM の決まり.md
import { useEffect } from "react";

const APP_ID = "id6837504217";
const PROVIDER_TOKEN = "129842309";   // App Store Connect のプロバイダトークン（公開してよい値）
const KEY = "ms-campaign";

type Source = { source: string; medium: string; campaign: string; page?: string };

// よく来るサイト → 来た元の名前と種類
const REFERRERS: [RegExp, string, string][] = [
  [/(^|\.)(t\.co|x\.com|twitter\.com)$/, "x", "social"],
  [/(^|\.)reddit\.com$/, "reddit", "social"],
  [/(^|\.)news\.ycombinator\.com$/, "hn", "social"],
  [/(^|\.)producthunt\.com$/, "producthunt", "social"],
  [/(^|\.)threads\.(net|com)$/, "threads", "social"],
  [/(^|\.)(facebook\.com|fb\.me)$/, "facebook", "social"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube", "social"],
  [/(^|\.)zenn\.dev$/, "zenn", "article"],
  [/(^|\.)qiita\.com$/, "qiita", "article"],
  [/(^|\.)note\.com$/, "note", "article"],
  [/(^|\.)google\.[a-z.]+$/, "google", "organic"],
  [/(^|\.)bing\.com$/, "bing", "organic"],
  [/(^|\.)search\.yahoo\.(co\.jp|com)$/, "yahoo", "organic"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo", "organic"],
];

// 最初に着いたページの短い名前（App Store の ct と Google Play の utm_content に入れる。2026-12-12）
const PAGES: Record<string, string> = {
  "/": "top", "/features/": "features", "/faq/": "faq", "/help/": "help", "/news/": "news",
  "/mac-mini-remote-desktop/": "macmini", "/mac-remote-desktop-ipad/": "ipad", "/mac-remote-desktop-iphone/": "iphone",
  "/mac-remote-desktop-android/": "android", "/claude-code-from-phone/": "claude", "/codex-from-phone/": "codex",
};

/** パスから、ページの短い名前を決める（英語は「en」を前に付ける） */
export function pageCode(pathname: string): string {
  let p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const en = p.startsWith("/en/");
  if (en) p = p.slice(3);
  const code = PAGES[p] ?? (p.startsWith("/news/") ? "news" : "other");
  return en ? `en${code}` : code;
}

/** 英小文字・数字・「-」「_」「.」だけにする */
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);

/** このページの URL と参照元から、来た元を決める。サイトの中を移動しただけなら null */
export function detectSource(href: string, referrer: string): Source | null {
  const url = new URL(href);
  const p = url.searchParams;
  const utm = clean(p.get("utm_source") ?? "");
  if (utm) return { source: utm, medium: clean(p.get("utm_medium") ?? "") || "unknown", campaign: clean(p.get("utm_campaign") ?? "") };
  if (!referrer) return { source: "direct", medium: "none", campaign: "" };
  let host: string;
  try { host = new URL(referrer).hostname; } catch { return null; }
  if (host === url.hostname) return null;
  const hit = REFERRERS.find(([re]) => re.test(host));
  if (hit) return { source: hit[1], medium: hit[2], campaign: "" };
  return { source: clean(host.replace(/^www\./, "")), medium: "referral", campaign: "" };
}

/** App Store の ct（40 文字まで）。サイトを通った人だと分かるように「site-」を付ける。並びは site-来た元-最初のページ-キャンペーン */
export const campaignToken = (s: Source) => ["site", s.source, s.page, s.campaign].filter(Boolean).join("-").slice(0, 40);

/** ストアのリンクに印を付けた URL を返す（ストアでないリンクは null） */
export function taggedStoreUrl(href: string, s: Source): string | null {
  let url: URL;
  try { url = new URL(href); } catch { return null; }
  if (url.hostname === "apps.apple.com" && url.pathname.includes(APP_ID)) {
    url.searchParams.set("pt", PROVIDER_TOKEN);
    url.searchParams.set("ct", campaignToken(s));
    url.searchParams.set("mt", url.searchParams.get("platform") === "mac" ? "12" : "8");
    return url.href;
  }
  if (url.hostname === "play.google.com" && url.pathname.startsWith("/store/apps/details")) {
    const ref = new URLSearchParams({ utm_source: s.source, utm_medium: s.medium, ...(s.campaign ? { utm_campaign: s.campaign } : {}), ...(s.page ? { utm_content: s.page } : {}) });
    url.searchParams.set("referrer", ref.toString());
    return url.href;
  }
  if (url.hostname === "apps.microsoft.com") {
    url.searchParams.set("cid", campaignToken(s));
    return url.href;
  }
  return null;
}

function remembered(): Source | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Source | null;
    return v && typeof v.source === "string" ? v : null;
  } catch { return null; }
}

export function CampaignLinks() {
  useEffect(() => {
    const detected = detectSource(location.href, document.referrer);
    const found = detected && { ...detected, page: pageCode(location.pathname) };
    const saved = remembered();
    // 外から（UTM 付き・ほかのサイトから）来たときは、それで上書きする（GA と同じ考え方）。
    // サイトの中の移動や、参照元の無い開き直しでは、このタブで覚えている来た元を使い続ける
    const source = found && found.source !== "direct" ? found : saved ?? found ?? { source: "direct", medium: "none", campaign: "", page: pageCode(location.pathname) };
    try { sessionStorage.setItem(KEY, JSON.stringify(source)); } catch { /* 保存できなくても、このページでは使う */ }

    const onPress = (e: Event) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const next = taggedStoreUrl(a.href, source);
      if (next && next !== a.href) a.href = next;
    };
    // click の前（capture）で書き換える。中クリック・右クリック（リンクのコピー）も対象
    const events = ["click", "auxclick", "contextmenu"] as const;
    events.forEach((t) => document.addEventListener(t, onPress, true));
    return () => events.forEach((t) => document.removeEventListener(t, onPress, true));
  }, []);
  return null;
}
