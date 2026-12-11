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
    return true;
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
