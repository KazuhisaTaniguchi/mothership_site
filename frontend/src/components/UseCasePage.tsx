import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { SetupVideo } from "@/components/SetupVideo";
import { breadcrumbLd, faqLd } from "@/lib/seo";
import { USE_CASE_LINKS, type UseCase } from "@/content/usecases";
import { USE_CASE_LINKS_EN } from "@/content/usecases-en";

// 用途別のページの形（お知らせの記事と同じ組み方：見出しの帯＋本文）。
// 中身は src/content/usecases.ts（日本語）と usecases-en.ts（英語。URL は /en/…）
const T = {
  ja: { try: "App Storeで14日間無料で試す", terms: "そのあとは買い切り3,000円（税込）・月額なし・アカウント登録なし", home: "/", faq: "よくある質問", host: "MOTHERSHIP HOST（Mac用）を入れる", hostHref: "/#download", soon: "Google Playで近日公開", more: "ほかの使い方", top: "MOTHERSHIPのトップページ" },
  en: { try: "Try it free for 14 days on the App Store", terms: "Then a one-time purchase. No subscription, no account.", home: "/en/", faq: "FAQ", host: "Get MOTHERSHIP HOST for your Mac", hostHref: "/en/#download", soon: "Coming soon to Google Play", more: "More ways to use it", top: "MOTHERSHIP home" },
} as const;

// 日本語の h1 で、言葉の途中で折らない（2026-12-27）。文字は変えない（パンくず・構造化データは page.h1 の文字のまま）
// 「リモートデスクトップ」：なるべく全体を 1 行に置き、入りきらない幅では「リモート」と「デスクトップ」の間だけで折る
// 「iPadから」「iPhoneから」「Androidから」「スマホから」「Macを」「Mac miniを」「Claude Codeを」：途中で折らない（幅 390 で「iPadか / ら」「スマホ / から」「Mac / を」「Mac mini / を」と折れていた）
const KEEP = /(リモートデスクトップ|(?:iPad|iPhone|Android|スマホ)から|(?:Mac(?: mini)?|Claude Code)を)/;
function keepWords(h1: string) {
  if (!KEEP.test(h1)) return h1;
  return h1.split(KEEP).map((part, i) =>
    i % 2 === 0 ? (
      part
    ) : part === "リモートデスクトップ" ? (
      <span key={i} className="h1-keep">
        <span>リモート</span>
        <wbr />
        <span>デスクトップ</span>
      </span>
    ) : (
      <span key={i} className="h1-nobr">
        {part}
      </span>
    ),
  );
}

export function UseCasePage({ page }: { page: UseCase }) {
  const lang = page.lang ?? "ja";
  const t = T[lang];
  const path = lang === "en" ? `/en/${page.slug}/` : `/${page.slug}/`;
  const links = (lang === "en" ? USE_CASE_LINKS_EN : USE_CASE_LINKS).filter((l) => l.href !== path);
  return (
    <main id="main" className="page-main">
      <JsonLd data={[breadcrumbLd([{ name: "MOTHERSHIP", path: t.home }, { name: page.h1, path }]), faqLd(page.faq, lang)]} />
      <PageHero kicker={page.kicker} title={keepWords(page.h1)}>
        <p className="usecase-lead">{page.lead}</p>
        {/* 検索で来た人が、ページの頭で試せるように（2026-12-12。下のボタンと同じ行き先。来た元の印は CampaignLinks が付ける） */}
        {page.store && (
          <div className="usecase-hero-cta">
            <a className="btn btn-primary" href={page.store.href} target="_blank" rel="noopener noreferrer">{t.try} <span aria-hidden="true">→</span></a>
            <p>{t.terms}</p>
          </div>
        )}
      </PageHero>
      <article className="entry usecase">
        <div className="wrap">
          <figure className="usecase-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={page.image.src} alt={page.image.alt} width={page.image.width} height={page.image.height} loading="lazy" />
            <figcaption>{page.image.caption}</figcaption>
          </figure>
          <div className="entry-body">
            {page.sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {/* このサイトのファイル（src/content/usecases*.ts）に書いた HTML だけを出す */}
                <div dangerouslySetInnerHTML={{ __html: s.html }} />
                {s.video && <SetupVideo id={s.video} lang={lang} />}
              </section>
            ))}
            <section>
              <h2>{t.faq}</h2>
              {page.faq.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
          </div>
          <div className="usecase-cta">
            {page.store ? (
              <a className="btn btn-primary" href={page.store.href} target="_blank" rel="noopener noreferrer">{page.store.label} <span aria-hidden="true">→</span></a>
            ) : (
              <span className="pill pill-soft">{page.soon ?? t.soon}</span>
            )}
            {lang === "en" ? <a className="btn btn-ghost" href={t.hostHref}>{t.host}</a> : <Link className="btn btn-ghost" href={t.hostHref}>{t.host}</Link>}
          </div>
          <nav className="usecase-more" aria-label={t.more}>
            <p>{t.more}</p>
            <ul>
              {links.map((l) => (
                <li key={l.href}>{lang === "en" ? <a href={l.href}>{l.label}</a> : <Link href={l.href}>{l.label}</Link>}</li>
              ))}
              <li>{lang === "en" ? <a href={t.home}>{t.top}</a> : <Link href={t.home}>{t.top}</Link>}</li>
            </ul>
          </nav>
        </div>
      </article>
    </main>
  );
}
