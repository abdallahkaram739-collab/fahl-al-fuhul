/* فحل الفحول — تشغيل الموقع: الشاشات، التايمر، وسجل الأوزان. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  var screens = ["screen-home", "screen-system", "screen-day", "screen-ex"];
  var navCount = 0;
  var depth = 0;

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function sysByKey(k) { return SYSTEMS.filter(function (s) { return s.key === k; })[0]; }
  function dayByKey(sys, k) { return sys.days.filter(function (d) { return d.key === k; })[0]; }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  /* أول خمسة كروت بس هما اللي بيتأخروا، والباقي بيطلع معاهم عشان الطابور ميطولش */
  function card(o) {
    var d = o.i == null ? "" : ' style="--i:' + Math.min(o.i, 4) + '"';
    return '<a class="card ' + (o.cls || "") + '" href="' + o.href + '" data-nav' + d + '>' +
      '<span class="card-top">' +
        '<span class="card-idx num">' + o.idx + '</span>' +
        '<span class="card-main">' + o.main + '</span>' +
        (o.thumb ? '<img class="thumb" src="' + o.thumb + '" alt="" width="52" height="52"' +
          (o.eager ? '' : ' loading="lazy"') + '>' : '') +
        CHEV +
      '</span>' +
      '<span class="card-meta">' +
        o.meta.map(function (m) { return '<span class="m">' + m + '</span>'; }).join("") +
      '</span>' +
    '</a>';
  }

  /* ---------- home ---------- */
  function renderHome() {
    var days = 0;
    for (var k = 0; k < SYSTEMS.length; k++) days += SYSTEMS[k].days.length;
    if ($("homeCount")) $("homeCount").textContent = SYSTEMS.length + " أنظمة · " + days + " حصة";
    var html = "";
    for (var i = 0; i < SYSTEMS.length; i++) {
      var s = SYSTEMS[i];
      html += card({
        href: "#/" + esc(s.key),
        idx: pad(i + 1),
        main: '<span class="card-name">' + esc(s.ar) + '</span>' +
              '<span class="card-en">' + esc(s.name) + '</span>' +
              '<span class="card-desc">' + esc(s.desc) + '</span>',
        meta: ['<b>' + s.daysPerWeek + '</b> أيام في الأسبوع', '<b>' + s.days.length + '</b> حصص'],
        i: i
      });
    }
    $("sysList").innerHTML = html;
  }

  /* ---------- system ---------- */
  function renderSystem(sys) {
    $("sysTitle").textContent = sys.ar;
    $("sysEn").textContent = sys.name;
    $("sysDesc").textContent = sys.desc;
    $("sysMeta").innerHTML =
      '<span><b>' + sys.daysPerWeek + '</b> أيام في الأسبوع</span>' +
      '<span><b>' + sys.days.length + '</b> حصص</span>';

    var html = "";
    for (var i = 0; i < sys.days.length; i++) {
      var d = sys.days[i];
      var ss = d.items.filter(function (x) { return x.ss; }).length;
      html += card({
        href: "#/" + esc(sys.key) + "/" + esc(d.key),
        idx: pad(i + 1),
        main: '<span class="card-name">' + esc(d.name) + '</span>',
        meta: ['<b>' + d.items.length + '</b> تمارين', esc(d.focus) + (ss ? ' · سوبر سيت' : '')],
        i: i
      });
    }
    $("dayList").innerHTML = html;
  }

  /* ---------- day ---------- */
  function exCard(sys, day, item, label, i) {
    var e = EX[item.s] || { name: item.s, en: "", muscle: "" };
    return card({
      cls: item.ss ? "card-ss" : "",
      href: "#/" + esc(sys.key) + "/" + esc(day.key) + "/" + esc(item.s),
      idx: esc(label || pad(i + 1)),
      main: '<span class="card-name">' + esc(e.name) + '</span>' +
            '<span class="card-en">' + esc(e.en) + '</span>',
      meta: ['<b class="num">' + item.sets + '</b> جولات', '<b class="num">' + esc(item.reps) + '</b> تكرار', 'راحة <b class="num">' + esc(item.rest) + '</b>'],
      thumb: 'img/' + esc(item.s) + '-th.jpg',
      eager: i === 0,
      i: i
    });
  }

  function renderDay(sys, day) {
    $("dayCrumb").textContent = sys.ar;
    $("dayTitle").textContent = day.name;
    $("dayMeta").innerHTML =
      '<span>' + esc(day.focus) + '</span><span><b>' + day.items.length + '</b> تمارين</span>';

    var html = "";
    var i = 0, block = 0;
    while (i < day.items.length) {
      var it = day.items[i];
      if (!it.ss) { html += exCard(sys, day, it, "", block++); i++; continue; }
      var letter = it.ss.charAt(0);
      var group = [];
      while (i < day.items.length && day.items[i].ss && day.items[i].ss.charAt(0) === letter) {
        group.push(day.items[i]); i++;
      }
      var cards = "";
      for (var g = 0; g < group.length; g++) cards += exCard(sys, day, group[g], group[g].ss, block + g);
      html +=
        '<div class="ss">' +
          '<span class="ss-mark num" aria-hidden="true">' + esc(letter) + '</span>' +
          '<p class="ss-note">سوبر سيت: ' +
            esc(group.map(function (x) { return x.ss; }).join(" بعدين ")) +
            ' من غير راحة بينهم، وبعد المجموعة رتاح.</p>' +
          '<div class="ss-pair">' + cards + '</div>' +
        '</div>';
      block += group.length;
    }
    $("dayBody").innerHTML = html;
  }

  /* ---------- exercise ---------- */
  function renderExercise(sys, day, item) {
    var e = EX[item.s];
    if (!e) return false;
    $("exCrumb").textContent = day.name;
    $("exName").textContent = e.name;
    $("exEn").textContent = e.en;
    $("exMeta").innerHTML =
      '<span><b>' + item.sets + '</b> جولات</span>' +
      '<span><b class="num">' + esc(item.reps) + '</b> تكرار</span>' +
      '<span>راحة <b>' + esc(item.rest) + '</b></span>' +
      (e.muscle ? '<span>' + esc(e.muscle) + '</span>' : "") +
      (item.ss ? '<span class="ss-tag">سوبر سيت ' + esc(item.ss) + '</span>' : "");

    $("demo1").src = "img/" + item.s + "-0.jpg";
    $("demo2").src = "img/" + item.s + "-1.jpg";
    $("demo1").alt = e.name + " وضع البداية";
    $("demo2").alt = e.name + " وضع النهاية";

    var html = "";
    for (var i = 0; i < e.steps.length; i++) {
      html += '<li><span class="n">' + pad(i + 1) + '</span><p>' + esc(e.steps[i]) + '</p></li>';
    }
    $("exSteps").innerHTML = html;
    $("setsCount").textContent = item.sets + " جولات";
    mountTimer(item);
    mountLog(sys, item);
    return true;
  }

  /* ---------- rest timer ---------- */
  var timer = { sec: 90, total: 90, endAt: 0, running: false, done: false, iv: null, shown: -1, ac: null };

  function fmt(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return pad(Math.floor(s / 60)) + ":" + pad(s % 60);
  }

  function beep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!timer.ac) timer.ac = new AC();
      var ac = timer.ac;
      if (ac.state === "suspended") ac.resume();
      var t0 = ac.currentTime + 0.02;
      [0, 0.24, 0.48].forEach(function (off) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(980, t0 + off);
        g.gain.setValueAtTime(0.0001, t0 + off);
        g.gain.exponentialRampToValueAtTime(0.45, t0 + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + 0.20);
        o.connect(g); g.connect(ac.destination);
        o.start(t0 + off); o.stop(t0 + off + 0.22);
      });
    } catch (e) {}
    try { if (navigator.vibrate) navigator.vibrate([50, 70, 50]); } catch (e) {}
  }

  function setBar(left) {
    var fill = $("timerFill");
    if (!fill) return;
    var p = timer.total > 0 ? Math.max(0, Math.min(1, left / (timer.total * 1000))) : 0;
    fill.style.transform = "scaleX(" + p + ")";
  }

  function paintTimer() {
    var card = $("timerCard");
    if (!card) return;
    var startB = $("timerStart"), stopB = $("timerStop"), label = $("timerLabel");
    card.className = "timer " + (timer.running ? "run" : timer.done ? "done" : "idle");
    if ($("timerTotal")) $("timerTotal").textContent = timer.running ? fmt(timer.total * 1000) : "";

    if (timer.running) {
      label.textContent = "باقي من الراحة";
      startB.hidden = true; stopB.hidden = false;
    } else if (timer.done) {
      $("timerTime").textContent = "00:00";
      label.textContent = "خلصت الراحة، يلا الجولة الجاية";
      setBar(0);
      startB.hidden = false; stopB.hidden = true;
      startB.textContent = "راحة تانية";
    } else {
      $("timerTime").textContent = fmt(timer.total * 1000);
      label.textContent = "راحة " + timer.total + " ث";
      setBar(timer.total * 1000);
      startB.hidden = false; stopB.hidden = true;
      startB.textContent = "ابدأ الراحة";
    }
  }

  function tick() {
    if (!timer.running) return;
    var left = timer.endAt - Date.now();
    if (left <= 0) { finishTimer(); return; }
    setBar(left);
    var sec = Math.ceil(left / 1000);
    if (sec !== timer.shown) { timer.shown = sec; $("timerTime").textContent = fmt(left); }
  }

  function startTimer() {
    timer.endAt = Date.now() + timer.total * 1000;
    timer.running = true; timer.done = false; timer.shown = -1;
    if (timer.iv) clearInterval(timer.iv);
    paintTimer();
    timer.iv = setInterval(tick, 200);
  }

  function stopTimer() {
    timer.running = false; timer.done = false;
    if (timer.iv) { clearInterval(timer.iv); timer.iv = null; }
    paintTimer();
  }

  function finishTimer() {
    timer.running = false; timer.done = true;
    if (timer.iv) { clearInterval(timer.iv); timer.iv = null; }
    paintTimer();
    beep();
  }

  function mountTimer(item) {
    var m = /(\d+)\s*ث/.exec(item.rest || "");
    var restSec = m ? parseInt(m[1], 10) : 60;
    if (!timer.running) { timer.done = false; timer.total = restSec; timer.sec = restSec; }
    $("timerStart").onclick = function () {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !timer.ac) timer.ac = new AC();
        if (timer.ac && timer.ac.state === "suspended") timer.ac.resume();
      } catch (e) {}
      startTimer();
    };
    $("timerStop").onclick = stopTimer;
    paintTimer();
  }

  /* ---------- weight log ---------- */
  var LOG_KEY = "fahl-log-v1";
  var saveFlash = null;

  function loadLog() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function writeLog(o) { try { localStorage.setItem(LOG_KEY, JSON.stringify(o)); } catch (e) {} }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function shortDate(iso) {
    var p = (iso || "").split("-");
    return p.length === 3 ? p[2] + "/" + p[1] : iso;
  }
  function fmtSet(s) {
    return (s.w != null ? s.w : 0) + " كجم × " + (s.r != null && s.r !== "" ? s.r : "-");
  }
  function flashSaved() {
    var n = $("saveNote");
    if (!n) return;
    n.textContent = "اتحفظ";
    n.className = "save-note on";
    if (saveFlash) clearTimeout(saveFlash);
    saveFlash = setTimeout(function () { n.className = "save-note"; }, 1600);
  }

  function collectSets() {
    var rows = $("setRows").querySelectorAll(".setblock[data-set]");
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var w = parseFloat(rows[i].querySelector(".inp-w").value);
      var r = parseFloat(rows[i].querySelector(".inp-r").value);
      out.push({ w: isNaN(w) ? 0 : w, r: isNaN(r) ? "" : r });
    }
    return out;
  }

  function markLogged() {
    var rows = $("setRows").querySelectorAll(".setblock[data-set]");
    for (var i = 0; i < rows.length; i++) {
      var w = rows[i].querySelector(".inp-w").value;
      var r = rows[i].querySelector(".inp-r").value;
      if ((parseFloat(w) || 0) > 0 || (parseFloat(r) || 0) > 0) rows[i].classList.add("logged");
      else rows[i].classList.remove("logged");
    }
  }

  function persistSets(key) {
    var sets = collectSets();
    var all = loadLog();
    var arr = (all[key] || []).slice();
    var today = todayISO();
    var idx = -1;
    for (var i = 0; i < arr.length; i++) if (arr[i].d === today) idx = i;
    var entry = { d: today, sets: sets };
    if (idx >= 0) arr[idx] = entry; else arr.push(entry);
    arr.sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    all[key] = arr.slice(0, 40);
    writeLog(all);
    markLogged();
    flashSaved();
  }

  function renderHistory(key) {
    var all = loadLog();
    var arr = (all[key] || []).slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    var box = $("histList");
    if (!box) return;
    if (!arr.length) {
      box.innerHTML = '<div class="hitem"><span>لسه مفيش تسجيل للتمرين ده.</span></div>';
      return;
    }
    var html = "";
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i].sets || [];
      var line = [];
      for (var j = 0; j < s.length; j++) line.push(fmtSet(s[j]));
      html += '<div class="hitem"><b>' + esc(shortDate(arr[i].d)) + '</b><span>' + esc(line.join("   ·   ")) + '</span></div>';
    }
    box.innerHTML = html;
  }

  function mountLog(sys, item) {
    var key = sys.key + "|" + item.s;
    var all = loadLog();
    var arr = (all[key] || []).slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    var today = todayISO(), todayS = null, prev = null;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].d === today) todayS = arr[i];
      else if (!prev) prev = arr[i];
    }

    var html = "", anyPrev = false;
    for (var n = 0; n < item.sets; n++) {
      var pv = prev && prev.sets && prev.sets[n] ? prev.sets[n] : null;
      var cv = todayS && todayS.sets && todayS.sets[n] ? todayS.sets[n] : null;
      if (pv && ((pv.w || 0) === 0 && (pv.r === "" || pv.r == null))) pv = null;
      if (pv) anyPrev = true;
      var w = cv && cv.w != null ? cv.w : (pv && pv.w != null ? pv.w : 0);
      var r = cv && cv.r != null ? cv.r : "";
      html +=
        '<div class="setblock" data-set="' + n + '">' +
          '<div class="setrow">' +
            '<span class="setno num">' + (n + 1) + '</span>' +
            '<label class="field"><span class="flabel">الوزن كجم</span>' +
              '<span class="step"><button type="button" data-op="w-" aria-label="أنقص الوزن">−</button>' +
                '<input class="inp-w" type="number" inputmode="decimal" step="2.5" min="0" value="' + w + '" aria-label="الوزن في الجولة ' + (n + 1) + '">' +
                '<button type="button" data-op="w+" aria-label="زود الوزن">+</button></span>' +
            '</label>' +
            '<label class="field"><span class="flabel">التكرار</span>' +
              '<span class="step"><button type="button" data-op="r-" aria-label="أنقص التكرار">−</button>' +
                '<input class="inp-r" type="number" inputmode="numeric" step="1" min="0" value="' + r + '" aria-label="التكرار في الجولة ' + (n + 1) + '">' +
                '<button type="button" data-op="r+" aria-label="زود التكرار">+</button></span>' +
            '</label>' +
          '</div>' +
          (pv ? '<span class="last">آخر مرة: <span class="num">' + esc(fmtSet(pv)) + ' · ' + esc(shortDate(prev.d)) + '</span></span>' : '') +
        '</div>';
    }
    if (!anyPrev) html += '<div class="setblock"><span class="last" style="padding-inline-start:0">مفيش تسجيل قديم للتمرين ده، دي أول مرة.</span></div>';
    $("setRows").innerHTML = html;
    $("saveNote").textContent = "";
    $("saveNote").className = "save-note";
    markLogged();

    var rows = $("setRows");
    rows.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("button[data-op]") : null;
      if (!b) return;
      var row = b.closest(".setrow");
      var op = b.getAttribute("data-op");
      var isW = op.charAt(0) === "w";
      var inp = row.querySelector(isW ? ".inp-w" : ".inp-r");
      var step = isW ? 2.5 : 1;
      var v = parseFloat(inp.value);
      if (isNaN(v)) v = 0;
      v = op.charAt(1) === "+" ? v + step : Math.max(0, v - step);
      inp.value = isW ? Math.round(v * 10) / 10 : v;
      persistSets(key);
    };
    rows.oninput = function () { persistSets(key); };

    var hb = $("histBtn"), hl = $("histList");
    hb.onclick = function () {
      if (hl.hidden) {
        renderHistory(key);
        hl.hidden = false;
        hb.textContent = "اقفل السجل";
        hb.setAttribute("aria-expanded", "true");
      } else {
        hl.hidden = true;
        hb.textContent = "السجل السابق";
        hb.setAttribute("aria-expanded", "false");
      }
    };
  }

  /* ---------- routing ---------- */
  function parse(hash) {
    var p = (hash || "").replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!p.length) return { name: "home" };
    if (p.length === 1) return { name: "system", sys: p[0] };
    if (p.length === 2) return { name: "day", sys: p[0], day: p[1] };
    return { name: "ex", sys: p[0], day: p[1], slug: p[2] };
  }

  function show(id, back) {
    for (var i = 0; i < screens.length; i++) {
      var el = $(screens[i]);
      if (screens[i] === id) {
        el.hidden = false;
        el.classList.add("on");
        el.classList.toggle("is-back", !!back);
      } else {
        el.hidden = true;
        el.classList.remove("on", "is-back");
      }
    }
  }

  function render() {
    var r = parse(location.hash);
    var sys = r.sys ? sysByKey(r.sys) : null;
    if (r.name !== "home" && !sys) r = { name: "home" };
    var day = sys && r.day ? dayByKey(sys, r.day) : null;
    if (r.name === "day" || r.name === "ex") { if (!day) r = { name: "system", sys: sys.key }; }

    var d = r.name === "home" ? 0 : r.name === "system" ? 1 : r.name === "day" ? 2 : 3;
    var back = d < depth;
    depth = d;

    if (r.name === "home") { renderHome(); show("screen-home", back); }
    else if (r.name === "system") { renderSystem(sys); show("screen-system", back); }
    else if (r.name === "day") { renderDay(sys, day); show("screen-day", back); }
    else {
      var item = day.items.filter(function (x) { return x.s === r.slug; })[0];
      if (item && renderExercise(sys, day, item)) show("screen-ex", back);
      else { renderDay(sys, day); show("screen-day", true); }
    }
    window.scrollTo(0, 0);
  }

  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  function goBack() {
    if (navCount > 0) { navCount--; history.back(); return; }
    var r = parse(location.hash);
    if (r.name === "ex") return go("#/" + r.sys + "/" + r.day);
    if (r.name === "day") return go("#/" + r.sys);
    go("#/");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-nav]") : null;
    if (a) navCount++;
  });

  $("backSystem").addEventListener("click", goBack);
  $("backDay").addEventListener("click", goBack);
  $("backEx").addEventListener("click", goBack);
  window.addEventListener("hashchange", render);
  render();
})();
