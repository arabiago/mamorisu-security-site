/* まもリスとカギまるのセキュリティ教室 — 模擬ターミナル(共通)
   本物のコマンドは動きません。打った文字を run() に渡し、用意した返事を1行ずつ表示するだけです。

   ■ MockTerm:返事を自分で決めるターミナル
     MockTerm("置き場所のid", {
       prompt: "mamoru@kagimaru:~$",            // 入力欄の前に出す文字(関数にすると毎回よびなおす)
       welcome: ["最初に出す行", …],
       help: ["help で出す行", …],
       hint: "ヒントの文", answer: "答えのコマンド", // 省略すると、ヒントのボタンを出さない
       complete: function(入力中の文字){ return {value:"補完後の文字", options:["候補", …]}; }, // Tabキーの補完(省略可)
       run: function(cmd){                        // cmd は前後の空白を取り、空白を1つにそろえたもの(大文字・小文字はそのまま)
         return { lines: [["表示する文", "t-open", 待ち時間ms], …], miss: true/false, done: function(){…},
                  follow: {next: function(){ return ["新しい行", 色] or null; }, interval: ms, onStop: function(){…}},  // tail -f のように流れ続ける(Ctrl + C で止める)
                  pager:  {lines: ["行", …], onQuit: function(searches){…}} };                                       // less のように1画面ずつ読む
       }
     });
     1行の中で色を分けたいときは、表示する文の代わりに [["文", "t-dir"], ["文", null], …] を渡す。
     行の色:t-dim(うすい)/t-err(エラー)/t-open(緑)/t-note(黄)/t-dir(フォルダの青)/指定なし(白)

   ■ MockShell:模擬のファイルシステムの中を歩けるターミナル
     コマンド:pwd・ls(-a)・cd・cat・head・tail(-n 数、-f)・less・whoami・hostname
     MockShell("置き場所のid", {
       fs: MockShell.dir({ "home": MockShell.dir({ … }), "memo.txt": MockShell.file("中身") }),
       user: "mamoru", host: "kagimaru", home: "/home/mamoru", cwd: "/home/mamoru",
       welcome, help, hint, answer,                // MockTerm と同じ
       catNote: "cat を初めて使ったときに出す一言",   // 省略可
       after: function(info, sh){ … }              // コマンドが成功するたびによばれる。info = {name, flags, operands, cwd, n, follow, searches, stopped}
     });
     MockShell.dir({…}, {deny:true}) で「Permission denied」になるディレクトリを作れる。
     MockShell.file("中身", {grow:["あとから増える行", …]}) にすると、tail -f のときに1行ずつ書き足される。 */
(function(){
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PAGE = 12; /* lines per screen in the pager */
  function el(tag, cls, text){ var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function button(text, cls){ var b = el("button", cls || "btn ghost", text); b.type = "button"; return b; }

  window.MockTerm = function(rootId, cfg){
    var root = document.getElementById(rootId), misses = 0, busy = false, mode = "normal";
    function prompt(){ return typeof cfg.prompt === "function" ? cfg.prompt() : (cfg.prompt || "$"); }

    var term = el("div", "pt-term");
    var out = el("div", "term-out"); out.setAttribute("aria-live", "polite");
    var pagerBox = el("div", "term-pager"); pagerBox.hidden = true; pagerBox.setAttribute("aria-live", "polite");
    var form = el("form", "term-in");
    var lab = el("label", "sr-only", "コマンドを入力"); lab.htmlFor = rootId + "In";
    var ps = el("span", "term-ps", prompt()); ps.setAttribute("aria-hidden", "true");
    var input = el("input"); input.id = rootId + "In"; input.type = "text";
    input.setAttribute("autocomplete", "off"); input.setAttribute("autocapitalize", "off"); input.setAttribute("spellcheck", "false");
    form.appendChild(lab); form.appendChild(ps); form.appendChild(input);
    term.appendChild(out); term.appendChild(pagerBox); term.appendChild(form);
    root.appendChild(term);

    /* buttons for phones (there's no Ctrl key or easy single-key input on a touch keyboard) */
    var keys = el("div", "btns term-keys"); keys.hidden = true;
    var kCtrlC = button("Ctrl + C で止める", "btn deny");
    var kNext = button("次の画面(スペース)"), kBack = button("前の画面(b)"), kFind = button("検索(/)"), kQuit = button("終わる(q)");
    [kCtrlC, kNext, kBack, kFind, kQuit].forEach(function(b){ keys.appendChild(b); });
    root.appendChild(keys);
    function showKeys(list){ keys.hidden = !list.length; [kCtrlC, kNext, kBack, kFind, kQuit].forEach(function(b){ b.hidden = list.indexOf(b) === -1; }); }

    var hint = null;
    if (cfg.answer){
      var btns = el("div", "btns");
      var bHint = button("ヒントを見る"), bFill = button("コマンドを入れる");
      btns.appendChild(bHint); btns.appendChild(bFill);
      hint = el("p", "res info"); hint.hidden = true;
      hint.appendChild(el("b", null, "ヒント:"));
      hint.appendChild(document.createTextNode((cfg.hint ? cfg.hint + " " : "") + "入力するコマンドは "));
      hint.appendChild(el("code", null, cfg.answer));
      hint.appendChild(document.createTextNode(" です。"));
      root.appendChild(btns); root.appendChild(hint);
      bHint.addEventListener("click", function(){ hint.hidden = false; });
      bFill.addEventListener("click", function(){ if (mode === "normal"){ input.value = cfg.answer; input.focus(); } });
    }

    function line(text, cls){
      var d = el("div", cls);
      if (Array.isArray(text)) text.forEach(function(seg, i){ if (i) d.appendChild(document.createTextNode("  ")); d.appendChild(el("span", seg[1], seg[0])); });
      else d.textContent = text;
      out.appendChild(d); out.scrollTop = out.scrollHeight;
    }
    function ready(){ busy = false; mode = "normal"; input.disabled = false; input.readOnly = false; ps.textContent = prompt(); showKeys([]); input.focus(); }
    function play(lines, i, then){
      if (i >= lines.length){ ready(); if (then) then(); return; }
      var l = lines[i];
      setTimeout(function(){ line(l[0], l[1]); play(lines, i + 1, then); }, reduce ? 0 : (l[2] == null ? 60 : l[2]));
    }
    (cfg.welcome || []).forEach(function(w){ line(w, "t-dim"); });

    /* ---- follow mode (tail -f): keeps printing until Ctrl + C ---- */
    var follow = null, timer = null;
    function startFollow(f){
      follow = f; mode = "follow"; busy = true;
      input.disabled = false; input.readOnly = true; ps.textContent = ""; input.focus();
      showKeys([kCtrlC]);
      line("(新しい行を待っています… Ctrl + C で止める)", "t-dim");
      timer = setInterval(function(){ var l = f.next(); if (l) line(l[0], l[1]); }, reduce ? 400 : (f.interval || 1200));
    }
    function stopFollow(){
      clearInterval(timer); line("^C", "t-cmd");
      var f = follow; follow = null; ready();
      if (f.onStop) f.onStop();
    }
    kCtrlC.addEventListener("click", function(){ if (mode === "follow") stopFollow(); });

    /* ---- pager mode (less): one screen at a time, space / b / "/word" / q ---- */
    var pg = null;
    function startPager(p){
      pg = {lines: p.lines, top: 0, term: "", note: "", searches: [], onQuit: p.onQuit};
      mode = "pager"; busy = true;
      out.hidden = true; pagerBox.hidden = false;
      input.disabled = false; input.readOnly = false; input.focus();
      showKeys([kNext, kBack, kFind, kQuit]);
      renderPager();
    }
    function renderPager(){
      pagerBox.textContent = "";
      pg.lines.slice(pg.top, pg.top + PAGE).forEach(function(t){
        var d = el("div");
        var at = pg.term ? t.indexOf(pg.term) : -1;
        if (at === -1) d.textContent = t;
        else { d.appendChild(document.createTextNode(t.slice(0, at))); d.appendChild(el("mark", null, pg.term)); d.appendChild(document.createTextNode(t.slice(at + pg.term.length))); }
        pagerBox.appendChild(d);
      });
      var end = pg.top + PAGE >= pg.lines.length;
      ps.textContent = pg.note || (end ? "(END)" : ":");
      var pos = el("div", "t-dim", "— " + Math.min(pg.top + PAGE, pg.lines.length) + " / " + pg.lines.length + " 行  スペース:次  b:前  /文字:検索  q:終わる —");
      pagerBox.appendChild(pos);
    }
    function scroll(n){ pg.note = ""; pg.top = Math.max(0, Math.min(pg.top + n, Math.max(0, pg.lines.length - PAGE))); renderPager(); }
    function find(word){
      if (word) pg.term = word;
      if (!pg.term){ return; }
      pg.searches.push(pg.term);
      for (var i = pg.top + 1; i < pg.lines.length; i++){
        if (pg.lines[i].indexOf(pg.term) !== -1){ pg.top = Math.min(i, Math.max(0, pg.lines.length - 1)); pg.note = ""; renderPager(); return; }
      }
      pg.note = "Pattern not found"; renderPager();
    }
    function quitPager(){
      var p = pg; pg = null;
      pagerBox.hidden = true; out.hidden = false; ready();
      if (p.onQuit) p.onQuit(p.searches);
    }
    kNext.addEventListener("click", function(){ if (mode === "pager"){ scroll(PAGE); input.focus(); } });
    kBack.addEventListener("click", function(){ if (mode === "pager"){ scroll(-PAGE); input.focus(); } });
    kQuit.addEventListener("click", function(){ if (mode === "pager") quitPager(); });
    kFind.addEventListener("click", function(){ if (mode === "pager"){ input.value = "/"; input.focus(); } });

    input.addEventListener("keydown", function(ev){
      if (mode === "follow"){
        if ((ev.ctrlKey || ev.metaKey) && (ev.key === "c" || ev.key === "C")){ ev.preventDefault(); stopFollow(); }
        return;
      }
      if (mode === "pager"){
        if (input.value) return; /* typing a search like /admin */
        var k = ev.key;
        if (k === " " || k === "f" || k === "PageDown"){ ev.preventDefault(); scroll(PAGE); }
        else if (k === "b" || k === "PageUp"){ ev.preventDefault(); scroll(-PAGE); }
        else if (k === "ArrowDown" || k === "j"){ ev.preventDefault(); scroll(1); }
        else if (k === "ArrowUp" || k === "k"){ ev.preventDefault(); scroll(-1); }
        else if (k === "q" || k === "Escape"){ ev.preventDefault(); quitPager(); }
        else if (k === "n"){ ev.preventDefault(); find(); }
        return;
      }
      /* Tab completes only while something is typed, so an empty prompt still lets keyboard users Tab out of the terminal */
      if (cfg.complete && ev.key === "Tab" && !ev.shiftKey && input.value){
        ev.preventDefault();
        var r = cfg.complete(input.value);
        if (r.value != null) input.value = r.value;
        if (r.options && r.options.length > 1){ line(prompt() + " " + input.value, "t-cmd"); line(r.options.join("  "), "t-dim"); }
      }
    });

    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      if (mode === "pager"){
        var v = input.value; input.value = "";
        if (v[0] === "/") find(v.slice(1)); else if (v === "q") quitPager(); else scroll(1);
        return;
      }
      if (busy) return;
      var raw = input.value, cmd = raw.trim().replace(/\s+/g, " ");
      input.value = "";
      line(prompt() + " " + raw, "t-cmd");
      if (!cmd) return;
      if (cmd === "clear"){ out.textContent = ""; return; }
      if (cmd === "help" && cfg.help){ cfg.help.forEach(function(h){ line(h, "t-dim"); }); return; }
      var r = cfg.run(cmd) || {lines: [["command not found: " + cmd.split(" ")[0] + "(help で使えるコマンドを表示)", "t-err"]], miss: true};
      if (r.miss){ misses++; if (hint && misses >= 3) hint.hidden = false; }
      busy = true; input.disabled = true;
      play(r.lines || [], 0, function(){
        if (r.pager) startPager(r.pager);
        else if (r.follow) startFollow(r.follow);
        else if (r.done) r.done();
      });
    });

    return { input: input, print: line };
  };

  /* ---------- MockShell: a tiny pretend file system ---------- */
  window.MockShell = function(rootId, cfg){
    var home = cfg.home || "/home/" + cfg.user, cwd = cfg.cwd || home, catTold = false;

    function parts(path){ return path.split("/").filter(function(p){ return p; }); }
    /* resolve a path to {path, node} or {err} — "..", ".", "~" and absolute/relative paths */
    function resolve(path){
      var list = path === "~" || path.indexOf("~/") === 0 ? parts(home).concat(parts(path.slice(1))) : (path[0] === "/" ? parts(path) : parts(cwd).concat(parts(path)));
      var stack = [], node = cfg.fs;
      list.forEach(function(p){ if (p === "..") stack.pop(); else if (p !== ".") stack.push(p); });
      for (var j = 0; j < stack.length; j++){
        if (!node.d) return {err: "notdir"};
        if (node.deny) return {err: "denied"};
        node = node.d[stack[j]];
        if (!node) return {err: "notfound"};
      }
      return {path: "/" + stack.join("/"), node: node};
    }
    function shown(p){ return p === home ? "~" : p.indexOf(home + "/") === 0 ? "~" + p.slice(home.length) : p; }
    function prompt(){ return cfg.user + "@" + cfg.host + ":" + shown(cwd) + "$"; }
    function names(dir, all){
      var n = Object.keys(dir.d).filter(function(k){ return all || k[0] !== "."; }).sort();
      return all ? [".", ".."].concat(n) : n;
    }
    function err(text){ return {miss: true, lines: [[text, "t-err"]]}; }
    function textLines(node){ return node.f === "" ? [] : node.f.split("\n"); }
    /* open a file for reading: {node} or an error result */
    function openFile(cmd, t){
      var r = resolve(t);
      if (r.err === "denied") return {fail: err(cmd + ": " + t + ": Permission denied")};
      if (r.err) return {fail: err(cmd + ": " + t + ": No such file or directory")};
      if (r.node.d) return {fail: err(cmd + ": " + t + ": Is a directory")};
      return {node: r.node};
    }
    /* long outputs flood the screen at once, like the real thing */
    function out(list){ var fast = list.length > 40; return list.map(function(s){ return [s, null, fast ? 0 : null]; }); }
    /* head/tail options: -n 3, -n3, -3, and -f for tail */
    function lineOpts(cmd, args, allowF){
      var o = {n: 10, follow: false, files: []};
      for (var i = 0; i < args.length; i++){
        var a = args[i], m;
        if (a === "-n"){ var v = args[++i]; if (!/^\d+$/.test(v || "")) return {fail: err(cmd + ": -n のあとには行数を書こう(例:" + cmd + " -n 3 ファイル)")}; o.n = +v; }
        else if ((m = a.match(/^-n?(\d+)$/))) o.n = +m[1];
        else if (a === "-f" && allowF) o.follow = true;
        else if (a[0] === "-" && a.length > 1) return {fail: err(cmd + ": invalid option -- '" + a.slice(1) + "'")};
        else o.files.push(a);
      }
      if (!o.files.length) return {fail: err(cmd + ": ファイル名を指定してね(例:" + cmd + " memo.txt)")};
      return o;
    }

    var CMDS = {
      pwd: function(){ return {lines: [[cwd, null]]}; },
      whoami: function(){ return {lines: [[cfg.user, null]]}; },
      hostname: function(){ return {lines: [[cfg.host, null]]}; },
      ls: function(a){
        var bad = a.flags.join("").replace(/[al]/g, "");
        if (bad) return err("ls: invalid option -- '" + bad[0] + "'");
        var all = a.flags.join("").indexOf("a") !== -1, target = a.operands[0] || ".";
        var r = resolve(target);
        if (r.err === "denied" || (r.node && r.node.deny)) return err("ls: cannot open directory '" + target + "': Permission denied");
        if (r.err) return err("ls: cannot access '" + target + "': No such file or directory");
        var lines = [];
        if (a.flags.join("").indexOf("l") !== -1) lines.push(["(ls -l のくわしい表示は、レッスン6で学びます)", "t-note"]);
        if (r.node.f != null) lines.push([target, null]);
        else {
          var list = names(r.node, all);
          if (list.length) lines.push([list.map(function(n){ var c = n === "." || n === ".." || (r.node.d[n] && r.node.d[n].d) ? "t-dir" : null; return [n, c]; }), null]);
        }
        return {lines: lines};
      },
      cd: function(a){
        if (a.operands.length > 1) return err("bash: cd: too many arguments");
        var target = a.operands[0] || "~", r = resolve(target);
        if (r.err === "denied" || (r.node && r.node.deny)) return err("bash: cd: " + target + ": Permission denied");
        if (r.err === "notfound") return err("bash: cd: " + target + ": No such file or directory");
        if (r.err || r.node.f != null) return err("bash: cd: " + target + ": Not a directory");
        cwd = r.path;
        return {lines: []};
      },
      cat: function(a){
        if (!a.operands.length) return err("cat: ファイル名を指定してね(例:cat memo.txt)");
        var lines = [];
        if (!catTold && cfg.catNote){ lines.push([cfg.catNote, "t-note"]); catTold = true; }
        for (var i = 0; i < a.operands.length; i++){
          var f = openFile("cat", a.operands[i]);
          if (f.fail) return f.fail;
          lines = lines.concat(out(textLines(f.node)));
        }
        return {lines: lines, meta: {lineCount: lines.length}};
      },
      head: function(a){
        var o = lineOpts("head", a.args, false); if (o.fail) return o.fail;
        var f = openFile("head", o.files[0]); if (f.fail) return f.fail;
        return {lines: out(textLines(f.node).slice(0, o.n)), meta: {n: o.n, operands: o.files}};
      },
      tail: function(a){
        var o = lineOpts("tail", a.args, true); if (o.fail) return o.fail;
        var f = openFile("tail", o.files[0]); if (f.fail) return f.fail;
        var all = textLines(f.node), r = {lines: out(o.n ? all.slice(-o.n) : []), meta: {n: o.n, follow: o.follow, operands: o.files}};
        if (o.follow){
          var node = f.node, shownNew = 0;
          r.follow = {interval: cfg.followInterval || 1500, next: function(){
            if (!node.grow || !node.grow.length) return null;
            var l = node.grow.shift(); node.f += (node.f ? "\n" : "") + l; shownNew++;
            return [l, null];
          }, stopInfo: function(){ return {shownNew: shownNew}; }};
        }
        return r;
      },
      less: function(a){
        if (!a.operands.length) return err("less: ファイル名を指定してね(例:less memo.txt)");
        var f = openFile("less", a.operands[0]); if (f.fail) return f.fail;
        return {lines: [], pager: {lines: textLines(f.node)}, meta: {operands: a.operands}};
      }
    };

    function complete(value){
      var words = value.split(" "), last = words[words.length - 1];
      var pool, prefix = "", base = last;
      if (words.length === 1) pool = Object.keys(CMDS).map(function(c){ return c + " "; });
      else {
        var cut = last.lastIndexOf("/");
        if (cut !== -1){ prefix = last.slice(0, cut + 1); base = last.slice(cut + 1); }
        var r = resolve(prefix || ".");
        if (!r.node || !r.node.d || r.node.deny) return {};
        pool = Object.keys(r.node.d).filter(function(k){ return base[0] === "." || k[0] !== "."; }).sort()
          .map(function(k){ return k + (r.node.d[k].d ? "/" : " "); });
      }
      var hits = pool.filter(function(p){ return p.indexOf(base) === 0; });
      if (!hits.length) return {};
      /* one hit: fill it in; several: fill in what they share and list them */
      var common = hits.reduce(function(a, b){ var i = 0; while (i < a.length && a[i] === b[i]) i++; return a.slice(0, i); });
      words[words.length - 1] = prefix + (hits.length === 1 ? hits[0] : common);
      return {value: words.join(" "), options: hits.map(function(h){ return h.trim(); })};
    }

    var HELP = ["使えるコマンド:", "  pwd                 いまいる場所を表示", "  ls / ls -a          ここにあるものを表示(-a でかくしファイルも)", "  cd 行き先           移動(cd .. で1つ上、cd だけで自分の部屋へ)", "  whoami / hostname   だれ？ どのコンピュータ？", "  clear               画面を消す", "Tabキー:ファイル名やディレクトリ名の続きを、自動で入れてくれる"];
    var api = {
      cwd: function(){ return cwd; },
      term: window.MockTerm(rootId, {
        prompt: prompt, welcome: cfg.welcome, hint: cfg.hint, answer: cfg.answer, complete: complete,
        help: cfg.help || HELP,
        run: function(cmd){
          var w = cmd.split(" "), name = w[0], args = w.slice(1);
          var fn = CMDS[name];
          if (!fn){
            if (CMDS[name.toLowerCase()]) return {miss: true, lines: [["command not found: " + name, "t-err"], ["Linuxは、大文字と小文字を区別します。小文字で打ってみよう。", "t-note"]]};
            var glued = name.match(/^(cd|ls|cat|head|tail|less)\S/);
            if (glued) return {miss: true, lines: [["command not found: " + name, "t-err"], ["コマンドと、その後ろの名前の間には、空白を入れよう(例:" + glued[1] + " memo.txt)。", "t-note"]]};
            return null;
          }
          var a = {name: name, args: args, flags: args.filter(function(x){ return x[0] === "-" && x.length > 1; }).map(function(x){ return x.slice(1); }),
                   operands: args.filter(function(x){ return !(x[0] === "-" && x.length > 1); })};
          var r = fn(a);
          if (r.miss || !cfg.after) return r;
          var info = {name: name, flags: a.flags, operands: a.operands, cwd: cwd};
          for (var k in (r.meta || {})) info[k] = r.meta[k];
          /* pager and follow report when they end (q / Ctrl + C), everything else right after printing */
          if (r.pager) r.pager.onQuit = function(searches){ info.searches = searches; cfg.after(info, api); };
          else if (r.follow) r.follow.onStop = function(){ var s = r.follow.stopInfo(); info.stopped = true; info.shownNew = s.shownNew; cfg.after(info, api); };
          else r.done = function(){ cfg.after(info, api); };
          return r;
        }
      })
    };
    return api;
  };
  window.MockShell.dir = function(children, opts){ var n = {d: children || {}}; if (opts && opts.deny) n.deny = true; return n; };
  window.MockShell.file = function(text, opts){ var n = {f: text || ""}; if (opts && opts.grow) n.grow = opts.grow.slice(); return n; };
})();
