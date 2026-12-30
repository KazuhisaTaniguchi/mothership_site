/* eslint-disable @next/next/no-img-element -- 静的書き出し（output: "export"）なので、画像はそのまま <img> で出す */
import type { Metadata } from "next";
import Link from "next/link";
import { APP_STORE_URL, MAC_APP_STORE_URL, MICROSOFT_STORE_URL } from "@/components/nav";
import { PromoVideo } from "@/components/PromoVideo";
import { faqLd, pageMeta, promoVideoLd, siteLd } from "@/lib/seo";
import { getAllPosts } from "@/lib/wordpress";
import { USE_CASE_LINKS } from "@/content/usecases";
import { ALL_FAQ, TOP_FAQ } from "@/content/faq";

// トップページ（LP）。mock/design/index.html の <main> をそのまま JSX にしたもの（2026-12-11：16 段を 7 段に組み替え。外した段は /features/・/faq/ へ。Obsidian「LP改善の相談（2026-12-11）」）（原稿は mock/contents/lp-content.md の第2版。
// 2026-11-21 から、Obsidian の「LPとSEOの方針（折りたたみスマホ×MacのAI）」に合わせて、主役を折りたたみスマホに変えた）。
// モックで赤い枠の「未確定：…」を付けた所（Mac のロック解除 2 か所）は、
// 対応を確かめるまで、いま確かな文だけを出している（くわしくは mock/contents/README.md の未確定事項 5・7）。
export const metadata: Metadata = pageMeta({
  path: "/",
  absolute: true,
  title: "Macのリモートデスクトップ｜iPhone・iPad・Androidから操作｜MOTHERSHIP",
  description:
    "iPhone・iPad・Androidのスマホやタブレット、Windows PCから、家のMacやMac miniをリモートデスクトップで操作。端末の形に合わせた画面で文字がくっきり読め、Claude CodeやCodexなどMacのAIの進み具合を外出先から確かめて、指示は声で。折りたたみスマホにも対応。買い切り・月額なし、14日間無料。",
});

// 検索エンジン向けの構造化データ（アプリの情報と、よくある質問）。よくある質問は src/content/faq.ts の、トップに出す 6 問
const STRUCTURED_DATA = [
  ...siteLd("ja"),
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "MOTHERSHIP",
    "alternateName": "MOTHERSHIP REMOTE",
    "inLanguage": "ja",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Android 13+, iOS 27+, iPadOS 27+, macOS 15+, Windows 11",
    "description": "iPhone・iPad・Android・別のMac・Windows PCから、家のMacを操作するリモートデスクトップアプリ。端末と同じ形の画面をMacに足すので、文字が縮まずに読めます。声の入力にも対応（Aqua Voice・Wispr Flowなどの音声入力アプリを使用）。買い切り・月額なし。14日間、すべての機能を無料で試せます。",
    "url": "https://mothershipremote.com/",
    "image": "https://mothershipremote.com/og.png",
    "offers": {
      "@type": "Offer",
      "price": "3000",
      "priceCurrency": "JPY"
    }
  },
  promoVideoLd("ja"),
  faqLd(TOP_FAQ, "ja"),
];

// HERO の折りたたみスマホを、見えたときに 1 回だけ開くスクリプト（mock/design/index.html と同じ。CSS は lp.css の「開くアニメ」）
const HERO_FOLD_JS = "(function(){var el=document.querySelector('.hero-shot .hshot');if(!el||!('IntersectionObserver' in window))return;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('mothership-motion-paused')==='1')return;}catch(e){}el.classList.add('is-armed');var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){el.classList.add('is-play');io.disconnect();}},{threshold:.5});io.observe(el);})();";

export default async function Home() {
  // 最新のお知らせ（WordPress の投稿の新しい順に 3 件。2026-12-12 にオーナーの依頼で 1 件から 3 件に戻した）。ビルドのときに読む。投稿が変わると、WordPress からの合図でサイトが作り直される
  const latestPosts = (await getAllPosts()).slice(0, 3);

  return (
  <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />

    {/* S1 HERO（2026-12-11 作り直し）：いちばん上で製品の種類、見出しの下で「何から何を操作するか」。絵はアプリの実際の画面（家のMac＋開いた折りたたみスマホで「許可する」。2026-12-11 夜にiPhoneから差し替え） */}
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="pill pill-glass hero-label">リモートデスクトップアプリ</p>
          <h1 id="hero-title">スマホでも読める、<br /><span className="grad-text">リモートデスクトップ。</span></h1>
          <p className="hero-lead"><span className="nb">iPhone・iPad・別のMac・</span><span className="nb">Windows PCから、</span><span className="nb">家のMacを操作できます。</span><br /><span className="nb">端末と同じ形の画面をMacに足すので、</span><span className="nb">文字が縮みません。</span></p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#download">14日間無料で試す <span aria-hidden="true">→</span></a>
            <a className="hero-textlink" href="#movie" data-promo-play=""><span className="sv-ico-play" aria-hidden="true"></span>60秒の動画で見る</a>
          </div>
          <p className="hero-note">買い切り3,000円・月額なし。<br /><b>iPhone・iPad・Mac・Windows版を配信中。</b><span className="nb">Android版は近日公開。</span></p>
        </div>
        <figure className="hero-shot">
          <div className="hshot" suppressHydrationWarning>
            <div className="hshot-box" aria-hidden="true"><img src="/images/lp/mac-box.svg" alt="" width="300" height="168" /></div>
            <div className="hshot-mac"><div className="hshot-scr"><img src="/images/lp/mac-ja.jpg" alt="家のMacの画面。AIに頼んだ作業のやり取りと、作ったページのプレビューが並んでいる" width="1400" height="875" /></div><i className="hshot-neck"></i><i className="hshot-foot"></i></div>
            <div className="hshot-fold"><div className="hshot-fbody"><div className="hshot-fscr"><img className="hshot-fimg is-closed" src="/images/lp/fold-closed-ja.jpg" alt="" width="687" height="1000" /><img className="hshot-fimg is-open" src="/images/lp/fold-approve-ja.jpg" alt="開いた折りたたみスマホに映したMacの画面。AIの「変更を保存しますか？」に、「許可する」をタップするところ" width="1600" height="1125" /><i className="hshot-crease"></i><span className="hshot-ring" aria-hidden="true"></span></div></div></div>
            <span className="hshot-chip is-mac" aria-hidden="true">家のMac</span>
            <span className="hshot-chip is-fold is-closed-label" aria-hidden="true">閉じた折りたたみスマホ</span>
            <span className="hshot-chip is-fold is-open-label" aria-hidden="true">開いた折りたたみスマホ</span>
            <span className="hshot-chip is-tap" aria-hidden="true">「許可する」をタップ</span>
          </div>
          <figcaption className="hero-shot-cap">実際のアプリの画面です（Macの中身は撮影用の見本。端末と本体の絵はイメージ）</figcaption>
        </figure>
        {/* 折りたたみスマホ：閉じた → 開いた を、見えたときに 1 回だけ（2026-12-12、案B） */}
        <script dangerouslySetInnerHTML={{ __html: HERO_FOLD_JS }} />
      </div>
    </section>

    {/* 紹介動画（2026-12-27）：PC は横長、スマホは縦長。1 画面目の「60秒の動画で見る」の行き先。動画のすぐ下に試すボタン（ここからダウンロードの段まで、試すボタンが無かったため） */}
    <section className="section promo" id="movie" aria-labelledby="movie-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="kicker">紹介動画</p>
          <h2 className="section-title" id="movie-title"><span className="nb">家のMacを、</span><span className="nb">外から動かす60秒。</span></h2>
          <p className="section-lead">AIの確認に答えて、声で次を頼む。<span className="nb">はじめ方まで、1本で分かります。</span></p>
        </div>
        <PromoVideo />
        <div className="promo-cta">
          <a className="btn btn-primary" href="#download" data-promo-cta="">14日間無料で試す <span aria-hidden="true">→</span></a>
          <p className="promo-price">買い切り3,000円・月額なし</p>
        </div>
        <p className="promo-note">画面はイメージです。ナレーションはAI音声です。</p>
      </div>
    </section>

    {/* S2 3つの柱（2026-12-11）：悩み・場面の流れ・特長・声で書く・比べる表を、この 1 つにまとめた。開く → 押す → 話す。絵はアプリの実際の画面。くわしい説明は「機能一覧」（/features/）へ */}
    <section className="section promise" id="features" aria-labelledby="promise-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="kicker">MOTHERSHIPでできること</p>
          <h2 className="section-title" id="promise-title">見て、動かして、<br className="sp" />話すだけ。</h2>
          <p className="section-lead">家のMacの画面が、そのまま手もとに。<span className="nb">出先からは、こう使います。</span></p>
        </div>
        <div className="promise-grid">
          <article className="card step-card">
            <div className="step-shot"><img src="/images/lp/ipad-sent-ja.jpg" alt="iPadに映したMacの画面。AIとのやり取りと、作ったページが並んで読める" width="975" height="1300" loading="lazy" /></div>
            <p className="step-no">1　開く</p>
            <h3>くっきり見える</h3>
            <p>アプリでMacをタップすると、Macの画面が手もとに映ります。デバイスと同じ形のモニターをMacに1枚足すので、小さな文字まで、そのまま読めます。</p>
          </article>
          <article className="card step-card" id="touch">
            <div className="step-shot is-approve"><img src="/images/lp/iphone-approve-ja.jpg" alt="iPhoneに映したMacの画面。AIの確認に「許可する」を押すところ" width="598" height="1300" loading="lazy" /></div>
            <p className="step-no">2　押す</p>
            <h3>指で動かす</h3>
            <p>AIが確認を待っていたら、「許可する」を指で押すだけ。触った場所が、そのままクリックになります。2本指でスクロール、3本指で窓の一覧。</p>
          </article>
          <article className="card step-card" id="voice">
            <div className="step-shot is-voice"><img src="/images/lp/iphone-voice-ja.jpg" alt="iPhoneの声の入力。話した文が、Macの入力欄に入っている" width="598" height="1300" loading="lazy" /></div>
            <p className="step-no">3　話す</p>
            <h3>声で書く</h3>
            <p>🎤を押しながら話すと、Macの入力欄に文字が入ります。長い指示も、キーボードを出さずに送れます。</p>
            <p className="step-need">声の入力には、Aqua Voice・Wispr FlowなどのMacの音声入力アプリ（Mac標準の音声入力も可）と、無料の「BlackHole 2ch」が要ります。</p>
          </article>
        </div>
        <aside className="callout promise-callout">
          <h3>AIの作業を見守るのにも。</h3>
          <p>MOTHERSHIPは、Macの画面をそのまま映して動かすアプリです。Claude CodeやCodexなどターミナルで動くAIも、エディターのAIも、ブラウザーのAIも、いつもの画面のまま使えます。AIの側の設定や、アカウントの連携は要りません。</p>
        </aside>
        <p className="note center">AIが止まったことを知らせる機能はありません。気になったときに開いて、確かめる使い方です。</p>
        <p className="promise-more"><Link className="btn btn-ghost" href="/features/">できることを、くわしく見る <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>

    <section className="section forms" id="fold" aria-labelledby="forms-title">
      <div className="wrap">
        <div className="section-head center">
          <p className="kicker">折りたたみスマホで</p>
          <h2 className="section-title" id="forms-title">形を変えると、<br className="sp" />画面も変わる。</h2>
          <p className="section-lead">閉じて、開いて、折って。どの形でも、MOTHERSHIPはMacの画面を端まで映します。</p>
        </div>
        {/* 実際の画面（2026-12-11）：閉じたまま片手で／開いて大きく。下の 4 枚の図は、形ごとの動き */}
        <figure className="fm-real">
          <div className="fmr">
            <div className="fmr-closed"><span className="fmr-chip is-closed" aria-hidden="true">閉じたまま、片手で</span><div className="fmr-scr"><img src="/images/lp/fold-closed-ja.jpg" alt="閉じた折りたたみスマホの外側の画面に映したMacの画面。AIの確認に「許可する」が押せる" width="687" height="1000" loading="lazy" /></div></div>
            <div className="fmr-open"><span className="fmr-chip is-open" aria-hidden="true">開いて、大きく</span><div className="fmr-scr"><img src="/images/lp/fold-approve-ja.jpg" alt="開いた折りたたみスマホに映したMacの画面。AIとのやり取りと、作ったページが左右に並ぶ" width="1600" height="1125" loading="lazy" /><i className="fmr-crease"></i></div></div>
          </div>
          <figcaption className="fm-real-cap">iPhone Duo（iOS版）の実際の画面です（Macの中身は撮影用の見本。端末の枠はイメージ）</figcaption>
        </figure>
        <div className="forms-grid">
          <article className="fm fm-cover">
            <div className="fm-fig" role="img" aria-label="Macの画面がカバー画面いっぱいに映り、親指で確認ボタンを押す。左下の≡で音声入力のバーを開き、マイクを押す。">
              <div className="fm-in" aria-hidden="true">
                <div className="fm-dev">
                  <div className="fm-desk">
                    <div className="fm-ai"><b>AI</b><div className="fm-confirm">
                      <span>確認</span><i className="fm-confirm-check">✓</i><i className="fm-tap fm-tap-confirm"></i>
                    </div></div>
                    <i className="fm-w2"></i>
                  </div>
                  <div className="fm-voice">
                    <span className="fm-grip">≡</span>
                    <span className="fm-voice-keys"><span className="fm-mic">🎤</span><span>⌫</span><span>↵</span><span>⇥</span><span>⌘C</span><span>⌘V</span></span>
                    <i className="fm-tap fm-tap-grip"></i><i className="fm-tap fm-tap-mic"></i>
                  </div>
                  <div className="fm-connection"><span className="fm-grip">≡</span></div>
                </div>
              </div>
            </div>
            <p className="fm-tag">閉じたまま</p>
            <h3>ポケットから出して、まず確かめる。</h3>
            <p>カバー画面いっぱいに、Macの画面。片手でそのままタップして、進み具合を確かめられます。</p>
          </article>
          <article className="fm fm-open"><div className="fm-fig" role="img" aria-label="開いた折りたたみスマホの図。広げた画面いっぱいに、Macの画面が映っている"><div className="fm-in" aria-hidden="true"><div className="fm-dev"><div className="fm-desk"><i className="fm-w2"></i></div><i className="fm-hinge"></i></div></div></div><p className="fm-tag">開く</p><h3>開けば、Macがこの画面の形になる。</h3><p>Macの中に、広げた画面と同じ形のモニターを用意。文字が、そのままの大きさで読めます。</p></article>
          <article className="fm fm-table">
            <div className="fm-fig" role="img" aria-label="半分に折って机に置いた折りたたみスマホ。上下の画面をまたいで、Macの画面が続いている。">
              <div className="fm-in" aria-hidden="true">
                <div className="fm-top"><div className="fm-desk"><i className="fm-w2"></i></div></div>
                <div className="fm-bot"><div className="fm-desk"><i className="fm-w2"></i></div></div>
              </div>
            </div>
            <p className="fm-tag">半分に折って置く</p>
            <h3>机に置いても、画面いっぱい。</h3>
            <p>上下にわたって、Macの画面が映ります。Androidでは、設定「半分開いたときの画面」で分けると、下をトラックパッドとキーボードにできます。</p>
          </article>
          <article className="fm fm-book">
            <div className="fm-fig" role="img" aria-label="本のように持った折りたたみスマホ。左右の画面をまたいで、Macの画面が続いている。">
              <div className="fm-in" aria-hidden="true">
                <div className="fm-left"><div className="fm-desk"><i className="fm-w2"></i></div></div>
                <div className="fm-right"><div className="fm-desk"><i className="fm-w2"></i></div></div>
              </div>
            </div>
            <p className="fm-tag">本のように持つ</p>
            <h3>見開きいっぱいに、Macの画面。</h3>
            <p>左右にわたって、Macの画面が映ります。Androidでは、設定で分けると、片方をトラックパッドとキーボードにできます。</p>
          </article>
        </div>
        <p className="note center">図はイメージです（実際の画面とは異なります）。Galaxy Z Fold7で動作を確認しています。Androidでは、図の表示は次のバージョンからです（Android版は近日公開）。</p>
      </div>
    </section>

    {/* S4 いつものMacを（2026-12-11）：買う前に確かめたいことを 4 つだけ。図つきの説明は「機能一覧」へ */}
    <section className="section brief" aria-labelledby="brief-title">
      <div className="wrap">
        <div className="section-head center">
          <h2 className="section-title" id="brief-title">いつものMacを、<br className="sp" />いつもどおりに。</h2>
          <p className="section-lead">買う前に確かめたいことを、4つだけ。</p>
        </div>
        <ul className="brief-list">
          <li><b>見せたくない画面は、隠す</b><span>家のMacの画面を黒くしたまま、手もとにだけ映せます。</span></li>
          <li><b>Mac配列のキーボードと日本語入力</b><span>⌘や⌥がそろったキーボード。日本語は、Macの変換でも、スマホのキーボードでも。</span></li>
          <li><b>コピー・ファイル・音</b><span>コピーした文字や画像、ファイル、Macの音を、手もとでも。</span></li>
          <li><b>直接つなぐ</b><span>画面と操作は、MOTHERSHIPのサーバーを通りません。通信は暗号化されます。</span></li>
        </ul>
        <p className="brief-more"><Link className="btn btn-ghost" href="/features/#others">そのほかの機能を見る <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>

      <section className="section how" id="how" aria-labelledby="how-title">
        {/* 図で使い回す絵（ロゴの印と、QR コードふうの模様。模様は本物の QR コードではない） */}
        <svg className="svg-defs" aria-hidden="true"><symbol id="hs-mark" viewBox="0 0 128 128"><path d="M60 28 22 86 49 80 60 91 60 75 48 70 60 54Z" fill="#fff"/><path d="M68 28 106 86 79 80 68 91 68 75 80 70 68 54Z" fill="#a8f8ff"/><path d="M64 86 72 98 64 105 56 98Z" fill="#fff"/></symbol><symbol id="hs-qr" viewBox="0 0 19 19"><path d="M0 0h7v1h-7zM8 0h2v1h-2zM12 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM12 1h1v1h-1zM18 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM14 2h3v1h-3zM18 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h1v1h-1zM14 3h3v1h-3zM18 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h3v1h-3zM18 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM12 5h1v1h-1zM18 5h1v1h-1zM0 6h7v1h-7zM9 6h1v1h-1zM12 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM0 8h3v1h-3zM4 8h1v1h-1zM7 8h1v1h-1zM9 8h3v1h-3zM13 8h2v1h-2zM16 8h2v1h-2zM1 9h1v1h-1zM6 9h1v1h-1zM8 9h2v1h-2zM11 9h1v1h-1zM13 9h1v1h-1zM18 9h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM13 10h2v1h-2zM16 10h1v1h-1zM18 10h1v1h-1zM8 11h2v1h-2zM11 11h3v1h-3zM15 11h2v1h-2zM0 12h7v1h-7zM10 12h3v1h-3zM15 12h4v1h-4zM0 13h1v1h-1zM6 13h1v1h-1zM10 13h4v1h-4zM0 14h1v1h-1zM2 14h3v1h-3zM6 14h1v1h-1zM9 14h1v1h-1zM14 14h3v1h-3zM18 14h1v1h-1zM0 15h1v1h-1zM2 15h3v1h-3zM6 15h1v1h-1zM8 15h10v1h-10zM0 16h1v1h-1zM2 16h3v1h-3zM6 16h1v1h-1zM9 16h5v1h-5zM18 16h1v1h-1zM0 17h1v1h-1zM6 17h1v1h-1zM8 17h3v1h-3zM12 17h2v1h-2zM16 17h1v1h-1zM18 17h1v1h-1zM0 18h7v1h-7zM12 18h3v1h-3zM18 18h1v1h-1z" fill="#14203a"/></symbol></svg>
        <div className="wrap">
          <div className="section-head center">
            <p className="kicker">使い方</p>
            <h2 className="section-title" id="how-title">はじめかたは、<br className="sp" />3ステップ。</h2>
            <p className="section-lead">家のWi-Fiなら、この3つで使いはじめられます。</p>
          </div>

          <ol className="how-steps">
            <li className="hs hs-1">
              <div className="hs-fig" role="img" aria-label="MacにMOTHERSHIP HOSTを入れると、メニューバーにアイコンが出る。続けて「画面収録」と「アクセシビリティ」の2つの許可をオンにする様子">
                <div className="hs-in" aria-hidden="true">
                  <div className="hs-lap">
                    <div className="hs-scr">
                      <div className="hs-mbar"><i></i><b></b><b></b><b></b><span className="hs-tray"><svg viewBox="0 0 128 128"><use href="#hs-mark"/></svg></span><u></u><u></u></div>
                      <span className="hs-app"><svg viewBox="0 0 128 128"><use href="#hs-mark"/></svg></span>
                      <div className="hs-perm"><p><span>画面収録</span><i className="hs-tg"></i></p><p><span>アクセシビリティ</span><i className="hs-tg"></i></p></div>
                      <svg className="hs-cur" viewBox="0 0 12 16"><path d="M1 1v12l3.2-2.8 2 4.6 2-.9-2-4.5H11z" fill="#14203a" stroke="#fff" strokeWidth="1" strokeLinejoin="round"/></svg>
                    </div>
                    <div className="hs-base"></div>
                  </div>
                </div>
              </div>
              <div className="hs-head"><span className="hs-n"><b>1</b><i>✓</i></span><h3>Macに入れる</h3></div>
              <p>MOTHERSHIP HOSTを入れて、案内にそって2つの許可をオンにします。</p>
            </li>
            <li className="hs hs-2">
              <div className="hs-fig" role="img" aria-label="Macに表示したQRコードを、スマホのMOTHERSHIPで読み取って登録する様子">
                <div className="hs-in" aria-hidden="true">
                  <div className="hs-lap">
                    <div className="hs-scr">
                      <div className="hs-mbar"><i></i><b></b><b></b><b></b><span className="hs-tray"><svg viewBox="0 0 128 128"><use href="#hs-mark"/></svg></span><u></u><u></u></div>
                      <div className="hs-qrcard"><b>端末を追加</b><svg viewBox="0 0 19 19"><use href="#hs-qr"/></svg></div>
                    </div>
                    <div className="hs-base"></div>
                  </div>
                  <div className="hs-ph">
                    <div className="hs-cam">
                      <span className="hs-qrs"><svg viewBox="0 0 19 19"><use href="#hs-qr"/></svg></span>
                      <span className="hs-find"><i></i><i></i><i></i><i></i></span>
                      <span className="hs-scan"></span>
                      <span className="hs-okb">✓</span>
                      <em>QRコードを読み取る</em>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hs-head"><span className="hs-n"><b>2</b><i>✓</i></span><h3>QRコードを読む</h3></div>
              <p>デバイスにMOTHERSHIPを入れて、MacのQRコードを読み取ります。</p>
            </li>
            <li className="hs hs-3">
              <div className="hs-fig" role="img" aria-label="スマホに登録済みのMacが出て、「つなぐ」をタップすると、Macの画面がスマホに映る様子">
                <div className="hs-in" aria-hidden="true">
                  <div className="hs-lap">
                    <div className="hs-scr">
                      <div className="hs-mbar"><i></i><b></b><b></b><b></b><span className="hs-tray"><svg viewBox="0 0 128 128"><use href="#hs-mark"/></svg></span><u></u><u></u></div>
                      <span className="hs-w hs-w1"><b></b><i></i><i></i><i></i></span><span className="hs-w hs-w2"><b></b><em><i></i><i></i><i></i><i></i></em></span>
                    </div>
                    <div className="hs-base"></div>
                  </div>
                  <span className="hs-wifi"><i></i><i></i><i></i></span>
                  <div className="hs-ph">
                    <div className="hs-list">
                      <p>登録済みのMac</p>
                      <span className="hs-search"><i></i><i></i><i></i></span>
                      <div className="hs-row"><b>Mac mini</b><small>自宅のMac</small><em>つなぐ</em></div>
                    </div>
                    <div className="hs-desk"><span className="hs-w hs-w1"><b></b><i></i><i></i><i></i></span><span className="hs-w hs-w2"><b></b><em><i></i><i></i><i></i><i></i></em></span></div>
                  </div>
                </div>
              </div>
              <div className="hs-head"><span className="hs-n"><b>3</b><i>✓</i></span><h3>つなぐ</h3></div>
              <p>タップすると、Macの画面が手もとに。同じWi-Fiなら、Macは自動で見つかります。</p>
            </li>
          </ol>
          <p className="how-note">イメージです（実際の画面とは異なります）</p>
          <p className="how-more"><Link className="btn btn-ghost" href="/help/">くわしい手順は、ヘルプへ <span aria-hidden="true">→</span></Link></p>
        <p className="how-prep-line">外から使うには<b>Tailscale</b>（個人なら無料）を、声で書くには<b>音声入力アプリ</b>（Aqua Voiceなど6つから選べます）と<b>BlackHole 2ch</b>を用意します。出かける前に、MOTHERSHIP HOSTの「待機中もMacをスリープさせない」をオンに。<Link href="/help/#outside">準備の動画と手順を見る</Link></p>

        </div>
      </section>

    {/* S6 よくある質問（2026-12-11）：6 問だけ。全部の質問は /faq/ */}
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-wrap">
        <h2 className="section-title center" id="faq-title">よくある質問</h2>
        <div className="faq-list">
          {TOP_FAQ.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
        <p className="faq-more"><Link className="btn btn-ghost" href="/faq/">すべての質問を見る（{ALL_FAQ.length}問） <span aria-hidden="true">→</span></Link></p>
      </div>
    </section>

    {/* S7 試す・料金・ダウンロード（2026-12-11：対応デバイス・料金・ダウンロードを 1 つに。主ボタン「14日間無料で試す」の行き先）。 Android は、配信を始めたらカードの「近日公開」をボタンに変え、リードと下の案内の文も直す */}
    <section className="section download" id="download" aria-labelledby="download-title">
      <div className="wrap">
        <div className="download-panel">
          <p className="dl-kicker">試す・料金・ダウンロード</p>
          <h2 className="section-title center" id="download-title"><span className="nb">Macに任せて、</span><span className="nb">出かけよう。</span></h2>
          <p className="section-lead center">入れるのは、家のMacに1つと、手もとの端末（iPhone・iPad・別のMac・Windows PC）に1つです。</p>
          <div className="dl-price" id="pricing">
            <p className="dl-price-num">3,000<span>円</span><small>税込・買い切り</small></p>
            <ul className="dl-price-list">
              <li>はじめてMacにつないだ日から14日間、すべての機能を無料で試せます。</li>
              <li>{`月額料金はありません。一度の購入${MICROSOFT_STORE_URL && "（App Store・Google Play）"}で、Macを3台まで使えます。`}</li>
              <li>MOTHERSHIPのアカウント登録は不要。購入はアプリの中から（App Store・Google Play・Microsoft Storeの決済）。</li>
              <li>Microsoft Storeでの購入は、Windows版からつなぐときに使えます。</li>
            </ul>
          </div>
          <p className="dl-req">外出先からつなぐには、Macと手もとの端末に<b>Tailscale</b>が要ります。声で入力するには、Macに<b>音声入力アプリ</b>（Aqua Voice・Wispr Flow・Handy・VoiceInk・Superwhisper・Mac標準の音声入力のどれか）と<b>BlackHole 2ch</b>を用意します。</p>
          <div className="dl-groups">
            <div className="dl-group is-host">
              <h3 className="dl-gtitle"><span className="dl-num">1</span>家のMacに<small>操作されるMacに入れます</small></h3>
              <div className="dl is-primary"><h4>MOTHERSHIP HOST</h4><p>このサイトから・macOS 14以降</p><p>Appleシリコン・Intel搭載のMacに対応</p><p className="dl-ver">バージョン 1.1.4・26 MB</p><a className="btn btn-primary dl-get" href="/downloads/MothershipHost-1.1.4.dmg" download>HOSTをダウンロード <span aria-hidden="true">↓</span></a></div>
            </div>
            <div className="dl-group">
              <h3 className="dl-gtitle"><span className="dl-num">2</span>手もとの端末を選ぶ<small>使う端末にだけ、「MOTHERSHIP」を入れます</small></h3>
              <div className="dl-row">
                <div className="dl"><h4>iPhone・iPad</h4><p>App Store</p><p>iOS 27・iPadOS 27以降</p><a className="btn btn-primary dl-get" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">App Storeで見る <span aria-hidden="true">→</span></a></div>
                <div className="dl"><h4>別のMac</h4><p>Mac App Store</p><p>macOS 15以降</p><a className="btn btn-primary dl-get" href={MAC_APP_STORE_URL} target="_blank" rel="noopener noreferrer">Mac App Storeで見る <span aria-hidden="true">→</span></a></div>
                {MICROSOFT_STORE_URL && <div className="dl"><h4>Windows</h4><p>Microsoft Store</p><p>Windows 11（x64・Arm64）</p><a className="btn btn-primary dl-get" href={MICROSOFT_STORE_URL} target="_blank" rel="noopener noreferrer">Microsoft Storeで見る <span aria-hidden="true">→</span></a></div>}
                <div className="dl"><h4>Android</h4><p>Google Play</p><p>スマホ・タブレットに対応<br />（同じアプリ）</p><span className="pill pill-ghost soon">近日公開</span></div>
              </div>
            </div>
          </div>
          <p className="fine center">最初に、家のMac（操作されるMac）へ「MOTHERSHIP HOST」を入れてください。そのあとで、手もとの端末に「MOTHERSHIP」を入れます。Windows PCからMacを操作することはできますが、操作される側はMacだけです（WindowsやLinuxのパソコンを操作することはできません）。試用期間が終わると、購入するまでデバイスから接続できなくなります。機種を変えても、「購入を復元」で引き継げます（Windows版は、同じMicrosoftアカウントで）。Androidのアプリは、配信を始めたらお知らせでご案内します。</p>
        </div>
        <p className="usecase-links"><span>使い方から探す：</span>{USE_CASE_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</p>
      </div>
    </section>

      {/* 最新のお知らせ：いちばん新しい 1 件のタイトルだけ。0 件のときは、この節ごと出さない */}
      {latestPosts.length > 0 && (
        <section className="section latest-news" aria-labelledby="latest-news-title">
          <div className="wrap latest-news-inner">
            <div className="latest-news-head">
              <p className="kicker">NEWS</p>
              <h2 id="latest-news-title">お知らせ</h2>
            </div>
            <ul className="latest-news-list">
              {latestPosts.map((post) => (
                <li key={post.databaseId}><Link href={`/news/${post.databaseId}/`}>{post.title}</Link></li>
              ))}
            </ul>
            <Link className="btn btn-ghost latest-news-more" href="/news/">お知らせ一覧へ <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      )}
    </main>
  );
}
