import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { USE_CASE_LINKS } from "@/content/usecases";
import { MICROSOFT_STORE_URL } from "@/components/nav";

// 機能一覧（2026-12-11）。トップ（LP）を短くしたときに外した段（特長・声で書く・場面の流れ・Macは起きたまま・そのほかの機能・対応デバイス）を、そのまま移したもの。
// 英語は mock/design_en/features.html。日本語のモックは mock/design/features.html
export const metadata: Metadata = pageMeta({
  path: "/features/",
  title: "機能一覧｜見え方・指での操作・声で入力・外出先での安心",
  description:
    "MOTHERSHIPの機能を、図でくわしく説明します。デバイスと同じ形の画面で文字がくっきり読める仕組み、指での操作、Aqua Voiceなどを使う声の入力、外出先でMacの画面を隠す機能、Mac配列のキーボードと日本語入力、コピー・ファイル・音、対応デバイス。",
});

export default function Features() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbLd([{ name: "MOTHERSHIP", path: "/" }, { name: "機能一覧", path: "/features/" }])} />
    <section className="legal-hero" aria-labelledby="page-title">
      <div className="legal-hero-bg" aria-hidden="true"></div>
      <div className="wrap">
        <p className="pill pill-glass">機能一覧</p>
        <h1 id="page-title">MOTHERSHIPで、できること</h1>
        <p className="legal-hero-lead">見え方、指での操作、声での入力、外出先での安心。<br />トップページで紹介しきれない機能を、図でくわしく説明します。</p>
      </div>
    </section>

      <section className="section features" id="features" aria-labelledby="features-title">
        <div className="wrap">
          <div className="section-head center">
            <p className="kicker">特長</p>
            <h2 className="section-title" id="features-title">映すだけじゃない。<br className="sp" />ちゃんと使える。</h2>
            <p className="section-lead">MOTHERSHIPは、離れた場所からMacを「見る」ためではなく、「使う」ために作ったリモートデスクトップアプリです。小さな画面で文字を読み、指で動かし、声で書く。その一つひとつを、作り込んでいます。</p>
          </div>

          {/* S5 特長 1：くっきり見える */}
          <article className="feature-lead">
            <div className="feature-lead-copy">
              <p className="pill pill-brand feature-tag">1　くっきり見える</p>
              <h3>小さな画面でも、<br />文字はくっきり。</h3>
              <p>27インチのモニターをそのままスマホに映すと、文字は小さすぎて読めません。MOTHERSHIPは、つないでいる間だけ、あなたのデバイスと同じ大きさ・同じ形の専用モニターをMacに追加します。画面いっぱいに、点と点がぴったり合った状態で映るので、ターミナルの小さな文字も、表の数字も、くっきり読めます。</p>
              <ul className="ticks">
                <li>デバイスを縦にすれば縦長の画面に、横にすれば横長の画面に。どちらでも、横幅ぴったりで映ります。縦にしたときは、窓を広げれば横幅いっぱいの大きさで読めます。</li>
                <li>画面の動きが止まると、すぐに高画質で送り直します。AIが書いた文を読むときも、文字がにじみません。</li>
                <li>細かい文字が多いときは、画質を「文字優先」に。</li>
                <li>ピンチで拡大すると、見ている部分を高い解像度で取り込み直します。</li>
                <li>いつも使っているモニターを、そのまま映すこともできます。</li>
              </ul>
              <p className="fine">専用モニターは、接続を切ると自動で消えます。向きを変えても、Macの窓は自動では並び直りません（Macのふつうの動きです）。重なった窓は、3本指のスワイプで一覧にして選べます。</p>
            </div>
            {/* 図：閉じたまま → 開く → レポートを画面いっぱいに → 閉じる、を左右で同時に動かして比べる（2026-11-21）。CSS だけで動く */}
            <div className="fit-diagram" role="img" aria-label="折りたたみスマホを閉じて、開いたときの比較の図。大きな画面をそのまま映すやり方では、閉じたカバー画面でも開いた画面でも、上下に余白が残って全体が小さく、文字が読めない。MOTHERSHIPなら、閉じても開いても、Macの画面がその画面と同じ形になって画面いっぱいに映り、文字は大きいまま。レポートの窓を広げると、画面いっぱいに映る。">
              <div className="fit-col">
                <div className="fit-stage" aria-hidden="true">
                  <div className="fit-dev">
                    <div className="fit-mac fit-mac-shrunk">
                      <i className="fit-mbar"></i>
                      <div className="fit-win fw-1"><b></b><span></span><span></span><span></span><span></span></div>
                      <div className="fit-win fw-2"><b></b><span></span><span></span><span></span></div>
                      <div className="fit-win fw-3"><b></b><span></span><span></span><span></span><span></span></div>
                    </div>
                  </div>
                </div>
                <p><b>そのまま映すと</b>大きな画面が縮んで、文字が読めない。上下は余白のまま</p>
              </div>
              <div className="fit-arrow" aria-hidden="true">→</div>
              <div className="fit-col">
                <div className="fit-stage" aria-hidden="true">
                  <div className="fit-dev is-good">
                    <div className="fit-mac fit-mac-native">
                      <i className="fit-mbar"></i>
                      <div className="fit-win fit-ai"><b></b><span></span><span></span><span></span></div>
                      <div className="fit-win fit-out"><b></b><em><i></i><i></i><i></i><i></i></em></div>
                    </div>
                  </div>
                </div>
                <p><b>MOTHERSHIPなら</b>閉じても開いても、<span className="nb">画面いっぱいに映る</span></p>
              </div>
            </div>
          </article>

          {/* S6 特長 2：指で動かす */}
          <div className="feature-grid">
            <article className="feature feature-wide" id="touch">
              <div>
                <p className="pill pill-brand feature-tag">2　指で動かす</p>
                <h3>マウスがなくても、指でMacを動かせる。</h3>
                <p>触った場所が、そのままクリックになる「直接タッチ」。Macの画面に、じかに触っている感覚で使えます。AIが確認を求めてきたら、そのボタンを指で押すだけです。</p>
                <p className="fine">キーボードも使えます（下の「キーボードも、ちゃんとMac。」）。</p>
              </div>
              <ul className="ticks small">
                <li>タップでクリック、長押しで右クリック、2本指でスクロール。</li>
                <li>3本指で上にスワイプすると、Mission Control（開いている窓の一覧）。下にスワイプで、いま使っているアプリの窓の一覧。左右で、デスクトップの切り替え（Androidは、トラックパッドのモードで）。</li>
                <li>窓を選ぶ、広げる、閉じる。窓の左上のボタンも、指でそのまま押せます。</li>
                <li>細かい場所をねらうときは、画面全体をトラックパッドとして使うモードに切り替えられます。</li>
              </ul>
              {/* 図：指の操作を 4 つ、順に見せる（12 秒で 1 周。CSS だけで動く）。タップで「許可」→ 2本指でスクロール → 3本指で上にスワイプして窓の一覧、レポートを選ぶ → 緑のボタンで横幅いっぱい */}
              <div className="touch-demo" role="img" aria-label="指でMacを動かす様子の図。AIの確認のボタンを指でタップして許可する。2本指でスクロールする。3本指で上にスワイプして開いている窓の一覧を出し、レポートを選ぶ。窓の緑のボタンを押して、横幅いっぱいに広げる。">
                <div className="td-stage" aria-hidden="true">
                  <div className="td-dev">
                    <div className="td-mac">
                      <i className="td-mbar"></i>
                      <div className="td-win td-ai">
                        <b></b>
                        <div className="td-view"><div className="td-scroll"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div>
                        <div className="td-ask"><span></span><em>許可</em></div>
                      </div>
                      <div className="td-win td-out">
                        <b><i></i><i></i><i></i></b>
                        <p className="td-name">売上レポート</p>
                        <div className="td-bars"><i></i><i></i><i></i><i></i><i></i></div>
                      </div>
                      <i className="td-dim"></i>
                      <span className="td-f td-tap1"></span>
                      <span className="td-f2"><i></i><i></i></span>
                      <span className="td-f3"><i></i><i></i><i></i></span>
                      <span className="td-f td-tap2"></span>
                      <span className="td-f td-tap3"></span>
                    </div>
                  </div>
                </div>
                <ol className="td-steps" aria-hidden="true">
                  <li><b>タップ</b>AIの確認のボタンを、指で押す</li>
                  <li><b>2本指</b>上へなぞって、スクロール</li>
                  <li><b>3本指</b>上へスワイプで、窓の一覧。レポートを選ぶ</li>
                  <li><b>広げる</b>緑のボタンで、画面いっぱい</li>
                </ol>
                <p className="td-note">イメージです（実際の画面とは異なります）</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section voice" id="voice" aria-labelledby="voice-title">
        <div className="wrap voice-grid">
          <div className="voice-copy">
            <p className="kicker light">3　声で書く</p>
            <h2 className="section-title" id="voice-title"><span className="nb">話すだけで、</span><span className="nb">文字になる。</span><br /><span className="nb">キーボードは、</span><span className="nb">しまったままで。</span></h2>
            <p className="section-lead">AIへの指示は、文章です。小さな画面のキーボードで打つには長く、キーボードを出せば画面が隠れます。MOTHERSHIPは、Aqua Voice・Wispr Flowなど、Macの音声入力アプリとつながります。手もとのデバイスに話しかけると、その声がMacに届き、開いているアプリに文字が入ります。AIへの指示も、メールの返信も、メモも、声だけで。</p>
            <ol className="voice-steps">
              <li><b>押す</b><span>🎤ボタンを押している間だけ、声を送ります。</span></li>
              <li><b>話す</b><span>デバイスのマイクに向かって、ふつうに話します。</span></li>
              <li><b>離す</b><span>Macの音声入力アプリが文字にして、カーソルの位置に入力します。</span></li>
            </ol>
          </div>

          {/* 図 1：押す → 話す → 離す → Enter で送る（12 秒で 1 周。左の「押す・話す・離す」の枠も、同じ時計で明るくなる） */}
          <div className="voice-visual" aria-hidden="true">
            <div className="voice-card">
              <div className="voice-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <p className="voice-said"><span>「テストが通ったら、</span><span>プルリクエストを</span><span>作ってください。」</span></p>
              <div className="voice-arrow">↓</div>
              <p className="voice-typed"><span className="vt-start"><span className="caret"></span></span><span className="vt-text">テストが通ったら、プルリクエストを作ってください。</span><span className="vt-end"><span className="caret"></span></span><span className="vt-sent">⏎ Enterで送信</span></p>
              <div className="voice-buttons"><span className="voice-grip">≡</span><span className="vb vb-mic">🎤</span><span className="vb">⌫</span><span className="vb vb-enter">⏎</span><span className="vb">⇥</span><span className="vb"><small>コピー</small></span><span className="vb"><small>ペースト</small></span></div>
              <p className="voice-phase"><span><b>1</b>押す</span><span><b>2</b>話す</span><span><b>3</b>離すと、Macに文字が入る</span><span><b>4</b>Enterで送る。キーボードは出しません</span></p>
            </div>
            <p className="voice-visual-note">イメージ図です</p>
          </div>

          <div className="voice-more">
            <ul className="ticks small on-dark">
              <li>音声入力のバーには、ボタンを6個まで置けます。はじめは、🎤・削除・Enter・Tab・コピー・ペースト。話して、Enterで送る。ここまで、キーボードは出しません。</li>
              <li>バーのボタンは、よく使うキーに入れ替えられます（Esc、矢印、取り消す、Mission Controlなど）。バーは好きな場所に動かせて、≡を押すと畳んだり開いたりできます。</li>
              <li>言い直したいときは、押したまま指を外へ滑らせて離すと取り消せます。</li>
              <li>外付けキーボードの好きなキーを、「話すキー」にもできます。</li>
              <li>iPhone・iPad・Android（スマホ・タブレット）で使えます。</li>
            </ul>
            {/* 図 3：バーの小わざ（上の箇条書きの 2・3 番目を絵にしたもの） */}
            <div className="voice-minis" aria-hidden="true">
              <div className="vm vm-cancel">
                <div className="vm-fig"><div className="vm-in">
                  <span className="vm-field"><span className="caret"></span></span>
                  <span className="vm-tag">取り消し</span>
                  <div className="vm-bar"><span className="vk vk-mic">🎤</span><span className="vk">⌫</span><span className="vk">⏎</span></div>
                </div></div>
                <p><b>滑らせて、取り消し</b>押したまま、指を外へ</p>
              </div>
              <div className="vm vm-move">
                <div className="vm-fig"><div className="vm-in">
                  <span className="vm-win"><b></b><i></i><i></i><i></i><i></i></span>
                  <div className="vm-drag"><div className="vm-bar">
                    <span className="vm-grip">≡</span>
                    <span className="vm-move-keys"><span className="vk vk-mic">🎤</span><span className="vk">⌫</span><span className="vk">↵</span></span>
                  </div></div>
                </div></div>
                <p><b>バーを動かす、畳む</b>指で動かす。≡で開閉</p>
              </div>
              <div className="vm vm-swap">
                <div className="vm-fig"><div className="vm-in">
                  <div className="vm-tray"><span>esc</span><span>←</span><span>→</span><span>⌃↑</span></div>
                  <div className="vm-bar"><span className="vk vk-mic">🎤</span><span className="vk vk-flip"><em>⇥</em><em><small>esc</small></em></span><span className="vk vk-flip"><em><small>コピー</small></em><em>←</em></span><span className="vk vk-flip"><em><small>ペースト</small></em><em>→</em></span></div>
                </div></div>
                <p><b>ボタンを、入れ替え</b>よく使うキーを、バーに置く</p>
              </div>
            </div>
          </div>

          {/* 図 2：キーボードで打つと／声で書くと（8 秒で 1 周） */}
          <div className="voice-compare-wrap">
            <div className="voice-compare" role="img" aria-label="キーボードで打つ場合と、声で書く場合を比べた図。キーボードを出すと、画面の下半分が隠れてレポートが見えなくなり、文字は少しずつしか入らない。声で書くと、画面は広いままで、話した文がまとめて入る。">
              <div className="vc-col" aria-hidden="true">
                <div className="vc-phone">
                  <div className="vc-mac">
                    <div className="vc-win vc-ai"><b></b><span></span><span></span><span></span><div className="vc-prompt"><i></i></div></div>
                    <div className="vc-win vc-out"><b></b><em><i></i><i></i><i></i><i></i></em></div>
                  </div>
                  <div className="vc-kb"><i></i><i></i><i></i><i></i><span className="vc-tap"></span></div>
                </div>
                <p><b>キーボードで打つと</b>画面の半分が隠れる。<br />長い文は、打ちにくい</p>
              </div>
              <div className="vc-arrow" aria-hidden="true">→</div>
              <div className="vc-col" aria-hidden="true">
                <div className="vc-phone is-good">
                  <div className="vc-mac">
                    <div className="vc-win vc-ai"><b></b><span></span><span></span><span></span><div className="vc-prompt"><i></i><span className="vc-ok">✓</span></div></div>
                    <div className="vc-win vc-out"><b></b><em><i></i><i></i><i></i><i></i></em></div>
                  </div>
                  <div className="vc-bar"><i></i><i></i><i></i><i></i><i></i><i></i></div>
                </div>
                <p><b>声で書くと</b>画面は広いまま。<br />長い文も、話すだけ</p>
              </div>
            </div>
            <p className="voice-visual-note" aria-hidden="true">イメージ図です</p>
          </div>

          <aside className="voice-need">
            <h3>使うために必要なもの</h3>
            <p className="vn-lead">声で書くには、Macで準備が3つ要ります。どれも、はじめに1回だけです。</p>
            {/* 準備の 3 つ（2026-11-21）。9 秒で 1 周、カードが順に明るくなり、図の中で「入れる」「選ぶ」が進む。CSS だけ */}
            <ol className="vn-steps">
              <li className="vn-s vn-s1">
                <div className="vn-fig" aria-hidden="true">
                  <div className="vn-app"><i className="vn-ico">あ</i><b>音声入力アプリ</b><u className="vn-prog"><i></i></u></div>
                  <span className="vn-done">✓ 入れた</span>
                </div>
                <h4><span className="vn-n">1</span>音声入力アプリを選ぶ</h4>
                <p>Aqua Voice・Wispr Flow・Handy・VoiceInk・Superwhisper・Mac標準の音声入力から選べます。Mac標準のもの以外は、別の会社などのアプリです。</p>
              </li>
              <li className="vn-s vn-s2">
                <div className="vn-fig" aria-hidden="true">
                  <div className="vn-app"><i className="vn-ico">🎤</i><b>BlackHole 2ch</b><u className="vn-prog"><i></i></u></div>
                  <span className="vn-done">✓ 入れた</span>
                </div>
                <h4><span className="vn-n">2</span>「BlackHole 2ch」を入れる</h4>
                <p>声を音声入力アプリへ渡す、仮想のマイクです。無料で使えます。</p>
              </li>
              <li className="vn-s vn-s3">
                <div className="vn-fig" aria-hidden="true">
                  <div className="vn-set"><p>音声入力アプリの設定</p><div className="vn-row"><span>マイク</span><span className="vn-sel"><em className="vn-old">Macのマイク</em><em className="vn-new">BlackHole 2ch</em><i>▾</i></span></div></div>
                  <span className="vn-tap"></span>
                  <span className="vn-done">✓ 選んだ</span>
                </div>
                <h4><span className="vn-n">3</span>マイクを「BlackHole 2ch」にする</h4>
                <p>音声入力アプリの設定で、聞き取るマイクを選びます。</p>
              </li>
            </ol>
            <p className="voice-need-sub">文字にする精度は、選んだ音声入力アプリによります（音声入力アプリは、MOTHERSHIPには含まれません）。準備の流れは<Link href="/help/#voice">動画（1分25秒）</Link>で、くわしい手順は<Link href="/help/#voice">ヘルプ</Link>で見られます。</p>
            {/* 図 4：声の通り道（6 秒で 1 周。左から順に明るくなる） */}
            <div className="voice-flow" role="img" aria-label="声の通り道の図。手もとのデバイスで話した声は、MacのMOTHERSHIP HOSTに届く。MOTHERSHIP HOSTは、その声を仮想のマイク「BlackHole 2ch」に流す。音声入力アプリがBlackHole 2chの声を聞いて文字にし、開いているアプリのカーソルの位置に入力する。Macに用意しておくのは、BlackHole 2chと音声入力アプリの2つ。">
              <p className="vf-title" aria-hidden="true">しくみ：声の通り道</p>
              <div className="vf-row" aria-hidden="true">
                <div className="vf-node vf-n1"><b>手もとのデバイス</b><span>🎤を押している間、声を送る</span></div>
                <i className="vf-link vf-l1"></i>
                <div className="vf-mac">
                  <p>Macの中</p>
                  <div className="vf-node vf-n2"><b>MOTHERSHIP HOST</b><span>声を受け取って、流す</span></div>
                  <i className="vf-link vf-l2"></i>
                  <div className="vf-node vf-n3 is-need"><em>入れておく</em><b>BlackHole 2ch</b><span>声を渡す、仮想のマイク</span></div>
                  <i className="vf-link vf-l3"></i>
                  <div className="vf-node vf-n4 is-need"><em>入れておく</em><b>音声入力アプリ</b><span>声を文字にする</span></div>
                  <i className="vf-link vf-l4"></i>
                  <div className="vf-node vf-n5"><b>開いているアプリ</b><span>カーソルの位置に入る</span></div>
                </div>
              </div>
            </div>
            <p className="voice-need-sub">音声入力アプリを使わないときは、アプリ内のキーボードか、スマホのキーボード（フリック入力など）で文字を入力できます。</p>
          </aside>
        </div>
      </section>

      <section className="section flow" aria-labelledby="flow-title">
        <div className="wrap">
          <div className="section-head center">
            <h2 className="section-title" id="flow-title">AIに任せて、出かける。</h2>
            <p className="section-lead">家のMacは、働かせたまま。<span className="nb">あなたは、スマホを持って出かけるだけです。</span></p>
          </div>
          {/* 場面の流れの図（2026-11-21）。下の 4 つの手順と同じ時計で動く（16 秒で 1 周）。CSS だけ */}
          <div className="flow-demo" role="img" aria-label="AIに任せて出かける流れの図。家のMacで、AIにレポートづくりを頼み、Macを起こしたままにして出かける。外出先でスマホを開くと、Macの画面が映り、AIが確認を待っているのが分かる。指で「許可」を押し、スクロールして結果を確かめる。スマホの🎤を押して「いちばん売上が高い月を、目立たせてください。」と話すと、Macの入力欄に入り、グラフのいちばん高い棒が目立つ。">
            <div className="fd-fig" aria-hidden="true">
              <div className="fd-in">
                <span className="fd-place fd-home">家</span>
                <span className="fd-place fd-away">外出先</span>
                <div className="fd-mac">
                  <div className="fd-scr">
                    <div className="fd-mbar"><i></i><b></b><b></b><span className="fd-awake">スリープさせない<u></u></span></div>
                    <div className="fd-ui">
                      <div className="fd-ai">
                        <b>AI アシスタント</b>
                        <div className="fd-log"><div className="fd-logi">
                          <p className="fd-me fd-me1">先月の売上を、レポートにまとめてください。</p>
                          <div className="fd-work"><i></i><i></i><i></i><i></i><i></i><i></i></div>
                          <p className="fd-done">✓ レポートができました</p>
                          <p className="fd-me fd-me2">いちばん売上が高い月を、目立たせてください。</p>
                        </div></div>
                        <div className="fd-ask"><span>続けてよいですか？</span><em>許可</em></div>
                        <div className="fd-input"><span className="fd-hint">次の指示を入力</span><span className="fd-t fd-t1">先月の売上を、レポートにまとめてください。</span><span className="fd-t fd-t2">いちばん売上が高い月を、目立たせてください。</span></div>
                      </div>
                      <div className="fd-rep"><b><i></i><i></i><i></i></b><p>売上レポート</p><em><i></i><i></i><i></i><i></i><i></i></em></div>
                    </div>
                  </div>
                  <i className="fd-stand"></i>
                </div>
                <div className="fd-link"><i></i></div>
                <div className="fd-ph">
                  <div className="fd-ui">
                    <div className="fd-ai">
                      <b>AI アシスタント</b>
                      <div className="fd-log"><div className="fd-logi">
                        <p className="fd-me fd-me1">先月の売上を、レポートにまとめてください。</p>
                        <div className="fd-work"><i></i><i></i><i></i><i></i><i></i><i></i></div>
                        <p className="fd-done">✓ レポートができました</p>
                        <p className="fd-me fd-me2">いちばん売上が高い月を、目立たせてください。</p>
                      </div></div>
                      <div className="fd-ask"><span>続けてよいですか？</span><em>許可</em></div>
                      <div className="fd-input"><span className="fd-hint">次の指示を入力</span><span className="fd-t fd-t2">いちばん売上が高い月を、目立たせてください。</span></div>
                    </div>
                  </div>
                  <div className="fd-bar"><span className="fd-mic">🎤</span><i></i><i></i><i></i><i></i></div>
                </div>
                <span className="fd-f fd-tap"></span>
                <span className="fd-f2"><i></i><i></i></span>
                <span className="fd-f fd-press"></span>
                <p className="fd-said">いちばん売上が高い月を、目立たせてください。</p>
              </div>
            </div>
            <p className="fd-note">イメージです（実際の画面とは異なります）</p>
          </div>

          <ol className="flow-list">
            <li><span className="step-n">1</span><h3>出かける前に、頼んでおく</h3><p>いつものMacで、いつものAIに。MOTHERSHIP HOSTの設定で、Macを起こしたままにしておけます。</p></li>
            <li><span className="step-n">2</span><h3>出先で、のぞく</h3><p>MOTHERSHIPを開いて、Macをタップ。Macの画面が、そのまま手もとに映ります。進んだのか、止まっているのか、ひと目で分かります。</p></li>
            <li><span className="step-n">3</span><h3>指で、確かめる</h3><p>スクロールして結果を読む。窓を切り替える。確認のボタンを押す。ぜんぶ、指で。</p></li>
            <li><span className="step-n">4</span><h3>声で、次を頼む</h3><p>🎤を押して話すだけ。話した言葉が、Macの入力欄に入ります。</p></li>
          </ol>
          <p className="flow-end">家に着いたら、そのまま大きな画面で続きを。</p>

          <div className="say">
            <h3 className="say-title">こんな指示を、声で</h3>
            <ul className="say-list">
              <li>「テストが通ったら、プルリクエストを作ってください。」</li>
              <li>「いちばん売上が高い月を、目立たせてください。」</li>
              <li>「この内容で、返信の下書きを作ってください。」</li>
            </ul>
          </div>

          <aside className="callout">
            <h3>どのAIでも、いつものまま。</h3>
            <p>MOTHERSHIPは、Macの画面をそのまま映して動かすアプリです。Claude CodeやCodexなどターミナルで動くAIも、エディターのAIも、ブラウザーのAIも、いつもの画面のまま使えます。AIの側の設定や、アカウントの連携は要りません。</p>
            <p className="fine">MOTHERSHIPに、AIの機能は入っていません。あなたがMacで使っているAIを、そのまま動かします。</p>
          </aside>
          <p className="note center">外出先から使うには、Tailscaleの準備が要ります。<Link href="/#how">出かける前の準備を見る</Link></p>
        </div>
      </section>

      <section className="section stay" aria-labelledby="stay-title">
        <div className="wrap">
          <article className="feature feature-wide">
            <div>
              <p className="pill pill-brand feature-tag">任せたまま</p>
              <h3 id="stay-title">Macは起きたまま。切れても、すぐ戻る。</h3>
              <p>Macがスリープすると、任せた作業も、外からの接続も止まります。MOTHERSHIP HOSTには、待っている間もMacをスリープさせない設定があります。あなたのデバイスからは、家でも外でも、同じようにつながります。</p>
              <p className="fine">外出先から使うには、MacとデバイスにTailscaleのアプリを入れ、同じアカウントでログインしておく必要があります。ノート型のMacは、ふたを閉じるとスリープすることがあります。</p>
            </div>
            <ul className="ticks small">
              <li>MOTHERSHIP HOSTの「待機中もMacをスリープさせない」と「ログイン時に起動」をオンにしておきます。</li>
              <li>自宅のWi-Fiでは、登録したMacを自動で見つけてつながります。</li>
              <li>外出先からは、Tailscale（個人なら無料で使えるVPNサービス）を通して接続します。ルーターの設定は要りません。</li>
              <li>Wi-Fiからモバイル回線に切り替わっても、自動でつなぎ直します。</li>
              <li>画面が止まっている間は、ほとんど通信しません。通信量は、回線に合わせて自動で調整します。</li>
              <li>画質は3種類：バランス（最大60fps）、文字優先、滑らかさ優先。</li>
              <li>操作がないまま時間がたつと、自動で切断します（はじめの設定は30分）。</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section others" id="others" aria-labelledby="others-title">
        <div className="wrap">
          {/* S10 安心 */}
          <article className="feature feature-wide">
            <div>
              <h3>見られたくない画面は、見せない。</h3>
              <p>外出先からつないでいる間、自宅のMacの画面は、そばにいる人から見える状態になります。MOTHERSHIPは、Macの画面を黒く隠したまま、あなたのデバイスにだけ画面を映せます。</p>
            </div>
            <ul className="ticks small">
              <li>外出先からつないだときは、自動で画面を隠します。隠していた場合、切断するとMacをロックします。</li>
              <li>通信は暗号化（TLS 1.3など）。映像と操作は、Macとデバイスの間で直接やり取りします。MOTHERSHIPのサーバーは通りません。</li>
              <li>登録はQRコードで。登録したデバイスだけが接続できます。デバイスごとの鍵は、そのデバイスの安全な領域から取り出せません。</li>
              <li>アプリを開くときに、Face ID・Touch ID・指紋でロックをかけられます。</li>
              <li>接続と切断は、Macに通知します。</li>
              <li>ルーターの設定（ポートの開放）は要りません。</li>
            </ul>
            {/* 安心の図（2026-11-21）。12 秒で 1 周：外からつなぐ → Mac の画面は黒く隠れ、手もとにだけ映る → 切断すると Mac はロック。CSS だけ */}
            <div className="shield-demo" role="img" aria-label="見られたくない画面を見せない様子の図。自宅のMacのそばに人がいる。外出先からスマホでつなぐと、Macの画面は黒く隠れ、そばの人には見えない。画面はスマホにだけ映り、そのまま操作できる。切断すると、Macはロックされる。">
              <div className="sd-fig" aria-hidden="true">
                <div className="sd-in">
                  <span className="sd-place sd-home">家</span>
                  <span className="sd-place sd-away">外出先</span>
                  <div className="sd-mac">
                    <div className="sd-scr">
                      <div className="sd-ui">
                        <div className="sd-w sd-mail"><b></b><p>見積もり（社外秘）</p><i></i><i></i><i></i><i></i></div>
                        <div className="sd-w sd-rep"><b></b><p>売上レポート</p><em><i></i><i></i><i></i><i></i></em></div>
                      </div>
                      <div className="sd-shield"><span>画面を隠しています</span></div>
                      <div className="sd-lock"><i className="sd-avatar"></i><span className="sd-pass">パスワード</span><small>🔒 ロックしました</small></div>
                    </div>
                    <i className="sd-stand"></i>
                  </div>
                  <div className="sd-person"><i className="sd-head"></i><i className="sd-body"></i><span className="sd-see">👀</span><span className="sd-nope">？</span></div>
                  <div className="sd-link"><i></i><span>🔒 暗号化して直接</span></div>
                  <div className="sd-ph">
                    <p className="sd-ph-top"><i></i>接続中</p>
                    <div className="sd-ui">
                      <div className="sd-w sd-mail"><b></b><p>見積もり（社外秘）</p><i></i><i></i><i></i><i></i></div>
                      <div className="sd-w sd-rep"><b></b><p>売上レポート</p><em><i></i><i></i><i></i><i></i></em></div>
                    </div>
                    <p className="sd-bye">切断しました</p>
                  </div>
                </div>
              </div>
              <ol className="sd-steps" aria-hidden="true">
                <li><b>外からつなぐ</b>外出先のスマホから、家のMacに接続</li>
                <li><b>自動で隠す</b>Macの画面は黒いまま。映るのは、手もとだけ</li>
                <li><b>切断でロック</b>つなぐのをやめると、Macはロックされる</li>
              </ol>
              <p className="sd-note">イメージです（実際の画面とは異なります）</p>
            </div>
          </article>

          {/* S11 そのほか */}
          <div className="section-head center others-head">
            <h2 className="section-title" id="others-title">いつものMacを、<br className="sp" />いつもどおりに。</h2>
            <p className="section-lead">声や指だけでは足りないときのために。</p>
          </div>
          <div className="feature-grid">
            <article className="feature">
              {/* 図：キーボード（10 秒で 1 周：⌘C でコピー → ショートカットバーで「ペースト」→ バーのボタンを並べ替え） */}
              <div className="of-fig of-kb" role="img" aria-label="Mac配列のキーボードの図。アプリの中のキーボードには⌘や⌥がある。⌘とCでコピーし、ショートカットバーの「ペースト」をタップすると、Macに文字が入る。ショートカットバーのボタンは、指で並べ替えられる。">
                <div className="of-in" aria-hidden="true">
                  <div className="okb-dev">
                    <div className="okb-desk"><div className="okb-win"><b></b><p className="okb-l1"><span>売上レポートの下書き</span></p><p className="okb-l2">売上レポートの下書き</p></div></div>
                    <div className="okb-bar"><span className="okb-c okb-c1"><small>コピー</small></span><span className="okb-c okb-c2"><small>ペースト</small></span><span className="okb-c okb-c3"><small>アプリ切替</small></span><span className="okb-c okb-c4"><small>取り消す</small></span></div>
                    <div className="okb-keys">
                      <p><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></p>
                      <p><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></p>
                      <p><i>⇧</i><i>Z</i><i>X</i><i className="okb-key-c">C</i><i>V</i><i>B</i><i>N</i><i>M</i><i>⇧</i></p>
                      <p><i>fn</i><i>⌃</i><i>⌥</i><i className="okb-key-cmd">⌘</i><i className="okb-sp"></i><i>⌘</i><i>⌥</i></p>
                    </div>
                  </div>
                  <span className="of-f okb-tap"></span>
                  <span className="of-f okb-drag"></span>
                  <span className="of-cap okb-cap okb-cap1">⌘C で、コピー</span>
                  <span className="of-cap okb-cap okb-cap2">バーから、ワンタップ</span>
                  <span className="of-cap okb-cap okb-cap3">並びは、自分で変えられる</span>
                </div>
              </div>
              <h3>キーボードも、ちゃんとMac。</h3>
              <p>⌘や⌥がそろった、Mac配列のキーボードをアプリの中に用意しました。</p>
              <ul className="ticks small">
                <li>よく使う操作（コピー、ペースト、アプリの切り替えなど）は、ショートカットバーからワンタップで。並びは自分で変えられます。</li>
                <li>外付けのキーボードやマウスも、そのまま使えます（iPhoneはキーボードのみ）。</li>
              </ul>
            </article>

            <article className="feature">
              {/* 図：日本語入力（12 秒で 1 周：「かな」→ Macで変換 → 「スマホで変換」に切り替え → フリックで変換して送る） */}
              <div className="of-fig of-ime" role="img" aria-label="日本語入力の図。「Macで変換」では、「かな」キーで日本語の入力にして、Macの日本語入力で「にほんご」を「日本語」に変換する。「スマホで変換」に切り替えると、スマホのキーボード（フリック入力）で「を確認」に変換してから、Macに送る。">
                <div className="of-in" aria-hidden="true">
                  <div className="oim-mac">
                    <div className="oim-menu"><span className="oim-mode"><em className="oim-a">A</em><em className="oim-k">あ</em></span></div>
                    <div className="oim-win"><b></b>
                      <p className="oim-line"><span>明日の会議の資料：</span><span className="oim-mk">にほんご</span><span className="oim-c1">日本語</span><span className="oim-c2">を確認</span></p>
                      <div className="oim-cand"><span>1 日本語</span><span>2 にほんご</span><span>3 二本後</span></div>
                    </div>
                  </div>
                  <div className="oim-toggle"><i className="oim-knob"></i><span className="oim-t1">Macで変換</span><span className="oim-t2">スマホで変換</span></div>
                  <div className="oim-keys"><span className="oim-eisu">英数</span><span className="oim-space"></span><span className="oim-kana">かな</span></div>
                  <div className="oim-ph">
                    <p className="oim-pin"><span className="oim-p1">をかくにん</span><span className="oim-p2">を確認</span></p>
                    <p className="oim-pc"><span>を確認</span><span>を各人</span></p>
                    <div className="oim-pad"><i>あ</i><i>か</i><i>さ</i><i>た</i><i>な</i><i>は</i><i>ま</i><i>や</i><i>ら</i></div>
                  </div>
                  <span className="of-f oim-flick"></span>
                  <span className="oim-fly"><small>を確認</small></span>
                  <span className="of-cap oim-cap oim-cap1">Macの日本語入力で、変換</span>
                  <span className="of-cap oim-cap oim-cap2">スマホで変換してから、送る</span>
                </div>
              </div>
              <h3>日本語も、いつもどおりに打てる。</h3>
              <p>リモート操作でつまずきやすい日本語入力に、2つの方法を用意しました。Macの日本語入力でそのまま変換する方法と、スマホのキーボード（フリック入力など）で変換してから送る方法。ボタンひとつで切り替えられます。</p>
              <ul className="ticks small">
                <li>「英数」「かな」キーに対応。US配列のMacでも、入力モードを切り替えられます。</li>
                <li>キーボードの刻印は、Macで使っている入力ソースに合わせて表示します。</li>
              </ul>
            </article>

            <article className="feature">
              {/* 図：コピー・ファイル・音（12 秒で 1 周：スマホでコピー → Macにペースト／Macのファイル → スマホへ／Macの音 → スマホで聞く） */}
              <div className="of-fig of-sh" role="img" aria-label="コピー・ファイル・音の図。スマホでコピーした文字を、Macでペーストする。Macのファイルを、スマホへ送る。Macで流している音を、スマホで聞く。">
                <div className="of-in" aria-hidden="true">
                  <div className="osh-mac">
                    <div className="osh-scr">
                      <i className="osh-menu"></i>
                      <div className="osh-memo"><b></b><p className="osh-paste">会議は15時から</p></div>
                      <div className="osh-file"><i></i><small>report.pdf</small></div>
                      <div className="osh-play"><b></b><p><i className="osh-tri"></i><span className="osh-bar"><i></i></span></p></div>
                    </div>
                    <i className="osh-stand"></i>
                  </div>
                  <div className="osh-ph">
                    <span className="osh-pop"><small>コピー</small></span>
                    <p className="osh-msg"><span>会議は15時から</span></p>
                    <p className="osh-got"><i></i><small>report.pdf</small><b>✓</b></p>
                    <p className="osh-spk">🔊</p>
                  </div>
                  <span className="osh-fly-t"><small>会議は15時から</small></span>
                  <span className="osh-fly-f"><i></i></span>
                  <span className="osh-note osh-n1">♪</span><span className="osh-note osh-n2">♫</span><span className="osh-note osh-n3">♪</span>
                  <span className="of-cap osh-cap osh-cap1">コピーして、ペースト</span>
                  <span className="of-cap osh-cap osh-cap2">ファイルを、送る・受け取る</span>
                  <span className="of-cap osh-cap osh-cap3">Macの音を、手もとで聞く</span>
                </div>
              </div>
              <h3>コピーも、ファイルも、音も。</h3>
              <ul className="ticks small">
                <li>片方でコピーして、もう片方でペースト。文字も画像も共有できます。</li>
                <li>ファイルは、デバイスからMacへ、Macからデバイスへ。iPadなら、Macの画面の上にドラッグ＆ドロップするだけ。</li>
                <li>Macの音を、手もとのデバイスで聞けます（設定でオンにします）。</li>
              </ul>
            </article>

            <article className="feature">
              {/* 図：Macの切り替え（9 秒で 1 周：一覧の Mac をタップすると、映る画面が替わる） */}
              <div className="of-fig of-mc" role="img" aria-label="Macを切り替える図。アプリには、登録したMacが並ぶ。「Mac mini（自宅）」「MacBook Pro（仕事場）」「iMac（実家）」を順にタップすると、映る画面が切り替わる。Macは何台でも登録でき、一度の購入で使えるMacは3台まで。">
                <div className="of-in" aria-hidden="true">
                  <div className="omc-ph">
                    <p className="omc-title">登録済みのMac</p>
                    <i className="omc-sel"></i>
                    <p className="omc-row omc-r1"><i className="omc-ico"></i><span><b>Mac mini</b><small>自宅</small></span></p>
                    <p className="omc-row omc-r2"><i className="omc-ico"></i><span><b>MacBook Pro</b><small>仕事場</small></span></p>
                    <p className="omc-row omc-r3"><i className="omc-ico"></i><span><b>iMac</b><small>実家</small></span></p>
                    <p className="omc-add"><small>＋ Macを追加</small></p>
                  </div>
                  <div className="omc-view">
                    <i className="omc-w omc-w1"></i><i className="omc-w omc-w2"></i><i className="omc-w omc-w3"></i>
                    <div className="omc-win"><b></b><i></i><i></i><i></i></div>
                    <span className="omc-name omc-n1">Mac mini（自宅）</span><span className="omc-name omc-n2">MacBook Pro（仕事場）</span><span className="omc-name omc-n3">iMac（実家）</span>
                    <p className="omc-conn">接続中…</p>
                  </div>
                  <span className="of-f omc-tap2"></span><span className="of-f omc-tap3"></span>
                  <div className="omc-txt"><p className="omc-cap">何台でも登録して、タップで切り替え</p><p className="omc-fine">一度の購入で使えるMacは、3台まで</p></div>
                </div>
              </div>
              <h3>Macを、切り替えて。</h3>
              <p>Macは何台でも登録して、切り替えて使えます。一度の購入で使えるMacは、3台までです。</p>
            </article>

            <article className="feature">
              {/* 図：MacBook から家の Mac へ（10 秒で 1 周：つなぐ → 重い書き出しは家の Mac が進める → 完了） */}
              <div className="of-fig of-mb" role="img" aria-label="MacBookから家のMacを使う図。外出先のMacBookで、Mac版のMOTHERSHIPを開くと、家のMacの画面が映る。重い書き出しは家のMacが進め、終わったらMacBookで確かめる。">
                <div className="of-in" aria-hidden="true">
                  <span className="omb-place omb-away">外出先</span><span className="omb-place omb-homep">家</span>
                  <div className="omb-book">
                    <div className="omb-lid">
                      <i className="omb-menu"></i>
                      <div className="omb-mw"><b><small>MOTHERSHIP ─ 自宅のMac</small></b>
                        <div className="omb-desk"><div className="omb-job"><small className="omb-t1">書き出し中…</small><small className="omb-t2">✓ 完了</small><span className="omb-prog"><i></i></span></div></div>
                      </div>
                    </div>
                    <i className="omb-base"></i>
                  </div>
                  <div className="omb-link"><i></i></div>
                  <div className="omb-home">
                    <div className="omb-mon"><i className="omb-menu"></i><div className="omb-job"><small className="omb-t1">書き出し中…</small><small className="omb-t2">✓ 完了</small><span className="omb-prog"><i></i></span></div></div>
                    <i className="omb-stand"></i>
                  </div>
                  <div className="omb-mini"><small>Mac mini</small><span className="omb-cpu"><i></i><i></i><i></i><i></i><i></i></span></div>
                  <span className="of-cap omb-cap omb-cap1">MacBookで、家のMacにつなぐ</span>
                  <span className="of-cap omb-cap omb-cap2">重い作業は、家のMacが進める</span>
                  <span className="of-cap omb-cap omb-cap3">終わったら、手もとで確かめる</span>
                </div>
              </div>
              <h3>MacBookから、家のMacへ。</h3>
              <p>持ち歩くのは軽いMacBookだけ。パワーが要る作業は、家のMacに任せましょう。Mac版のMOTHERSHIPで、同じようにつなげます。</p>
            </article>

            <article className="feature">
              {/* 図：折りたたみスマホ（10 秒で 1 周：折って机に置く → 下でなぞるとポインターが動く → キーを打つと上の画面に文字） */}
              <div className="of-fig of-fd" role="img" aria-label="半分に折って机に置いた折りたたみスマホ。設定で画面を分けると、上にMacの画面が映り、下がトラックパッドとキーボードになる。下でなぞるとポインターが動き、キーを打つと上の画面に文字が入る。">
                <div className="of-in" aria-hidden="true">
                  <div className="ofd-top">
                    <div className="ofd-mac"><i className="ofd-menu"></i><div className="ofd-win"><b></b><p><span className="ofd-typed">了解です。</span><i className="ofd-caret"></i></p></div><i className="ofd-ptr"></i></div>
                  </div>
                  <div className="ofd-bot">
                    <div className="ofd-ctl">
                      <div className="ofd-pad"><span className="of-f ofd-finger"></span></div>
                      <div className="ofd-keys">
                        <p><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></p>
                        <p><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></p>
                        <p><i></i><i></i><i></i><i className="ofd-sp"></i><i></i><i></i><i></i></p>
                      </div>
                    </div>
                  </div>
                  <span className="of-cap ofd-cap ofd-cap1">設定で、画面を上下に分ける</span>
                  <span className="of-cap ofd-cap ofd-cap2">下でなぞると、ポインターが動く</span>
                  <span className="of-cap ofd-cap ofd-cap3">キーを打つと、上の画面に文字が入る</span>
                </div>
              </div>
              <h3>折りたたみスマホが、小さなMacになる。</h3>
              <p>Androidでは、半分に折ったときの画面を設定で分けられます。上にMacの画面が映り、下はトラックパッドとキーボードになります。</p>
              <p className="fine">Galaxy Z Fold7で動作を確認しています。</p>
            </article>
          </div>

        <div className="no-ai">
            <h3>AIを使わない日にも。</h3>
            <ul className="plain-list">
              <li>外出先で、あのファイルを確かめたい。自宅のMacを開いて、さっと確認できます。</li>
              <li>ソファから、デスクのMacを使いたい。iPadやスマホが、そのままMacの画面になります。</li>
              <li>書き出しやビルドの進み具合を、席を離れて見たい。</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section devices" id="devices" aria-labelledby="devices-title">
        <div className="wrap">
          <h2 className="section-title center" id="devices-title"><span className="nb">iPhone・iPad・</span><span className="nb">Androidのスマホとタブレット・</span><span className="nb">MacBook・Windows PCからも。</span></h2>
          <div className="device-grid">
            <article className="device is-host"><p className="role">操作されるMac</p><h3>MOTHERSHIP HOST</h3><p>macOS 14以降<br /><small>Appleシリコン・Intel搭載のMacに対応</small></p></article>
            <article className="device"><p className="role">操作する側</p><h3>Android</h3><p>MOTHERSHIP<br /><small>Android 13以降。スマホ・タブレット・折りたたみに対応</small></p></article>
            <article className="device"><p className="role">操作する側</p><h3>iPhone・iPad</h3><p>MOTHERSHIP<br /><small>iOS 27・iPadOS 27以降<br />折りたたみのiPhone Duoにも対応</small></p></article>
            <article className="device"><p className="role">操作する側</p><h3>別のMac</h3><p>MOTHERSHIP<br /><small>macOS 15以降・Appleシリコン・Intel搭載のMac</small></p></article>
            <article className="device"><p className="role">操作する側</p><h3>Windows</h3><p>MOTHERSHIP<br /><small>Windows 11（x64・Arm64）</small></p></article>
          </div>
          <p className="note center">操作される側は、Macだけです。Windows PCからMacを操作することはできますが、WindowsやLinuxのパソコンを操作することはできません。このページの機能の説明は、iPhone・iPad・Android・Mac版をもとにしています。Windows版でできることは、Microsoft Storeの<a href={MICROSOFT_STORE_URL} target="_blank" rel="noopener noreferrer">掲載ページ</a>をご確認ください。</p>
          <p className="usecase-links"><span>使い方から探す：</span>{USE_CASE_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</p>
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
