import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { MICROSOFT_STORE_URL } from "@/components/nav";
import { pageMeta } from "@/lib/seo";
import { EMPTY_PARAM, getAllPages, toPlainText, uriToSegments, type Page } from "@/lib/wordpress";

// 固定ページは WordPress の URL のまま（例：/sample-page/、親子なら /company/about/）
// Next.js に専用のページがある URL は、ここでは作らない（同じ URL を 2 回書き出さないため）
//   news：お知らせ（src/app/news/）
//   terms-of-service：利用規約（src/app/terms-of-service/。WordPress の固定ページは空のまま）
//   contact：お問い合わせ（src/app/contact/。WordPress の固定ページ「お問い合わせ窓口」は使わない）
//   privacy-policy：プライバシーポリシー（src/app/privacy-policy/。WordPress の固定ページは空のまま）
//   commercial-transactions：特定商取引法に基づく表記（src/app/commercial-transactions/。WordPress の固定ページは空のまま）
const DEDICATED_ROUTES = new Set(["news", "terms-of-service", "contact", "privacy-policy", "commercial-transactions", "help", "mac-remote-desktop-ipad", "mac-remote-desktop-iphone", "mac-remote-desktop-android", "mac-mini-remote-desktop", "claude-code-from-phone", "codex-from-phone"]);

// 英語の配信案内は、Windows 版の掲載 URL が決まったビルドから書き出す。
const EN_DISTRIBUTION_SLUG = ["en", "commercial-transactions"];
const isEnDistribution = (slug: string[]) =>
  Boolean(MICROSOFT_STORE_URL) && slug.join("/") === EN_DISTRIBUTION_SLUG.join("/");
const EN_DISTRIBUTION_TITLE = "Distribution information";

// ビルド中に何度も読み込まないよう、1 回の結果を使い回す
let pagesCache: Promise<Page[]> | null = null;
const pages = () => (pagesCache ??= getAllPages());

const findPage = async (slug: string[]) => {
  const path = slug.map((s) => decodeURIComponent(s)).join("/");
  return (await pages()).find((p) => uriToSegments(p.uri).join("/") === path) ?? null;
};

export async function generateStaticParams() {
  const params = (await pages())
    .map((p) => uriToSegments(p.uri))
    .filter((slug) => slug.length > 0 && !DEDICATED_ROUTES.has(slug[0]) && !isEnDistribution(slug))
    .map((slug) => ({ slug }));
  // 静的書き出しでは、0 件だとビルドが止まる。固定ページが無いときは仮の 1 件（中身は 404）を書き出す
  if (params.length === 0) params.push({ slug: [EMPTY_PARAM] });
  if (MICROSOFT_STORE_URL) params.push({ slug: EN_DISTRIBUTION_SLUG });
  return params;
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (isEnDistribution(slug)) {
    return pageMeta({
      lang: "en",
      path: "/commercial-transactions/",
      both: false,
      title: EN_DISTRIBUTION_TITLE,
      description: "How to get MOTHERSHIP REMOTE and MOTHERSHIP HOST.",
    });
  }
  const page = await findPage(slug);
  if (!page) return {};
  return pageMeta({ path: `/${slug.join("/")}/`, both: false, title: page.title, description: toPlainText(page.content) });
}

export default async function FixedPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  if (isEnDistribution(slug)) {
    return (
      <main id="main" className="page-main">
        <PageHero title={EN_DISTRIBUTION_TITLE} />
        <article className="entry">
          <div className="wrap">
            <div className="entry-body">
              <h2>Where to get the apps</h2>
              <ul>
                <li>Windows PC (Windows 11, x64 or Arm64) — MOTHERSHIP REMOTE is distributed through the <a href={MICROSOFT_STORE_URL}>Microsoft Store</a>.</li>
                <li>iPhone and iPad — App Store.</li>
                <li>Mac as a device to connect from — Mac App Store.</li>
                <li>Mac to control — <Link href="/en/#download">Download MOTHERSHIP HOST from this site</Link>.</li>
              </ul>
              {/* 言語の切り替えでは、lang="ja" の HTML を読み込み直す。 */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <p><a href="/commercial-transactions/" hrefLang="ja">Read the full legal notice in Japanese</a>.</p>
            </div>
          </div>
        </article>
      </main>
    );
  }
  const page = await findPage(slug);
  if (!page) notFound();

  return (
    <main id="main" className="page-main">
      <PageHero title={page.title} />
      <article className="entry">
        <div className="wrap">
          {/* 本文は WordPress の管理者が書いた HTML（WPGraphQL で整形済み） */}
          <div className="entry-body" dangerouslySetInnerHTML={{ __html: page.content ?? "" }} />
        </div>
      </article>
    </main>
  );
}
