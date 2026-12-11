/* まもリスとカギまるのセキュリティ教室 — もくじ・前後リンク・キャラクター画像
   ページを追加したら、下の TOC に1行足すだけで、もくじと前後リンクに反映されます。
   href: null のページは「準備中」として表示されます。 lab: true は、計算機などの動くコーナーがあるページ(いまは表示には使っていません)。 */

// Google タグ(Google アナリティクス)
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KKW3Q5HZ';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
})();

/* LMS(CAREERSHIPなど)に載せるときなど、左のもくじを出したくない場合は false に */
var SHOW_SIDEBAR = true;

/* 社内サイト(SharePointなど)に置くときは、外の人が開けないURLを広めないよう false に(修了証のSNSシェアを隠す) */
var SHOW_SHARE = true;

var SITE_NAME = "まもリスとカギまるのセキュリティ教室";

var TOC = [
  { ch: "第0章 はじめに", pages: [
    { title: "セキュリティってなに？", href: "ch0/what-is-security.html" },
    { title: "なぜ自分が狙われるの？", href: "ch0/why-me.html" }
  ]},
  { ch: "第1章 本人確認(認証)", pages: [
    { title: "認証と認可の違い", href: "ch1/authn-authz.html" },
    { title: "強いパスワードとは", href: "ch1/password.html", lab: true },
    { title: "パスワードの使い回しが危ない理由", href: "ch1/reuse.html", lab: true },
    { title: "多要素認証(MFA)", href: "ch1/mfa.html", lab: true },
    { title: "パスキー:パスワードのいらない未来", href: "ch1/passkey.html", lab: true },
    { title: "生体認証(指紋・顔・声)", href: "ch1/biometrics.html", lab: true },
    { title: "リスクベース認証", href: "ch1/risk-based.html", lab: true },
    { title: "シングルサインオン", href: "ch1/sso.html" },
    { title: "CAPTCHA:人間かどうかの確認", href: "ch1/captcha.html", lab: true }
  ]},
  { ch: "第2章 暗号", pages: [
    { title: "暗号化ってなに？", href: "ch2/encryption.html", lab: true },
    { title: "共通鍵と公開鍵", href: "ch2/public-key.html", lab: true },
    { title: "ハッシュ:データの指紋", href: "ch2/hash.html", lab: true },
    { title: "鍵マーク(HTTPS)の本当の意味", href: "ch2/https.html", lab: true },
    { title: "電子署名と証明書", href: "ch2/signature.html", lab: true }
  ]},
  { ch: "第3章 だましの手口", pages: [
    { title: "フィッシング", href: "ch3/phishing.html", lab: true },
    { title: "ビジネスメール詐欺(BEC)", href: "ch3/bec.html", lab: true },
    { title: "ソーシャルエンジニアリング", href: "ch3/social-engineering.html", lab: true },
    { title: "ディープフェイクと音声なりすまし", href: "ch3/deepfake.html", lab: true },
    { title: "SMS・QRコード詐欺", href: "ch3/sms-qr.html", lab: true }
  ]},
  { ch: "第4章 マルウェア", pages: [
    { title: "ウイルス・ワーム・トロイの木馬", href: "ch4/malware-types.html", lab: true },
    { title: "ランサムウェア", href: "ch4/ransomware.html", lab: true },
    { title: "添付ファイルとマクロの危険", href: "ch4/attachments.html", lab: true },
    { title: "アップデートはなぜ大事？", href: "ch4/updates.html", lab: true }
  ]},
  { ch: "第5章 ネットワーク", pages: [
    { title: "IPアドレスとDNS", href: "ch5/ip-dns.html", lab: true },
    { title: "ファイアウォール", href: "ch5/firewall.html", lab: true },
    { title: "VPNと公衆Wi-Fi", href: "ch5/vpn-wifi.html", lab: true },
    { title: "ゼロトラスト", href: "ch5/zero-trust.html", lab: true }
  ]},
  { ch: "第6章 Webへの攻撃", pages: [
    { title: "総当たりとパスワードリスト攻撃", href: "ch6/brute-force.html", lab: true },
    { title: "SQLインジェクション", href: "ch6/sqli.html", lab: true },
    { title: "クロスサイトスクリプティング", href: "ch6/xss.html", lab: true }
  ]},
  { ch: "第7章 情報の扱い方", pages: [
    { title: "SNSの写真から分かること", href: "ch7/sns-photo.html", lab: true },
    { title: "クラウドの共有設定ミス", href: "ch7/cloud-share.html", lab: true },
    { title: "生成AIに入力してはいけないもの", href: "ch7/genai.html", lab: true }
  ]},
  { ch: "第8章 もしものときと組織の守り", pages: [
    { title: "バックアップの3-2-1ルール", href: "ch8/backup.html", lab: true },
    { title: "ログ:防犯カメラの役割", href: "ch8/logs.html", lab: true },
    { title: "「やらかした」ときにすぐ報告", href: "ch8/report.html", lab: true },
    { title: "CSIRTってなに？", href: "ch8/csirt.html", lab: true }
  ]},
  { ch: "はじめてのペネトレーションテスト", part: "応用編", pages: [
    { title: "コースの紹介と約束", href: "pentest/index.html" },
    { title: "ミッション1 依頼を受ける(契約と許可)", href: "pentest/mission1.html", lab: true },
    { title: "ミッション2 相手を調べる(情報収集)", href: "pentest/mission2.html", lab: true },
    { title: "ミッション3 入口を探す(スキャン)", href: "pentest/mission3.html", lab: true },
    { title: "ミッション4 中に入る(侵入)", href: "pentest/mission4.html", lab: true },
    { title: "ミッション5 奥へ進む(権限昇格・横展開)", href: "pentest/mission5.html", lab: true },
    { title: "ミッション6 報告する(報告書の作成)", href: "pentest/mission6.html", lab: true },
    { title: "修了証", href: "pentest/certificate.html" }
  ]},
  { ch: "はじめてのLinuxコマンド", part: "応用編", pages: [
    { title: "コースの紹介と約束", href: "linux/index.html", lab: true },
    { title: "レッスン1 いまどこ？(pwd・ls・cd)", href: "linux/lesson1.html", lab: true },
    { title: "レッスン2 ファイルを読む(cat・head・tail・less)", href: "linux/lesson2.html", lab: true },
    { title: "レッスン3 作る・動かす・消す(mkdir・touch・cp・mv・rm)", href: "linux/lesson3.html", lab: true },
    { title: "レッスン4 探す(find・grep)", href: "linux/lesson4.html", lab: true },
    { title: "レッスン5 つなげる(パイプ・wc・sort・uniq)", href: "linux/lesson5.html", lab: true },
    { title: "レッスン6 だれが使える？(ls -l・chmod・sudo)", href: "linux/lesson6.html", lab: true },
    { title: "レッスン7 いま何が動いている？(top・ps・ss)", href: "linux/lesson7.html", lab: true },
    { title: "レッスン8 総仕上げ:あやしいログインを探せ", href: "linux/lesson8.html", lab: true },
    { title: "修了証", href: "linux/certificate.html" }
  ]},
  { ch: "はじめてのSOC", part: "応用編", pages: [
    { title: "第0章 SOCの1日(コースの紹介)", href: "soc/index.html", lab: true },
    { title: "第1章 SIEMで探す", href: "soc/chapter1.html", lab: true },
    { title: "第2章 PCの中を見る", href: "soc/chapter2.html", lab: true },
    { title: "第3章 通信を読む", href: "soc/chapter3.html", lab: true },
    { title: "第4章 暗号のような命令を解く", href: "soc/chapter4.html", lab: true },
    { title: "第5章 攻撃を地図にする", href: "soc/chapter5.html", lab: true },
    { title: "第6章 検知ルールを書く", href: "soc/chapter6.html", lab: true },
    { title: "第7章 深掘り調査", href: "soc/chapter7.html", lab: true },
    { title: "第8章 案件にまとめる", href: "soc/chapter8.html", lab: true },
    { title: "第9章 自動化する", href: "soc/chapter9.html", lab: true },
    { title: "第10章 総合演習", href: "soc/chapter10.html", lab: true },
    { title: "修了証", href: "soc/certificate.html" }
  ]},
  { ch: "はじめてのネットワーク", part: "応用編", pages: [
    { title: "第0章 空っぽのフロア(コースの紹介)", href: "network/index.html", lab: true },
    { title: "第1章 まず図を描こう(ネットワーク図と階層)", href: "network/chapter1.html", lab: true },
    { title: "第2章 住所を決める(IPアドレスとサブネット)", href: "network/chapter2.html", lab: true },
    { title: "第3章 となりに届ける(MACアドレスとスイッチ)", href: "network/chapter3.html", lab: true },
    { title: "第4章 遠くへ届ける(ルーターとNAT)", href: "network/chapter4.html", lab: true },
    { title: "第5章 自動で決める・名前で呼ぶ(DHCPとDNS)", href: "network/chapter5.html", lab: true },
    { title: "第6章 開いている扉(TCP・UDPとポート)", href: "network/chapter6.html", lab: true },
    { title: "第7章 通信をのぞく(パケットキャプチャ)", href: "network/chapter7.html", lab: true },
    { title: "第8章 分けて守る(VLANとファイアウォール)", href: "network/chapter8.html", lab: true },
    { title: "第9章 開設当日:つながらない！(総仕上げ)", href: "network/chapter9.html", lab: true },
    { title: "修了証", href: "network/certificate.html" }
  ]}
];

(function(){
  /* ---- where the site root is (works from any folder depth) ---- */
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? me.replace(/assets\/site\.js(\?.*)?$/, "") : "";
  function abs(href){ return ROOT + href; }
  function samePage(href){
    try {
      var a = new URL(abs(href), location.href), b = new URL(location.href);
      return a.pathname.replace(/\/index\.html$/, "/") === b.pathname.replace(/\/index\.html$/, "/");
    } catch(e){ return false; }
  }

  /* ---- character sprite (used by <use href="#av-…">) ---- */
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
   + '<symbol id="av-mamo" viewBox="0 0 100 100"><path d="M24 38 L18 8 Q32 14 40 30 Z" fill="#E8A465"/><path d="M76 38 L84 8 Q70 14 62 30 Z" fill="#E8A465"/><circle cx="50" cy="56" r="38" fill="#E8A465"/><ellipse cx="50" cy="70" rx="24" ry="18" fill="#F8DEC0"/><ellipse cx="36" cy="52" rx="5.5" ry="6.5" fill="#3A2A20"/><ellipse cx="64" cy="52" rx="5.5" ry="6.5" fill="#3A2A20"/><circle cx="37.5" cy="49.5" r="2" fill="#fff"/><circle cx="65.5" cy="49.5" r="2" fill="#fff"/><ellipse cx="24" cy="66" rx="7" ry="4" fill="#F29A8E" opacity=".7"/><ellipse cx="76" cy="66" rx="7" ry="4" fill="#F29A8E" opacity=".7"/><ellipse cx="50" cy="63" rx="4" ry="3" fill="#5A3A28"/><path d="M44 70 Q47 74 50 70 Q53 74 56 70" fill="none" stroke="#5A3A28" stroke-width="2" stroke-linecap="round"/></symbol>'
   /* リスみちゃん (same shape as まもリス, lighter fur, pink inner ears, a ribbon and eyelashes) */
   + '<symbol id="av-rismi" viewBox="0 0 100 100"><path d="M24 38 L18 8 Q32 14 40 30 Z" fill="#F2B880"/><path d="M76 38 L84 8 Q70 14 62 30 Z" fill="#F2B880"/><path d="M26 33 L22 15 Q30 19 35 29 Z" fill="#F7A9B8"/><path d="M74 33 L78 15 Q70 19 65 29 Z" fill="#F7A9B8"/><circle cx="50" cy="56" r="38" fill="#F2B880"/><ellipse cx="50" cy="70" rx="24" ry="18" fill="#FBE6CF"/><path d="M66 24 L52 13 L54 33 Z" fill="#F07AA0"/><path d="M66 24 L80 13 L78 33 Z" fill="#F07AA0"/><circle cx="66" cy="24" r="4.5" fill="#D94F7E"/><ellipse cx="36" cy="53" rx="5.5" ry="6.5" fill="#3A2A20"/><ellipse cx="64" cy="53" rx="5.5" ry="6.5" fill="#3A2A20"/><circle cx="37.5" cy="50.5" r="2" fill="#fff"/><circle cx="65.5" cy="50.5" r="2" fill="#fff"/><path d="M31 48 L27.5 45 M33.5 46.5 L31.5 43 M69 48 L72.5 45 M66.5 46.5 L68.5 43" stroke="#3A2A20" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="25" cy="66" rx="7" ry="4" fill="#F27A9A" opacity=".6"/><ellipse cx="75" cy="66" rx="7" ry="4" fill="#F27A9A" opacity=".6"/><ellipse cx="50" cy="63" rx="3.6" ry="2.8" fill="#8A4A3A"/><path d="M44 69 Q50 75 56 69" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   + '<symbol id="av-kagi" viewBox="0 0 100 100"><path d="M30 46 V30 A20 20 0 0 1 70 30 V46" fill="none" stroke="#8E9AA8" stroke-width="10" stroke-linecap="round"/><rect x="14" y="40" width="72" height="54" rx="20" fill="#F2C14E"/><path d="M28 56 L40 59" stroke="#3A2E14" stroke-width="3" stroke-linecap="round"/><path d="M72 56 L60 59" stroke="#3A2E14" stroke-width="3" stroke-linecap="round"/><ellipse cx="35" cy="66" rx="4.5" ry="5.5" fill="#2A2416"/><ellipse cx="65" cy="66" rx="4.5" ry="5.5" fill="#2A2416"/><circle cx="36.5" cy="64" r="1.6" fill="#fff"/><circle cx="66.5" cy="64" r="1.6" fill="#fff"/><ellipse cx="24" cy="76" rx="6" ry="3.5" fill="#F08A7E" opacity=".6"/><ellipse cx="76" cy="76" rx="6" ry="3.5" fill="#F08A7E" opacity=".6"/><path d="M44 76 Q50 80 56 76" fill="none" stroke="#3A2E14" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="86" r="4" fill="#7A5A14"/></symbol>'
   + '<symbol id="av-fishy" viewBox="0 0 100 100"><path d="M78 52 L98 34 Q100 52 98 72 Z" fill="#5E50B8"/><ellipse cx="50" cy="54" rx="38" ry="30" fill="#7E70D8"/><ellipse cx="44" cy="66" rx="24" ry="13" fill="#B9B0F0"/><ellipse cx="34" cy="46" rx="9" ry="9" fill="#fff"/><circle cx="31" cy="47" r="4.5" fill="#241E3A"/><path d="M24 36 L44 40" stroke="#241E3A" stroke-width="3" stroke-linecap="round"/><path d="M18 62 Q28 72 42 64" fill="none" stroke="#241E3A" stroke-width="2.5" stroke-linecap="round"/></symbol>'
   /* 番外編: ミナミ先輩 (bob hair, hair clip, green blouse) */
   + '<symbol id="av-minami" viewBox="0 0 100 100"><path d="M16 54 C16 24 34 12 50 12 C66 12 84 24 84 54 V78 Q84 86 76 86 H24 Q16 86 16 78 Z" fill="#4A3228"/><path d="M26 100 Q30 82 50 82 Q70 82 74 100 Z" fill="#7FBF9A"/><path d="M44 82 L50 90 L56 82 Z" fill="#fff"/><ellipse cx="50" cy="56" rx="26" ry="28" fill="#FBE0C8"/><path d="M24 52 C23 29 37 20 50 20 C63 20 77 29 76 52 C71 41 63 35 55 34 C50 42 40 48 24 52 Z" fill="#4A3228"/><rect x="61" y="28" width="13" height="5" rx="2.5" fill="#F2C14E" transform="rotate(-24 67 30)"/><ellipse cx="39" cy="59" rx="4.5" ry="5.5" fill="#2A2020"/><ellipse cx="61" cy="59" rx="4.5" ry="5.5" fill="#2A2020"/><circle cx="40.5" cy="57" r="1.8" fill="#fff"/><circle cx="62.5" cy="57" r="1.8" fill="#fff"/><path d="M33 53 L36 55 M67 53 L64 55" stroke="#2A2020" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="31" cy="68" rx="5.5" ry="3.2" fill="#F29A8E" opacity=".6"/><ellipse cx="69" cy="68" rx="5.5" ry="3.2" fill="#F29A8E" opacity=".6"/><path d="M45 71 Q50 76 55 71" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   /* 番外編: マモリス建設の課長 (salaryman まもリス: suit, tie, glasses, a busy sweat drop) */
   + '<symbol id="av-kacho" viewBox="0 0 100 100"><path d="M8 100 Q10 76 50 74 Q90 76 92 100 Z" fill="#3E4A5C"/><path d="M38 75 L50 92 L62 75 Z" fill="#fff"/><path d="M47 78 H53 L55 92 L50 98 L45 92 Z" fill="#B33A2E"/><circle cx="20" cy="52" r="6" fill="#F2C9A8"/><circle cx="80" cy="52" r="6" fill="#F2C9A8"/><ellipse cx="50" cy="50" rx="30" ry="28" fill="#F7D6B8"/><path d="M38 74 Q50 80 62 74" fill="none" stroke="#E2B898" stroke-width="2" stroke-linecap="round"/><path d="M21 46 Q20 32 27 27 Q26 38 28 46 Z" fill="#6B625C"/><path d="M79 46 Q80 32 73 27 Q74 38 72 46 Z" fill="#6B625C"/><path d="M40 24 Q50 20 60 24 M44 22 Q50 26 56 22" fill="none" stroke="#6B625C" stroke-width="2" stroke-linecap="round"/><path d="M34 42 Q39 39 44 42 M56 42 Q61 39 66 42" fill="none" stroke="#4A403A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="39" cy="50" rx="3" ry="3.4" fill="#2A2020"/><ellipse cx="61" cy="50" rx="3" ry="3.4" fill="#2A2020"/><circle cx="40" cy="49" r="1" fill="#fff"/><circle cx="62" cy="49" r="1" fill="#fff"/><ellipse cx="50" cy="58" rx="4" ry="3" fill="#E9B596"/><ellipse cx="30" cy="62" rx="6" ry="3.5" fill="#F29A8E" opacity=".55"/><ellipse cx="70" cy="62" rx="6" ry="3.5" fill="#F29A8E" opacity=".55"/><path d="M42 66 Q50 72 58 66" fill="none" stroke="#8A4A3A" stroke-width="2.4" stroke-linecap="round"/><path d="M86 22 Q91 31 86 35 Q81 31 86 22 Z" fill="#8DB8F0"/></symbol>'
   /* 番外編: マモル君 (the player, a new pentester: short hair, round glasses, blue hoodie) */
   + '<symbol id="av-mamoru" viewBox="0 0 100 100"><path d="M20 100 Q24 78 50 78 Q76 78 80 100 Z" fill="#5C8FD6"/><path d="M40 79 Q50 88 60 79" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="56" r="5" fill="#F5D2B4"/><circle cx="75" cy="56" r="5" fill="#F5D2B4"/><ellipse cx="50" cy="54" rx="25" ry="26" fill="#FBE0C8"/><path d="M24 52 C21 27 35 17 50 17 C66 17 80 26 76 52 C73 42 67 37 61 36 L57 42 L52 35 C44 40 34 42 24 52 Z" fill="#2E2A28"/><circle cx="40" cy="57" r="3.2" fill="#2A2020"/><circle cx="60" cy="57" r="3.2" fill="#2A2020"/><circle cx="41.2" cy="55.8" r="1.1" fill="#fff"/><circle cx="61.2" cy="55.8" r="1.1" fill="#fff"/><circle cx="40" cy="57" r="8.5" fill="#fff" fill-opacity=".18" stroke="#2E3A4A" stroke-width="2.6"/><circle cx="60" cy="57" r="8.5" fill="#fff" fill-opacity=".18" stroke="#2E3A4A" stroke-width="2.6"/><path d="M48.5 56 Q50 54.5 51.5 56" fill="none" stroke="#2E3A4A" stroke-width="2.4"/><path d="M31.5 56 L26 54 M68.5 56 L74 54" stroke="#2E3A4A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="33" cy="68" rx="4.5" ry="2.6" fill="#F29A8E" opacity=".55"/><ellipse cx="67" cy="68" rx="4.5" ry="2.6" fill="#F29A8E" opacity=".55"/><path d="M45 70 Q50 74 55 70" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   /* 番外編: 李 明(リー)先輩 (Linux course mentor: short side-parted hair, teal jacket, a tiny Tux pin) */
   + '<symbol id="av-lee" viewBox="0 0 100 100"><path d="M18 100 Q22 78 50 78 Q78 78 82 100 Z" fill="#3E7C7A"/><path d="M42 79 L50 90 L58 79 Z" fill="#F3F7FA"/><path d="M50 90 V100" stroke="#2F6260" stroke-width="2"/><ellipse cx="66" cy="90" rx="4" ry="5" fill="#1E2733"/><ellipse cx="66" cy="91.5" rx="2.4" ry="3.2" fill="#fff"/><path d="M65 87.5 L67 87.5 L66 89 Z" fill="#F2C14E"/><circle cx="25" cy="56" r="5" fill="#F2CDAE"/><circle cx="75" cy="56" r="5" fill="#F2CDAE"/><ellipse cx="50" cy="54" rx="24" ry="26" fill="#F8DCC2"/><path d="M25 50 C23 27 36 18 50 18 C66 18 79 27 75 50 C74 42 70 37 64 34 C54 38 42 36 34 32 C30 36 27 42 25 50 Z" fill="#1F1B1A"/><path d="M34 32 C42 30 50 26 56 22" fill="none" stroke="#3A3330" stroke-width="1.6" stroke-linecap="round"/><path d="M35 49 L44 48 M56 48 L65 49" stroke="#1F1B1A" stroke-width="2.4" stroke-linecap="round"/><path d="M36 57 Q40 54 44 57 M56 57 Q60 54 64 57" fill="none" stroke="#2A2020" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="33" cy="66" rx="4.5" ry="2.6" fill="#F29A8E" opacity=".45"/><ellipse cx="67" cy="66" rx="4.5" ry="2.6" fill="#F29A8E" opacity=".45"/><path d="M44 69 Q50 74 56 69" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   /* 番外編: ヒカリ先輩 (SOC course mentor: ponytail, headset with mic, purple cardigan) */
   + '<symbol id="av-hikari" viewBox="0 0 100 100"><path d="M68 30 Q94 38 86 74 Q80 58 68 50 Z" fill="#3A2A24"/><path d="M20 100 Q24 78 50 78 Q76 78 80 100 Z" fill="#7A68C4"/><path d="M42 79 L50 88 L58 79 Z" fill="#fff"/><ellipse cx="50" cy="55" rx="25" ry="26" fill="#FBE0C8"/><path d="M24 52 C22 28 36 18 50 18 C66 18 80 28 76 52 C71 40 61 34 49 33 C41 38 33 44 24 52 Z" fill="#3A2A24"/><path d="M22 52 C20 20 80 20 78 52" fill="none" stroke="#2E3A4A" stroke-width="4" stroke-linecap="round"/><rect x="16" y="47" width="10" height="16" rx="4.5" fill="#2E3A4A"/><rect x="74" y="47" width="10" height="16" rx="4.5" fill="#2E3A4A"/><path d="M21 62 Q24 76 38 75" fill="none" stroke="#2E3A4A" stroke-width="2.5" stroke-linecap="round"/><circle cx="39" cy="75" r="3" fill="#2E3A4A"/><ellipse cx="40" cy="57" rx="4.2" ry="5.2" fill="#2A2020"/><ellipse cx="60" cy="57" rx="4.2" ry="5.2" fill="#2A2020"/><circle cx="41.4" cy="55" r="1.6" fill="#fff"/><circle cx="61.4" cy="55" r="1.6" fill="#fff"/><ellipse cx="32" cy="66" rx="5" ry="3" fill="#F29A8E" opacity=".55"/><ellipse cx="68" cy="66" rx="5" ry="3" fill="#F29A8E" opacity=".55"/><path d="M45 69 Q50 74 55 69" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   /* 番外編: ソラ先輩 (network course mentor: tousled hair with a cowlick, green work jacket, LAN-cable lanyard, pencil behind the ear) */
   + '<symbol id="av-sora" viewBox="0 0 100 100"><path d="M20 100 Q24 78 50 78 Q76 78 80 100 Z" fill="#3F8A5E"/><path d="M42 79 L50 88 L58 79 Z" fill="#fff"/><path d="M37 80 Q41 93 50 95 Q59 93 63 80" fill="none" stroke="#2F7DD1" stroke-width="2.4"/><rect x="46" y="92" width="8" height="7" rx="1.5" fill="#E8EEF5" stroke="#2F7DD1" stroke-width="1.5"/><circle cx="25" cy="56" r="5" fill="#F5D2B4"/><circle cx="75" cy="56" r="5" fill="#F5D2B4"/><ellipse cx="50" cy="54" rx="24" ry="26" fill="#FBE0C8"/><path d="M25 50 C22 26 36 16 50 16 C66 16 80 26 75 50 C72 44 68 40 63 38 L60 44 L55 37 L49 43 L44 36 C38 40 30 43 25 50 Z" fill="#5A3A26"/><path d="M49 18 Q52 7 61 9 Q55 11 54 18 Z" fill="#5A3A26"/><rect x="71" y="36" width="4" height="20" rx="1" fill="#F2C14E" transform="rotate(24 73 46)"/><path d="M77.2 54.2 L75.6 58.4 L74 53.4 Z" fill="#8A6A3A"/><path d="M35 48 Q40 46 45 48 M55 48 Q60 46 65 48" fill="none" stroke="#5A3A26" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="40" cy="57" rx="3.6" ry="4.4" fill="#2A2020"/><ellipse cx="60" cy="57" rx="3.6" ry="4.4" fill="#2A2020"/><circle cx="41.2" cy="55.4" r="1.3" fill="#fff"/><circle cx="61.2" cy="55.4" r="1.3" fill="#fff"/><ellipse cx="32" cy="66" rx="5" ry="3" fill="#F29A8E" opacity=".5"/><ellipse cx="68" cy="66" rx="5" ry="3" fill="#F29A8E" opacity=".5"/><path d="M44 69 Q50 74 56 69" fill="none" stroke="#8A4A3A" stroke-width="2.2" stroke-linecap="round"/></symbol>'
   /* 番外編: 大川部長 (network course client: gray side hair, thick brows, cheerful open smile, brown cardigan) */
   + '<symbol id="av-okawa" viewBox="0 0 100 100"><path d="M14 100 Q16 76 50 75 Q84 76 86 100 Z" fill="#B0703C"/><path d="M40 76 L50 92 L60 76 Z" fill="#CFE3F5"/><path d="M50 92 V100" stroke="#8A5428" stroke-width="2"/><circle cx="44" cy="96" r="1.6" fill="#8A5428"/><circle cx="56" cy="96" r="1.6" fill="#8A5428"/><circle cx="22" cy="52" r="6" fill="#F2C9A8"/><circle cx="78" cy="52" r="6" fill="#F2C9A8"/><ellipse cx="50" cy="50" rx="28" ry="27" fill="#F7D6B8"/><path d="M22 50 Q20 30 32 24 Q28 36 30 48 Z" fill="#B8B2AA"/><path d="M78 50 Q80 30 68 24 Q72 36 70 48 Z" fill="#B8B2AA"/><path d="M38 25 Q50 18 62 25" fill="none" stroke="#B8B2AA" stroke-width="3" stroke-linecap="round"/><path d="M33 41 Q39 37 45 41 M55 41 Q61 37 67 41" fill="none" stroke="#8C857E" stroke-width="3.4" stroke-linecap="round"/><path d="M35 50 Q39 46 43 50 M57 50 Q61 46 65 50" fill="none" stroke="#2A2020" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="50" cy="56" rx="4" ry="3" fill="#E9B596"/><ellipse cx="30" cy="60" rx="6" ry="3.5" fill="#F29A8E" opacity=".55"/><ellipse cx="70" cy="60" rx="6" ry="3.5" fill="#F29A8E" opacity=".55"/><path d="M41 62 Q50 73 59 62 Z" fill="#8A3A2E"/></symbol>'
   + '</defs></svg>';
  document.body.insertAdjacentHTML("afterbegin", SPRITE);

  /* ---- 読了チェック(このブラウザにだけ保存) ---- */
  var KEY = "mamorisu-done-v1";
  function readDone(){ try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch(e){ return []; } }
  function writeDone(list){ try { localStorage.setItem(KEY, JSON.stringify(list)); } catch(e){} }

  var flat = [];
  TOC.forEach(function(c){ c.pages.forEach(function(p){ flat.push(p); }); });
  var current = null;
  flat.forEach(function(p){ if (p.href && samePage(p.href)) current = p; });

  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---- parts (基礎編 / 応用編) and per-chapter progress ---- */
  function partOf(c){ return c.part || "基礎編"; }
  function chapterOf(p){ var hit = null; TOC.forEach(function(c){ if (c.pages.indexOf(p) !== -1) hit = c; }); return hit; }
  function progress(pages, done){
    var av = pages.filter(function(p){ return p.href; });
    return {n: av.filter(function(p){ return done.indexOf(p.href) !== -1; }).length, total: av.length};
  }
  function countBadge(pr){
    var w = el("span", "toc-count" + (pr.total && pr.n === pr.total ? " all" : ""), pr.total ? (pr.n === pr.total ? "✓ " : "") + pr.n + "/" + pr.total : "準備中");
    w.setAttribute("aria-label", pr.total ? pr.total + "ページ中" + pr.n + "ページ読了" : "準備中");
    return w;
  }
  function pageItem(p, done){
    var item;
    if (p.href){
      item = el("a", "toc-item"); item.href = abs(p.href);
      if (p === current){ item.classList.add("current"); item.setAttribute("aria-current", "page"); }
    } else item = el("span", "toc-item soon");
    item.appendChild(el("span", "t", p.title));
    if (!p.href) item.appendChild(el("span", "soon-mark", "準備中"));
    else if (done.indexOf(p.href) !== -1){ var d = el("span", "done", "✓"); d.setAttribute("aria-label", "読了"); item.appendChild(d); }
    return item;
  }

  /* which chapters are open in the side menu (this browser only); the current page's chapter is always open */
  var OPEN_KEY = "mamorisu-toc-open-v1";
  function readOpen(){ try { return JSON.parse(localStorage.getItem(OPEN_KEY) || "[]"); } catch(e){ return []; } }
  function saveOpen(list){ try { localStorage.setItem(OPEN_KEY, JSON.stringify(list)); } catch(e){} }

  /* ---- clear this site's learning records only (localStorage is shared with other sites on the same origin) ---- */
  function clearRecords(){
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++){ var k = localStorage.key(i); if (/^(mamorisu-|pentest-|linux-|soc-|net-)/.test(k)) keys.push(k); }
      keys.forEach(function(k){ localStorage.removeItem(k); });
    } catch(e){}
    location.reload();
  }
  /* ask first in our own dialog ("キャンセル" / "消す"); Cancel has focus, and Esc or a click outside closes it */
  var resetDlg = null;
  function resetAll(){
    if (typeof HTMLDialogElement !== "function"){
      if (window.confirm("学習の記録(読了マーク、フラグ、スタンプ、修了証の名前など)を、すべて消します。元にはもどせません。よろしいですか？")) clearRecords();
      return;
    }
    if (!resetDlg){
      resetDlg = el("dialog", "reset-dlg"); resetDlg.setAttribute("aria-labelledby", "reset-dlg-title");
      var box = el("div", "reset-box");
      box.appendChild(el("span", "reset-icon", "⚠"));
      var h = el("h2", null, "学習の記録を消しますか？"); h.id = "reset-dlg-title"; box.appendChild(h);
      box.appendChild(el("p", null, "このブラウザに保存された、読了マーク、フラグ、スタンプ、修了証の名前などが、すべて消えます。"));
      box.appendChild(el("p", "reset-warn", "消した記録は、元にはもどせません。"));
      var row = el("div", "reset-btns");
      var no = el("button", "btn ghost", "キャンセル"); no.type = "button";
      var yes = el("button", "btn deny reset-yes", "消す"); yes.type = "button";
      no.addEventListener("click", function(){ resetDlg.close(); });
      yes.addEventListener("click", function(){ resetDlg.close(); clearRecords(); });
      row.appendChild(no); row.appendChild(yes); box.appendChild(row);
      resetDlg.appendChild(box);
      resetDlg.addEventListener("click", function(ev){ if (ev.target === resetDlg) resetDlg.close(); });
      document.body.appendChild(resetDlg);
      resetDlg._no = no;
    }
    resetDlg.showModal();
    resetDlg._no.focus();
  }
  function resetButton(cls){
    var b = el("button", cls || "toc-reset", "学習の記録をリセット"); b.type = "button";
    b.addEventListener("click", resetAll);
    return b;
  }

  /* ---- もくじ ---- */
  function renderToc(){
    var nav = document.getElementById("toc");
    if (!nav) return;
    if (!SHOW_SIDEBAR){ document.documentElement.classList.add("no-toc"); return; }
    var wasOpen = nav.classList.contains("open");
    nav.textContent = "";
    var done = readDone(), all = progress(flat, done);

    var toggle = el("button", "toc-toggle"); toggle.type = "button"; toggle.id = "toc-toggle";
    toggle.setAttribute("aria-expanded", wasOpen ? "true" : "false"); toggle.setAttribute("aria-controls", "toc-body");
    toggle.appendChild(el("span", null, "もくじ(" + all.n + "/" + all.total + " 読了)"));
    toggle.appendChild(el("span", "chev", "▾"));
    toggle.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.appendChild(toggle);

    var body = el("div", "toc-body"); body.id = "toc-body";
    var home = el("a", "toc-home"); home.href = abs("index.html");
    home.innerHTML = '<svg aria-hidden="true" viewBox="0 0 100 100"><use href="#av-kagi"/></svg>';
    home.appendChild(el("span", null, SITE_NAME));
    body.appendChild(home);
    var prog = el("p", "toc-progress"); prog.appendChild(document.createTextNode("読了 "));
    prog.appendChild(el("b", null, all.n + " / " + all.total)); prog.appendChild(document.createTextNode(" ページ"));
    body.appendChild(prog);

    var opened = readOpen(), lastPart = null, here = current && chapterOf(current);
    TOC.forEach(function(c, ci){
      if (partOf(c) !== lastPart){ lastPart = partOf(c); body.appendChild(el("p", "toc-part", lastPart)); }
      var sec = el("div", "toc-ch"), id = "toc-ch-" + ci;
      var isOpen = c === here || opened.indexOf(c.ch) !== -1;
      var btn = el("button", "toc-ch-btn"); btn.type = "button";
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false"); btn.setAttribute("aria-controls", id);
      btn.appendChild(el("span", "chev", "▸"));
      btn.appendChild(el("span", "t", c.ch));
      btn.appendChild(countBadge(progress(c.pages, done)));
      var ul = el("ul"); ul.id = id; ul.hidden = !isOpen;
      c.pages.forEach(function(p){ var li = el("li"); li.appendChild(pageItem(p, done)); ul.appendChild(li); });
      btn.addEventListener("click", function(){
        var open = ul.hidden; ul.hidden = !open; btn.setAttribute("aria-expanded", open ? "true" : "false");
        var list = readOpen().filter(function(x){ return x !== c.ch; }); if (open) list.push(c.ch); saveOpen(list);
      });
      sec.appendChild(btn); sec.appendChild(ul); body.appendChild(sec);
    });

    var foot = el("div", "toc-foot");
    var about = el("a", "toc-about", "このサイトについて"); about.href = abs("about.html");
    foot.appendChild(about); foot.appendChild(resetButton());
    body.appendChild(foot);
    nav.appendChild(body);
  }

  /* ---- 前のページ/次のページ(基礎編と応用編はまたがない) ---- */
  function renderPager(){
    var box = document.getElementById("pager");
    if (!box || !current) return;
    var part = partOf(chapterOf(current));
    var i = flat.indexOf(current);
    var prev = null;
    for (var j = i - 1; j >= 0; j--) if (flat[j].href){ prev = flat[j]; break; }
    var next = flat[i + 1] || null;
    if (prev && partOf(chapterOf(prev)) !== part) prev = null;
    if (next && partOf(chapterOf(next)) !== part) next = null;
    box.textContent = "";
    function card(p, label, fwd){
      var c = p.href ? el("a", "next" + (fwd ? " fwd" : "")) : el("div", "next soon" + (fwd ? " fwd" : ""));
      if (p.href) c.href = abs(p.href);
      c.appendChild(el("span", null, label + (p.href ? "" : "(準備中)")));
      c.appendChild(el("b", null, p.title));
      return c;
    }
    function homeCard(fwd){ var h = el("a", "next" + (fwd ? " fwd" : "")); h.href = abs("index.html"); h.appendChild(el("span", null, "もどる")); h.appendChild(el("b", null, "トップページ")); return h; }
    box.appendChild(prev ? card(prev, "前のページ", false) : homeCard(false));
    if (next) box.appendChild(card(next, "次のページ", true));
    else if (prev) box.appendChild(homeCard(true));
  }

  /* ---- トップページの章一覧(開閉式)と、全体の進み具合 ---- */
  function renderChapters(){
    var box = document.getElementById("chapters");
    if (!box) return;
    var done = readDone(), all = progress(flat, done);
    box.textContent = "";
    var top = el("div", "home-progress");
    var head = el("div", "home-progress-head");
    head.appendChild(el("b", null, "全体の進み具合"));
    head.appendChild(el("span", null, all.n + " / " + all.total + " ページ読了"));
    top.appendChild(head);
    var bar = el("div", "home-bar"), fill = el("i");
    fill.style.width = (all.total ? Math.round(all.n / all.total * 100) : 0) + "%"; bar.appendChild(fill);
    bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", "全体の進み具合");
    bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", String(all.total)); bar.setAttribute("aria-valuenow", String(all.n));
    top.appendChild(bar);
    top.appendChild(resetButton("toc-reset home-reset"));
    box.appendChild(top);
    var lastPart = null;
    TOC.forEach(function(c){
      if (partOf(c) !== lastPart){ lastPart = partOf(c); box.appendChild(el("h3", "part-title", lastPart)); }
      var d = el("details", "chapter"), sum = el("summary");
      sum.appendChild(el("span", "t", c.ch)); sum.appendChild(countBadge(progress(c.pages, done)));
      d.appendChild(sum);
      var ul = el("ul");
      c.pages.forEach(function(p){ var li = el("li"); li.appendChild(pageItem(p, done)); ul.appendChild(li); });
      d.appendChild(ul); box.appendChild(d);
    });
    var first = document.getElementById("start");
    if (first){ var f = flat.filter(function(p){ return p.href; })[0]; if (f) first.href = abs(f.href); }
  }

  /* ---- every page's footer links to the about page ---- */
  function renderFooter(){
    var f = document.querySelector("footer");
    if (!f || f.querySelector(".foot-links")) return;
    var links = el("span", "foot-links");
    var a = el("a", null, "このサイトについて(注意事項・プライバシー)"); a.href = abs("about.html");
    links.appendChild(a); f.appendChild(links);
  }

  window.Site = {
    markDone: function(){
      if (!current) return;
      var list = readDone();
      if (list.indexOf(current.href) === -1){ list.push(current.href); writeDone(list); }
      renderToc();
    },
    reset: resetAll
  };

  renderToc(); renderPager(); renderChapters(); renderFooter();
})();
