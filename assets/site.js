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
    { title: "SNSの写真から分かること", href: null, lab: true },
    { title: "クラウドの共有設定ミス", href: null },
    { title: "生成AIに入力してはいけないもの", href: null }
  ]},
  { ch: "第8章 もしものときと組織の守り", pages: [
    { title: "バックアップの3-2-1ルール", href: null },
    { title: "ログ:防犯カメラの役割", href: null },
    { title: "「やらかした」ときにすぐ報告", href: null },
    { title: "CSIRTってなに？", href: null }
  ]},
  { ch: "番外編 はじめてのペネトレーションテスト", pages: [
    { title: "コースの紹介と約束", href: "pentest/index.html" },
    { title: "ミッション1 依頼を受ける(契約と許可)", href: "pentest/mission1.html", lab: true },
    { title: "ミッション2 相手を調べる(情報収集)", href: "pentest/mission2.html", lab: true },
    { title: "ミッション3 入口を探す(スキャン)", href: "pentest/mission3.html", lab: true },
    { title: "ミッション4 中に入る(侵入)", href: "pentest/mission4.html", lab: true },
    { title: "ミッション5 奥へ進む(権限昇格・横展開)", href: "pentest/mission5.html", lab: true },
    { title: "ミッション6 報告する(報告書の作成)", href: "pentest/mission6.html", lab: true },
    { title: "修了証", href: "pentest/certificate.html" }
  ]},
  { ch: "番外編 はじめてのLinuxコマンド", pages: [
    { title: "コースの紹介と約束", href: "linux/index.html", lab: true },
    { title: "レッスン1 いまどこ？(pwd・ls・cd)", href: "linux/lesson1.html", lab: true },
    { title: "レッスン2 ファイルを読む(cat・head・tail・less)", href: "linux/lesson2.html", lab: true },
    { title: "レッスン3 作る・動かす・消す", href: null, lab: true },
    { title: "レッスン4 探す", href: null, lab: true },
    { title: "レッスン5 つなげる(パイプ)", href: null, lab: true },
    { title: "レッスン6 だれが使える？(権限)", href: null, lab: true },
    { title: "レッスン7 いま何が動いている？", href: null, lab: true },
    { title: "レッスン8 総仕上げ:あやしいログインを探せ", href: null, lab: true },
    { title: "修了証", href: null }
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

  /* ---- もくじ ---- */
  function renderToc(){
    var nav = document.getElementById("toc");
    if (!nav) return;
    if (!SHOW_SIDEBAR){ document.documentElement.classList.add("no-toc"); return; }
    var wasOpen = nav.classList.contains("open");
    nav.textContent = "";
    var done = readDone();
    var available = flat.filter(function(p){ return p.href; });
    var nDone = available.filter(function(p){ return done.indexOf(p.href) !== -1; }).length;

    var toggle = el("button", "toc-toggle"); toggle.type = "button"; toggle.id = "toc-toggle";
    toggle.setAttribute("aria-expanded", wasOpen ? "true" : "false"); toggle.setAttribute("aria-controls", "toc-body");
    toggle.appendChild(el("span", null, "もくじ(" + nDone + "/" + available.length + " 読了)"));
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
    prog.appendChild(el("b", null, nDone + " / " + available.length)); prog.appendChild(document.createTextNode(" ページ"));
    body.appendChild(prog);

    TOC.forEach(function(c){
      var sec = el("div", "toc-ch");
      sec.appendChild(el("span", "toc-ch-title", c.ch));
      var ul = el("ul");
      c.pages.forEach(function(p){
        var li = el("li");
        var item;
        if (p.href){
          item = el("a", "toc-item"); item.href = abs(p.href);
          if (p === current){ item.classList.add("current"); item.setAttribute("aria-current", "page"); }
        } else {
          item = el("span", "toc-item soon");
        }
        item.appendChild(el("span", "t", p.title));
        if (!p.href) item.appendChild(el("span", "soon-mark", "準備中"));
        else if (done.indexOf(p.href) !== -1){ var d = el("span", "done", "✓"); d.setAttribute("aria-label", "読了"); item.appendChild(d); }
        li.appendChild(item); ul.appendChild(li);
      });
      sec.appendChild(ul); body.appendChild(sec);
    });
    nav.appendChild(body);
  }

  /* ---- 前のページ/次のページ ---- */
  function renderPager(){
    var box = document.getElementById("pager");
    if (!box || !current) return;
    var i = flat.indexOf(current);
    var prev = null;
    for (var j = i - 1; j >= 0; j--) if (flat[j].href){ prev = flat[j]; break; }
    var next = flat[i + 1] || null;
    box.textContent = "";
    function card(p, label, fwd){
      var c = p.href ? el("a", "next" + (fwd ? " fwd" : "")) : el("div", "next soon" + (fwd ? " fwd" : ""));
      if (p.href) c.href = abs(p.href);
      c.appendChild(el("span", null, label + (p.href ? "" : "(準備中)")));
      c.appendChild(el("b", null, p.title));
      return c;
    }
    if (prev) box.appendChild(card(prev, "前のページ", false));
    else { var h = el("a", "next"); h.href = abs("index.html"); h.appendChild(el("span", null, "もどる")); h.appendChild(el("b", null, "トップページ")); box.appendChild(h); }
    if (next) box.appendChild(card(next, "次のページ", true));
  }

  /* ---- トップページの章一覧 ---- */
  function renderChapters(){
    var box = document.getElementById("chapters");
    if (!box) return;
    var done = readDone();
    box.textContent = "";
    TOC.forEach(function(c){
      var d = el("div", "chapter");
      d.appendChild(el("h3", null, c.ch));
      var ul = el("ul");
      c.pages.forEach(function(p){
        var li = el("li");
        var item = p.href ? el("a", "toc-item") : el("span", "toc-item soon");
        if (p.href) item.href = abs(p.href);
        item.appendChild(el("span", "t", p.title));
        if (!p.href) item.appendChild(el("span", "soon-mark", "準備中"));
        else if (done.indexOf(p.href) !== -1){ var k = el("span", "done", "✓"); k.setAttribute("aria-label", "読了"); item.appendChild(k); }
        li.appendChild(item); ul.appendChild(li);
      });
      d.appendChild(ul); box.appendChild(d);
    });
    var first = document.getElementById("start");
    if (first){ var f = flat.filter(function(p){ return p.href; })[0]; if (f) first.href = abs(f.href); }
  }

  window.Site = {
    markDone: function(){
      if (!current) return;
      var list = readDone();
      if (list.indexOf(current.href) === -1){ list.push(current.href); writeDone(list); }
      renderToc();
    }
  };

  renderToc(); renderPager(); renderChapters();
})();
