import type { Metadata } from "next";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";

// プライバシーポリシー。mock/design/privacy-policy.html の <main> を JSX にしたもの（スタイルは src/styles/legal.css）
// WordPress にも同じスラッグの固定ページ（中身は空）があるが、表示はこのファイルの内容を使う
// （src/app/[...slug]/page.tsx は、このスラッグを書き出さない）
export const metadata: Metadata = pageMeta({
  path: "/privacy-policy/",
  title: "プライバシーポリシー",
  description:
    "MOTHERSHIP（MOTHERSHIP HOST と、iPhone・iPad・Android・Mac・Windows の MOTHERSHIP）と、このウェブサイトのプライバシーポリシーです。画面や操作はMOTHERSHIPのサーバーを通らず、アカウントの登録もありません。",
});

export default function PrivacyPolicy() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbLd([{ name: "MOTHERSHIP", path: "/" }, { name: "プライバシーポリシー", path: "/privacy-policy/" }])} />
      <section className="legal-hero" aria-labelledby="legal-title">
        <div className="legal-hero-bg" aria-hidden="true"></div>
        <div className="wrap">
          <p className="pill pill-glass">プライバシーポリシー</p>
          <h1 id="legal-title">MOTHERSHIP プライバシーポリシー</h1>
          <p className="legal-hero-lead">あなたのMacの画面は、あなたのデバイスにだけ。<br />MOTHERSHIPが、どんな情報を、どう扱うかをまとめました。</p>
          <dl className="legal-dates">
            <div><dt>制定日</dt><dd>2026年11月21日</dd></div>
            <div><dt>最終更新日</dt><dd>2026年12月30日</dd></div>
          </dl>
        </div>
      </section>
      
      <div className="wrap legal-layout">
        <nav className="legal-toc" aria-label="目次">
          <p className="legal-toc-title">目次</p>
          <ol>
            <li><a href="#pp-1"><span className="no">1.</span>基本の考え方</a></li>
            <li><a href="#pp-2"><span className="no">2.</span>このポリシーの対象</a></li>
            <li><a href="#pp-3"><span className="no">3.</span>アプリで扱う情報</a></li>
            <li><a href="#pp-4"><span className="no">4.</span>アプリが求める許可</a></li>
            <li><a href="#pp-5"><span className="no">5.</span>購入の情報</a></li>
            <li><a href="#pp-6"><span className="no">6.</span>ウェブサイトとお問い合わせ</a></li>
            <li><a href="#pp-7"><span className="no">7.</span>情報を使う目的</a></li>
            <li><a href="#pp-8"><span className="no">8.</span>ほかの人への提供</a></li>
            <li><a href="#pp-9"><span className="no">9.</span>ほかの会社のサービス</a></li>
            <li><a href="#pp-10"><span className="no">10.</span>安全のための取り組み</a></li>
            <li><a href="#pp-11"><span className="no">11.</span>保存する期間と削除</a></li>
            <li><a href="#pp-12"><span className="no">12.</span>開示・訂正・削除のご請求</a></li>
            <li><a href="#pp-13"><span className="no">13.</span>EU・EEA・英国にお住まいの方へ</a></li>
            <li><a href="#pp-14"><span className="no">14.</span>お子さまの利用</a></li>
            <li><a href="#pp-15"><span className="no">15.</span>このポリシーの変更</a></li>
            <li><a href="#pp-16"><span className="no">16.</span>お問い合わせ窓口</a></li>
          </ol>
        </nav>
      
        <article className="legal">
          <p className="legal-intro">谷口 和久（以下「運営者」）は、リモートデスクトップアプリ「MOTHERSHIP」と、ウェブサイト「mothershipremote.com」で扱う情報について、個人情報の保護に関する法律などの日本の法令と、EU一般データ保護規則（GDPR）など、利用者のお住まいの地域で適用される法令にしたがい、このプライバシーポリシー（以下「本ポリシー」）のとおり取り扱います。</p>
      
          <aside className="legal-summary" aria-labelledby="summary-title">
            <h2 id="summary-title">かんたんにまとめると</h2>
            <ul className="ticks small">
              <li>画面・操作・クリップボード・ファイル・音・声は、Macとデバイスの間で暗号化して直接やり取りします。<b>MOTHERSHIPのサーバーは通りません。</b>運営者は、その中身を受け取りません。</li>
              <li><b>アカウントの登録はありません。</b>名前やメールアドレスを、アプリに入力する必要はありません。</li>
              <li>アプリには、<b>利用状況の分析や広告のための仕組みを入れていません。</b></li>
              <li>代金の支払いは、App Store・Google Play・Microsoft Storeが行います。運営者は、クレジットカードなどの情報を受け取りません。</li>
              <li>運営者が受け取るのは、お問い合わせのときにお寄せいただいた内容だけです。お返事のために使います。</li>
            </ul>
            <p className="fine">このまとめは、読みやすくするためのものです。正式な内容は、以下の各項目のとおりです。</p>
          </aside>
      
          <section className="article" id="pp-1" aria-labelledby="pp-1-title">
            <h2 id="pp-1-title"><span className="no">1.</span>基本の考え方</h2>
            <p>MOTHERSHIPは、離れた場所から、自分のMacを使うためのアプリです。Macの画面には、仕事の書類やメール、写真など、大切な情報が映ります。そのためMOTHERSHIPは、<b>運営者が利用者の情報を集めなくても動く</b>ように作っています。必要な情報は、できるだけ利用者のMacとデバイスの中だけで扱います。</p>
          </section>
      
          <section className="article" id="pp-2" aria-labelledby="pp-2-title">
            <h2 id="pp-2-title"><span className="no">2.</span>このポリシーの対象</h2>
            <p>本ポリシーは、次のものに適用されます。</p>
            <ol className="items">
              <li>操作されるMacに入れる「MOTHERSHIP HOST」</li>
              <li>操作する側のiPhone・iPad・Android・Mac・Windowsに入れる「MOTHERSHIP」</li>
              <li>ウェブサイト「mothershipremote.com」と、そのお問い合わせフォーム</li>
            </ol>
            <p>以下、1と2をまとめて「本アプリ」と呼びます。本アプリと組み合わせて使う、ほかの会社のサービスの情報の扱いは、それぞれの会社の定めによります（9.）。</p>
          </section>
      
          <section className="article" id="pp-3" aria-labelledby="pp-3-title">
            <h2 id="pp-3-title"><span className="no">3.</span>アプリで扱う情報</h2>
      
            <h3>Macとデバイスの間でやり取りする情報</h3>
            <p>画面の映像、キーボード・マウス・タッチの操作、クリップボード（文字と画像）、ファイル、Macの音、声で入力するときの声は、つないでいる間だけ、Macとデバイスの間で直接やり取りします。</p>
            <ul className="ticks small">
              <li>通信は暗号化します（TLS 1.3など）。自宅では家のネットワークの中で、外出先ではTailscaleの暗号化されたネットワークを通して、つながります。</li>
              <li>運営者のサーバーや、通信を中継するサーバーは使いません。<b>運営者は、これらの中身を受け取りません。</b></li>
              <li>入力した文字、クリップボードの中身、パスワードを、本アプリの記録（ログ）に残しません。</li>
              <li>声は保存しません。声はデバイスからMacへ送られ、Macの中で音声入力アプリ（Aqua Voice）に渡されます。</li>
              <li>受け取ったファイルは、受け取った側の端末の「ダウンロード」などのフォルダーに保存されます。</li>
            </ul>
      
            <h3>端末の中に保存する情報</h3>
            <p>本アプリは、動くために必要な次の情報を、<b>利用者のMacとデバイスの中にだけ</b>保存します（ライセンスに加えたMacの一覧だけは、iPhone・iPadでは利用者のiCloudにも保存します）。運営者には送りません。</p>
            <ul className="ticks small">
              <li>登録したMacの名前と接続先のアドレス、通信を確かめるための証明書の情報</li>
              <li>デバイスごとの鍵。デバイスの安全な領域（Secure Enclave、Android Keystoreなど）に保存し、外に取り出せません</li>
              <li>MOTHERSHIP HOSTに登録したデバイスの一覧（デバイスの名前と、確かめるための公開鍵）</li>
              <li>画質・表示・キーボードなどの設定</li>
              <li>試用期間の始まりの時刻と、購入済みかどうかの印（MOTHERSHIP HOST）。試用期間をやり直せないよう、アプリを削除しても、Macのキーチェーンなどに残ることがあります</li>
              <li>ライセンスに加えたMacの一覧（MacのID・名前・加えた日）と、つながずに外した日時（デバイス）。iPhone・iPadでは、同じApple IDの端末で共有するため、利用者のiCloudにも保存します</li>
            </ul>
      
            <h3>運営者に送られる情報</h3>
            <p>本アプリには、アカウントの登録、利用状況の分析、広告、クラッシュの報告のための仕組みを入れていません。<b>Macの画面、操作、ファイルなどの中身が、運営者に送られることはありません。</b></p>
            <p>例外は、MOTHERSHIP HOSTの新しいバージョンの確認です。MOTHERSHIP HOSTは、1日に1回ほどと、利用者が「更新を確認」を選んだときに、ウェブサイト（mothershipremote.com）にあるバージョンの情報を読み込みます。更新するときは、新しいMOTHERSHIP HOSTもウェブサイトからダウンロードします。このとき、IPアドレス、アプリの名前、日時などが、ウェブサイトのサーバーにアクセスの記録として残ります（6.の「アクセスの記録」と同じ扱いです）。Macの機種や使い方などの情報は送りません。</p>
          </section>
      
          <section className="article" id="pp-4" aria-labelledby="pp-4-title">
            <h2 id="pp-4-title"><span className="no">4.</span>アプリが求める許可</h2>
            <p>本アプリは、機能を使うために、OSの次の許可を求めることがあります。許可は、いつでもOSの設定から取り消せます（取り消すと、その機能が使えなくなります）。</p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead><tr><th scope="col">許可</th><th scope="col">求める端末</th><th scope="col">使い道</th></tr></thead>
                <tbody>
                  <tr><th scope="row">画面収録</th><td data-label="求める端末">操作されるMac</td><td data-label="使い道">Macの画面と音を、デバイスに映すため</td></tr>
                  <tr><th scope="row">アクセシビリティ</th><td data-label="求める端末">操作されるMac、操作する側のMac（Mac App Store版を除く）</td><td data-label="使い道">キーボードやマウスの操作をMacに伝えるため。操作する側のMac（ウェブサイトから入手した版）では、全画面のときにショートカットを取り込むため。Mac App Store版の「MOTHERSHIP」は、この許可を求めません</td></tr>
                  <tr><th scope="row">ローカルネットワーク</th><td data-label="求める端末">すべて</td><td data-label="使い道">自宅のWi-Fiで、登録したMacを見つけてつなぐため</td></tr>
                  <tr><th scope="row">カメラ</th><td data-label="求める端末">iPhone・iPad</td><td data-label="使い道">Macに表示したQRコードを読み取って、登録するため。映像は保存しません（Androidでは、Googleのコードスキャナーがカメラを使います。9.）</td></tr>
                  <tr><th scope="row">マイク</th><td data-label="求める端末">操作する側</td><td data-label="使い道">声で入力する機能を使うときだけ。🎤ボタン（またはキー）を押している間の声を、Macに送るため</td></tr>
                  <tr><th scope="row">通知</th><td data-label="求める端末">すべて</td><td data-label="使い道">接続と切断、ファイルの受け取り、試用期間などをお知らせするため</td></tr>
                  <tr><th scope="row">Face ID・Touch ID・指紋</th><td data-label="求める端末">操作する側</td><td data-label="使い道">アプリを開くときのロックのため。確認はOSが行い、本アプリは顔や指紋の情報を受け取りません</td></tr>
                </tbody>
              </table>
            </div>
            <p>iPhone・iPadでは、デバイスのクリップボードを読むときに、OSが許可を求めることがあります。写真やファイルを送るときは、利用者が選んだものだけを読み込みます。</p>
          </section>
      
          <section className="article" id="pp-5" aria-labelledby="pp-5-title">
            <h2 id="pp-5-title"><span className="no">5.</span>購入の情報</h2>
            <ol className="clauses">
              <li>ライセンスの購入と代金の支払いは、App Store・Google Play・Microsoft Storeが行います。運営者は、利用者の名前、住所、クレジットカードなどの支払いの情報を受け取りません。</li>
              <li>購入したあと、ストアが署名した「購入の証明」を、デバイスからホストのMacに送り、<b>Macの中で</b>確かめます。確かめるために、運営者のサーバーやインターネットは使いません。Windows版では、証明を送る代わりに、アプリがMicrosoft Storeに購入済みかを問い合わせ、購入済みであることをホストのMacに知らせます。このときも、運営者のサーバーは使いません。</li>
              <li>MOTHERSHIP HOSTは、購入済みであることの印と、取引の番号を変換した値（ハッシュ）だけを保存します。個人を特定できる情報は保存しません。</li>
              <li>1回の購入で使えるMac（3台まで）を数えるため、デバイスは、購入ごとに、ライセンスに加えたMacの一覧を保存します（3.）。数えるのはデバイスの中で、運営者のサーバーは使いません。</li>
              <li>ストアでの購入の情報の扱いは、Apple・Google・Microsoftのプライバシーポリシーによります。</li>
            </ol>
          </section>
      
          <section className="article" id="pp-6" aria-labelledby="pp-6-title">
            <h2 id="pp-6-title"><span className="no">6.</span>ウェブサイトとお問い合わせ</h2>
      
            <h3>お問い合わせのときにいただく情報</h3>
            <p>お問い合わせフォームでは、次の情報をお預かりします。</p>
            <ul className="ticks small">
              <li>お名前、メールアドレス（必須）</li>
              <li>お問い合わせの種類、件名、内容（必須）</li>
              <li>お使いのデバイス、MacのmacOSのバージョン、アプリのバージョン（任意）</li>
            <li>添付ファイル（任意。JPEG・PNG・PDF。1つ5MBまで、3つまで）</li>
            </ul>
            <p>いただいた内容は、メールとして運営者に届きます。また、受け付けたことをお知らせする確認のメールを、ご入力のメールアドレスにお送りします。パスワードなど、ログインや登録に使う情報は、お問い合わせに書かないでください。</p>

          <h3>添付ファイルについて</h3>
          <p>画面の写真（スクリーンショット）などを添付していただけます。添付ファイルは、お問い合わせのメールに付いて運営者に届きます。ウェブサイトのサーバーには、メールを送るあいだだけ一時的に置き、送ったあとに削除します。</p>
          <p>パスワード、QRコード、ほかの方のお名前やメールアドレスなどが写った画像は、送らないでください。写ってしまう場合は、その部分を隠してから添付してください。添付ファイルは、お問い合わせへのお返事と、不具合を調べるためにだけ使います。</p>
      
            <h3>アクセスの記録</h3>
            <p>ウェブサイトを置いているサーバー（エックスサーバー）は、ほかのウェブサイトと同じく、アクセスしたときのIPアドレス、ブラウザーの種類、日時などを、アクセスの記録として残します。運営者は、これを、ウェブサイトを安全に動かすためと、不正なアクセスを調べるためにだけ使います。</p>
      
            <h3>クッキーとアクセス解析</h3>
            <p>ウェブサイトの使われ方を調べて改善するために、Googleの「Google Analytics」を使っています。画面の下の確認で「同意する」を選んだ場合にだけ、解析のためのクッキーを使い、見たページ、おおよその地域、ブラウザーや端末の種類などを記録します。この情報で、個人を特定することはしません。同意しない場合、解析のクッキーは使いません。選んだ内容は、フッターの「クッキーの設定」からいつでも変えられます。広告のためのクッキーは使っていません。</p>
            <p>App Store・Google Play・Microsoft Storeへのボタンを押したときは、どこから来たか（「x」「google」などのサイトの名前と、リンクに付いていたキャンペーンの名前だけ）をストアへのリンクに付けて、Apple・Google・Microsoftがまとめる数字で、来た元ごとのダウンロードの数を確かめます。この名前は、ブラウザーのタブを閉じると消える場所（セッションストレージ）に一時的に覚えるもので、クッキーは使わず、個人を特定することもしません。</p>
            <p>お問い合わせのページでは、機械による送信（迷惑メール）を防ぐために、Googleの「reCAPTCHA」を使っています。このページを開くと、IPアドレス、ブラウザーの情報、ページの中での操作、Googleのクッキーなどが、Googleに送られます。これらの情報は、Googleのプライバシーポリシーと利用規約にしたがって扱われます。お問い合わせのページ以外では、reCAPTCHAを読み込みません。</p>
          </section>
      
          <section className="article" id="pp-7" aria-labelledby="pp-7-title">
            <h2 id="pp-7-title"><span className="no">7.</span>情報を使う目的</h2>
            <p>運営者が受け取った情報は、次の目的にだけ使います。</p>
            <ol className="items">
              <li>お問い合わせへのお返事と、そのための連絡</li>
              <li>不具合の原因を調べることと、本アプリの改善</li>
              <li>本アプリやウェブサイトについての大切なお知らせ（利用規約やこのポリシーの変更など）</li>
              <li>不正なアクセスや、利用規約に反する使い方への対応</li>
            </ol>
            <p>お問い合わせでいただいたメールアドレスを、広告やメールマガジンに使うことはありません。</p>
          </section>
      
          <section className="article" id="pp-8" aria-labelledby="pp-8-title">
            <h2 id="pp-8-title"><span className="no">8.</span>ほかの人への提供</h2>
            <p>運営者は、次の場合を除いて、利用者の同意なく、個人の情報をほかの人に提供しません。</p>
            <ol className="items">
              <li>法令にもとづく場合</li>
              <li>人の生命・身体・財産を守るために必要で、本人の同意を得ることが難しい場合</li>
              <li>国や地方公共団体などが、法令の定める事務を行うことに協力する必要がある場合</li>
            </ol>
            <p>なお、ウェブサイトとメールのサーバー（エックスサーバー）は、運営者が情報を預ける先として使っています。</p>
          </section>
      
          <section className="article" id="pp-9" aria-labelledby="pp-9-title">
            <h2 id="pp-9-title"><span className="no">9.</span>ほかの会社のサービス</h2>
            <p>本アプリは、次のサービスと組み合わせて使います。これらのサービスでの情報の扱いは、それぞれの会社のプライバシーポリシーによります。運営者は、これらのサービスが持つ情報を受け取りません。</p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead><tr><th scope="col">サービス</th><th scope="col">提供元</th><th scope="col">関わる場面</th></tr></thead>
                <tbody>
                  <tr><th scope="row">App Store</th><td data-label="提供元">Apple Inc.</td><td data-label="関わる場面">iPhone・iPad版と、Mac App Store版の「MOTHERSHIP」の入手、ライセンスの購入、新しいバージョンの確認</td></tr>
                  <tr><th scope="row">Google Play</th><td data-label="提供元">Google LLC</td><td data-label="関わる場面">Android版の入手と、ライセンスの購入</td></tr>
                  <tr><th scope="row">Microsoft Store</th><td data-label="提供元">Microsoft Corporation</td><td data-label="関わる場面">Windows版の入手と、ライセンスの購入、新しいバージョンの確認</td></tr>
                  <tr><th scope="row">iCloud</th><td data-label="提供元">Apple Inc.</td><td data-label="関わる場面">iPhone・iPadで、ライセンスに加えたMacの一覧を、同じApple IDの端末で共有するとき</td></tr>
                  <tr><th scope="row">Google Play 開発者サービスのコードスキャナー</th><td data-label="提供元">Google LLC</td><td data-label="関わる場面">Android版で、QRコードを読み取るとき</td></tr>
                  <tr><th scope="row">Tailscale</th><td data-label="提供元">Tailscale Inc.</td><td data-label="関わる場面">外出先から接続するとき（利用者が自分で入れて、ログインします）</td></tr>
                  <tr><th scope="row">Aqua Voice</th><td data-label="提供元">Aqua Voiceの提供元</td><td data-label="関わる場面">声で入力するとき。声を文字にするのはAqua Voiceです</td></tr>
                  <tr><th scope="row">Google Analytics</th><td data-label="提供元">Google LLC</td><td data-label="関わる場面">ウェブサイトの使われ方を調べるとき（同意した場合）</td></tr>
                  <tr><th scope="row">Google reCAPTCHA</th><td data-label="提供元">Google LLC</td><td data-label="関わる場面">お問い合わせのページで、機械による送信（迷惑メール）を防ぐとき</td></tr>
                  <tr><th scope="row">エックスサーバー</th><td data-label="提供元">エックスサーバー株式会社</td><td data-label="関わる場面">ウェブサイトとメールのサーバー</td></tr>
                </tbody>
              </table>
            </div>
          </section>
      
          <section className="article" id="pp-10" aria-labelledby="pp-10-title">
            <h2 id="pp-10-title"><span className="no">10.</span>安全のための取り組み</h2>
            <p>運営者は、情報がもれたり、なくなったり、書き換えられたりしないよう、次のような取り組みを行います。</p>
            <ul className="ticks small">
              <li>Macとデバイスの通信の暗号化と、証明書による接続先の確認</li>
              <li>QRコードで登録したデバイスだけが接続できる仕組み。くり返し失敗した接続は、しばらく受け付けません</li>
              <li>外出先からつないでいる間、ホストのMacの画面を隠す機能と、切断したときのロック</li>
              <li>お問い合わせのメールを扱うアカウントの、パスワードと設定の管理</li>
            </ul>
          </section>
      
          <section className="article" id="pp-11" aria-labelledby="pp-11-title">
            <h2 id="pp-11-title"><span className="no">11.</span>保存する期間と削除</h2>
            <ol className="clauses">
              <li>端末の中に保存する情報（3.）は、利用者が本アプリを削除したり、登録を解除したりすると消えます。ただし、試用期間の情報は、アプリを削除してもMacに残ることがあります。また、ライセンスに加えたMacの一覧は、アプリを削除してもiCloudに残ることがあります（同じApple IDでアプリを入れ直したときに、数を引き継ぐため）。</li>
              <li>デバイスをなくしたときは、MOTHERSHIP HOSTのメニューの「登録済みの端末」から、そのデバイスを削除してください。</li>
              <li>お問い合わせの内容と添付ファイルは、お返事と、その後のやり取りに必要な間だけ保存し、最後のやり取りから1年以内に削除します。</li>
              <li>アクセスの記録は、エックスサーバーの仕様で定められた期間だけ保存され、そのあと自動で削除されます。</li>
              <li>Google Analyticsで記録した情報は、最後にウェブサイトを訪れてから14か月たつと、自動で削除されます。</li>
            </ol>
          </section>
      
          <section className="article" id="pp-12" aria-labelledby="pp-12-title">
            <h2 id="pp-12-title"><span className="no">12.</span>開示・訂正・削除のご請求</h2>
            <p>運営者が保存している、ご本人の情報（お問い合わせの内容など）について、開示、訂正、削除、利用の停止をご希望のときは、16.の窓口にご連絡ください。ご本人であることを確かめたうえで、法令にしたがい、すみやかに対応します。</p>
            <p>本アプリが端末の中に保存する情報は、運営者は持っていません。本アプリの設定や削除で、利用者が自分で消すことができます。</p>
          </section>
      
          <section className="article" id="pp-13" aria-labelledby="pp-13-title">
            <h2 id="pp-13-title"><span className="no">13.</span>EU・EEA・英国にお住まいの方へ</h2>
            <p>欧州連合（EU）、欧州経済領域（EEA）、英国にお住まいの方の個人データについては、この項目の内容も適用されます。</p>

            <h3>管理者</h3>
            <p>個人データの管理者は、運営者（谷口 和久、日本）です。連絡先は16.のとおりです。</p>

            <h3>扱う根拠</h3>
            <p>運営者は、次の根拠にもとづいて個人データを扱います。</p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead><tr><th scope="col">扱う情報</th><th scope="col">目的</th><th scope="col">根拠</th></tr></thead>
                <tbody>
                  <tr><th scope="row">お問い合わせの内容と添付ファイル</th><td data-label="目的">お返事と、そのための連絡、不具合の調査</td><td data-label="根拠">ご本人からのご依頼に応えるため（GDPR第6条1項(b)）と、本アプリを改善する運営者の正当な利益（同項(f)）</td></tr>
                  <tr><th scope="row">アクセスの記録</th><td data-label="目的">ウェブサイトを安全に動かすこと、不正なアクセスの調査</td><td data-label="根拠">運営者の正当な利益（同項(f)）</td></tr>
                  <tr><th scope="row">reCAPTCHAでGoogleに送られる情報</th><td data-label="目的">機械による送信（迷惑メール）を防ぐこと</td><td data-label="根拠">運営者の正当な利益（同項(f)）</td></tr>
                  <tr><th scope="row">Google Analyticsの解析</th><td data-label="目的">ウェブサイトの使われ方を調べて改善すること</td><td data-label="根拠">ご本人の同意（同項(a)）。同意は、フッターの「クッキーの設定」からいつでも取り消せます。取り消しても、それまでの扱いが違法になることはありません</td></tr>
                  <tr><th scope="row">大切なお知らせ、法令にもとづく対応</th><td data-label="目的">7.と8.のとおり</td><td data-label="根拠">法令上の義務（同項(c)）と、運営者の正当な利益（同項(f)）</td></tr>
                </tbody>
              </table>
            </div>
            <p>本アプリが端末の中に保存する情報（3.）は、運営者は受け取らず、持っていません。</p>

            <h3>国の外への移転</h3>
            <ul className="ticks small">
              <li>お問い合わせの内容とアクセスの記録は、日本にある運営者と、日本のエックスサーバーに送られます。日本は、欧州委員会から、個人データを十分に保護している国として認められています（十分性認定）。</li>
              <li>Google AnalyticsとreCAPTCHAでは、情報がアメリカなどにあるGoogleのサーバーに送られることがあります。Google LLCは「EU-U.S. データプライバシー・フレームワーク」に参加しており、欧州委員会の決定にもとづいて移転されます。あわせて、Googleが定める標準契約条項などの保護の措置が使われます。</li>
            </ul>

            <h3>ご本人の権利</h3>
            <p>GDPRなどにもとづき、ご本人は、運営者に対して次のことを求められます。</p>
            <ul className="ticks small">
              <li>ご本人の個人データを見せてもらうこと（アクセス）</li>
              <li>間違いを直してもらうこと（訂正）</li>
              <li>消してもらうこと（削除）</li>
              <li>扱いを一時的に止めてもらうこと（制限）</li>
              <li>正当な利益にもとづく扱いに反対すること（異議）</li>
              <li>ご本人が提供したデータを、使いやすい形で受け取ること、またはほかの事業者に移してもらうこと（データポータビリティ）</li>
              <li>同意にもとづく扱いについて、同意をいつでも取り消すこと</li>
            </ul>
            <p>ご請求は、16.の窓口で受け付け、ご本人であることを確かめたうえで、原則として1か月以内にお答えします。</p>

            <h3>苦情の申し立て</h3>
            <p>運営者の扱いにご不満があるときは、お住まいの国やお勤め先の国などの、データ保護の監督機関に苦情を申し立てることができます。その前に運営者にご連絡いただければ、できるかぎり対応します。</p>

            <h3>自動での決定</h3>
            <p>運営者は、個人データを使って、ご本人に法的な影響などを与える自動の決定（プロファイリングを含む）を行いません。</p>

            <h3>ご提供が必要な情報</h3>
            <p>お問い合わせフォームのお名前とメールアドレスは、お返事のために必要です。ご提供いただけない場合は、お返事ができません。</p>
          </section>
      
          <section className="article" id="pp-14" aria-labelledby="pp-14-title">
            <h2 id="pp-14-title"><span className="no">14.</span>お子さまの利用</h2>
            <p>本アプリは、お子さまを対象にしたものではありません。未成年の方がお問い合わせをされるときは、保護者の方の同意を得てからお送りください。</p>
          </section>
      
          <section className="article" id="pp-15" aria-labelledby="pp-15-title">
            <h2 id="pp-15-title"><span className="no">15.</span>このポリシーの変更</h2>
            <p>運営者は、法令の変更や、本アプリの機能の変更に合わせて、本ポリシーを変更することがあります。大切な変更をするときは、ウェブサイトなどで前もってお知らせします。変更後の本ポリシーは、このページに掲載した時点から効力を持ちます。</p>
          </section>
      
          <section className="article" id="pp-16" aria-labelledby="pp-16-title">
            <h2 id="pp-16-title"><span className="no">16.</span>お問い合わせ窓口</h2>
            <p>本ポリシーと、情報の取り扱いについてのお問い合わせは、次の窓口で受け付けます。</p>
            <dl className="terms-list">
              <div><dt>運営者</dt><dd>谷口 和久（Kazuhisa Taniguchi）</dd></div>
              <div><dt>お問い合わせ</dt><dd><Link href="/contact/">お問い合わせフォーム</Link></dd></div>
            </dl>
          </section>
      
          <div className="legal-end">
            <p>本ポリシーは、2026年11月21日から適用します（2026年12月30日改定）。</p>
            <p><Link href="/terms-of-service/">利用規約</Link>もあわせてご覧ください。</p>
            <p><Link href="/">← トップページへ</Link></p>
          </div>
        </article>
      </div>
    </main>
  );
}
