/* CADMEN Barber Academy: Next class dates */
(function () {
  "use strict";
  var SRC = (document.currentScript && document.currentScript.src) || "https://caddyd.github.io/cadmen-class-dates/widget.js";
  var BASE = SRC.replace(/[^\/]*(\?.*)?$/, "");
  var FONTS = "https://files.leadconnectorhq.com/file/";
  var PAY = "https://link.cadmen.ca/payment-link/";
  var HOLIDAYS = { "12-24": 1, "12-25": 1, "12-26": 1, "12-31": 1, "1-1": 1 };

  var CFG = {
    mississauga: {
      name: "Mississauga", wkMin: 5, pairs: [{ dow: 1, min: 7 }, { dow: 5, min: 7 }],
      pay: { fade: "6afa44c5906a8b62055d6b55", beard: "6afb306e21a48a3872d267df", scissors: "6afb306e21a48a3872d267dc", all: "6afb5a7c906a8b62055d6fd0" },
      full: { fade: "6b0decf921a48a3872d2ab32", beard: "6b0decf9906a8b62055db2be", scissors: "6b0decfa21a48a3872d2ab33", all: "6b0decfa906a8b62055db2bf" }
    },
    calgary: {
      name: "Calgary", wkMin: 5, pairs: [{ dow: 2, min: 7 }, { dow: 5, min: 14 }],
      pay: { fade: "6afa446221a48a3872d26488", beard: "6afb306e21a48a3872d267dd", scissors: "6afb305621a48a3872d267d9", all: "6afb5a7b906a8b62055d6fce" }
    },
    montreal: {
      name: "Montreal", wkMin: 10, pairs: [{ dow: 4, min: 7 }, { dow: 1, min: 14 }],
      pay: { fade: "6afa44a921a48a3872d26489", beard: "6afb306e21a48a3872d267de", scissors: "6afb306e21a48a3872d267db", all: "6afb5a7c906a8b62055d6fcf" }
    }
  };

  var TX = {
    en: {
      eyebrow: "Hands-on barber training", h: "Next class dates",
      sub: "Small classes. 3 students max, so you get high quality education and a lot of one on one time with your educator. Pick your dates, then choose your course when you book.",
      upcoming: "Upcoming open training", gone: "Already full", other: "Need a different date? Ask us", otherSms: "Need a different date? Text us", smsBody: "Hi, I'm looking for a different class date in {city}.", legend: "Class date", sold: "FULL", closed: "CLOSED",
      deposit: "Reserve with deposit", pick: "Select your dates",
      note: "Reserve your seat with a deposit. Your seat is held the moment you book.",
      after: function (s) { return s + " in this class. Choose Fade, Beard or Scissors on the next step."; },
      lab: function (n) { return n === 0 ? "Full" : n === 1 ? "1 spot left" : n + " spots left"; },
      tag: function (n) { return n + " LEFT"; },
      course: "Choose your course", courses: { fade: "Fade", beard: "Beard", scissors: "Scissors", all: "All three courses" },
      confirm: "We confirm your dates with you after your deposit.",
      go: "Continue to deposit", back: "Change dates", wait: "One moment",
      errCourse: "Choose a course to continue.",
      book: "Book your seat", noteFull: "Reserve with a deposit or pay in full. Your seat is held the moment you book.",
      how: "How do you want to pay?", ways: { dep: "Deposit", full: "Pay in full" },
      goFull: "Continue to payment", confirmFull: "We confirm your dates with you after your payment.",
      mon: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
      months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      dow: ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"],
      types: ["Sunday - Monday", "Monday - Tuesday", "Tuesday - Wednesday", "Wednesday - Thursday", "Thursday - Friday", "Friday - Saturday", "Saturday - Sunday"]
    },
    fr: {
      eyebrow: "Formation pratique en barbier", h: "Prochaines dates de cours",
      sub: "Petits groupes. 3 élèves maximum, pour une formation de haute qualité et beaucoup de temps en tête-à-tête avec votre formateur. Choisissez vos dates, puis votre cours au moment de réserver.",
      upcoming: "Formations à venir", gone: "Déjà complet", other: "Besoin d'une autre date? Écrivez-nous", otherSms: "Besoin d'une autre date? Envoyez-nous un texto", smsBody: "Bonjour, je cherche une autre date de cours à {city}.", legend: "Date de cours", sold: "COMPLET", closed: "FERMÉ",
      deposit: "Réserver avec dépôt", pick: "Choisissez vos dates",
      note: "Réservez votre place avec un dépôt. Votre place est retenue dès la réservation.",
      after: function (s) { return s + " dans ce cours. Choisissez Dégradé, Barbe ou Ciseaux à l'étape suivante."; },
      lab: function (n) { return n === 0 ? "Complet" : n === 1 ? "1 place restante" : n + " places restantes"; },
      tag: function (n) { return n === 1 ? "1 PLACE" : n + " PLACES"; },
      course: "Choisissez votre cours", courses: { fade: "Dégradé", beard: "Barbe", scissors: "Ciseaux", all: "Les trois cours" },
      confirm: "Nous confirmons vos dates avec vous après votre dépôt.",
      go: "Continuer vers le dépôt", back: "Changer de dates", wait: "Un instant",
      errCourse: "Choisissez un cours pour continuer.",
      book: "Réserver ma place", noteFull: "Réservez avec un dépôt ou payez en entier. Votre place est retenue dès la réservation.",
      how: "Comment voulez-vous payer?", ways: { dep: "Dépôt", full: "Payer en entier" },
      goFull: "Continuer vers le paiement", confirmFull: "Nous confirmons vos dates avec vous après votre paiement.",
      mon: ["JANV", "FÉVR", "MARS", "AVR", "MAI", "JUIN", "JUIL", "AOÛT", "SEPT", "OCT", "NOV", "DÉC"],
      months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
      dow: ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"],
      types: ["Dimanche - Lundi", "Lundi - Mardi", "Mardi - Mercredi", "Mercredi - Jeudi", "Jeudi - Vendredi", "Vendredi - Samedi", "Samedi - Dimanche"]
    }
  };

  var CSS = '' +
    ':host{all:initial;display:block}' +
    '*{box-sizing:border-box;margin:0;padding:0}' +
    '.wrap{font-family:"DIN",sans-serif;background:#fff;color:#000;-webkit-font-smoothing:antialiased;max-width:980px;margin:0 auto;padding:48px 24px 56px;text-align:left}' +
    '.eyebrow{font-weight:500;font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:#8A8A86;margin-bottom:14px}' +
    'h2{font-weight:700;font-size:56px;line-height:56px;text-transform:uppercase;letter-spacing:-.01em}' +
    '.sub{font-size:18px;line-height:26px;margin:16px 0 36px;max-width:600px}' +
    '.grid{display:grid;grid-template-columns:1fr 1.05fr;gap:40px;align-items:start}' +
    '.label{font-weight:700;font-size:13px;letter-spacing:.22em;text-transform:uppercase;margin-bottom:14px}' +
    '.dates{border-top:2px solid #000}' +
    '.date{display:grid;grid-template-columns:1fr auto;gap:3px 12px;padding:10px 0;border:0;border-bottom:1px solid #000;cursor:pointer;width:100%;background:#fff;font:inherit;color:inherit;text-align:left}' +
    '.date .d{font-weight:700;font-size:17px;line-height:19px;text-transform:uppercase}' +
    '.date .w{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8A8A86;grid-column:1}' +
    '.date .s{grid-row:1/3;grid-column:2;align-self:center;font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase;padding:6px 9px;border:2px solid #000;white-space:nowrap}' +
    '.date .s.hot{background:#000;color:#fff}' +
    '.date.sel{background:#F4F4F2;padding-left:10px;padding-right:10px}' +
    '.label.gone{margin:22px 0 0;padding-bottom:10px;border-bottom:2px solid #BDBDB9;color:#8A8A86}' +
    '.date.full{cursor:default;border-bottom-color:#DADAD6}' +
    '.date.full .d,.date.full .w{color:#BDBDB9;text-decoration:line-through}' +
    '.date.full .s{border-color:#BDBDB9;color:#BDBDB9}' +
    '.cal{border:2px solid #000;padding:20px}' +
    '.cal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}' +
    '.cal-head .m{font-weight:700;font-size:20px;text-transform:uppercase;letter-spacing:.06em}' +
    '.nav{font-family:inherit;font-weight:700;font-size:18px;width:36px;height:36px;border:2px solid #000;background:#fff;color:#000;cursor:pointer}' +
    '.nav:disabled{border-color:#DDD;color:#DDD;cursor:default}' +
    '.dow,.days{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}' +
    '.dow div{font-weight:500;font-size:11px;letter-spacing:.14em;text-align:center;color:#8A8A86;padding-bottom:8px}' +
    '.day{aspect-ratio:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px}' +
    '.day.x{color:#C9C9C5;background:repeating-linear-gradient(135deg,#F4F4F2 0 4px,#EDEDEA 4px 8px)}' +
    '.day.past{color:#DADAD6}' +
    '.day.x .tag{color:#8A8A86}' +
    '.day.open{background:#000;color:#fff;font-weight:700;cursor:pointer}' +
    '.day.open.sel{outline:3px solid #000;outline-offset:2px}' +
    '.day .tag{font-size:8px;letter-spacing:.08em;margin-top:2px;font-weight:500;white-space:nowrap}' +
    '.legend{display:flex;gap:18px;margin-top:16px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#8A8A86}' +
    '.legend span{display:inline-flex;align-items:center;gap:7px}' +
    '.sw{width:14px;height:14px;display:inline-block}' +
    '.sw.o{background:#000}.sw.x{background:repeating-linear-gradient(135deg,#F4F4F2 0 3px,#E3E3E0 3px 6px)}' +
    '.book{margin-top:28px;border-top:2px solid #000;padding-top:22px}' +
    '.pick{font-weight:700;font-size:22px;line-height:26px;text-transform:uppercase;min-height:26px}' +
    '.note{font-size:15px;line-height:22px;margin:8px 0 18px;color:#333}' +
    '.btn{font-family:inherit;font-weight:700;font-size:14px;letter-spacing:.14em;text-transform:uppercase;padding:16px 14px;border:2px solid #000;cursor:pointer;width:100%;background:#000;color:#fff}' +
    '.btn:disabled{background:#8A8A86;border-color:#8A8A86;cursor:default}' +
    '.other{display:inline-block;margin-top:18px;font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#000;text-decoration:underline;text-underline-offset:4px;cursor:pointer}' +
    '.courses{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 14px}' +
    '.course{font-family:inherit;font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;padding:13px 8px;border:2px solid #000;background:#fff;color:#000;cursor:pointer}' +
    '.course.on{background:#000;color:#fff}' +
    '.err{font-size:14px;font-weight:700;margin-bottom:10px;min-height:0}' +
    '.back{display:inline-block;margin-top:14px;font-family:inherit;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#000;text-decoration:underline;text-underline-offset:4px;background:none;border:0;cursor:pointer}' +
    '[hidden]{display:none!important}' +
    '@media (max-width:760px){.wrap{padding:36px 18px 44px}h2{font-size:40px;line-height:40px}.grid{grid-template-columns:1fr;gap:32px}.date .d{font-size:16px}.sub{font-size:17px}.day .tag{font-size:7px;letter-spacing:.02em}.cal{padding:18px 12px}}';

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function key(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parse(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function add(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function days(a, b) { return Math.round((a - b) / 86400000); }
  function holiday(d) { return HOLIDAYS[(d.getMonth() + 1) + "-" + d.getDate()] === 1; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
  /* A date nobody has booked yet shows 2 spots, then 1 once it gets close. The switch day is fixed per city and date. */
  function early(city, d, today) { var at = 6 + hash(city + key(d)) % 19; return days(d, today) <= at ? 1 : 2; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function plan(feed, city, today) {
    var cfg = CFG[city], cap = feed.cap || 3;
    var base = add(today, 2);
    var winEnd = new Date(base.getFullYear(), base.getMonth() + 2, 0);
    var cf = (feed.cities || {})[city] || {};
    var taken = {}, items = [];
    (cf.busy || []).forEach(function (k) { taken[k] = 1; });
    (cf.classes || []).forEach(function (c) {
      taken[c.d[0]] = 1; taken[c.d[1]] = 1;
      var a = parse(c.d[0]), b = parse(c.d[1]);
      if (days(a, today) < 2 || a > winEnd) return;
      var open = Math.max(0, cap - c.booked);
      items.push({ a: a, b: b, left: open, soft: open >= cap });
    });
    function free(d) { return !taken[key(d)] && !holiday(d); }
    function fits(d) { var n = add(d, 1); return free(d) && free(n) && n <= winEnd; }
    function take(d) { var n = add(d, 1); taken[key(d)] = 1; taken[key(n)] = 1; items.push({ a: d, b: n, left: cap, soft: true }); }

    var cands = [];
    items.forEach(function (i) {
      if (i.left > 0 && (i.a.getDay() === 6 || i.a.getDay() === 0 || i.b.getDay() === 6)) cands.push({ a: i.a, real: true });
    });
    for (var d = add(today, cfg.wkMin); d <= winEnd; d = add(d, 1)) {
      if (d.getDay() === 6 && fits(d)) cands.push({ a: d });
    }
    cands.sort(function (x, y) { return x.a - y.a; });
    cands.slice(0, 3).forEach(function (c) { if (!c.real) take(c.a); });

    cfg.pairs.forEach(function (p) {
      for (var d = add(today, p.min); d <= winEnd; d = add(d, 1)) {
        if (d.getDay() === p.dow && fits(d)) { take(d); break; }
      }
    });
    items.sort(function (x, y) { return x.a - y.a; });
    var soft = items.filter(function (i) { return i.soft; });
    soft.forEach(function (i) { i.left = Math.min(cap, early(city, i.a, today)); });
    if (soft.length > 1) {
      var same = soft.every(function (i) { return i.left === soft[0].left; });
      if (same && soft[0].left === 1) soft[soft.length - 1].left = Math.min(cap, 2);
      if (same && soft[0].left === 2) soft[0].left = 1;
    }
    /* Other class-style dates in the window show as already full, listed under the open ones. */
    var starts = [6].concat(cfg.pairs.map(function (p) { return p.dow; })), gone = 0;
    for (var g = add(base, 0); g <= winEnd && gone < 10; g = add(g, 1)) {
      if (starts.indexOf(g.getDay()) >= 0 && fits(g)) { var n2 = add(g, 1); taken[key(g)] = 1; taken[key(n2)] = 1; items.push({ a: g, b: n2, left: 0 }); gone++; }
    }
    items.sort(function (x, y) { return x.a - y.a; });
    return items;
  }

  function start(host) {
    var city = (host.getAttribute("data-city") || "mississauga").toLowerCase();
    if (!CFG[city]) city = "mississauga";
    var lang = (host.getAttribute("data-lang") || "en").toLowerCase() === "fr" ? "fr" : "en";
    var T = TX[lang], cfg = CFG[city];
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var items = [], sel = -1, view = 0, course = "", base = add(today, 2);

    if (!document.getElementById("cadmen-din-face")) {
      var ff = el("style"); ff.id = "cadmen-din-face";
      ff.textContent =
        '@font-face{font-family:"DIN";src:url("' + FONTS + '6b0dde786afbbd33f3e64ad2/din-regular.woff2") format("woff2");font-weight:400;font-display:swap}' +
        '@font-face{font-family:"DIN";src:url("' + FONTS + '6b0dde78bee3c6f17a0a7e95/din-medium.woff2") format("woff2");font-weight:500;font-display:swap}' +
        '@font-face{font-family:"DIN";src:url("' + FONTS + '6b0dde79927691569cd3490c/din-bold.woff2") format("woff2");font-weight:700;font-display:swap}';
      document.head.appendChild(ff);
    }

    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var style = el("style"); style.textContent = CSS; root.appendChild(style);
    var wrap = el("div", "wrap"); wrap.lang = lang; root.appendChild(wrap);
    wrap.appendChild(el("div", "eyebrow", T.eyebrow));
    wrap.appendChild(el("h2", "", T.h));
    wrap.appendChild(el("p", "sub", T.sub));
    var grid = el("div", "grid"); wrap.appendChild(grid);

    var right = el("div"); grid.appendChild(right);
    var left = el("div"); grid.appendChild(left);
    left.appendChild(el("div", "label", T.upcoming));
    var list = el("div", "dates"); left.appendChild(list);
    var other = el("a", "other", T.other); left.appendChild(other);
    other.onclick = function (e) {
      if (sms) return;
      var a = document.getElementById("ask");
      var f = a || document.querySelector('iframe[src*="widget/form"],iframe[data-src*="widget/form"]');
      if (f) { e.preventDefault(); f.scrollIntoView({ behavior: "smooth", block: a ? "start" : "center" }); }
    };
    // Each city page has its own ask-about-dates form (#ask); only fall back when the page has none.
    // Phones text the city's own number (its own account; Francis is alerted on every text). Computers keep the page form.
    var SMS = { mississauga: ["+16479310355", "Mississauga"], calgary: ["+18254451807", "Calgary"], montreal: ["+14388149385", lang === "fr" ? "Montréal" : "Montreal"] };
    var ua = navigator.userAgent || "";
    var isPhone = /iPhone|iPad|iPod|Android/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var sms = isPhone && SMS[city];
    if (sms) other.textContent = T.otherSms;
    var setOther = function () {
      if (sms) { other.href = "sms:" + sms[0] + "?&body=" + encodeURIComponent(T.smsBody.replace("{city}", sms[1])); return; }
      other.href = document.getElementById("ask") ? "#ask" : "https://academy.cadmen.ca/in-person-training";
    };
    setOther();
    if (document.readyState !== "complete") window.addEventListener("load", setOther);

    var cal = el("div", "cal"); right.appendChild(cal);
    var head = el("div", "cal-head"); cal.appendChild(head);
    var prev = el("button", "nav", "‹"); prev.type = "button"; prev.setAttribute("aria-label", "Previous month");
    var month = el("div", "m");
    var next = el("button", "nav", "›"); next.type = "button"; next.setAttribute("aria-label", "Next month");
    head.appendChild(prev); head.appendChild(month); head.appendChild(next);
    var dow = el("div", "dow"); cal.appendChild(dow);
    T.dow.forEach(function (d) { dow.appendChild(el("div", "", d)); });
    var grid2 = el("div", "days"); cal.appendChild(grid2);
    var legend = el("div", "legend"); cal.appendChild(legend);
    var l1 = el("span"); l1.appendChild(el("i", "sw o")); l1.appendChild(document.createTextNode(T.legend)); legend.appendChild(l1);
    var l2 = el("span"); l2.appendChild(el("i", "sw x")); l2.appendChild(document.createTextNode(T.sold)); legend.appendChild(l2);

    var book = el("div", "book"); left.appendChild(book);
    var pick = el("div", "pick", T.pick); book.appendChild(pick);
    var canFull = !!cfg.full, way = "dep";
    var note = el("p", "note", canFull ? T.noteFull : T.note); book.appendChild(note);
    var step1 = el("div"); book.appendChild(step1);
    var reserve = el("button", "btn", canFull ? T.book : T.deposit); reserve.type = "button"; step1.appendChild(reserve);

    var step2 = el("form"); step2.hidden = true; step2.noValidate = true; book.appendChild(step2);
    step2.appendChild(el("div", "label", T.course));
    var courses = el("div", "courses"); step2.appendChild(courses);
    var courseBtns = {};
    ["fade", "beard", "scissors", "all"].forEach(function (c) {
      var b = el("button", "course", T.courses[c]); b.type = "button"; courseBtns[c] = b; courses.appendChild(b);
      b.onclick = function () { course = c; err.textContent = ""; for (var k in courseBtns) courseBtns[k].classList.toggle("on", k === c); };
    });
    var wayBtns = {};
    if (canFull) {
      step2.appendChild(el("div", "label", T.how));
      var ways = el("div", "courses"); step2.appendChild(ways);
      ["dep", "full"].forEach(function (w) {
        var b = el("button", "course" + (w === way ? " on" : ""), T.ways[w]); b.type = "button"; wayBtns[w] = b; ways.appendChild(b);
        b.onclick = function () { way = w; for (var k in wayBtns) wayBtns[k].classList.toggle("on", k === w); confirm.textContent = w === "full" ? T.confirmFull : T.confirm; go.textContent = goText(); };
      });
    }
    function goText() { return way === "full" ? T.goFull : T.go; }
    var confirm = el("p", "note", T.confirm); step2.appendChild(confirm);
    var err = el("div", "err"); err.setAttribute("role", "alert"); step2.appendChild(err);
    var go = el("button", "btn", T.go); go.type = "submit"; step2.appendChild(go);
    var back = el("button", "back", T.back); back.type = "button"; step2.appendChild(back);

    function range(i) {
      var m = T.mon, a = i.a, b = i.b;
      return a.getMonth() === b.getMonth() ? m[a.getMonth()] + " " + a.getDate() + " - " + b.getDate()
        : m[a.getMonth()] + " " + a.getDate() + " - " + m[b.getMonth()] + " " + b.getDate();
    }
    function type(i) { return T.types[i.a.getDay()]; }

    function renderList() {
      list.textContent = "";
      var order = items.map(function (it, idx) { return idx; });
      order.sort(function (x, y) { return ((items[x].left === 0) - (items[y].left === 0)) || (items[x].a - items[y].a); });
      var shown = false;
      order.forEach(function (idx) {
        var it = items[idx], full = it.left === 0;
        if (full && !shown) { shown = true; list.appendChild(el("div", "label gone", T.gone)); }
        var r = el(full ? "div" : "button", "date" + (full ? " full" : "") + (sel === idx ? " sel" : ""));
        if (!full) { r.type = "button"; r.onclick = function () { choose(idx); }; }
        r.appendChild(el("div", "d", range(it)));
        r.appendChild(el("div", "s" + (it.left === 1 ? " hot" : ""), T.lab(it.left)));
        r.appendChild(el("div", "w", type(it)));
        list.appendChild(r);
      });
    }
    function renderCal() {
      var first = new Date(base.getFullYear(), base.getMonth() + view, 1), y = first.getFullYear(), m = first.getMonth();
      month.textContent = T.months[m] + " " + y;
      prev.disabled = view === 0; next.disabled = view === 1;
      var map = {};
      items.forEach(function (it, idx) { map[key(it.a)] = idx; map[key(it.b)] = idx; });
      grid2.textContent = "";
      for (var i = 0; i < first.getDay(); i++) grid2.appendChild(el("div"));
      var n = new Date(y, m + 1, 0).getDate();
      for (var d = 1; d <= n; d++) {
        var date = new Date(y, m, d), k = key(date), cell = el("div", "day"), idx = map[k];
        if (idx != null && items[idx].left > 0) {
          cell.className = "day open" + (sel === idx ? " sel" : "");
          cell.appendChild(document.createTextNode(d));
          cell.appendChild(el("span", "tag", T.tag(items[idx].left)));
          cell.onclick = (function (j) { return function () { choose(j); }; })(idx);
        } else if (date <= today) {
          cell.className = "day past"; cell.textContent = d;
        } else {
          cell.className = "day x";
          cell.appendChild(document.createTextNode(d));
          cell.appendChild(el("span", "tag", holiday(date) ? T.closed : T.sold));
        }
        grid2.appendChild(cell);
      }
    }
    function choose(idx) {
      sel = idx; var it = items[idx];
      pick.textContent = range(it) + " | " + type(it);
      note.textContent = T.after(T.lab(it.left));
      view = (it.a.getFullYear() * 12 + it.a.getMonth()) - (base.getFullYear() * 12 + base.getMonth()) > 0 ? 1 : 0;
      renderList(); renderCal();
    }
    function firstOpen() { for (var i = 0; i < items.length; i++) if (items[i].left > 0) return i; return -1; }

    prev.onclick = function () { view = 0; renderCal(); };
    next.onclick = function () { view = 1; renderCal(); };
    reserve.onclick = function () {
      if (sel < 0) { var f = firstOpen(); if (f < 0) return; choose(f); }
      step1.hidden = true; step2.hidden = false; err.textContent = "";
    };
    back.onclick = function () { step2.hidden = true; step1.hidden = false; };

    step2.onsubmit = function (e) {
      e.preventDefault();
      if (sel < 0) { back.onclick(); return; }
      if (!course) { err.textContent = T.errCourse; return; }
      err.textContent = ""; go.disabled = true; go.textContent = T.wait;
      window.location.href = PAY + (way === "full" && canFull ? cfg.full : cfg.pay)[course];
      setTimeout(function () { go.disabled = false; go.textContent = goText(); }, 4000);
    };

    function draw(feed) {
      items = plan(feed || {}, city, today);
      renderList(); renderCal();
    }
    var stamp = Math.floor(Date.now() / 300000);
    fetch(BASE + "seats.json?v=" + stamp).then(function (r) { return r.json(); }).then(draw, function () { draw({}); });
  }

  var tries = 0;
  function boot() {
    var hosts = document.querySelectorAll("#cadmen-class-dates,[data-cadmen-class-dates]");
    if (!hosts.length) { if (tries++ < 60) setTimeout(boot, 250); return; }
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].getAttribute("data-ready")) continue;
      hosts[i].setAttribute("data-ready", "1");
      try { start(hosts[i]); } catch (e) { hosts[i].removeAttribute("data-ready"); }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
