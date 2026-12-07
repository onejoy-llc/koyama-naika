(function () {
  "use strict";

  var WEB_URL = "https://patient.digikar-smart.jp/institutions/33c23925-e5d0-4199-8b93-e00c59e72ae1/reserve";
  var TEL = "0924100127";
  var IDX = { ja: 0, en: 1, zh: 2, ko: 3 };
  var HTML_LANG = { ja: "ja", en: "en", zh: "zh-Hans", ko: "ko" };

  /* 診療時間： o=診療 / t=13時まで / x=休診 （月〜日祝の順） */
  var HOURS = [
    { time: "9:00 – 12:30", key: "h.am", d: ["o", "o", "o", "t", "o", "t", "x"] },
    { time: "14:00 – 18:00", key: "h.pm", d: ["o", "o", "o", "x", "o", "x", "x"] }
  ];
  var MARK = { o: "●", t: "▲", x: "／" };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 言語 ---------- */
  var JA = {};           // HTMLに書いてある日本語を覚えておく
  $$("[data-i18n]").forEach(function (el) { if (!(el.dataset.i18n in JA)) JA[el.dataset.i18n] = el.innerHTML; });
  JA.title = document.title;
  var lang = "ja";

  function t(key) {
    var d = window.I18N[lang] || {};
    if (key in d) return d[key];
    if (key in JA) return JA[key];
    return (window.I18N.ja || {})[key] || "";
  }
  function L(arr) { return arr[IDX[lang]] || arr[1] || arr[0]; }   // 訳がなければ英語→日本語
  function yen(n) { var s = n.toLocaleString("en-US"); return lang === "ja" ? s + "円" : "¥" + s; }

  function pickInitial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && q in IDX) return q;
    try { var s = localStorage.getItem("lang"); if (s && s in IDX) return s; } catch (e) {}
    var n = (navigator.language || "ja").toLowerCase();
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("zh") === 0) return "zh";
    if (n.indexOf("ko") === 0) return "ko";
    return "en";
  }

  function setLang(next, save) {
    lang = next in IDX ? next : "ja";
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t("title");
    $$("[data-i18n]").forEach(function (el) { el.innerHTML = t(el.dataset.i18n); });
    $$("#lang [data-lang]").forEach(function (b) { b.setAttribute("aria-current", b.dataset.lang === lang ? "true" : "false"); });
    var cur = window.LANGS.filter(function (x) { return x.code === lang; })[0];
    $("#langNow").textContent = cur ? cur.label : lang;
    renderHours();
    renderMenu();
    if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  }

  /* ---------- 診療時間表 ---------- */
  function renderHours() {
    var days = t("h.days");
    var today = (new Date().getDay() + 6) % 7; // 月=0 … 日=6
    var h = "<thead><tr><th></th>";
    days.forEach(function (d, i) { h += '<th class="' + (i === today ? "today" : "") + '">' + d + "</th>"; });
    h += "</tr></thead><tbody>";
    HOURS.forEach(function (row) {
      h += '<tr><th scope="row">' + row.time + "</th>";
      row.d.forEach(function (m, i) { h += '<td class="' + m + (i === today ? " today" : "") + '">' + MARK[m] + "</td>"; });
      h += "</tr>";
    });
    $("#hoursTable").innerHTML = h + "</tbody>";
  }

  /* ---------- 診療メニュー ---------- */
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (window.ICONS[name] || "") + "</svg>";
  }
  function renderMenu() {
    $("#menuGrid").innerHTML = window.MENU.map(function (m) {
      return '<button type="button" class="menu-card" data-id="' + m.id + '">' +
        (m.isNew ? '<span class="new">' + t("sheet.new") + "</span>" : "") +
        '<span class="ic">' + icon(m.icon) + "</span>" +
        '<span class="nm">' + L(m.t) + "</span>" +
        '<span class="more">' + t("sheet.more") + " ›</span></button>";
    }).join("");
    if (sheet.open && openId) fillSheet(openId);
  }

  var sheet = $("#sheet"), openId = null;
  function fillSheet(id) {
    var m = window.MENU.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    openId = id;
    $("#sheetTitle").textContent = L(m.t);
    var h = "";
    if (m.img) h += '<img class="lead-img" src="' + m.img + '" alt="">';
    h += "<p>" + L(m.lead) + "</p>";
    m.blocks.forEach(function (b) {
      if (b.h) h += "<h4>" + L(b.h) + "</h4>";
      if (b.pts) h += '<ul class="pts">' + b.pts.map(function (p) { return "<li>" + L(p) + "</li>"; }).join("") + "</ul>";
      if (b.steps) h += '<ol class="steps">' + b.steps.map(function (p) { return "<li>" + L(p) + "</li>"; }).join("") + "</ol>";
      if (b.fee) {
        h += "<h4>" + t("sheet.fee") + '</h4><table class="price"><tbody>' +
          b.fee.map(function (f) { return "<tr><td>" + L(f[0]) + "</td><td>" + yen(f[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
      }
      if (b.fine) h += '<p class="fine">' + L(b.fine) + "</p>";
    });
    h += '<div class="sheet-cta"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + WEB_URL + '">' + t("sheet.web") +
      '</a><a class="btn btn-ghost" href="tel:' + TEL + '">' + t("sheet.tel") + "</a></div>";
    var body = $("#sheetBody");
    body.innerHTML = h;
    body.scrollTop = 0;
  }
  $("#menuGrid").addEventListener("click", function (e) {
    var b = e.target.closest(".menu-card");
    if (!b) return;
    fillSheet(b.dataset.id);
    if (sheet.showModal) sheet.showModal(); else sheet.setAttribute("open", "");
  });
  $("#sheetClose").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", function () { openId = null; });

  /* ---------- 言語ボタン ---------- */
  var langBox = $("#lang"), langBtn = $("#langBtn");
  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var o = langBox.classList.toggle("open");
    langBtn.setAttribute("aria-expanded", o);
  });
  $$("#lang [data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.dataset.lang, true);
      langBox.classList.remove("open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("click", function () { langBox.classList.remove("open"); });

  /* ---------- スマホメニュー ---------- */
  var menuBtn = $("#menuBtn");
  function nav(open) {
    document.body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", open);
  }
  menuBtn.addEventListener("click", function () { nav(!document.body.classList.contains("nav-open")); });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav(false); }); });

  /* ---------- トップ写真の切り替え ---------- */
  var slides = $$("#heroPhoto img"), si = 0;
  if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () {
      slides[si].classList.remove("on");
      si = (si + 1) % slides.length;
      slides[si].classList.add("on");
    }, 5200);
  }

  /* ---------- ふわっと表示 ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else {
    $$(".rv").forEach(function (el) { el.classList.add("in"); });
  }

  setLang(pickInitial(), false);
})();
