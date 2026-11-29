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
     コマンド:pwd・ls(-a)・cd・cat・head・tail(-n 数、-f)・less・whoami・hostname・mkdir・touch・cp(-r)・mv・rm(-r、-f、* が使える)
              find(場所 -name 名前 -type f/d)・grep(-i -c -n -v -r。探す文字は正規表現ではなく、そのままの文字)
              wc(-l)・sort(-n -r)・uniq(-c)・cut(-d 文字 -f 番号)。「|」でつなぐと、前の結果をうしろのコマンドに渡す(パイプ)
              ls -l・chmod(600 / u+x など)・sudo(1つのコマンドだけ root として動かす。cfg.sudoLog に記録を書き足す、cfg.sudo:false で使えない人に)
     ps(ps aux)・top(1画面だけ。q で終わる)・ss(-t -n -l -p)は、cfg.procs = [{user, pid, cpu, mem, start, cmd}] と
     cfg.net = {listen:[{local, proc, pid, user}], estab:[{local, peer, proc, pid, user}]} の中身を表示する。
     MockShell.file("中身", {mode:"640", owner:"root", group:"adm"}) のように、権限と持ち主を決められる。cfg.groups で、利用者が入っているグループを決める。
     書きこみ(mkdir・touch・cp・mv・rm)は、自分の部屋(home)と /tmp の中だけ。ほかの場所は Permission denied になる。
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
    var root = document.getElementById(rootId), misses = 0, busy = false, mode = "normal", hist = [], hpos = 0;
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
      /* ↑ / ↓ bring back earlier commands */
      if ((ev.key === "ArrowUp" || ev.key === "ArrowDown") && hist.length){
        ev.preventDefault();
        hpos = Math.max(0, Math.min(hist.length, hpos + (ev.key === "ArrowUp" ? -1 : 1)));
        input.value = hist[hpos] || "";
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
      if (hist[hist.length - 1] !== raw.trim()) hist.push(raw.trim());
      hpos = hist.length;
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
    /* who is running the command right now: the user, or root while "sudo" runs one command */
    var asUser = cfg.user, sudoTold = false, sudoTick = 0, groups = cfg.groups || [cfg.user];
    function pad(x, w){ x = String(x); while (x.length < w) x += " "; return x; }
    function lpad(x, w){ x = String(x); while (x.length < w) x = " " + x; return x; }
    function inHome(p){ return p === home || p.indexOf(home + "/") === 0; }
    function ownerOf(p, n){ return n.owner || (inHome(p) ? cfg.user : "root"); }
    function groupOf(p, n){ return n.group || (inHome(p) ? cfg.user : "root"); }
    function modeOf(n){ return n.mode != null ? n.mode : (n.d ? (n.deny ? 448 : 493) : 420); } /* 700 / 755 / 644 */
    function canRead(p, n){
      if (asUser === "root") return true;
      var m = modeOf(n), bits = ownerOf(p, n) === asUser ? m >> 6 : groups.indexOf(groupOf(p, n)) !== -1 ? m >> 3 : m;
      return (bits & 4) !== 0;
    }
    function permText(n){
      var m = modeOf(n), t = n.d ? "d" : "-";
      for (var sh = 6; sh >= 0; sh -= 3){ var b = (m >> sh) & 7; t += (b & 4 ? "r" : "-") + (b & 2 ? "w" : "-") + (b & 1 ? "x" : "-"); }
      return t;
    }
    function longLine(name, n, p){
      function pad(x, w){ x = String(x); while (x.length < w) x += " "; return x; }
      function lpad(x, w){ x = String(x); while (x.length < w) x = " " + x; return x; }
      return permText(n) + " " + (n.d ? 2 : 1) + " " + pad(ownerOf(p, n), 6) + " " + pad(groupOf(p, n), 6) + " " + lpad(n.d ? 4096 : n.f.length, 5) + " " + (n.date || "Dec  3 10:00") + " " + name;
    }

    function parts(path){ return path.split("/").filter(function(p){ return p; }); }
    /* resolve a path to {path, node} or {err} — "..", ".", "~" and absolute/relative paths */
    function resolve(path){
      var list = path === "~" || path.indexOf("~/") === 0 ? parts(home).concat(parts(path.slice(1))) : (path[0] === "/" ? parts(path) : parts(cwd).concat(parts(path)));
      var stack = [], node = cfg.fs;
      list.forEach(function(p){ if (p === "..") stack.pop(); else if (p !== ".") stack.push(p); });
      for (var j = 0; j < stack.length; j++){
        if (!node.d) return {err: "notdir"};
        if (node.deny && asUser !== "root") return {err: "denied"};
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
      if (!canRead(r.path, r.node)) return {fail: err(cmd + ": " + t + ": Permission denied")};
      return {node: r.node};
    }
    /* long outputs flood the screen at once, like the real thing */
    function out(list){ var fast = list.length > 40; return list.map(function(s){ return [s, null, fast ? 0 : null]; }); }
    /* head/tail options: -n 3, -n3, -3, and -f for tail */
    function lineOpts(cmd, args, allowF, piped){
      var o = {n: 10, follow: false, files: []};
      for (var i = 0; i < args.length; i++){
        var a = args[i], m;
        if (a === "-n"){ var v = args[++i]; if (!/^\d+$/.test(v || "")) return {fail: err(cmd + ": -n のあとには行数を書こう(例:" + cmd + " -n 3 ファイル)")}; o.n = +v; }
        else if ((m = a.match(/^-n?(\d+)$/))) o.n = +m[1];
        else if (a === "-f" && allowF) o.follow = true;
        else if (a[0] === "-" && a.length > 1) return {fail: err(cmd + ": invalid option -- '" + a.slice(1) + "'")};
        else o.files.push(a);
      }
      if (!o.files.length && !piped) return {fail: err(cmd + ": ファイル名を指定してね(例:" + cmd + " memo.txt)")};
      return o;
    }

    var CMDS = {
      pwd: function(){ return {lines: [[cwd, null]]}; },
      whoami: function(){ return {lines: [[asUser, null]]}; },
      hostname: function(){ return {lines: [[cfg.host, null]]}; },
      ls: function(a){
        var bad = a.flags.join("").replace(/[al]/g, "");
        if (bad) return err("ls: invalid option -- '" + bad[0] + "'");
        var all = a.flags.join("").indexOf("a") !== -1, target = a.operands[0] || ".";
        var r = resolve(target);
        if (r.err === "denied" || (r.node && r.node.deny && asUser !== "root")) return err("ls: cannot open directory '" + target + "': Permission denied");
        if (r.err) return err("ls: cannot access '" + target + "': No such file or directory");
        var lines = [];
        if (a.flags.join("").indexOf("l") !== -1){
          if (r.node.f != null) return {lines: [[longLine(target, r.node, r.path), null]], meta: {long: true}};
          names(r.node, all).forEach(function(n){
            var child = n === "." || n === ".." ? r.node : r.node.d[n];
            lines.push([longLine(n, child, n === "." || n === ".." ? r.path : (r.path === "/" ? "" : r.path) + "/" + n), null]);
          });
          return {lines: lines, meta: {long: true}};
        }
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
        if (!a.operands.length && a.stdin) return {lines: out(a.stdin)};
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
        var o = lineOpts("head", a.args, false, !!a.stdin); if (o.fail) return o.fail;
        if (!o.files.length) return {lines: out(a.stdin.slice(0, o.n)), meta: {n: o.n, operands: []}};
        var f = openFile("head", o.files[0]); if (f.fail) return f.fail;
        return {lines: out(textLines(f.node).slice(0, o.n)), meta: {n: o.n, operands: o.files}};
      },
      tail: function(a){
        var o = lineOpts("tail", a.args, true, !!a.stdin); if (o.fail) return o.fail;
        if (!o.files.length){ if (o.follow) return err("tail: -f は、パイプ(|)のあとでは使えません"); return {lines: out(o.n ? a.stdin.slice(-o.n) : []), meta: {n: o.n, operands: []}}; }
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
        if (!a.operands.length && a.stdin) return {lines: [], pager: {lines: a.stdin}, meta: {operands: []}};
        if (!a.operands.length) return err("less: ファイル名を指定してね(例:less memo.txt)");
        var f = openFile("less", a.operands[0]); if (f.fail) return f.fail;
        return {lines: [], pager: {lines: textLines(f.node)}, meta: {operands: a.operands}};
      },
      mkdir: function(a){
        if (!a.operands.length) return err("mkdir: 作るディレクトリの名前を指定してね(例:mkdir work)");
        for (var i = 0; i < a.operands.length; i++){
          var t = a.operands[i], p = place(t);
          if (p.fail) return err("mkdir: cannot create directory '" + t + "': " + p.fail);
          if (p.dir.d[p.name]) return err("mkdir: cannot create directory '" + t + "': File exists");
          p.dir.d[p.name] = window.MockShell.dir({});
        }
        return {lines: []};
      },
      touch: function(a){
        if (!a.operands.length) return err("touch: ファイル名を指定してね(例:touch notes.txt)");
        for (var i = 0; i < a.operands.length; i++){
          var t = a.operands[i], p = place(t);
          if (p.fail) return err("touch: cannot touch '" + t + "': " + p.fail);
          if (!p.dir.d[p.name]) p.dir.d[p.name] = window.MockShell.file("");
        }
        return {lines: []};
      },
      find: function(a){
        var args = a.args, start = ".", i = 0, name = null, type = null;
        if (args[0] && args[0][0] !== "-"){ start = args[0]; i = 1; }
        for (; i < args.length; i++){
          if (args[i] === "-name"){ name = args[++i]; if (!name) return err("find: -name のあとに、探す名前を書こう(例:find . -name memo.txt)"); }
          else if (args[i] === "-type"){ type = args[++i]; if (type !== "f" && type !== "d") return err("find: -type のあとには f(ファイル)か d(ディレクトリ)を書こう"); }
          else return err("find: unknown predicate '" + args[i] + "'(このコースでは -name と -type が使えます)");
        }
        var r = resolve(start);
        if (r.err === "denied") return err("find: '" + start + "': Permission denied");
        if (r.err) return err("find: '" + start + "': No such file or directory");
        var re = name ? globRe(name) : null, hits = [], lines = [];
        (function walk(node, shownPath, base){
          var ok = (!re || re.test(base)) && (!type || (type === "d") === !!node.d);
          if (ok){ hits.push(shownPath); lines.push([shownPath, node.d ? "t-dir" : null]); }
          if (!node.d) return;
          if (node.deny){ lines.push(["find: '" + shownPath + "': Permission denied", "t-err"]); return; }
          Object.keys(node.d).sort().forEach(function(k){ walk(node.d[k], (shownPath === "/" ? "" : shownPath.replace(/\/$/, "")) + "/" + k, k); });
        })(r.node, start, start.split("/").filter(Boolean).pop() || start);
        var fast = lines.length > 40;
        return {lines: lines.map(function(l){ return [l[0], l[1], fast ? 0 : null]; }), meta: {hits: hits, start: start, pattern: name, type: type}};
      },
      grep: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/[icnvr]/g, "");
        if (bad) return err("grep: invalid option -- '" + bad[0] + "'(このコースでは -i -c -n -v -r が使えます)");
        var o = {i: fl.indexOf("i") !== -1, c: fl.indexOf("c") !== -1, n: fl.indexOf("n") !== -1, v: fl.indexOf("v") !== -1, r: fl.indexOf("r") !== -1};
        var pat = a.operands[0], targets = a.operands.slice(1);
        if (pat == null) return err("grep: 探す文字を指定してね(例:grep admin access.log)");
        if (!targets.length && !a.stdin) return err("grep: どのファイルから探すか指定してね(例:grep " + pat + " access.log)");
        var files = [];
        if (!targets.length) files.push({path: "(標準入力)", node: {f: a.stdin.join("\n")}});
        for (var t = 0; t < targets.length; t++){
          var tr = resolve(targets[t]);
          if (tr.err === "denied") return err("grep: " + targets[t] + ": Permission denied");
          if (tr.err) return err("grep: " + targets[t] + ": No such file or directory");
          if (tr.node.d){
            if (!o.r){ files.push({skip: "grep: " + targets[t] + ": Is a directory"}); continue; }
            (function walk(node, p){
              if (node.d){ if (node.deny){ files.push({skip: "grep: " + p + ": Permission denied"}); return; } Object.keys(node.d).sort().forEach(function(k){ walk(node.d[k], p.replace(/\/$/, "") + "/" + k); }); }
              else files.push({path: p, node: node});
            })(tr.node, targets[t]);
          } else files.push({path: targets[t], node: tr.node});
        }
        var many = files.filter(function(f){ return !f.skip; }).length > 1 || o.r, needle = o.i ? pat.toLowerCase() : pat, lines = [], total = 0, matched = [];
        files.forEach(function(f){
          if (f.skip){ lines.push([f.skip, "t-err"]); return; }
          if (f.path !== "(標準入力)"){ var fr = resolve(f.path); if (fr.node && !canRead(fr.path, fr.node)){ lines.push(["grep: " + f.path + ": Permission denied", "t-err"]); return; } }
          var cnt = 0;
          textLines(f.node).forEach(function(l, k){
            var hit = (o.i ? l.toLowerCase() : l).indexOf(needle) !== -1;
            if (hit === o.v) return;
            cnt++; matched.push(l);
            if (!o.c) lines.push([(many ? f.path + ":" : "") + (o.n ? (k + 1) + ":" : "") + l, null]);
          });
          total += cnt;
          if (o.c) lines.push([(many ? f.path + ":" : "") + cnt, null]);
        });
        var fast = lines.length > 40;
        return {lines: lines.map(function(l){ return [l[0], l[1], fast ? 0 : null]; }), meta: {pattern: pat, targets: targets, opts: o, count: total, matched: matched}};
      },
      wc: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/[lwc]/g, "");
        if (bad) return err("wc: invalid option -- '" + bad[0] + "'(このコースでは -l が使えます)");
        var srcs = [];
        if (!a.operands.length){ if (!a.stdin) return err("wc: ファイル名を指定してね(例:wc -l access.log)"); srcs.push({name: "", lines: a.stdin}); }
        for (var i = 0; i < a.operands.length; i++){ var f = openFile("wc", a.operands[i]); if (f.fail) return f.fail; srcs.push({name: a.operands[i], lines: textLines(f.node)}); }
        var lines = srcs.map(function(x){
          var L = x.lines.length, W = x.lines.join(" ").split(/\s+/).filter(Boolean).length, C = x.lines.reduce(function(n, l){ return n + l.length + 1; }, 0);
          var nums = fl ? [fl.indexOf("l") !== -1 ? L : null, fl.indexOf("w") !== -1 ? W : null, fl.indexOf("c") !== -1 ? C : null].filter(function(v){ return v != null; }) : [L, W, C];
          return [nums.join(" ") + (x.name ? " " + x.name : ""), null];
        });
        return {lines: lines, meta: {lineCount: srcs.length === 1 ? srcs[0].lines.length : null}};
      },
      sort: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/[rn]/g, "");
        if (bad) return err("sort: invalid option -- '" + bad[0] + "'(このコースでは -n と -r が使えます)");
        var src = readAll("sort", a); if (src.fail) return src.fail;
        var num = fl.indexOf("n") !== -1, rev = fl.indexOf("r") !== -1;
        var list = src.lines.map(function(l, i){ return {l: l, i: i}; });
        list.sort(function(x, y){
          var d = num ? ((parseFloat(x.l) || 0) - (parseFloat(y.l) || 0)) : (x.l < y.l ? -1 : x.l > y.l ? 1 : 0);
          return (rev ? -d : d) || x.i - y.i;
        });
        return {lines: out(list.map(function(x){ return x.l; }))};
      },
      uniq: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/c/g, "");
        if (bad) return err("uniq: invalid option -- '" + bad[0] + "'(このコースでは -c が使えます)");
        var src = readAll("uniq", a); if (src.fail) return src.fail;
        var res = [];
        src.lines.forEach(function(l){ var last = res[res.length - 1]; if (last && last.l === l) last.n++; else res.push({l: l, n: 1}); });
        return {lines: out(res.map(function(x){ return fl ? ("      " + x.n).slice(-7) + " " + x.l : x.l; }))};
      },
      cut: function(a){
        var d = "\t", fields = null, files = [];
        for (var i = 0; i < a.args.length; i++){
          var x = a.args[i], m;
          if (x === "-d") d = a.args[++i];
          else if ((m = x.match(/^-d(.+)$/))) d = m[1];
          else if (x === "-f") fields = a.args[++i];
          else if ((m = x.match(/^-f(.+)$/))) fields = m[1];
          else if (x[0] === "-" && x.length > 1) return err("cut: invalid option -- '" + x.slice(1) + "'(このコースでは -d と -f が使えます)");
          else files.push(x);
        }
        if (d == null || d.length !== 1) return err("cut: 区切りの文字は1文字だけ(例:cut -d \" \" -f 3)");
        if (!fields || !/^\d+(,\d+)*$/.test(fields)) return err("cut: -f のあとに、何番目の列かを書こう(例:-f 3)");
        var src = readAll("cut", {operands: files, stdin: a.stdin}); if (src.fail) return src.fail;
        var want = fields.split(",").map(Number);
        return {lines: out(src.lines.map(function(l){ var p = l.split(d); return want.map(function(n){ return p[n - 1]; }).filter(function(v){ return v != null; }).join(d); }))};
      },
      chmod: function(a){
        var spec = a.args[0], files = a.args.slice(1);
        if (!spec || !files.length) return err("chmod: 「chmod 権限 ファイル」のように書こう(例:chmod 600 notes.txt)");
        for (var i = 0; i < files.length; i++){
          var t = files[i], r = resolve(t);
          if (r.err === "denied") return err("chmod: cannot access '" + t + "': Permission denied");
          if (r.err) return err("chmod: cannot access '" + t + "': No such file or directory");
          if (asUser !== "root" && ownerOf(r.path, r.node) !== asUser) return err("chmod: changing permissions of '" + t + "': Operation not permitted");
          var m = parseMode(spec, modeOf(r.node));
          if (m == null) return err("chmod: invalid mode: '" + spec + "'(例:600、644、u+x、o-r)");
          r.node.mode = m;
        }
        return {lines: [], meta: {spec: spec, files: files}};
      },
      ps: function(a){
        var procs = cfg.procs || [], all = a.args.some(function(x){ return /^-?(aux|ef|e|A)$/.test(x); });
        if (a.args.length && !all) return err("ps: このコースでは「ps」か「ps aux」を使ってね");
        if (!all){
          var mine = procs.filter(function(p){ return p.user === cfg.user; });
          return {lines: [["    PID TTY          TIME CMD", null]].concat(mine.map(function(p){ return [lpad(p.pid, 7) + " pts/0    00:00:00 " + p.cmd.split(" ")[0].split("/").pop(), null]; })).concat([[lpad(9999, 7) + " pts/0    00:00:00 ps", null]]), meta: {aux: false}};
        }
        var rows = [["USER         PID %CPU %MEM START COMMAND", null]].concat(procs.map(function(p){
          return [pad(p.user, 10) + lpad(p.pid, 6) + lpad(p.cpu.toFixed(1), 5) + lpad(p.mem.toFixed(1), 5) + " " + pad(p.start || "Dec01", 5) + " " + p.cmd, null];
        }));
        return {lines: rows, meta: {aux: true}};
      },
      top: function(a){
        var procs = (cfg.procs || []).slice().sort(function(x, y){ return y.cpu - x.cpu; });
        var cpu = procs.reduce(function(n, p){ return n + p.cpu; }, 0);
        var lines = ["top - 10:20:01 up 12 days,  2 users,  load average: " + (cpu / 100).toFixed(2) + ", " + (cpu / 100 - 0.03).toFixed(2) + ", " + (cpu / 100 - 0.05).toFixed(2),
                     "Tasks: " + procs.length + " total,   1 running   %Cpu(s): " + Math.min(100, cpu).toFixed(1) + " used",
                     "(本物の top は、数秒ごとに表示が新しくなります。q で終わります)", "",
                     "    PID USER       %CPU  %MEM COMMAND"].concat(procs.map(function(p){
          return lpad(p.pid, 7) + " " + pad(p.user, 10) + lpad(p.cpu.toFixed(1), 5) + lpad(p.mem.toFixed(1), 6) + " " + p.cmd.split(" ")[0].split("/").pop().replace(/:$/, "");
        }));
        return {lines: [], pager: {lines: lines}, meta: {top: true}};
      },
      ss: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/[tunlpa]/g, "");
        if (bad) return err("ss: invalid option -- '" + bad[0] + "'(このコースでは -t -n -l -p が使えます)");
        var net = cfg.net || {}, listen = fl.indexOf("l") !== -1, showP = fl.indexOf("p") !== -1;
        var list = listen ? (net.listen || []) : (net.estab || []);
        var rows = [["State  Recv-Q Send-Q  Local Address:Port      Peer Address:Port   " + (showP ? "Process" : ""), null]];
        list.forEach(function(c){
          var proc = showP && (asUser === "root" || c.user === asUser) ? "users:((\"" + c.proc + "\",pid=" + c.pid + "))" : "";
          rows.push([pad(listen ? "LISTEN" : "ESTAB", 7) + "0      0       " + pad(c.local, 24) + pad(c.peer || "0.0.0.0:*", 20) + proc, null]);
        });
        var hidden = showP && asUser !== "root" && list.some(function(c){ return c.user !== asUser; });
        if (hidden) rows.push(["(ほかの利用者のプログラム名は、root でないと表示されません)", "t-note"]);
        return {lines: rows, meta: {listen: listen, showP: showP, proc: showP && !hidden}};
      },
      cp: function(a){ return copyMove("cp", a); },
      mv: function(a){ return copyMove("mv", a); },
      rm: function(a){
        var fl = a.flags.join(""), bad = fl.replace(/[rRf]/g, "");
        if (bad) return err("rm: invalid option -- '" + bad[0] + "'");
        var rec = /[rR]/.test(fl), force = fl.indexOf("f") !== -1;
        if (!a.operands.length) return err("rm: 消すものを指定してね(例:rm old.txt)");
        var targets = [];
        for (var i = 0; i < a.operands.length; i++){
          var t = a.operands[i];
          if (t === "/" || t === "/*" || t === "~" || t === "~/" || t === "." || t === ".."){
            return {miss: true, lines: [["rm: 練習用サーバーでも、このコマンドは止めておきます。", "t-err"], ["本物のサーバーなら、「" + t + "」の中身が全部消えて、二度と元にもどりません。", "t-note"]]};
          }
          var list = expand(t);
          if (!list.length){ if (force) continue; return err("rm: cannot remove '" + t + "': No such file or directory"); }
          targets = targets.concat(list);
        }
        for (var j = 0; j < targets.length; j++){
          var x = targets[j], p = place(x.path);
          if (p.fail === "Permission denied") return err("rm: cannot remove '" + x.shown + "': Permission denied");
          var node = p.dir && p.dir.d[p.name];
          if (!node){ if (force) continue; return err("rm: cannot remove '" + x.shown + "': No such file or directory"); }
          if (node.d && !rec) return err("rm: cannot remove '" + x.shown + "': Is a directory");
          if (node.d && (resolve(cwd).path + "/").indexOf(resolve(x.path).path + "/") === 0) return err("rm: いまいるディレクトリは消せません。cd .. で外に出てから消そう");
          delete p.dir.d[p.name];
        }
        return {lines: []};
      }
    };

    /* ---- writing: only inside the home directory and /tmp, like a normal user ---- */
    function canWrite(path){ if (asUser === "root") return true; return path === home || path.indexOf(home + "/") === 0 || path === "/tmp" || path.indexOf("/tmp/") === 0; }
    /* where a new entry would go: {dir, name, path} or {fail} */
    function place(t){
      var clean = t.length > 1 ? t.replace(/\/+$/, "") : t, cut = clean.lastIndexOf("/");
      var parent = cut === -1 ? "." : (cut === 0 ? "/" : clean.slice(0, cut)), name = clean.slice(cut + 1);
      if (!name || name === "." || name === "..") return {fail: "Invalid argument"};
      var r = resolve(parent);
      if (r.err === "denied" || (r.node && r.node.deny)) return {fail: "Permission denied"};
      if (r.err || !r.node.d) return {fail: "No such file or directory"};
      var path = (r.path === "/" ? "" : r.path) + "/" + name;
      if (!canWrite(path)) return {fail: "Permission denied"};
      return {dir: r.node, name: name, path: path};
    }
    function clone(n){
      if (n.f != null) return window.MockShell.file(n.f);
      var c = {}; for (var k in n.d) c[k] = clone(n.d[k]);
      return window.MockShell.dir(c);
    }
    /* chmod modes: 3 digits (644) or letters (u+x, go-rw, a=r) */
    function parseMode(spec, cur){
      if (/^[0-7]{3}$/.test(spec)) return parseInt(spec, 8);
      var m = cur, okAll = spec.split(",").every(function(part){
        var x = part.match(/^([ugoa]*)([+\-=])([rwx]*)$/); if (!x) return false;
        var who = x[1] || "a", bits = (x[3].indexOf("r") !== -1 ? 4 : 0) | (x[3].indexOf("w") !== -1 ? 2 : 0) | (x[3].indexOf("x") !== -1 ? 1 : 0);
        [["u", 6], ["g", 3], ["o", 0]].forEach(function(c){
          if (who.indexOf(c[0]) === -1 && who.indexOf("a") === -1) return;
          var b = bits << c[1], all = 7 << c[1];
          if (x[2] === "+") m |= b; else if (x[2] === "-") m &= ~b; else m = (m & ~all) | b;
        });
        return true;
      });
      return okAll ? m : null;
    }
    /* the lines a filter works on: its files, or what came through the pipe */
    function readAll(cmd, a){
      if (!a.operands.length){ if (a.stdin) return {lines: a.stdin}; return {fail: err(cmd + ": ファイル名を指定するか、パイプ(|)でつないでね")}; }
      var lines = [];
      for (var i = 0; i < a.operands.length; i++){ var f = openFile(cmd, a.operands[i]); if (f.fail) return f; lines = lines.concat(textLines(f.node)); }
      return {lines: lines};
    }
    function globRe(p){ return new RegExp("^" + p.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$"); }
    /* "*" in the last part of a path matches names in that directory (hidden names only if the pattern starts with ".") */
    function expand(t){
      var cut = t.lastIndexOf("/"), dirPart = cut === -1 ? "" : t.slice(0, cut + 1), base = t.slice(cut + 1);
      if (base.indexOf("*") === -1) return resolve(t).node ? [{path: t, shown: t}] : [];
      var r = resolve(dirPart || ".");
      if (!r.node || !r.node.d) return [];
      var re = globRe(base);
      return Object.keys(r.node.d).filter(function(k){ return re.test(k) && (base[0] === "." || k[0] !== "."); }).sort()
        .map(function(k){ return {path: dirPart + k, shown: dirPart + k}; });
    }
    function copyMove(cmd, a){
      var fl = a.flags.join(""), bad = fl.replace(cmd === "cp" ? /[rR]/g : /x^/g, "");
      if (bad) return err(cmd + ": invalid option -- '" + bad[0] + "'");
      if (a.operands.length < 2) return err(cmd + ": 「" + cmd + " 元 先」のように、2つ指定してね(例:" + cmd + " memo.txt work/)");
      var rec = /[rR]/.test(fl), dst = a.operands[a.operands.length - 1], srcs = a.operands.slice(0, -1);
      var dr = resolve(dst), intoDir = !!(dr.node && dr.node.d);
      if (srcs.length > 1 && !intoDir) return err(cmd + ": target '" + dst + "' is not a directory");
      for (var i = 0; i < srcs.length; i++){
        var s = srcs[i], sr = resolve(s);
        if (sr.err === "denied") return err(cmd + ": cannot stat '" + s + "': Permission denied");
        if (sr.err) return err(cmd + ": cannot stat '" + s + "': No such file or directory");
        if (sr.node.d && cmd === "cp" && !rec) return err("cp: -r not specified; omitting directory '" + s + "'");
        var name = sr.path.split("/").pop();
        var p = place(intoDir ? (dst.replace(/\/+$/, "") || "/") + "/" + name : dst);
        if (p.fail) return err(cmd + ": cannot create '" + dst + "': " + p.fail);
        if (p.path === sr.path) return err(cmd + ": '" + s + "' and '" + dst + "' are the same file");
        if (sr.node.d && (p.path + "/").indexOf(sr.path + "/") === 0) return err(cmd + ": cannot " + cmd + " a directory, '" + s + "', into itself");
        if (cmd === "mv"){
          var from = place(sr.path);
          if (from.fail) return err("mv: cannot move '" + s + "': " + from.fail);
          if (sr.node.d && (resolve(cwd).path + "/").indexOf(sr.path + "/") === 0) return err("mv: いまいるディレクトリは動かせません。cd .. で外に出てから動かそう");
          delete from.dir.d[from.name];
          p.dir.d[p.name] = sr.node;
        } else p.dir.d[p.name] = clone(sr.node);
      }
      return {lines: []};
    }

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
      /* look up a path in the pretend file system: the node ({f} or {d}) or null */
      node: function(path){ var r = resolve(path); return r.err ? null : r.node; },
      term: window.MockTerm(rootId, {
        prompt: prompt, welcome: cfg.welcome, hint: cfg.hint, answer: cfg.answer, complete: complete,
        help: cfg.help || HELP,
        run: function(cmd){
          /* split on | (outside quotes), then each part into words; "quoted words" keep their spaces */
          var parts = [], cur = "", q = null;
          for (var c = 0; c < cmd.length; c++){
            var ch = cmd[c];
            if (q){ if (ch === q) q = null; cur += ch; }
            else if (ch === '"' || ch === "'"){ q = ch; cur += ch; }
            else if (ch === "|"){ parts.push(cur.trim()); cur = ""; }
            else cur += ch;
          }
          parts.push(cur.trim());
          if (parts.length > 1 && parts.some(function(p){ return !p; })) return err("パイプ(|)の前とうしろには、コマンドを書こう(例:grep 401 access.log | wc -l)");
          var stdin = null, stages = [], r = null;
          for (var p = 0; p < parts.length; p++){
            var w = (parts[p].match(/"[^"]*"|'[^']*'|\S+/g) || []).map(function(x){ return /^(["']).*\1$/.test(x) ? x.slice(1, -1) : x; });
            var name = w[0], args = w.slice(1), fn = CMDS[name], useSudo = false;
            if (name === "sudo"){
              if (!args.length) return err("sudo: うしろに、実行したいコマンドを書こう(例:sudo ls /root)");
              if (cfg.sudo === false) return err(cfg.user + " is not in the sudoers file.  This incident will be reported.");
              useSudo = true; name = args[0]; args = args.slice(1); fn = CMDS[name];
              if (!fn) return err("sudo: " + name + ": command not found");
            }
            if (!fn){
              if (CMDS[name.toLowerCase()]) return {miss: true, lines: [["command not found: " + name, "t-err"], ["Linuxは、大文字と小文字を区別します。小文字で打ってみよう。", "t-note"]]};
              var glued = name.match(/^(cd|ls|cat|head|tail|less|mkdir|touch|cp|mv|rm|find|grep|wc|sort|uniq|cut|chmod|sudo|ps|top|ss)\S/);
              if (glued) return {miss: true, lines: [["command not found: " + name, "t-err"], ["コマンドと、その後ろの名前の間には、空白を入れよう(例:" + glued[1] + " memo.txt)。", "t-note"]]};
              if (parts.length > 1) return {miss: true, lines: [["command not found: " + name, "t-err"]]};
              return null;
            }
            var a = {name: name, args: args, flags: args.filter(function(x){ return x[0] === "-" && x.length > 1; }).map(function(x){ return x.slice(1); }),
                     operands: args.filter(function(x){ return !(x[0] === "-" && x.length > 1); }), stdin: stdin};
            if (useSudo) asUser = "root";
            try { r = fn(a); } finally { asUser = cfg.user; }
            if (useSudo){
              var pre = [];
              if (!sudoTold){ pre.push(["[sudo] password for " + cfg.user + ": (練習用なので、パスワードの入力は省略します)", "t-dim"]); sudoTold = true; }
              r.lines = pre.concat(r.lines || []);
              if (cfg.sudoLog){
                var lg = resolve(cfg.sudoLog);
                if (lg.node && lg.node.f != null){ sudoTick++; lg.node.f += (lg.node.f ? "\n" : "") + "12/05 10:" + (14 + Math.floor(sudoTick / 60)) + ":" + ("0" + (sudoTick % 60)).slice(-2) + " " + cfg.host + " sudo: " + cfg.user + " : USER=root ; COMMAND=" + [name].concat(args).join(" "); }
              }
            }
            if (r.miss) return r;
            var st = {name: name, flags: a.flags, operands: a.operands, args: args, sudo: useSudo};
            for (var k in (r.meta || {})) st[k] = r.meta[k];
            stages.push(st);
            if (p < parts.length - 1){
              if (r.follow) return err("tail -f は、パイプ(|)といっしょには使えません");
              stdin = r.pager ? r.pager.lines.slice() : (r.lines || []).filter(function(l){ return l[1] !== "t-note" && l[1] !== "t-err"; })
                .map(function(l){ return Array.isArray(l[0]) ? l[0].map(function(s){ return s[0]; }).join("  ") : l[0]; });
            }
          }
          if (!cfg.after) return r;
          var info = {};
          for (var k2 in stages[stages.length - 1]) info[k2] = stages[stages.length - 1][k2];
          info.cwd = cwd; info.stages = stages; info.pipe = stages.length > 1;
          info.output = (r.lines || []).filter(function(l){ return l[1] !== "t-note"; }).map(function(l){ return Array.isArray(l[0]) ? l[0].map(function(s){ return s[0]; }).join("  ") : l[0]; });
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
  /* opts: {mode:"640", owner:"root", group:"adm"} — without them, things in your home are yours (644 / 755), the rest belongs to root */
  function meta(n, opts){ if (!opts) return n; if (opts.mode) n.mode = parseInt(opts.mode, 8); if (opts.owner) n.owner = opts.owner; if (opts.group) n.group = opts.group; return n; }
  window.MockShell.dir = function(children, opts){ var n = {d: children || {}}; if (opts && opts.deny) n.deny = true; return meta(n, opts); };
  window.MockShell.file = function(text, opts){ var n = {f: text || ""}; if (opts && opts.grow) n.grow = opts.grow.slice(); return meta(n, opts); };
})();
