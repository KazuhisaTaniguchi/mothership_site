import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ALL_FAQ, FAQ_GROUPS } from "@/content/faq";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

// よくある質問（2026-12-11）。トップには 6 問だけを出し、全部はここに（中身は src/content/faq.ts）
export const metadata: Metadata = pageMeta({
  path: "/faq/",
  title: "よくある質問",
  description:
    "MOTHERSHIPのよくある質問。折りたたみスマホでの使い方、Claude CodeやCodexなどAIとの使い方、声で入力するのに必要なもの、外出先からの接続、安全、料金とライセンスについて。",
});

export default function Faq() {
  return (
    <main id="main">
      <JsonLd data={[breadcrumbLd([{ name: "MOTHERSHIP", path: "/" }, { name: "よくある質問", path: "/faq/" }]), faqLd(ALL_FAQ, "ja")]} />
    <section className="legal-hero" aria-labelledby="page-title">
      <div className="legal-hero-bg" aria-hidden="true"></div>
      <div className="wrap">
        <p className="pill pill-glass">よくある質問</p>
        <h1 id="page-title">よくある質問</h1>
        <p className="legal-hero-lead">折りたたみスマホ、AIとの使い方、声での入力、外から使うとき、安全、料金について。<br />答えが見つからないときは、<Link href="/contact/">お問い合わせ</Link>ください。</p>
      </div>
    </section>

    <section className="section faq" aria-label="質問と答え">
      <div className="wrap faq-wrap">
        {FAQ_GROUPS.map((g) => (
          <div key={g.group}>
            <h2 className="faq-group">{g.group}</h2>
            <div className="faq-list">
              {g.items.map((f) => (
                <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="section page-cta" aria-labelledby="page-cta-title">
      <div className="wrap">
        <div className="page-cta-inner">
          <h2 id="page-cta-title">まずは14日間、ぜんぶ試せます。</h2>
          <p>買い切り3,000円・月額なし。iPhone・iPad・Mac・Windows版を配信中です。</p>
          <Link className="btn btn-primary" href="/#download">14日間無料で試す <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
    </main>
  );
}
