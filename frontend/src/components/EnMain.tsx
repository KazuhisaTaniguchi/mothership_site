import type { EnPage } from "@/content/en/pages";
import { MICROSOFT_STORE_URL } from "./nav";

// 英語のページの本文。mock/design_en の <main> の HTML を、そのまま出す（scripts/sync-en.py が取り込んだもの）。
// 動き（HERO の一時停止、お問い合わせフォーム）は public/en/en.js（src/app/en/layout.tsx で読み込む）
export function EnMain({ page, html }: { page: EnPage; html?: string }) {
  // モックでは template の中身は表示されない。本番では掲載 URL があるときだけ本文に入れる。
  const storeHref = MICROSOFT_STORE_URL.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
  const content = (html ?? page.html).replace(
    /<template data-windows>([\s\S]*?)<\/template>/g,
    (_, fragment: string) => storeHref ? fragment.replaceAll('href="#microsoft-store"', () => `href="${storeHref}"`) : "",
  );
  return <main id="main" className={page.mainClass || undefined} dangerouslySetInnerHTML={{ __html: content }} />;
}
