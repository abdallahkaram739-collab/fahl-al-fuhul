(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
  var navCount = 0;
  var route = { name: "home" };

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function sysByKey(k) { return SYSTEMS.filter(function (s) { return s.key === k; })[0]; }
  function dayByKey(sys, k) { return sys.days.filter(function (d) { return d.key === k; })[0]; }

  /* ---------- home ---------- */
  function renderHome() {
    var html = "";
    for (var i = 0; i < SYSTEMS.length; i++) {
      var s = SYSTEMS[i];
      html +=
        '<a class="sys" href="#/' + s.key + '" data-nav>' +
          '<span class="sys-num">' + pad(i + 1) + '</span>' +
          '<div class="sys-main">' +
            '<div class="sys-row"><h2>' + s.ar + '</h2><span class="sys-ar">' + s.name + '</span></div>' +
            '<div class="sys-desc">' + s.desc + '</div>' +
            '<div class="sys-days"><b>' + s.daysPerWeek + ' أيام</b> في الأسبوع · ' + s.days.length + ' حصص</div>' +
          '</div>' +
          CHEV +
        '</a>';
    }
    $("sysList").innerHTML = html;
  }

  /* ---------- system ---------- */
  function renderSystem(sys) {
    $("sysTitle").textContent = sys.ar + " · " + sys.name;
    $("sysDesc").textContent = sys.desc;
    $("sysWeeks").textContent = "بتتمرن " + sys.daysPerWeek + " أيام في الأسبوع";

    var html = "";
    for (var i = 0; i < sys.days.length; i++) {
      var d = sys.days[i];
      var ss = d.items.filter(function (x) { return x.ss; }).length;
      html +=
        '<a class="daycard" href="#/' + sys.key + '/' + d.key + '" data-nav>' +
          '<div class="daycard-main">' +
            '<h3>' + d.name + '</h3>' +
            '<p>' + d.focus + ' · ' + d.items.length + ' تمارين' + (ss ? ' · سوبر سيت' : '') + '</p>' +
          '</div>' +
          CHEV +
        '</a>';
    }
    $("dayList").innerHTML = html;
  }

  /* ---------- day ---------- */
  function exCard(sys, day, item, label) {
    var e = EX[item.s];
    return '<a class="ex" href="#/' + sys.key + '/' + day.key + '/' + item.s + '" data-nav>' +
      (label ? '<span class="ss-label">' + label + '</span>' : '') +
      '<img class="ex-thumb" src="img/' + item.s + '-th.jpg" alt="" loading="lazy" width="64" height="64">' +
      '<div class="ex-main">' +
        '<h3>' + e.name + '</h3>' +
        '<div class="ex-en-name">' + e.en + '</div>' +
        '<div class="ex-meta"><span><b>' + item.sets + '</b> جولات</span><span><b>' + item.reps + '</b> تكرار</span></div>' +
        '<div class="ex-mus">' + e.muscle + ' · راحة ' + item.rest + '</div>' +
      '</div>' +
      CHEV +
    '</a>';
  }

  function renderDay(sys, day) {
    $("dayCrumb").textContent = sys.ar + " · " + sys.name;
    $("dayTitle").textContent = day.name;
    $("dayMeta").textContent = day.focus + " · " + day.items.length + " تمارين";

    var html = "";
    var i = 0;
    while (i < day.items.length) {
      var it = day.items[i];
      if (!it.ss) {
        html += '<div class="exlist">' + exCard(sys, day, it, "") + '</div>';
        i++;
        continue;
      }
      var letter = it.ss.charAt(0);
      var group = [];
      while (i < day.items.length && day.items[i].ss && day.items[i].ss.charAt(0) === letter) {
        group.push(day.items[i]);
        i++;
      }
      var cards = "";
      for (var g = 0; g < group.length; g++) cards += exCard(sys, day, group[g], group[g].ss);
      html +=
        '<div class="ss-group">' +
          '<div class="ss-head">' +
            '<span class="ss-badge">سوبر سيت ' + letter + '</span>' +
            '<span class="ss-note">اعمل ' + group.map(function (x) { return x.ss; }).join(' بعدين ') +
            ' على طول من غير راحة، وبعد ما تخلص الاتنين ارتاح.</span>' +
          '</div>' +
          '<div class="exlist">' + cards + '</div>' +
        '</div>';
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

    var chips = '<span class="chip">' + e.muscle + '</span>';
    if (item.ss) chips += '<span class="chip">سوبر سيت ' + item.ss + '</span>';
    $("exChips").innerHTML = chips;

    $("exSets").textContent = item.sets;
    $("exReps").textContent = item.reps;
    $("exRest").textContent = item.rest;

    $("demo1").src = "img/" + item.s + "-0.jpg";
    $("demo2").src = "img/" + item.s + "-1.jpg";
    $("demo1").alt = e.name + " وضع البداية";
    $("demo2").alt = e.name + " وضع النهاية";

    var html = "";
    for (var i = 0; i < e.steps.length; i++) {
      html += '<li><span class="num">' + (i + 1) + '</span><p>' + e.steps[i] + '</p></li>';
    }
    $("exSteps").innerHTML = html;
    mountTimer(item);
    mountLog(sys, item);
    return true;
  }

  /* ---------- rest timer ---------- */
  var timer = { sec: 90, endAt: 0, running: false, done: false, ac: null, iv: null };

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
  }

  function paintTimer() {
    var card = $("timerCard");
    if (!card) return;
    var t = $("timerTime"), sub = $("timerSub");
    var startB = $("timerStart"), stopB = $("timerStop");
    var cls = "timer-card";
    if (timer.running) cls += " run";
    else if (timer.done) cls += " done";
    card.className = cls;

    if (timer.running) {
      t.textContent = fmt(timer.endAt - Date.now());
      sub.textContent = "باقي من الراحة";
      startB.hidden = true; stopB.hidden = false;
    } else if (timer.done) {
      t.textContent = "00:00";
      sub.textContent = "خلصت الراحة، يلا الجولة الجاية";
      startB.hidden = false; stopB.hidden = true;
      startB.textContent = "راحة تانية";
    } else {
      t.textContent = fmt(timer.sec * 1000);
      sub.textContent = "راحة " + timer.sec + " ث";
      startB.hidden = false; stopB.hidden = true;
      startB.textContent = "ابدأ الراحة";
    }
  }

  function tickTimer() {
    if (!timer.running) return;
    if (timer.endAt - Date.now() <= 0) {
      timer.running = false;
      timer.done = true;
      if (timer.iv) { clearInterval(timer.iv); timer.iv = null; }
      paintTimer();
      beep();
      return;
    }
    paintTimer();
  }

  function startTimer(sec) {
    timer.sec = sec || timer.sec;
    timer.endAt = Date.now() + timer.sec * 1000;
    timer.running = true;
    timer.done = false;
    if (timer.iv) clearInterval(timer.iv);
    timer.iv = setInterval(tickTimer, 250);
    paintTimer();
  }

  function stopTimer() {
    timer.running = false;
    timer.done = false;
    if (timer.iv) { clearInterval(timer.iv); timer.iv = null; }
    paintTimer();
  }

  function mountTimer(item) {
    var m = /(\d+)/.exec(item.rest || "");
    var restSec = m ? parseInt(m[1], 10) : 60;
    var card = $("timerCard");
    if (!card) return;
    if (!timer.running && !timer.done) timer.sec = restSec;

    $("timerStart").onclick = function () {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !timer.ac) timer.ac = new AC();
        if (timer.ac && timer.ac.state === "suspended") timer.ac.resume();
      } catch (e) {}
      startTimer(restSec);
    };
    $("timerStop").onclick = stopTimer;

    if (timer.running) {
      if (timer.iv) clearInterval(timer.iv);
      timer.iv = setInterval(tickTimer, 250);
    }
    paintTimer();
  }

  /* ---------- weight log ---------- */
  var LOG_KEY = "fahl-log-v1";
  var saveFlash = null;

  function loadLog() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function writeLog(o) {
    try { localStorage.setItem(LOG_KEY, JSON.stringify(o)); } catch (e) {}
  }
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
    n.textContent = "اتحفظ ✓";
    n.className = "save-note on";
    if (saveFlash) clearTimeout(saveFlash);
    saveFlash = setTimeout(function () { n.className = "save-note"; }, 1600);
  }

  function collectSets() {
    var rows = $("setRows").querySelectorAll(".setrow");
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var w = parseFloat(rows[i].querySelector(".inp-w").value);
      var r = parseFloat(rows[i].querySelector(".inp-r").value);
      out.push({ w: isNaN(w) ? 0 : w, r: isNaN(r) ? "" : r });
    }
    return out;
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
    flashSaved();
  }

  function renderHistory(key) {
    var all = loadLog();
    var arr = (all[key] || []).slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    var box = $("histList");
    if (!box) return;
    if (!arr.length) {
      box.innerHTML = '<div class="hitem">لسه مفيش تسجيل للتمرين ده.</div>';
      return;
    }
    var html = "";
    for (var i = 0; i < arr.length; i++) {
      var s = arr[i].sets || [];
      var line = [];
      for (var j = 0; j < s.length; j++) line.push(fmtSet(s[j]));
      html += '<div class="hitem"><b>' + shortDate(arr[i].d) + '</b> · ' + line.join(" · ") + '</div>';
    }
    box.innerHTML = html;
  }

  function mountLog(sys, item) {
    var key = sys.key + "|" + item.s;
    var all = loadLog();
    var arr = (all[key] || []).slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; });
    var today = todayISO(), todayS = null, prev = null;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].d === today) { todayS = arr[i]; }
      else if (!prev) { prev = arr[i]; }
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
        '<div class="setblock">' +
          '<div class="setrow">' +
            '<span class="setnum">' + (n + 1) + '</span>' +
            '<div class="field"><span class="flabel">الوزن كجم</span>' +
              '<div class="step"><button data-op="w-" aria-label="أنقص الوزن">−</button>' +
                '<input class="inp-w" type="number" inputmode="decimal" step="2.5" min="0" value="' + w + '">' +
                '<button data-op="w+" aria-label="زود الوزن">+</button></div>' +
            '</div>' +
            '<div class="field"><span class="flabel">التكرار</span>' +
              '<div class="step"><button data-op="r-" aria-label="أنقص التكرار">−</button>' +
                '<input class="inp-r" type="number" inputmode="numeric" step="1" min="0" value="' + r + '">' +
                '<button data-op="r+" aria-label="زود التكرار">+</button></div>' +
            '</div>' +
          '</div>' +
          (pv ? '<div class="lastrow">آخر مرة: ' + fmtSet(pv) + ' · ' + shortDate(prev.d) + '</div>' : '') +
        '</div>';
    }
    if (!anyPrev) html += '<div class="lastrow" style="padding-inline-start:0">مفيش تسجيل قديم للتمرين ده، دي أول مرة.</div>';
    $("setRows").innerHTML = html;
    $("saveNote").textContent = "";
    $("saveNote").className = "save-note";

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
      inp.value = isW ? (Math.round(v * 10) / 10) : v;
      persistSets(key);
    };
    rows.oninput = function () { persistSets(key); };

    var hb = $("histBtn"), hl = $("histList");
    hb.onclick = function () {
      if (hl.hidden) { renderHistory(key); hl.hidden = false; hb.textContent = "اقفل السجل"; }
      else { hl.hidden = true; hb.textContent = "السجل السابق"; }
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
  function show(id) {
    ["screen-home", "screen-system", "screen-day", "screen-ex"].forEach(function (s) {
      $(s).hidden = s !== id;
    });
  }
  function render() {
    var r = parse(location.hash);
    var sys = r.sys ? sysByKey(r.sys) : null;
    if (r.name !== "home" && !sys) r = { name: "home" };
    var day = sys && r.day ? dayByKey(sys, r.day) : null;
    if (r.name === "day" || r.name === "ex") { if (!day) r = { name: "system", sys: sys.key }; }

    if (r.name === "home") { renderHome(); show("screen-home"); }
    else if (r.name === "system") { renderSystem(sys); show("screen-system"); }
    else if (r.name === "day") { renderDay(sys, day); show("screen-day"); }
    else {
      var item = day.items.filter(function (x) { return x.s === r.slug; })[0];
      if (item && renderExercise(sys, day, item)) show("screen-ex");
      else { renderDay(sys, day); show("screen-day"); r = { name: "day", sys: sys.key, day: day.key }; }
    }
    route = r;
    window.scrollTo(0, 0);
  }

  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  function goBack() {
    if (navCount > 0) { navCount--; history.back(); return; }
    if (route.name === "ex") return go("#/" + route.sys + "/" + route.day);
    if (route.name === "day") return go("#/" + route.sys);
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
