/* ==========================================================================
   كنترول مدرسة العونة — تطبيق العرض والتحليل
   يعمل مباشرة بدون خادم اعتمادًا على assets/js/data.js
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.SCHOOL_DATA;
  if (!DATA) {
    document.body.innerHTML =
      '<div style="padding:40px;text-align:center;font-family:Tahoma">ملف البيانات غير موجود. شغّل tools/build_data.py أولًا.</div>';
    return;
  }

  /* ------------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------------ */
  const ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
    cards: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M6 16c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4M15 9h4M15 13h4"/>',
    trophy: '<path d="M8 4h8v4a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 3M16 6h3a3 3 0 0 1-3 3M12 12v5M9 21h6M10 17h4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M17 11a3 3 0 1 0 0-6M21 20c0-2.2-1.5-4-4-4.6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    star: '<path d="m12 3 2.7 5.8 6.3.8-4.6 4.3 1.2 6.1L12 17l-5.6 3 1.2-6.1L3 9.6l6.3-.8z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    print: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 9v5M12 17h.01"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-6a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h6z"/>',
    heart:
      '<path d="M20.8 8.6a4.5 4.5 0 0 0-7.8-3L12 6.6l-1-1a4.5 4.5 0 0 0-7.8 3c0 1.4.6 2.7 1.6 3.6l7.2 7.2 7.2-7.2c1-.9 1.6-2.2 1.6-3.6z"/>',
    file:
      '<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>',
    school: '<path d="M3 10 12 4l9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-6h6v6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5M3 17l9 5 9-5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    arrow: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h4"/>',
    medal: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-2 7 5.5-3 5.5 3-2-7"/>',
    spark: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5 19 19M19 5l-2.5 2.5M7.5 16.5 5 19"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 8.9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.88V9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/>'
  };

  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  const LOGO_SVG =
    '<svg viewBox="0 0 64 64" fill="none">' +
    '<path d="M32 5 55 13v18c0 13.3-9.3 22.9-23 27-13.7-4.1-23-13.7-23-27V13L32 5Z" fill="rgba(15,107,82,.08)" stroke="currentColor" stroke-width="2"/>' +
    '<path d="M20 26h10a4 4 0 0 1 4 4v12a4 4 0 0 0-4-4H20V26Zm24 0H34a4 4 0 0 0-4 4v12a4 4 0 0 1 4-4h10V26Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="m32 12 2.2 4.4 4.8.7-3.5 3.4.8 4.8L32 23l-4.3 2.3.8-4.8-3.5-3.4 4.8-.7L32 12Z" fill="currentColor"/>' +
    "</svg>";

  const LOGO_SCHOOL = "assets/img/school-logo.jpg";
  const LOGO_ADMIN = "assets/img/admin-logo.png";
  const SCHOOL_SETTINGS_KEY = "control-school-settings-v1";
  const SCHOOL_DEFAULTS = Object.assign({}, DATA.school, {
    quality: DATA.school.quality || "د. مازن بدوي"
  });

  function loadSchoolSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SCHOOL_SETTINGS_KEY) || "null");
      if (!raw || typeof raw !== "object") return Object.assign({}, SCHOOL_DEFAULTS);
      return Object.assign({}, SCHOOL_DEFAULTS, raw);
    } catch (e) { return Object.assign({}, SCHOOL_DEFAULTS); }
  }

  function saveSchoolSettings(settings) {
    const clean = {};
    Object.keys(SCHOOL_DEFAULTS).forEach(function (k) {
      clean[k] = String(settings[k] == null ? "" : settings[k]).trim();
    });
    try { localStorage.setItem(SCHOOL_SETTINGS_KEY, JSON.stringify(clean)); } catch (e) {}
    return clean;
  }

  function schoolData() { return Object.assign({}, SCHOOL_DEFAULTS, state.school || {}); }
  function schoolShort() { const s = schoolData(); return s.shortName || s.name || SCHOOL_DEFAULTS.shortName; }
  function adminShort() { return schoolData().management || SCHOOL_DEFAULTS.management; }

  /* ------------------------------------------------------------------------
     Constants
     ------------------------------------------------------------------------ */
  const RATING_LABELS = {
    4: "يفوق التوقعات",
    3: "امتلك المعارف والمهارات",
    2: "يحتاج بعض الدعم",
    1: "أقل من المتوقع"
  };

  const BANDS = [
    { min: 90, max: null, label: "ممتاز", color: "#0f8a5f" },
    { min: 80, max: 90, label: "جيد جدًا", color: "#38a169" },
    { min: 70, max: 80, label: "جيد", color: "#2b6cb0" },
    { min: 60, max: 70, label: "مقبول", color: "#c69a3b" },
    { min: 50, max: 60, label: "ضعيف", color: "#d8892b" },
    { min: 0, max: 50, label: "يحتاج دعم", color: "#c94b4b" }
  ];

  const VIEW_TITLES = {
    home: "الرئيسية",
    students: "بيانات الطلاب",
    teachers: "بيانات العاملين",
    resultsHub: "نتائج السنوات السابقة",
    controlSystem: "نظام الكنترول",
    vision: "الرؤية والرسالة",
    childRights: "وثيقة حقوق الطفل",
    bylaws: "اللائحة الداخلية",
    dashboard: "لوحة المتابعة",
    results: "جدول النتائج",
    cards: "كروت الطلاب",
    top: "الأوائل",
    stats: "الإحصائيات",
    directory: "دليل الطلاب",
    tracking: "تتبع التطور",
    forms: "النماذج والسجلات",
    about: "عن البرنامج"
  };
  const STORAGE_KEY = "control-school-view-v1";

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const saved = (function () {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch (e) {
      return null;
    }
  })();

  const state = {
    year: null,
    grade: null,
    term: null,
    cls: "all",
    query: "",
    view: "home",
    trackingMode: "student",
    chartType: "bar",
    chartValueMode: "percent",
    trackStudentQuery: "",
    trackStudentId: "",
    trackSubject: "",
    showActivities: !!(saved && saved.showActivities),
    sort: (saved && saved.sort) || "rank",
    school: loadSchoolSettings(),
    teachers: [],
    students: [],
    studentGrades: [],
    dbReady: false,
    dbError: "",
    teachersQuery: "",
    studentsQuery: "",
    studentsGrade: "",
    teachersView: (saved && saved.teachersView === "cards") ? "cards" : "table",
    teachersType: (saved && saved.teachersType) || "الكل",
    teachersReorder: false,
    homeEdit: false,
    formDoc: null,
    studentsSort: (saved && saved.studentsSort && saved.studentsSort.key)
      ? { key: saved.studentsSort.key, dir: saved.studentsSort.dir === -1 ? -1 : 1 }
      : { key: "name", dir: 1 },
    editingTeacherId: null,
    editingStudentId: null,
    content: {},
    contentEditing: {},
  };
  const yearKeys = Object.keys(DATA.years).sort().reverse();
  state.year = saved && DATA.years[saved.year] ? saved.year : yearKeys[0];

  const els = {
    year: document.getElementById("yearSelect"),
    grade: document.getElementById("gradeSelect"),
    term: document.getElementById("termSelect"),
    cls: document.getElementById("classSelect"),
    search: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    viewRoot: document.getElementById("viewRoot"),
    topbarTitle: document.getElementById("topbarTitle"),
    topbarSubtitle: document.getElementById("topbarSubtitle"),
    topbarYear: document.getElementById("topbarYear"),
    sidebar: document.getElementById("sidebar"),
    overlay: document.getElementById("sidebarOverlay"),
    menuBtn: document.getElementById("menuBtn"),
    homeBtn: document.getElementById("homeBtn"),
    filtersBar: document.getElementById("filtersBar"),
    settingsBtn: document.getElementById("settingsBtn"),
    footerSchool: document.getElementById("footerSchool"),
    brandSub: document.getElementById("brandSub"),
    modal: document.getElementById("modal"),
    modalCard: document.getElementById("modalCard"),
    printArea: document.getElementById("printArea")
  };

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function normAr(value) {
    return String(value == null ? "" : value)
      .replace(/[أإآ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ـ\u064B-\u0652]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function round(value, digits) {
    const d = digits == null ? 2 : digits;
    const f = Math.pow(10, d);
    return Math.round((Number(value) + Number.EPSILON) * f) / f;
  }

  function fmt(value, digits) {
    if (value == null || isNaN(value)) return "—";
    return Number(value).toLocaleString("en-US", { maximumFractionDigits: digits == null ? 2 : digits });
  }

  function clamp(value, min, max) {
    return Math.max(min == null ? 0 : min, Math.min(max == null ? 100 : max, value));
  }

  function pctTone(pct) {
    if (pct == null) return "";
    if (pct >= 80) return "high";
    if (pct >= 65) return "mid";
    if (pct >= 50) return "low";
    return "bad";
  }

  function barTone(pct) {
    if (pct == null) return "";
    if (pct < 50) return "red";
    if (pct < 65) return "gold";
    return "";
  }

  function ringColor(pct) {
    if (pct == null) return "#9bb0a8";
    if (pct >= 80) return "#0f8a5f";
    if (pct >= 65) return "#2b6cb0";
    if (pct >= 50) return "#c69a3b";
    return "#c14444";
  }

  function levelLabel(pct) {
    if (pct == null) return "غير مرصود";
    if (pct >= 90) return "ممتاز";
    if (pct >= 80) return "جيد جدًا";
    if (pct >= 70) return "جيد";
    if (pct >= 60) return "مقبول";
    if (pct >= 50) return "ضعيف";
    return "يحتاج دعم";
  }

  function dateText() {
    try {
      return new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
    } catch (e) {
      return new Date().toLocaleDateString();
    }
  }

  function shortRating(label) {
    if (!label) return "";
    if (/يفوق/.test(label)) return "يفوق";
    if (/امتلك/.test(label)) return "امتلك";
    if (/دعم/.test(label)) return "دعم";
    if (/أقل/.test(label)) return "أقل";
    return label;
  }

  /* ------------------------------------------------------------------------
     Data access
     ------------------------------------------------------------------------ */
  function yearData() {
    return DATA.years[state.year] || null;
  }

  function isLowerGradeId(gid) {
    const n = Number(gid);
    if (Number.isFinite(n)) return n <= 3;
    const g = (DATA.years[state.year] && DATA.years[state.year].grades || {})[gid] || gradeData();
    const label = String((g && g.label) || gid || "");
    return /الأول|الثاني|الثالث|اول|ثاني|ثالث/.test(label) && !/الرابع|الخامس|السادس/.test(label);
  }
  function isRatingGrade(grade) {
    if (!grade) return false;
    const subs = grade.subjects || [];
    if (!subs.length) return false;
    const rating = subs.filter(function(s){ return s.type === 'rating'; }).length;
    const num = subs.filter(function(s){ return s.type === 'num' || s.type === 'pass'; }).length;
    return rating > 0 && rating >= num;
  }
  function isNumericGrade(grade){ return !isRatingGrade(grade); }
  function gradeKindLabel(gid){
    const g = (DATA.years[state.year] && DATA.years[state.year].grades || {})[gid] || gradeData();
    return isRatingGrade(g) ? 'وصفية/مستويات (صفوف دنيا)' : 'رقمية (صفوف عليا)';
  }

  function gradeData() {
    const y = yearData();
    return y && y.grades ? y.grades[state.grade] || null : null;
  }

  function termData() {
    const g = gradeData();
    if (!g) return null;
    return (g.terms || []).find(function (t) { return t.id === state.term; }) || null;
  }

    function sortedGradeKeys(yearKey) {
    const y = (yearKey && DATA.years[yearKey]) ? DATA.years[yearKey] : yearData();
    if (!y || !y.grades) return [];
    return Object.keys(y.grades).sort(function (a, b) {
      const na = Number(a), nb = Number(b);
      const aNum = !isNaN(na) && String(a) === a;
      const bNum = !isNaN(nb) && String(b) === b;
      if (aNum && bNum) return na - nb;
      if (aNum) return -1;
      if (bNum) return 1;
      return String(a).localeCompare(String(b), "ar");
    });
  }

function officialTops() {
    const y = yearData();
    if (!y || !y.tops) return [];
    return y.tops[state.grade] || [];
  }

  function markOf(student, termId, subject) {
    const marks = student.marks && student.marks[termId];
    return marks ? marks[subject.id] || null : null;
  }

  function subjectPercent(subject, mark) {
    if (!mark || mark.v == null) return null;
    if (subject.type === "rating") {
      const max = subject.max || 4;
      return max ? (mark.v / max) * 100 : null;
    }
    return mark.v;
  }

  function termHasData(grade, termId) {
    if (!grade) return false;
    const core = (grade.subjects || []).filter(function (s) { return s.core; });
    const subjects = core.length ? core : (grade.subjects || []);
    for (let i = 0; i < grade.students.length; i++) {
      const marks = grade.students[i].marks && grade.students[i].marks[termId];
      if (!marks) continue;
      for (let j = 0; j < subjects.length; j++) {
        const m = marks[subjects[j].id];
        if (!m) continue;
        if (m.v != null) return true;
        if (typeof m.r === 'number') return true;
        if (typeof m.e === 'string' && m.e.trim() && m.e !== '-' && m.e !== '?') return true;
      }
    }
    return false;
  }

  function defaultTermId(grade) {
    const terms = (grade && grade.terms) || [];
    const withData = terms.find(function (t) { return termHasData(grade, t.id); });
    if (withData) return withData.id;
    return terms.length ? terms[terms.length - 1].id : "final";
  }

  function aggregate(student, grade, termId) {
    const marks = (student.marks && student.marks[termId]) || {};
    const core = (grade.subjects || []).filter(function (s) { return s.core; });
    let total = 0;
    let max = 0;
    let count = 0;
    let sumPct = 0;
    core.forEach(function (sj) {
      const m = marks[sj.id];
      const p = subjectPercent(sj, m);
      if (p == null) return;
      total += Number(m.v);
      max += sj.type === "rating" ? (sj.max || 4) : (sj.max || 100);
      sumPct += p;
      count++;
    });
    return {
      total: count ? round(total, 2) : 0,
      max: count ? max : 0,
      pct: count ? round(sumPct / count, 2) : null,
      count: count
    };
  }

  function statusOf(termId, student, agg) {
    const raw = String((student.results && student.results[termId]) || "").replace(/[ـ\u064B-\u0652]/g, "").replace(/\s+/g, " ").trim();
    if (raw) {
      if (raw.includes("دور ثان")) return { key: "second", label: "دور ثان", raw: raw, official: true };
      if (raw.includes("راسب") || raw.includes("لم يجتز") || raw.includes("لم يجتاز")) {
        return { key: "fail", label: raw.includes("راسب") ? "راسب" : "لم يجتز", raw: raw, official: true };
      }
      if (raw.includes("ناجح")) return { key: "pass", label: "ناجح", raw: raw, official: true };
      if (raw.includes("منقول")) return { key: "pass", label: "منقول", raw: raw, official: true };
      if (raw.includes("اجتاز")) return { key: "pass", label: "اجتاز", raw: raw, official: true };
    }
    if (agg.pct == null) {
      return { key: "none", label: "غير مرصودة", raw: raw, official: false };
    }
    return { key: "level", label: levelLabel(agg.pct), raw: raw, official: false };
  }

  function computeMetrics(list, termId) {
    const grade = gradeData();
    if (!grade) return [];
    const rows = list.map(function (student) {
      const agg = aggregate(student, grade, termId);
      return { st: student, agg: agg, status: statusOf(termId, student, agg) };
    });
    const ranked = rows
      .filter(function (r) { return r.agg.pct != null; })
      .sort(function (a, b) {
        return (
          b.agg.pct - a.agg.pct ||
          (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat) ||
          String(a.st.name).localeCompare(String(b.st.name), "ar")
        );
      });
    let rank = 0;
    let last = null;
    ranked.forEach(function (r, i) {
      if (last == null || Math.abs(r.agg.pct - last) > 0.004) {
        rank = i + 1;
        last = r.agg.pct;
      }
      r.rank = rank;
    });
    rows.forEach(function (r) {
      if (r.rank == null) r.rank = null;
    });
    return rows;
  }

  function scopedStudents(ignoreQuery) {
    const grade = gradeData();
    if (!grade) return [];
    let list = grade.students.slice();
    if (state.cls !== "all") {
      list = list.filter(function (s) { return s.class === state.cls; });
    }
    const q = state.query.trim();
    if (!ignoreQuery && q) {
      const nq = normAr(q);
      list = list.filter(function (s) {
        return normAr(s.name).includes(nq) || String(s.seat == null ? "" : s.seat).includes(q);
      });
    }
    return list;
  }

  function metricsForScope() {
    return computeMetrics(scopedStudents(true), state.term);
  }

  function avgPct(metrics) {
    const values = metrics.map(function (m) { return m.agg.pct; }).filter(function (v) { return v != null; });
    if (!values.length) return null;
    return round(values.reduce(function (a, b) { return a + b; }, 0) / values.length, 2);
  }

  function passStats(metrics) {
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    const passing = withMarks.filter(function (m) {
      return m.status.key === "pass" || (m.status.key === "level" && m.agg.pct >= 50);
    });
    return {
      withMarks: withMarks.length,
      passing: passing.length,
      rate: withMarks.length ? round((passing.length / withMarks.length) * 100, 2) : null
    };
  }

  function distributionOf(metrics) {
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    return BANDS.map(function (band) {
      const count = withMarks.filter(function (m) {
        return m.agg.pct >= band.min && (band.max == null || m.agg.pct < band.max);
      }).length;
      return {
        label: band.label,
        color: band.color,
        count: count,
        pct: withMarks.length ? round((count / withMarks.length) * 100, 1) : 0
      };
    });
  }

  function subjectStats(metrics, termId) {
    const grade = gradeData();
    if (!grade) return [];
    return (grade.subjects || [])
      .filter(function (sj) { return sj.type !== "pass"; })
      .map(function (sj) {
        const values = metrics
          .map(function (m) { return subjectPercent(sj, markOf(m.st, termId, sj)); })
          .filter(function (v) { return v != null; });
        return {
          sj: sj,
          avg: values.length ? round(values.reduce(function (a, b) { return a + b; }, 0) / values.length, 2) : null,
          count: values.length,
          pass: values.filter(function (v) { return v >= 50; }).length,
          min: values.length ? round(Math.min.apply(null, values), 2) : null,
          max: values.length ? round(Math.max.apply(null, values), 2) : null
        };
      })
      .filter(function (x) { return x.avg != null; });
  }

  function sortedRowsForList(metrics) {
    const q = state.query.trim();
    const nq = normAr(q);
    let rows = metrics.filter(function (m) {
      if (!q) return true;
      return normAr(m.st.name).includes(nq) || String(m.st.seat == null ? "" : m.st.seat).includes(q);
    });
    rows = rows.slice();
    if (state.sort === "name") {
      rows.sort(function (a, b) { return String(a.st.name).localeCompare(String(b.st.name), "ar"); });
    } else if (state.sort === "seat") {
      rows.sort(function (a, b) { return (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat); });
    } else if (state.sort === "pct") {
      rows.sort(function (a, b) { return (b.agg.pct == null ? -1 : b.agg.pct) - (a.agg.pct == null ? -1 : a.agg.pct); });
    } else {
      rows.sort(function (a, b) {
        return (a.rank == null ? 9999 : a.rank) - (b.rank == null ? 9999 : b.rank) ||
          (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat);
      });
    }
    return rows;
  }

  function visibleResultRows() {
    const base = metricsForScope();
    const rows = sortedRowsForList(base);
    const grade = gradeData();
    const allSubjects = ((grade && grade.subjects) || []).filter(function (sj) {
      return sj.core || state.showActivities;
    });
    return { base: base, rows: rows, allSubjects: allSubjects };
  }

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          year: state.year,
          grade: state.grade,
          term: state.term,
          cls: state.cls,
          view: state.view,
          showActivities: state.showActivities,
          sort: state.sort,
          teachersView: state.teachersView,
          teachersType: state.teachersType,
          studentsSort: state.studentsSort
        })
      );
    } catch (e) {
      /* ignore storage errors */
    }
  }


  /* ------------------------------------------------------------------------
     Small view components
     ------------------------------------------------------------------------ */
  function initials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "؟";
    return (parts[0][0] || "") + (parts[1] ? parts[1][0] : "");
  }

  function avatar(student, extra) {
    return '<span class="avatar ' + (extra || "") + '">' + esc(initials(student.name)) + "</span>";
  }

  function miniStudent(student) {
    return (
      '<div class="mini-student">' +
      avatar(student, "sm") +
      '<div class="student-mini-name"><b>' + esc(student.name) + "</b>" +
      "<small>جلوس " + esc(student.seat == null ? "—" : student.seat) + "</small></div>" +
      "</div>"
    );
  }

  function statusBadge(status) {
    return '<span class="badge ' + status.key + '">' + esc(status.label) + "</span>";
  }

  function rankPill(rank) {
    if (rank == null) return '<span class="muted">—</span>';
    const cls = rank === 1 ? " gold" : rank === 2 ? " silver" : rank === 3 ? " bronze" : "";
    return '<span class="rank-pill' + cls + '">' + rank + "</span>";
  }

  function pctCell(pct) {
    if (pct == null) return '<span class="muted">—</span>';
    return (
      '<div class="pct-cell"><b>' + fmt(pct, 1) + '%</b>' +
      '<div class="mini-track"><i class="' + pctTone(pct) + '" style="width:' + clamp(pct) + '%"></i></div></div>'
    );
  }

  function kpiCard(iconName, label, value, sub, tone, small) {
    return (
      '<article class="kpi">' +
      '<span class="kpi-ico ' + (tone || "") + '">' + icon(iconName) + "</span>" +
      '<div class="kpi-body"><small>' + esc(label) + "</small>" +
      '<b class="' + (small ? "small" : "") + '">' + value + "</b>" +
      "<em>" + esc(sub || "") + "</em></div></article>"
    );
  }

  function panelHead(title, sub, extra) {
    return (
      '<div class="panel-head"><div><h3>' + esc(title) + "</h3>" +
      (sub ? "<p>" + esc(sub) + "</p>" : "") +
      "</div>" + (extra || "") + "</div>"
    );
  }

  function emptyState(title, text, iconName) {
    return (
      '<div class="empty"><div class="empty-ico">' + icon(iconName || "info") + "</div>" +
      "<b>" + esc(title) + "</b><p>" + esc(text) + "</p></div>"
    );
  }

  function miniEmpty(text) {
    return '<div class="empty" style="padding:26px 16px;border:0;background:transparent;box-shadow:none"><p>' + esc(text) + "</p></div>";
  }

  function noticeBox(text, tone, iconName) {
    const cls = tone === "info" ? " info" : tone === "danger" ? " danger" : "";
    return (
      '<div class="notice' + cls + '"><span>' + icon(iconName || (tone === "danger" ? "alert" : "info")) + "</span>" +
      "<div>" + text + "</div></div>"
    );
  }

  function dataNotice() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return "";
    let html = "";
    if (!termHasData(grade, state.term) && grade.students.length) {
      html += noticeBox(
        "لا توجد درجات رقمية مرصودة في <b>" + esc(term.label) + "</b> لهذا الصف. " +
          "يمكنك تغيير الفصل الدراسي أو الاطلاع على بيانات الطلاب وأرقام الجلوس فقط.",
        "danger",
        "alert"
      );
    }
    if (yearData().note && state.year !== "2026") {
      html += noticeBox(esc(yearData().note), "info", "info");
    }
    if (grade.note) {
      html += noticeBox(esc(grade.note), "info", "info");
    }
    return html;
  }

  function subjectBars(stats) {
    if (!stats.length) return miniEmpty("لا توجد درجات مرصودة لعرضها");
    return (
      '<div class="bar-list">' +
      stats
        .map(function (s) {
          const p = s.avg == null ? 0 : s.avg;
          return (
            '<div class="bar-row">' +
            '<div class="bar-label">' + esc(s.sj.name) +
            (s.sj.core ? "" : "<small>مادة مساعدة</small>") +
            "</div>" +
            '<div class="bar-track"><div class="bar-fill ' + barTone(p) + '" style="width:' + clamp(p) + '%"></div></div>' +
            '<div class="bar-value">' + fmt(p, 1) + '%<small>' + s.count + " طالب</small></div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function distributionHTML(dist) {
    const total = dist.reduce(function (a, b) { return a + b.count; }, 0);
    if (!total) return miniEmpty("لا توجد درجات مرصودة لعرض التوزيع");
    return (
      '<div class="dist-list">' +
      dist
        .map(function (d) {
          return (
            '<div class="dist-row"><span class="dist-label"><i style="background:' + d.color + '"></i>' + esc(d.label) + "</span>" +
            '<div class="bar-track"><div class="bar-fill" style="width:' + clamp(d.pct) + "%;background:" + d.color + '"></div></div>' +
            '<span class="dist-count"><b>' + d.count + "</b> · " + fmt(d.pct, 1) + "%</span></div>"
          );
        })
        .join("") +
      '<div class="legend"><span><i style="background:#0f8a5f"></i> ممتاز</span><span><i style="background:#38a169"></i> جيد جدًا</span>' +
      '<span><i style="background:#2b6cb0"></i> جيد</span><span><i style="background:#c69a3b"></i> مقبول</span>' +
      '<span><i style="background:#d8892b"></i> ضعيف</span><span><i style="background:#c94b4b"></i> يحتاج دعم</span></div>' +
      "</div>"
    );
  }

  function termRows() {
    const grade = gradeData();
    if (!grade) return "";
    const list = scopedStudents(true);
    const chartType = state.chartType || 'bar';
    const valueMode = state.chartValueMode || 'percent';
    const isRating = isRatingGrade(grade);
    return (
      '<div class="term-list">' +
      (grade.terms || [])
        .map(function (t) {
          const metrics = computeMetrics(list, t.id);
          const avg = avgPct(metrics);
          const active = t.id === state.term;
          return (
            '<button class="term-row" data-action="set-term" data-term="' + esc(t.id) + '" style="text-align:right;width:100%;cursor:pointer">' +
            "<b>" + esc(t.label) + "</b>" +
            '<span class="spacer"></span>' +
            (active ? '<span class="pill">الحالي</span>' : "") +
            '<span class="term-avg ' + (avg == null ? "muted" : "") + '">' +
            (avg == null ? "غير مرصود" : fmt(avg, 1) + "%") +
            "</span></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function topList(metrics, limit) {
    const ranked = metrics
      .filter(function (m) { return m.rank != null; })
      .sort(function (a, b) { return a.rank - b.rank || (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat); });
    if (!ranked.length) return miniEmpty("لا توجد درجات مرصودة لترتيب الطلاب");
    return (
      '<div class="rank-list">' +
      ranked
        .slice(0, limit || 5)
        .map(function (m) {
          const cls = m.rank === 1 ? " gold" : m.rank === 2 ? " silver" : m.rank === 3 ? " bronze" : "";
          return (
            '<div class="rank-item" data-student="' + esc(m.st.id) + '">' +
            '<span class="rank-num ' + cls + '">' + m.rank + "</span>" +
            '<div class="r-name"><b>' + esc(m.st.name) + "</b><small>" + esc(m.st.class || "—") + " · جلوس " + esc(m.st.seat == null ? "—" : m.st.seat) + "</small></div>" +
            '<div class="r-score">' + fmt(m.agg.pct, 1) + '%<small>' + fmt(m.agg.total) + " من " + fmt(m.agg.max) + "</small></div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function officialTopsPanel(compact) {
    const tops = officialTops();
    if (!tops.length) return "";
    const rows = compact ? tops.slice(0, 6) : tops;
    const grade = gradeData();
    return (
      '<div class="panel" style="margin-bottom:16px">' +
      panelHead(
        "كشف الأوائل الرسمي",
        "كشف أوائل " + (grade ? grade.label : "") + " — العام الدراسي " + yearData().label,
        '<span class="pill gold">' + tops.length + " طالب</span>"
      ) +
      '<div class="table-wrap" style="max-height:none">' +
      '<table class="data"><thead><tr><th>الترتيب</th><th class="name-th">اسم الطالب</th><th>الفصل</th><th>المجموع</th><th>من</th></tr></thead><tbody>' +
      rows
        .map(function (t) {
          return (
            "<tr><td>" + rankPill(t.rank) + "</td>" +
            '<td class="name-td">' + esc(t.name) + "</td>" +
            "<td>" + esc(t.class || "—") + "</td>" +
            '<td class="total-cell"><b>' + fmt(t.total, 1) + "</b></td>" +
            '<td class="muted">' + fmt(t.max || 700) + "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>" +
      (compact && tops.length > rows.length
        ? '<div style="text-align:center;margin-top:10px"><button class="btn sm ghost" data-action="goto" data-view="top">عرض الكشف كاملًا ' + icon("arrow") + "</button></div>"
        : "") +
      "</div>"
    );
  }

  function cardHTML(m, opts) {
    opts = opts || {};
    const isLower = !!opts.isLower;
    const isRatingCard = !!opts.isRating;
    const pct = m.agg.pct;
    const grade = gradeData();
    const core = (grade.subjects || []).filter(function (s) { return s.core; });
    const top3 = core
      .map(function (sj) {
        return { sj: sj, p: subjectPercent(sj, markOf(m.st, state.term, sj)) };
      })
      .filter(function (x) { return x.p != null; })
      .sort(function (a, b) { return b.p - a.p; })
      .slice(0, 3);
    return (
      '<article class="student-card" data-student="' + esc(m.st.id) + '">' +
      '<div class="card-top">' +
      avatar(m.st) +
      '<div class="card-id"><b>' + esc(m.st.name) + "</b>" +
      "<small>" + esc(m.st.class || "—") + " · جلوس " + esc(m.st.seat == null ? "—" : m.st.seat) + "</small></div>" +
      statusBadge(m.status) +
      "</div>" +
      '<div class="card-main">' +
      '<div class="card-stats">' +
      "<span>المجموع <b>" + (pct == null ? "—" : fmt(m.agg.total) + " / " + fmt(m.agg.max)) + "</b></span>" +
      "<span>الترتيب <b>" + (m.rank == null ? "—" : "#" + m.rank) + "</b></span>" +
      "<span>المستوى <b>" + esc(levelLabel(pct)) + "</b></span>" +
      "</div>" +
      '<div class="ring" style="--pct:' + (pct == null ? 0 : clamp(pct)) + ";--ring:" + ringColor(pct) + '">' +
      "<span>" + (pct == null ? "—" : fmt(pct, 1) + "%") + "<small>المتوسط</small></span></div>" +
      "</div>" +
      '<div class="card-subjects">' +
      (top3.length
        ? top3
            .map(function (x) {
              return '<span class="subject-chip">' + esc(x.sj.name) + " <b>" + fmt(x.p, 0) + "%</b></span>";
            })
            .join("")
        : '<span class="subject-chip">لا توجد درجات</span>') +
      "</div>" +
      '<div class="card-footer"><span>' + esc(termData() ? termData().label : "") + "</span><span>عرض الملف " + icon("arrow") + "</span></div>" +
      "</article>"
    );
  }

  /* ------------------------------------------------------------------------
     Dashboard
     ------------------------------------------------------------------------ */

  function renderDashboard() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض النتائج.", "info");

    const metrics = metricsForScope();
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    const pass = passStats(metrics);
    const avg = avgPct(metrics);
    const top = withMarks.slice().sort(function (a, b) { return a.rank - b.rank; })[0] || null;
    const stats = subjectStats(metrics, state.term);
    const dist = distributionOf(metrics);
    const coreCount = (grade.subjects || []).filter(function (s) { return s.core; }).length;
    const classesCount = (grade.classes || []).length;
    const classesText = classesCount ? classesCount + " فصل دراسي" : "لا توجد فصول مسجلة";

    const hero =
      '<section class="hero"><div class="hero-top">' +
      '<div style="flex:1;min-width:260px">' +
      '<span class="hero-eyebrow">' + icon("calendar") + " العام الدراسي " + esc(yearData().label) + "</span>" +
      "<h2>" + esc(grade.label) + " <span>— " + esc(term.label) + "</span></h2>" +
      '<p class="hero-sub">' + esc(schoolData().name) + " · " + esc(schoolData().management) + "</p>" +
      '<div class="hero-chips">' +
      '<span class="hero-chip">' + icon("users") + " الطلاب <b>" + grade.students.length + "</b></span>" +
      '<span class="hero-chip">' + icon("layers") + " الفصول <b>" + classesCount + "</b></span>" +
      '<span class="hero-chip">' + icon("book") + " المواد الأساسية <b>" + coreCount + "</b></span>" +
      (top
        ? '<span class="hero-chip">' + icon("trophy") + " الأول <b>" + esc(top.st.name.split(" ").slice(0, 3).join(" ")) + "</b></span>"
        : "") +
      "</div></div>" +
      '<div class="hero-actions"><button class="btn gold" data-action="goto" data-view="results">' + icon("table") + " جدول النتائج</button>" +
      '<button class="btn" data-action="print-report">' + icon("print") + " طباعة التقرير</button></div>" +
      "</div></section>";


    const isRating = isRatingGrade(grade);
    const isLower = isLowerGradeId(state.grade);
    const chartType = state.chartType || 'bar';
    const valueMode = state.chartValueMode || 'percent';
    const chartSwitch = '<div class="segmented" style="margin:0 0 10px 0">' +
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة رأسية</button>' +
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>' +
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>' +
      ((!isRating)?('<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'):'') +
    '</div>';
    const subjectSeries = stats.map(function(s){ const v = (valueMode==='score' && !isRating) ? (s.avg/100) * (s.sj.max || 100) : s.avg; return {label:s.sj.name, value:v==null?null:Number(v)}; });
    const distSeries = dist.map(function(d){ return {label:d.label, value:(valueMode==='score'&&!isRating)?d.count:d.pct}; });
    const subjectChart = stats.length ? chartSVG(subjectSeries, {type:chartType, max:(valueMode==='score'&&!isRating?undefined:100), suffix:(valueMode==='score'&&!isRating?'':'%')}) : miniEmpty("لا توجد درجات");
    const distChart = chartSVG(distSeries, {type:chartType, max:(valueMode==='score'&&!isRating?undefined:100), suffix:(valueMode==='score'&&!isRating?' طالب':'%')});
    const kindNote = (isLower || isRating)
      ? noticeBox('الصفوف الدنيا (من أولى إلى ثالثة): عرض وصفي/مستويات. الرسوم أعمدة رأسية مع تبديل النسبة/الدرجة.', 'info', 'info')
      : noticeBox('الصفوف العليا (من رابعة فأكبر): عرض رقمي تفصيلي. الرسوم أعمدة رأسية مع تبديل النسبة/الدرجة. تم تطبيق نفس نظام حساب نتيجة 2026 على بيانات 2025 (المحصلة النهائية = متوسط الترمين).', 'info', 'info');
    const kpis =
      '<div class="kpi-grid">' +
      kpiCard("users", "عدد الطلاب", grade.students.length, classesText, "") +
      kpiCard("chart", "متوسط الأداء العام", avg == null ? "—" : fmt(avg, 1) + "%", pass.withMarks + " طالب مرصود", "blue") +
      kpiCard("check", "نسبة النجاح", pass.rate == null ? "—" : fmt(pass.rate, 1) + "%", pass.passing + " من " + pass.withMarks, "gold") +
      kpiCard(
        "trophy",
        "أعلى متوسط",
        top ? fmt(top.agg.pct, 1) + "%" : "—",
        top ? top.st.name : "لا توجد درجات مرصودة",
        "red",
        !!top
      ) +
      "</div>";

    let topPanel;
    if (withMarks.length) {
      topPanel =
        '<div class="panel">' +
        panelHead("أوائل الصف", "الترتيب حسب المتوسط العام في " + term.label, '<button class="btn sm ghost" data-action="goto" data-view="top">عرض الكل ' + icon("arrow") + "</button>") +
        topList(metrics, 5) +
        "</div>";
    } else if (officialTops().length) {
      topPanel =
        '<div class="panel">' +
        panelHead("أوائل الصف", "الكشف الرسمي المتاح لهذا الصف", '<span class="pill gold">' + officialTops().length + " طالب</span>") +
        topList([], 5) +
        '<div style="text-align:center;margin-top:6px"><button class="btn sm ghost" data-action="goto" data-view="top">عرض كشف الأوائل ' + icon("arrow") + "</button></div>" +
        "</div>";
    } else {
      topPanel =
        '<div class="panel">' + panelHead("أوائل الصف", "الترتيب حسب المتوسط العام", "") + miniEmpty("لا توجد درجات مرصودة لهذا الفصل الدراسي") + "</div>";
    }

    return (
      hero +
      kpis +
      dataNotice() +
      '<div class="grid-2">' +
      '<div class="panel">' +
      panelHead("متوسط الأداء في المواد", "متوسط النسبة المئوية لكل مادة في " + term.label, '<span class="pill">' + stats.length + " مادة</span>") +
      chartSwitch + subjectChart +
      "</div>" +
      '<div class="panel">' +
      panelHead("توزيع المستويات", "حسب المتوسط العام للطالب", '<span class="pill gold">' + pass.withMarks + " طالب</span>") +
      chartSwitch + distChart +
      "</div>" +
      "</div>" +
      '<div class="grid-2">' +
      topPanel +
      '<div class="panel">' +
      panelHead("ملخص سريع", "الفصول الدراسية والاختصارات", "") +
      termRows() +
      '<div class="quick-actions" style="margin-top:12px">' +
      '<button class="quick-action" data-action="goto" data-view="results"><span class="q-ico">' + icon("table") + "</span><span><b>جدول النتائج</b><small>كل الدرجات والترتيب</small></span></button>" +
      '<button class="quick-action" data-action="goto" data-view="cards"><span class="q-ico">' + icon("cards") + "</span><span><b>كروت الطلاب</b><small>ملخص بصري لكل طالب</small></span></button>" +
      '<button class="quick-action" data-action="goto" data-view="stats"><span class="q-ico">' + icon("chart") + "</span><span><b>الإحصائيات</b><small>تحليل المواد والمستويات</small></span></button>" +
      '<button class="quick-action" data-action="goto" data-view="directory"><span class="q-ico">' + icon("users") + "</span><span><b>دليل الطلاب</b><small>بيانات القيد والجلوس</small></span></button>" +
      "</div></div></div>" +
      (!grade.students.length && officialTops().length ? officialTopsPanel(true) : "")
    );
  }

  /* ------------------------------------------------------------------------
     Results table
     ------------------------------------------------------------------------ */
  function renderResults() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض النتائج.", "info");
    const isLower = isLowerGradeId(state.grade);
    const isRating = isRatingGrade(grade);
    const _kindNote = (isLower || isRating)
      ? noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062f\u0646\u064a\u0627 (\u0623\u0648\u0644\u0649\u2013\u062b\u0627\u0644\u062b\u0629): \u0639\u0631\u0636 \u0645\u0628\u0633\u0637 \u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0645\u0631\u062d\u0644\u0629 (\u0645\u0633\u062a\u0648\u064a\u0627\u062a/\u062a\u0642\u062f\u064a\u0631/\u0644\u0648\u0646) \u0645\u0639 \u0646\u0633\u0628\u0629 \u0645\u0643\u0627\u0641\u0626\u0629.', 'info', 'info')
      : noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0639\u0644\u064a\u0627 (\u0645\u0646 \u0631\u0627\u0628\u0639\u0629 \u0641\u0623\u0643\u0628\u0631): \u0639\u0631\u0636 \u0631\u0642\u0645\u064a \u062a\u0641\u0635\u064a\u0644\u064a (\u062f\u0631\u062c\u0627\u062a\u060c \u0645\u062c\u0645\u0648\u0639\u060c \u0646\u0633\u0628\u0629\u060c \u062a\u0642\u062f\u064a\u0631). \u062a\u0645 \u062a\u0637\u0628\u064a\u0642 \u0646\u0641\u0633 \u0646\u0638\u0627\u0645 \u062d\u0633\u0627\u0628 \u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u0627\u0644\u0645\u0639\u062a\u0645\u062f \u0641\u064a 2026 \u0639\u0644\u0649 \u0628\u064a\u0627\u0646\u0627\u062a 2025 (\u0627\u0644\u0645\u062d\u0635\u0644\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064a\u0629 = \u0645\u062a\u0648\u0633\u0637 \u0627\u0644\u062a\u0631\u0645\u064a\u0646).', 'info', 'info');

    const pack = visibleResultRows();
    const rows = pack.rows;
    const allSubjects = pack.allSubjects;
    const hasMarks = rows.some(function (m) { return m.agg.pct != null; });
    const overallAvg = avgPct(rows);

    const headNames = {
      rank: "الترتيب",
      name: "الاسم",
      seat: "رقم الجلوس",
      pct: "النسبة"
    };

    const toolbar =
      '<div class="toolbar">' +
      "<label>ترتيب حسب <select data-action=\"sort\">" +
      ["rank", "pct", "name", "seat"]
        .map(function (k) {
          return '<option value="' + k + '"' + (state.sort === k ? " selected" : "") + ">" + headNames[k] + "</option>";
        })
        .join("") +
      "</select></label>" +
      '<label class="check"><input type="checkbox" data-action="toggle-activities"' + (state.showActivities ? " checked" : "") + "> إظهار المواد غير المضافة والأنشطة</label>" +
      '<span class="spacer"></span>' +
      '<button class="btn sm" data-action="export">' + icon("download") + " تصدير CSV</button>" +
      '<button class="btn sm primary" data-action="print-sheet">' + icon("print") + " طباعة الكشف</button>" +
      "</div>";

    if (!grade.students.length) {
      return (
        '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
        dataNotice() +
      _kindNote +
        emptyState("لا يوجد طلاب مسجلون", "هذا الصف لا يحتوي على كشف طلاب في الملف المصدر. يمكنك الاطلاع على كشف الأوائل الرسمي من صفحة الأوائل.", "users") +
        (officialTops().length ? officialTopsPanel(false) : "")
      );
    }

    const tableHead =
      "<thead><tr><th>م</th><th class=\"name-th\">اسم الطالب</th><th>الفصل</th><th>الجلوس</th>" +
      allSubjects
        .map(function (sj) {
          const maxLabel = sj.type === "rating" ? "من 4" : sj.type === "pass" ? "نشاط" : "من " + (sj.max || 100);
          return (
            '<th class="subject-th">' + esc(sj.name) +
            (sj.core ? "" : " <small>غير مضافة</small>") +
            "<small>" + maxLabel + "</small></th>"
          );
        })
        .join("") +
      "<th>المجموع</th><th>النسبة</th><th>الترتيب</th><th>النتيجة</th></tr></thead>";

    const tableBody =
      "<tbody>" +
      rows
        .map(function (m, index) {
          return (
            '<tr class="clickable" data-student="' + esc(m.st.id) + '">' +
            '<td class="muted">' + (index + 1) + "</td>" +
            '<td class="name-td">' + miniStudent(m.st) + "</td>" +
            "<td>" + esc(m.st.class || "—") + "</td>" +
            '<td class="muted">' + esc(m.st.seat == null ? "—" : m.st.seat) + "</td>" +
            allSubjects
              .map(function (sj) {
                return "<td>" + markCell(sj, markOf(m.st, state.term, sj)) + "</td>";
              })
              .join("") +
            '<td class="total-cell"><b>' + (m.agg.pct == null ? "—" : fmt(m.agg.total)) + "</b><small>" +
            (m.agg.pct == null ? "" : "من " + fmt(m.agg.max)) + "</small></td>" +
            "<td>" + pctCell(m.agg.pct) + "</td>" +
            "<td>" + rankPill(m.rank) + "</td>" +
            "<td>" + statusBadge(m.status) + "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    let tableFoot = "";
    if (hasMarks) {
      const footerCells = allSubjects
        .map(function (sj) {
          const values = rows
            .map(function (m) { return subjectPercent(sj, markOf(m.st, state.term, sj)); })
            .filter(function (v) { return v != null; });
          const avg = values.length ? values.reduce(function (a, b) { return a + b; }, 0) / values.length : null;
          return "<td>" + (avg == null ? '<span class="muted">—</span>' : '<span class="mark ' + pctTone(avg) + '">' + fmt(avg, 1) + "%</span>") + "</td>";
        })
        .join("");
      tableFoot =
        "<tfoot><tr><td colspan=\"4\">متوسط الصف</td>" +
        footerCells +
        '<td colspan="4">متوسط الأداء العام: ' + (overallAvg == null ? "—" : fmt(overallAvg, 1) + "%") + "</td></tr></tfoot>";
    }

    return (
      '<div class="view-head"><div><h2>جدول النتائج — ' + esc(grade.label) + "</h2>" +
      "<p>" + esc(term.label) + " · " + esc(yearData().label) + " · " + rows.length + " طالب" +
      (state.cls !== "all" ? " · فصل " + esc(state.cls) : "") + (state.query ? " · نتائج البحث" : "") + "</p></div>" +
      '<div class="view-actions"><span class="pill ' + (hasMarks ? "" : "red") + '">' + (hasMarks ? "البيانات متاحة" : "لا توجد درجات") + "</span></div></div>" +
      toolbar +
      dataNotice() +
      (rows.length
        ? '<div class="table-wrap"><table class="data">' + tableHead + tableBody + tableFoot + "</table></div>"
        : emptyState("لا توجد نتائج مطابقة", "جرّب تغيير كلمة البحث أو اختيار فصل آخر.", "search")) +
      (officialTops().length && grade.students.length === 0 ? officialTopsPanel(false) : "")
    );
  }

  /* ------------------------------------------------------------------------
     Cards
     ------------------------------------------------------------------------ */
  function renderCards() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض الكروت.", "info");
    const isLower = isLowerGradeId(state.grade);
    const isRating = isRatingGrade(grade);
    const _kindNote = (isLower || isRating)
      ? noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062f\u0646\u064a\u0627 (\u0623\u0648\u0644\u0649\u2013\u062b\u0627\u0644\u062b\u0629): \u0643\u0631\u0648\u062a \u0645\u0628\u0633\u0637\u0629 \u062a\u0631\u0643\u0632 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u062a\u0648\u0649/\u0627\u0644\u0644\u0648\u0646/\u0627\u0644\u062a\u0642\u062f\u064a\u0631.', 'info', 'info')
      : noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0639\u0644\u064a\u0627 (\u0645\u0646 \u0631\u0627\u0628\u0639\u0629 \u0641\u0623\u0643\u0628\u0631): \u0643\u0631\u0648\u062a \u0631\u0642\u0645\u064a\u0629 \u062a\u0639\u0631\u0636 \u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0648\u0627\u0644\u0646\u0633\u0628\u0629 \u0648\u0627\u0644\u062a\u0642\u062f\u064a\u0631.', 'info', 'info');
    const metrics = sortedRowsForList(metricsForScope());
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });

    return (
      '<div class="view-head"><div><h2>كروت الطلاب — ' + esc(grade.label) + "</h2>" +
      "<p>" + esc(term.label) + " · " + metrics.length + " طالب · " + withMarks.length + " طالب مرصود</p></div>" +
      '<div class="view-actions"><button class="btn" data-action="goto" data-view="results">' + icon("table") + " عرض الجدول</button>" +
      '<button class="btn primary" data-action="print-report">' + icon("print") + " طباعة تقرير الكروت</button></div></div>" +
      dataNotice() +
      _kindNote +
      (metrics.length
        ? '<div class="cards-grid">' + metrics.map(function(m){ return cardHTML(m, {isLower:isLower,isRating:isRating}); }).join("") + "</div>"
        : emptyState("لا يوجد طلاب", "لا توجد كروت لعرضها لهذا الصف.", "users"))
    );
  }

  /* ------------------------------------------------------------------------
     Top students
     ------------------------------------------------------------------------ */
  function renderTop() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض الأوائل.", "trophy");
    const isLower = isLowerGradeId(state.grade);
    const isRating = isRatingGrade(grade);
    const _kindNote = (isLower || isRating)
      ? noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062f\u0646\u064a\u0627 (\u0623\u0648\u0644\u0649\u2013\u062b\u0627\u0644\u062b\u0629): \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0623\u0648\u0627\u0626\u0644 \u0628\u062d\u0633\u0628 \u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0643\u0627\u0641\u0626\u0629/\u0627\u0644\u0645\u0633\u062a\u0648\u0649.', 'info', 'info')
      : noticeBox('\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0639\u0644\u064a\u0627 (\u0645\u0646 \u0631\u0627\u0628\u0639\u0629 \u0641\u0623\u0643\u0628\u0631): \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0623\u0648\u0627\u0626\u0644 \u0628\u062d\u0633\u0628 \u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0648\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0631\u0642\u0645\u064a\u0629.', 'info', 'info');
    const metrics = metricsForScope();
    const ranked = metrics
      .filter(function (m) { return m.rank != null; })
      .sort(function (a, b) { return a.rank - b.rank || (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat); });

    let podium = "";
    if (ranked.length) {
      const top3 = ranked.slice(0, 3);
      const first = top3[0];
      const second = top3[1];
      const third = top3[2];
      const order = [second, first, third].filter(Boolean);
      podium =
        '<div class="podium">' +
        order
          .map(function (m) {
            const place = m.rank === 1 ? "first" : m.rank === 2 ? "second" : "third";
            const medal = m.rank === 1 ? 1 : m.rank === 2 ? 2 : 3;
            return (
              '<article class="podium-card ' + place + '" data-student="' + esc(m.st.id) + '">' +
              '<span class="podium-medal">' + medal + "</span>" +
              avatar(m.st, "lg" + (place === "first" ? " gold" : "")) +
              '<div class="p-name">' + esc(m.st.name) + "</div>" +
              '<div class="p-sub">' + esc(m.st.class || "—") + " · جلوس " + esc(m.st.seat == null ? "—" : m.st.seat) + "</div>" +
              '<div class="p-score">' + fmt(m.agg.pct, 1) + "%<small> " + fmt(m.agg.total) + " من " + fmt(m.agg.max) + "</small></div>" +
              "</article>"
            );
          })
          .join("") +
        "</div>";
    }

    const ranking =
      ranked.length
        ? '<div class="panel">' +
          panelHead("ترتيب الطلاب", "الترتيب حسب المتوسط العام — " + term.label, '<span class="pill">' + ranked.length + " طالب</span>") +
          '<div class="table-wrap" style="max-height:none"><table class="data"><thead><tr><th>الترتيب</th><th class="name-th">اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>المجموع</th><th>النسبة</th><th>النتيجة</th></tr></thead><tbody>' +
          ranked
            .slice(0, 60)
            .map(function (m) {
              return (
                '<tr class="clickable" data-student="' + esc(m.st.id) + '">' +
                "<td>" + rankPill(m.rank) + "</td>" +
                '<td class="name-td">' + miniStudent(m.st) + "</td>" +
                "<td>" + esc(m.st.class || "—") + "</td>" +
                '<td class="muted">' + esc(m.st.seat == null ? "—" : m.st.seat) + "</td>" +
                '<td class="total-cell"><b>' + fmt(m.agg.total) + "</b><small>من " + fmt(m.agg.max) + "</small></td>" +
                "<td>" + pctCell(m.agg.pct) + "</td>" +
                "<td>" + statusBadge(m.status) + "</td></tr>"
              );
            })
            .join("") +
          "</tbody></table></div></div>"
        : "";

    const official = officialTopsPanel(false);

    return (
      '<div class="view-head"><div><h2>الأوائل — ' + esc(grade.label) + "</h2>" +
      "<p>" + esc(term.label) + " · " + esc(yearData().label) + (state.cls !== "all" ? " · فصل " + esc(state.cls) : "") + "</p></div>" +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + " طباعة كشف الأوائل</button></div></div>" +
      dataNotice() +
      _kindNote +
      (podium || "") +
      (official || "") +
      (ranking || "") +
      (!ranked.length && !officialTops().length
        ? emptyState("لا توجد نتائج لترتيبها", "لا توجد درجات مرصودة في هذا الفصل الدراسي.", "trophy")
        : "")
    );
  }


  /* ------------------------------------------------------------------------
     Mark cell
     ------------------------------------------------------------------------ */
  function markCell(subject, mark) {
    if (!mark) return '<span class="muted">—</span>';
    const label = mark.e || mark.s || "";
    if (mark.v != null) {
      const pct = subjectPercent(subject, mark);
      const tone = pctTone(pct);
      const main = fmt(mark.v);
      const sub = subject.type === "rating" ? shortRating(label || RATING_LABELS[mark.v]) : "";
      return '<span class="mark ' + tone + '">' + main + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</span>";
    }
    if (label) return '<span class="mark pass-mark">' + esc(label) + "</span>";
    return '<span class="muted">—</span>';
  }

  function printMark(subject, mark) {
    if (!mark || (mark.v == null && !(mark.e || mark.s))) return "—";
    if (mark.v != null) {
      const pct = subjectPercent(subject, mark);
      const tone = pct >= 80 ? "p-high" : pct >= 65 ? "p-mid" : pct >= 50 ? "p-low" : "p-bad";
      const main = subject.type === "rating" ? fmt(mark.v, 0) + " / 4" : fmt(mark.v);
      const sub = subject.type === "rating" ? shortRating(mark.e || RATING_LABELS[mark.v]) : "";
      return '<span class="' + tone + '">' + main + "</span>" + (sub ? "<br><small>" + esc(sub) + "</small>" : "");
    }
    return esc(mark.e || mark.s);
  }

  /* ------------------------------------------------------------------------
     Statistics
     ------------------------------------------------------------------------ */

  function renderStats() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض الإحصائيات.", "info");

    const metrics = metricsForScope();
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    const avg = avgPct(metrics);
    const pass = passStats(metrics);
    const stats = subjectStats(metrics, state.term);
    const dist = distributionOf(metrics);
    const coreStats = stats.filter(function (s) { return s.sj.core; });
    const sortedStats = (coreStats.length ? coreStats : stats).slice().sort(function (a, b) { return a.avg - b.avg; });
    const best = sortedStats[sortedStats.length - 1] || null;
    const worst = sortedStats[0] || null;
    const list = scopedStudents(true);
    const chartType = state.chartType || 'bar';
    const valueMode = state.chartValueMode || 'percent';
    const isRating = isRatingGrade(grade);
    const isLower = isLowerGradeId(state.grade);
    const chartSwitch = '<div class="segmented" style="margin:0 0 10px 0">' +
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة رأسية</button>' +
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>' +
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>' +
      ((!isRating)?('<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'):'') +
    '</div>';

    const termCards = (grade.terms || []).map(function (t) {
      const m = computeMetrics(list, t.id);
      const a = avgPct(m);
      const count = m.filter(function (x) { return x.agg.pct != null; }).length;
      return (
        '<div class="compare-card"><small>' + esc(t.label) + "</small>" +
        "<b>" + (a == null ? "—" : fmt(a, 1) + "%") + "</b>" +
        "<em>" + (count ? count + " طالب مرصود" : "لا توجد درجات") + "</em></div>"
      );
    }).join("");

    const classData = (grade.classes || []).map(function (cls) {
      const sub = grade.students.filter(function (s) { return s.class === cls; });
      const m = computeMetrics(sub, state.term);
      const a = avgPct(m);
      const p = passStats(m);
      return { cls: cls, count: sub.length, avg: a, pass: p };
    });
        const classSeries = classData.map(function(c){
      const v = (valueMode==='score' && !isRating)
        ? (c.avg==null?null:(c.avg/100) * ((grade.subjects||[]).filter(function(x){return x.core;}).reduce(function(sum,x){return sum+(x.max||100);},0) || 100))
        : c.avg;
      return {label: 'فصل ' + c.cls, value: v==null?null:Number(v)};
    });
    const classHTML = classData.length
      ? (chartSwitch + chartSVG(classSeries, {type:chartType, max:(valueMode==='score'&&!isRating?undefined:100), suffix:(valueMode==='score'&&!isRating?'':'%')}))
      : miniEmpty("لا توجد فصول مرصودة");


    const classNote =
      classData.length === 0
        ? noticeBox("لا توجد فصول مسجلة لهذا الصف في الملف المصدر.", "info", "info")
        : classData.length === 1
          ? noticeBox("هذا الصف يحتوي على فصل واحد فقط، لذلك لا توجد مقارنة بين فصول.", "info", "info")
          : "";

    const kpis =
      '<div class="kpi-grid">' +
      kpiCard("chart", "متوسط الأداء العام", avg == null ? "—" : fmt(avg, 1) + "%", pass.withMarks + " طالب مرصود", "blue") +
      kpiCard("check", "نسبة النجاح", pass.rate == null ? "—" : fmt(pass.rate, 1) + "%", pass.passing + " من " + pass.withMarks, "gold") +
      kpiCard("spark", "أفضل مادة", best ? fmt(best.avg, 1) + "%" : "—", best ? best.sj.name : "لا توجد بيانات", "") +
      kpiCard("alert", "أضعف مادة", worst ? fmt(worst.avg, 1) + "%" : "—", worst ? worst.sj.name : "لا توجد بيانات", "red", !!worst) +
      "</div>";

    const detail =
      '<div class="grid-2">' +
      '<div class="panel">' +
      panelHead("تحليل المواد", "المتوسط ونسبة النجاح لكل مادة في " + term.label, '<span class="pill">' + stats.length + " مادة</span>") +
      (stats.length
        ? '<div class="subject-stats">' +
          stats
            .map(function (s) {
              const a = s.avg;
              const passRate = s.count ? (s.pass / s.count) * 100 : 0;
              return (
                '<div class="subject-stat"><div class="s-name">' + esc(s.sj.name) +
                (s.sj.core ? "" : "<small>مساعدة</small>") + "</div>" +
                '<div class="bar-track"><div class="bar-fill ' + barTone(a) + '" style="width:' + clamp(a) + '%"></div></div>' +
                '<div class="s-val"><b>' + fmt(a, 1) + "%</b><small>نجاح " + fmt(passRate, 0) + "%</small></div></div>"
              );
            })
            .join("") +
          "</div>"
        : miniEmpty("لا توجد درجات مرصودة")) +
      "</div>" +
      '<div class="panel">' +
      panelHead("توزيع المستويات", "عدد/نسبة الطلاب (أعمدة رأسية)", '<span class="pill gold">' + withMarks.length + " طالب</span>") +
      chartSwitch + chartSVG(dist.map(function(d){ return {label:d.label, value:(valueMode==='score'&&!isRating)?d.count:d.pct}; }), {type:chartType, max:(valueMode==='score'&&!isRating?undefined:100), suffix:(valueMode==='score'&&!isRating?' طالب':'%')}) +
      "</div></div>";

    const kindNote = (isLower || isRating)
      ? noticeBox('الصفوف الدنيا (من أولى إلى ثالثة): عرض وصفي/مستويات — أعمدة رأسية مع تبديل النسبة/الدرجة.', 'info', 'info')
      : noticeBox('الصفوف العليا (من رابعة فأكبر): عرض رقمي تفصيلي — أعمدة رأسية مع تبديل النسبة/الدرجة. تم تطبيق نفس نظام حساب نتيجة 2026 على بيانات 2025 (المحصلة النهائية = متوسط الترمين).', 'info', 'info');

    return (
      '<div class="view-head"><div><h2>الإحصائيات — ' + esc(grade.label) + "</h2>" +
      "<p>" + esc(term.label) + " · " + esc(yearData().label) + " · " + metrics.length + " طالب</p></div>" +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + " طباعة تقرير الإحصائيات</button></div></div>" +
      dataNotice() +
      kindNote +
      kpis +
      detail +
      '<div class="grid-2 equal">' +
      '<div class="panel">' + panelHead("مقارنة الفصول الدراسية", "متوسط الأداء في كل فصل دراسي", "") + '<div class="compare-grid">' + termCards + "</div></div>" +
      '<div class="panel">' + panelHead("مقارنة الفصول", "متوسط الأداء حسب الفصل", "") + classNote + classHTML + "</div>" +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------------
     Students directory
     ------------------------------------------------------------------------ */
  function renderDirectory() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return emptyState("لا توجد بيانات", "اختر عامًا دراسيًا وصفًا لعرض دليل الطلاب.", "info");

    const base = metricsForScope();
    const q = state.query.trim();
    const nq = normAr(q);
    let rows = base.filter(function (m) {
      if (!q) return true;
      return normAr(m.st.name).includes(nq) || String(m.st.seat == null ? "" : m.st.seat).includes(q);
    });
    rows = rows.slice().sort(function (a, b) {
      return String(a.st.class || "").localeCompare(String(b.st.class || ""), "ar") ||
        (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat);
    });

    const males = rows.filter(function (m) { return m.st.gender === "ذكر"; }).length;
    const females = rows.filter(function (m) { return m.st.gender === "أنثى"; }).length;
    const classes = (grade.classes || []).length;

    const body = rows
      .map(function (m, i) {
        const st = m.st;
        return (
          '<tr class="clickable" data-student="' + esc(st.id) + '">' +
          '<td class="muted">' + (i + 1) + "</td>" +
          '<td class="name-td">' + miniStudent(st) + "</td>" +
          "<td>" + esc(st.class || "—") + "</td>" +
          '<td class="muted">' + esc(st.seat == null ? "—" : st.seat) + "</td>" +
          "<td>" + esc(st.gender || "—") + "</td>" +
          "<td>" + esc(st.religion || "—") + "</td>" +
          "<td>" + esc(st.enrollment || st.status || "—") + "</td>" +
          "<td>" + statusBadge(m.status) + "</td>" +
          '<td><button class="btn sm ghost" data-student="' + esc(st.id) + '">الملف</button></td></tr>'
        );
      })
      .join("");

    return (
      '<div class="view-head"><div><h2>دليل الطلاب — ' + esc(grade.label) + "</h2>" +
      "<p>" + esc(yearData().label) + " · " + rows.length + " طالب · " + classes + " فصل</p></div>" +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + " طباعة دليل الطلاب</button></div></div>" +
      dataNotice() +
      '<div class="directory-meta">' +
      '<span class="meta-chip">' + icon("users") + " الإجمالي <b>" + rows.length + "</b></span>" +
      '<span class="meta-chip">' + icon("user") + " ذكور <b>" + males + "</b></span>" +
      '<span class="meta-chip">' + icon("user") + " إناث <b>" + females + "</b></span>" +
      '<span class="meta-chip">' + icon("layers") + " الفصول <b>" + classes + "</b></span>" +
      "</div>" +
      (rows.length
        ? '<div class="table-wrap"><table class="data"><thead><tr><th>م</th><th class="name-th">اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>النوع</th><th>الديانة</th><th>حالة القيد</th><th>النتيجة</th><th>الملف</th></tr></thead><tbody>' +
          body +
          "</tbody></table></div>"
        : emptyState("لا يوجد طلاب مطابقون", "جرّب تغيير كلمة البحث أو اختيار فصل آخر.", "search"))
    );
  }

  /* ------------------------------------------------------------------------
     About
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const school = schoolData();
    let coverage = "";
    Object.keys(DATA.years).forEach(function (yid) {
      const y = DATA.years[yid];
      Object.keys(y.grades)
        .sort(function (a, b) { return Number(a) - Number(b); })
        .forEach(function (gid) {
          const g = y.grades[gid];
          const terms = (g.terms || []).map(function (t) {
            return t.label + (termHasData(g, t.id) ? "" : " (غير مرصود)");
          });
          coverage +=
            "<tr><td>" + esc(y.label) + "</td><td>" + esc(g.label) + "</td><td>" + g.students.length +
            "</td><td>" + (g.classes || []).length + "</td><td>" + esc(terms.join(" · ")) + "</td></tr>";
        });
    });

    const notes = [
      "بيانات العام 2025/2026 كاملة لجميع الصفوف من الأول إلى السادس، وتشمل درجات الفصلين والنتيجة النهائية.",
      "ملفات العام 2024/2025 جزئية: الصف السادس يحتوي على درجات الفصل الأول فقط، والصفوف الثالث والرابع والخامس تحتوي على بيانات الطلاب دون درجات مرصودة.",
      "نتائج العام 2023/2024 تعتمد على التقييم الوصفي للصفين الرابع والسادس، مع كشوف أوائل رسمية للصفين الرابع والخامس.",
      "كشوف الأوائل الرسمية للعام 2023/2024 مجموعها من 700 درجة، وتم استخراج الأسماء من ملفات PDF الرسمية.",
      "جميع البيانات تُقرأ من ملفات الكنترول الأصلية، ولا يتم تعديل أي درجة داخل البرنامج."
    ];

    return (
      '<div class="view-head"><div><h2>عن البرنامج وبيانات المصدر</h2>' +
      "<p>بيانات المدرسة، تغطية الأعوام، وملاحظات الاستخراج</p></div>" +
      '<div class="view-actions"><button class="btn primary" data-action="print-report">' + icon("print") + " طباعة بيانات البرنامج</button></div></div>" +
      '<div class="about-hero">' +
      '<div class="about-logo"><img src="' + LOGO_SCHOOL + '" alt="شعار مدرسة العونة"></div>' +
      '<div class="about-copy">' +
      "<h2>" + esc(school.name) + "</h2>" +
      "<p>" + esc(school.management) + " · محافظة " + esc(school.governorate) + "</p>" +
      '<div class="about-chips"><span class="hero-chip">' + icon("calendar") + " بيانات " + esc(DATA.generatedAt) + "</span>" +
      '<span class="hero-chip">' + icon("school") + " نظام كنترول إلكتروني</span></div>" +
      "</div>" +
      '<div class="about-logo admin"><img src="' + LOGO_ADMIN + '" alt="شعار إدارة شرق كفر الشيخ التعليمية"></div>' +
      "</div>" +
      '<div class="grid-2">' +
      '<div class="panel">' + panelHead("بيانات المدرسة", "القيادات المسؤولة عن الكنترول", '<button class="btn sm primary" data-action="open-settings">' + icon("clipboard") + " تعديل البيانات</button>") +
      '<div class="info-grid">' +
      '<div class="info-item"><span class="i-ico">' + icon("user") + "</span><div><small>مدير المدرسة</small><b>" + esc(school.principal) + "</b></div></div>" +
      '<div class="info-item"><span class="i-ico">' + icon("check") + "</span><div><small>منسق الجودة</small><b>" + esc(school.quality) + "</b></div></div>" +
      '<div class="info-item"><span class="i-ico">' + icon("clipboard") + "</span><div><small>مسؤول الكنترول</small><b>" + esc(school.control) + "</b></div></div>" +
      '<div class="info-item"><span class="i-ico">' + icon("spark") + "</span><div><small>حاسب الكنترول</small><b>" + esc(school.computer) + "</b></div></div>" +
      '<div class="info-item"><span class="i-ico">' + icon("school") + "</span><div><small>الإدارة التعليمية</small><b>" + esc(school.management) + "</b></div></div>" +
      '<div class="info-item"><span class="i-ico">' + icon("layers") + "</span><div><small>المحافظة</small><b>" + esc(school.governorate) + "</b></div></div>" +
      "</div></div>" +
      '<div class="panel">' + panelHead("ملاحظات البيانات", "مصدر البيانات وحدود التغطية", "") +
      '<div class="notes-list">' +
      notes.map(function (note) { return '<div class="note-item"><span class="n-ico">' + icon("check") + "</span><div>" + esc(note) + "</div></div>"; }).join("") +
      "</div></div></div>" +
      '<div class="panel" style="margin-top:16px">' + panelHead("تغطية البيانات", "جميع الأعوام والصفوف المتاحة داخل البرنامج", '<span class="pill">' + Object.keys(DATA.years).length + " أعوام</span>") +
      '<div class="table-wrap" style="max-height:none"><table class="data"><thead><tr><th>العام الدراسي</th><th>الصف</th><th>عدد الطلاب</th><th>الفصول</th><th>الفصول الدراسية المتاحة</th></tr></thead><tbody>' +
      coverage +
      "</tbody></table></div></div>"
    );
  }

  /* ------------------------------------------------------------------------
     Student modal
     ------------------------------------------------------------------------ */
  function openSettings() {
    const s = schoolData();
    els.modalCard.innerHTML =
      '<div class="modal-letterhead">' +
      '<div class="ml-brand ml-school"><img src="' + LOGO_SCHOOL + '" alt="شعار مدرسة العونة">' +
      "<span><b>" + esc(schoolShort()) + "</b><small>" + esc(adminShort()) + "</small></span></div>" +
      '<div class="ml-title">إعدادات بيانات المدرسة</div>' +
      '<div class="ml-brand ml-admin"><span><b>' + esc(adminShort()) + "</b><small>محافظة " + esc(s.governorate || "") + "</small></span>" +
      '<img src="' + LOGO_ADMIN + '" alt="شعار إدارة شرق كفر الشيخ التعليمية"></div>' +
      "</div>" +
      '<div class="modal-head"><div class="avatar lg">' + icon("school") + '</div>' +
      '<div class="m-id"><h2>إعدادات بيانات المدرسة</h2><p>تعديل بيانات المدرسة والمسؤولين. يتم الحفظ محليًا على هذا الجهاز.</p></div>' +
      '<button class="modal-close" data-action="close-modal" aria-label="إغلاق">' + icon("x") + '</button></div>' +
      '<div class="modal-body">' +
      '<form id="schoolSettingsForm" class="settings-form">' +
      settingsField("name", "اسم المدرسة", s.name) +
      settingsField("shortName", "الاسم المختصر", s.shortName) +
      settingsField("management", "الإدارة التعليمية", s.management) +
      settingsField("governorate", "المحافظة", s.governorate) +
      settingsField("principal", "مدير المدرسة", s.principal) +
      settingsField("quality", "منسق الجودة", s.quality) +
      settingsField("control", "مسؤول الكنترول", s.control) +
      settingsField("computer", "حاسب الكنترول", s.computer) +
      '<div class="modal-actions"><button type="button" class="btn" data-action="reset-settings">استعادة الافتراضي</button><span class="spacer"></span>' +
      '<button type="button" class="btn" data-action="close-modal">إلغاء</button>' +
      '<button type="submit" class="btn primary">حفظ التعديلات</button></div>' +
      '</form></div>';
    els.modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function resetSchoolSettings() {
    try { localStorage.removeItem(SCHOOL_SETTINGS_KEY); } catch (e) {}
    state.school = Object.assign({}, SCHOOL_DEFAULTS);
    updateTopbar();
    renderView();
    openSettings();
  }

  function settingsField(key, label, value) {
    return '<label class="settings-field"><span>' + esc(label) + '</span><input name="' + esc(key) + '" value="' + esc(value || "") + '"></label>';
  }

  function openStudent(id) {
    const grade = gradeData();
    if (!grade) return;
    const student = grade.students.find(function (s) { return s.id === id; });
    if (!student) return;

    const metrics = metricsForScope();
    let metric = metrics.find(function (m) { return m.st.id === id; });
    if (!metric) metric = computeMetrics([student], state.term)[0];
    const terms = grade.terms || [];
    const coreCount = (grade.subjects || []).filter(function (s) { return s.core; }).length;

    const profileStats =
      '<div class="profile-stats">' +
      '<div class="profile-stat"><small>النسبة المئوية</small><b>' + (metric.agg.pct == null ? "—" : fmt(metric.agg.pct, 1) + "%") + "</b><em>" +
      (metric.agg.pct == null ? "لا توجد درجات" : fmt(metric.agg.total) + " من " + fmt(metric.agg.max)) + "</em></div>" +
      '<div class="profile-stat"><small>الترتيب</small><b>' + (metric.rank == null ? "—" : "#" + metric.rank) + "</b><em>داخل الفصل / المجموعة</em></div>" +
      '<div class="profile-stat"><small>النتيجة</small><b class="text">' + esc(metric.status.label) + "</b><em>" + esc(termData().label) + "</em></div>" +
      '<div class="profile-stat"><small>الفصل ورقم الجلوس</small><b class="text">' + esc(student.class || "—") + " · " + esc(student.seat == null ? "—" : student.seat) + "</b><em>" + coreCount + " مواد أساسية</em></div>" +
      "</div>";

    const table =
      '<div class="table-wrap" style="max-height:none"><table class="profile-table"><thead><tr><th>المادة</th>' +
      terms.map(function (t) { return "<th>" + esc(t.label) + "</th>"; }).join("") +
      "<th>النوع</th></tr></thead><tbody>" +
      (grade.subjects || [])
        .map(function (sj) {
          return (
            '<tr><td class="subject-name">' + esc(sj.name) +
            (sj.type === "rating" ? "<small>تقييم وصفي</small>" : sj.type === "pass" ? "<small>نشاط</small>" : "<small>" + (sj.core ? "أساسية" : "غير مضافة") + "</small>") +
            "</td>" +
            terms.map(function (t) { return "<td>" + markCell(sj, markOf(student, t.id, sj)) + "</td>"; }).join("") +
            "<td>" + (sj.core ? "أساسية" : sj.type === "pass" ? "نشاط" : "غير مضافة") + "</td></tr>"
          );
        })
        .join("") +
      "</tbody><tfoot><tr><td>المجموع / النسبة</td>" +
      terms
        .map(function (t) {
          const a = aggregate(student, grade, t.id);
          return "<td>" + (a.pct == null ? "—" : fmt(a.total) + " / " + fmt(a.max) + "<br><small>" + fmt(a.pct, 1) + "%</small>") + "</td>";
        })
        .join("") +
      "<td>—</td></tr></tfoot></table></div>";

    const official = terms
      .map(function (t) {
        const s = statusOf(t.id, student, aggregate(student, grade, t.id));
        return '<span class="pill ' + (s.key === "pass" ? "" : s.key === "second" ? "gold" : s.key === "fail" ? "red" : "gray") + '">' +
          esc(t.label) + ": " + esc(s.label) + "</span>";
      })
      .join(" ");

    els.modalCard.innerHTML =
      '<div class="modal-letterhead">' +
      '<div class="ml-brand ml-school"><img src="' + LOGO_SCHOOL + '" alt="شعار مدرسة العونة">' +
      "<span><b>" + esc(schoolShort()) + "</b><small>" + esc(adminShort()) + "</small></span></div>" +
      '<div class="ml-title">بطاقة تقييم الطالب</div>' +
      '<div class="ml-brand ml-admin"><span><b>' + esc(adminShort()) + "</b><small>محافظة " + esc(schoolData().governorate) + "</small></span>" +
      '<img src="' + LOGO_ADMIN + '" alt="شعار إدارة شرق كفر الشيخ التعليمية"></div>' +
      "</div>" +
      '<div class="modal-head">' + avatar(student, "lg") +
      '<div class="m-id"><h2>' + esc(student.name) + "</h2><p>" +
      esc(grade.label) + " · " + esc(termData().label) + " · " + esc(yearData().label) + "</p>" +
      '<div class="m-badges">' + statusBadge(metric.status) +
      '<span class="badge">فصل ' + esc(student.class || "—") + "</span>" +
      '<span class="badge">جلوس ' + esc(student.seat == null ? "—" : student.seat) + "</span>" +
      (student.religion ? '<span class="badge">' + esc(student.religion) + "</span>" : "") +
      "</div></div>" +
      '<button class="modal-close" data-action="close-modal" aria-label="إغلاق">' + icon("x") + "</button></div>" +
      '<div class="modal-body">' + profileStats +
      '<div style="margin-top:4px">' + table + "</div>" +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px">' + official + "</div>" +
      '<div class="modal-actions"><span class="spacer"></span>' +
      '<button class="btn" data-action="close-modal">إغلاق</button>' +
      '<button class="btn primary" data-action="print-student" data-student="' + esc(student.id) + '">' + icon("print") + " طباعة بطاقة الطالب</button>" +
      "</div></div>";

    els.modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    els.modal.hidden = true;
    document.body.classList.remove("modal-open");
    els.modalCard.innerHTML = "";
  }

  /* ------------------------------------------------------------------------
     Printing
     ------------------------------------------------------------------------ */
  function printHeader(title, subtitle) {
    const school = schoolData();
    const grade = gradeData();
    const term = termData();
    const meta = [yearData() ? yearData().label : "", grade ? grade.label : "", term ? term.label : ""]
      .filter(Boolean)
      .join(" · ");
    return (
      '<div class="print-head">' +
      '<div class="ph-logo ph-logo-school"><span class="ph-logo-img"><img src="' + LOGO_SCHOOL + '" alt="شعار مدرسة العونة"></span>' +
      "<b>" + esc(schoolShort()) + "</b><small>" + esc(adminShort()) + "</small></div>" +
      '<div class="ph-main"><h1>' + esc(school.name) + "</h1>" +
      "<p>" + esc(school.management) + " — محافظة " + esc(school.governorate) + "</p>" +
      "<h2>" + esc(title) + "</h2><p>" + esc(subtitle) + "</p>" +
      (meta ? '<p class="ph-meta">' + esc(meta) + "</p>" : "") +
      "</div>" +
      '<div class="ph-logo ph-logo-admin"><span class="ph-logo-img"><img src="' + LOGO_ADMIN + '" alt="شعار إدارة شرق كفر الشيخ التعليمية"></span>' +
      "<b>" + esc(adminShort()) + "</b><small>محافظة " + esc(school.governorate) + "</small></div>" +
      "</div>"
    );
  }

  function printDoc(html, orientation) {
    document.getElementById("printPageStyle").textContent =
      "@page { size: A4 " + (orientation || "portrait") + "; margin: " + (orientation === "landscape" ? "7mm" : "10mm") + "; }";
    els.printArea.innerHTML = html;
    const images = Array.prototype.slice.call(els.printArea.querySelectorAll("img"));
    const ready = images.map(function (img) {
      if (img.complete && img.naturalWidth) return Promise.resolve();
      if (img.decode) return img.decode().catch(function () {});
      return new Promise(function (resolve) {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    });
    Promise.all(ready).then(function () {
      window.print();
    });
  }

  function printStudentCard(id) {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) return;
    const student = grade.students.find(function (s) { return s.id === id; });
    if (!student) return;
    const terms = grade.terms || [];
    const metric = computeMetrics([student], state.term)[0];

    const info =
      '<div class="print-info-grid">' +
      '<div class="print-info"><small>اسم الطالب</small><b>' + esc(student.name) + "</b></div>" +
      '<div class="print-info"><small>الصف</small><b>' + esc(grade.label) + "</b></div>" +
      '<div class="print-info"><small>الفصل</small><b>' + esc(student.class || "—") + "</b></div>" +
      '<div class="print-info"><small>رقم الجلوس</small><b>' + esc(student.seat == null ? "—" : student.seat) + "</b></div>" +
      "</div>";

    const table =
      '<table class="print-table"><thead><tr><th>المادة</th><th>النوع</th>' +
      terms.map(function (t) { return "<th>" + esc(t.label) + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
      (grade.subjects || [])
        .map(function (sj) {
          return (
            '<tr><td class="subject-name">' + esc(sj.name) +
            (sj.type === "rating" ? "<small>تقييم وصفي</small>" : sj.type === "pass" ? "<small>نشاط</small>" : "") +
            "</td><td>" + (sj.core ? "أساسية" : sj.type === "pass" ? "نشاط" : "غير مضافة") + "</td>" +
            terms.map(function (t) { return "<td>" + printMark(sj, markOf(student, t.id, sj)) + "</td>"; }).join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody><tfoot><tr><td>المجموع / النسبة</td><td>—</td>" +
      terms
        .map(function (t) {
          const a = aggregate(student, grade, t.id);
          return "<td>" + (a.pct == null ? "—" : fmt(a.total) + " / " + fmt(a.max) + "<br>" + fmt(a.pct, 1) + "%") + "</td>";
        })
        .join("") +
      "</tr></tfoot></table>";

    const status = statusOf(state.term, student, metric.agg);
    const official = terms
      .map(function (t) {
        const s = statusOf(t.id, student, aggregate(student, grade, t.id));
        return "<span>" + esc(t.label) + ": <b>" + esc(s.label) + "</b></span>";
      })
      .join(" · ");

    const body =
      '<div class="print-doc">' + printHeader("بطاقة تقييم الطالب", "العام الدراسي " + yearData().label + " — " + term.label) +
      info + table +
      '<div class="print-summary">' +
      '<div class="ps"><small>المجموع</small><b>' + (metric.agg.pct == null ? "—" : fmt(metric.agg.total) + " / " + fmt(metric.agg.max)) + "</b></div>" +
      '<div class="ps"><small>النسبة المئوية</small><b>' + (metric.agg.pct == null ? "—" : fmt(metric.agg.pct, 1) + "%") + "</b></div>" +
      '<div class="ps"><small>الترتيب</small><b>' + (metric.rank == null ? "—" : "#" + metric.rank) + "</b></div>" +
      "</div>" +
      '<div class="print-status-box ' + status.key + '"><span>النتيجة في ' + esc(term.label) + "</span><b>" + esc(status.label) + "</b></div>" +
      '<div class="print-note">النتائج الرسمية لكل الفصول: ' + official + "</div>" +
      '<div class="print-signatures"><div>مدير المدرسة<br><b>' + esc(schoolData().principal) + "</b></div>" +
      "<div>منسق الجودة<br><b>" + esc(schoolData().quality) + "</b></div>" +
      "<div>مسؤول الكنترول<br><b>" + esc(schoolData().control) + "</b></div>" +
      "<div>ولي الأمر<br><b>&nbsp;</b></div></div>" +
      '<div class="print-footer"><span>طُبع بتاريخ ' + esc(dateText()) + "</span><span>نظام كنترول " + esc(schoolShort()) + "</span></div></div>";

    printDoc(body, "portrait");
  }

  function printResultsSheet() {
    const grade = gradeData();
    const term = termData();
    const isLower = isLowerGradeId(state.grade);
    const isRating = isRatingGrade(grade);
    if (!grade || !term) return;
    const pack = visibleResultRows();
    if (!pack.rows.length) {
      const tops = officialTops();
      if (!tops.length) {
        window.alert("لا توجد نتائج لطباعتها.");
        return;
      }
      const topRows = tops
        .map(function (t) {
          return (
            "<tr><td>" + esc(t.rank) + "</td><td>" + esc(t.name) + "</td><td>" + esc(t.class || "—") + "</td>" +
            "<td>" + fmt(t.total, 1) + "</td><td>" + fmt(t.max || 700) + "</td></tr>"
          );
        })
        .join("");
      const topDoc =
        '<div class="print-doc">' + printHeader("كشف الأوائل الرسمي", "العام الدراسي " + yearData().label) +
        '<div class="print-info-grid">' +
        '<div class="print-info"><small>الصف</small><b>' + esc(grade.label) + "</b></div>" +
        '<div class="print-info"><small>عدد الأوائل</small><b>' + tops.length + "</b></div>" +
        '<div class="print-info"><small>المجموع الكلي</small><b>من ' + fmt(tops[0].max || 700) + "</b></div>" +
        '<div class="print-info"><small>المصدر</small><b>كشف رسمي</b></div></div>' +
        '<table class="print-table"><thead><tr><th>الترتيب</th><th>اسم الطالب</th><th>الفصل</th><th>المجموع</th><th>من</th></tr></thead><tbody>' +
        topRows + "</tbody></table>" +
        printSignatures() +
        '<div class="print-footer"><span>طُبع بتاريخ ' + esc(dateText()) + "</span><span>نظام كنترول " + esc(schoolShort()) + "</span></div></div>";
      printDoc(topDoc, "portrait");
      return;
    }
    const allSubjects = pack.allSubjects;
    const rows = pack.rows;
    const avg = avgPct(rows);
    const pass = passStats(rows);

    const info =
      '<div class="print-info-grid">' +
      '<div class="print-info"><small>الصف</small><b>' + esc(grade.label) + "</b></div>" +
      '<div class="print-info"><small>الفصل / المجموعة</small><b>' + esc(state.cls === "all" ? "جميع الفصول" : "فصل " + state.cls) + "</b></div>" +
      '<div class="print-info"><small>عدد الطلاب</small><b>' + rows.length + "</b></div>" +
      '<div class="print-info"><small>متوسط الأداء</small><b>' + (avg == null ? "—" : fmt(avg, 1) + "%") + "</b></div>" +
      "</div>";

    const head =
      "<thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>الجلوس</th>" +
      allSubjects.map(function (sj) { return "<th>" + esc(sj.name) + "</th>"; }).join("") +
      "<th>المجموع</th><th>النسبة</th><th>الترتيب</th><th>النتيجة</th></tr></thead>";

    const body =
      "<tbody>" +
      rows
        .map(function (m, i) {
          return (
            "<tr><td>" + (i + 1) + "</td><td>" + esc(m.st.name) + "</td><td>" + esc(m.st.class || "—") + "</td><td>" + esc(m.st.seat == null ? "—" : m.st.seat) + "</td>" +
            allSubjects.map(function (sj) { return "<td>" + printMark(sj, markOf(m.st, state.term, sj)) + "</td>"; }).join("") +
            "<td>" + (m.agg.pct == null ? "—" : fmt(m.agg.total) + " / " + fmt(m.agg.max)) + "</td>" +
            "<td>" + (m.agg.pct == null ? "—" : fmt(m.agg.pct, 1) + "%") + "</td>" +
            "<td>" + (m.rank == null ? "—" : m.rank) + "</td>" +
            "<td>" + esc(m.status.label) + "</td></tr>"
          );
        })
        .join("") +
      "</tbody>";

    const foot =
      "<tfoot><tr><td colspan=\"4\">متوسط الصف</td>" +
      allSubjects
        .map(function (sj) {
          const values = rows.map(function (m) { return subjectPercent(sj, markOf(m.st, state.term, sj)); }).filter(function (v) { return v != null; });
          const a = values.length ? values.reduce(function (x, y) { return x + y; }, 0) / values.length : null;
          return "<td>" + (a == null ? "—" : fmt(a, 1) + "%") + "</td>";
        })
        .join("") +
      "<td colspan=\"4\">" + (avg == null ? "—" : "متوسط " + fmt(avg, 1) + "% · نجاح " + fmt(pass.rate == null ? 0 : pass.rate, 1) + "%") + "</td></tr></tfoot>";

    const doc =
      '<div class="print-doc">' + printHeader("كشف نتائج الطلاب", yearData().label + " — " + term.label) +
      info +
      '<table class="print-table">' + head + body + foot + "</table>" +
      printSignatures() +
      '<div class="print-footer"><span>طُبع بتاريخ ' + esc(dateText()) + "</span><span>نظام كنترول " + esc(schoolShort()) + "</span></div></div>";

    printDoc(doc, "landscape");
  }

  /* ------------------------------------------------------------------------
     Printable reports for every view
     ------------------------------------------------------------------------ */
  function printInfo(label, value) {
    return '<div class="print-info"><small>' + esc(label) + "</small><b>" + esc(value) + "</b></div>";
  }

    function printSignatures() {
    const s = schoolData();
    return (
      '<div class="print-signatures">' +
      '<div>مدير المدرسة<br><b>' + esc(s.principal) + "</b></div>" +
      "<div>منسق الجودة<br><b>" + esc(s.quality) + "</b></div>" +
      "<div>مسؤول الكنترول<br><b>" + esc(s.control) + "</b></div>" +
      "<div>حاسب الكنترول<br><b>" + esc(s.computer) + "</b></div>" +
      "</div>"
    );
  }

function printReportFooter() {
    return (
      '<div class="print-footer"><span>طُبع بتاريخ ' + esc(dateText()) + "</span>" +
      "<span>نظام كنترول " + esc(schoolShort()) + "</span></div>"
    );
  }

  function printReport(title, subtitle, inner, orientation) {
    const body =
      '<div class="print-doc">' + printHeader(title, subtitle) + inner +
      printSignatures() + printReportFooter() + "</div>";
    printDoc(body, orientation || "portrait");
  }

  function scopeLabel() {
    return state.cls === "all" ? "جميع الفصول" : "فصل " + state.cls;
  }

  function printDashboardReport() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) {
      window.alert("لا توجد بيانات لطباعتها.");
      return;
    }
    const metrics = metricsForScope();
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    const pass = passStats(metrics);
    const avg = avgPct(metrics);
    const top = withMarks.slice().sort(function (a, b) { return a.rank - b.rank; })[0] || null;
    const stats = subjectStats(metrics, state.term);
    const dist = distributionOf(metrics);
    const classesCount = (grade.classes || []).length;

    const info =
      '<div class="print-info-grid">' +
      printInfo("العام الدراسي", yearData().label) +
      printInfo("الصف", grade.label) +
      printInfo("الفصل الدراسي", term.label) +
      printInfo("الفصل / المجموعة", scopeLabel()) +
      printInfo("عدد الطلاب", String(grade.students.length)) +
      printInfo("الطلاب المرصودون", String(pass.withMarks)) +
      printInfo("متوسط الأداء", avg == null ? "—" : fmt(avg, 1) + "%") +
      printInfo("نسبة النجاح", pass.rate == null ? "—" : fmt(pass.rate, 1) + "%") +
      "</div>";

    const subjectRows = stats.length
      ? stats
          .map(function (s) {
            const passRate = s.count ? (s.pass / s.count) * 100 : 0;
            return (
              "<tr><td class=\"subject-name\">" + esc(s.sj.name) + "</td><td>" +
              (s.sj.core ? "أساسية" : s.sj.type === "rating" ? "تقييم وصفي" : "مساعدة") + "</td><td>" +
              s.count + "</td><td>" + fmt(s.avg, 1) + "%</td><td>" + fmt(s.max, 1) + "%</td><td>" +
              fmt(s.min, 1) + "%</td><td>" + fmt(passRate, 0) + "%</td></tr>"
            );
          })
          .join("")
      : '<tr><td colspan="7">لا توجد درجات مرصودة في هذا الفصل الدراسي.</td></tr>';

    const distRows = dist
      .map(function (d) {
        return "<tr><td>" + esc(d.label) + "</td><td>" + d.count + "</td><td>" + fmt(d.pct, 1) + "%</td></tr>";
      })
      .join("");

    const official = officialTops();
    const topRows = withMarks.length
      ? withMarks
          .slice()
          .sort(function (a, b) { return a.rank - b.rank; })
          .slice(0, 5)
          .map(function (m) {
            return (
              "<tr><td>" + esc(m.rank) + "</td><td>" + esc(m.st.name) + "</td><td>" +
              esc(m.st.class || "—") + "</td><td>" + esc(m.st.seat == null ? "—" : m.st.seat) + "</td><td>" +
              fmt(m.agg.total) + " / " + fmt(m.agg.max) + "</td><td>" + fmt(m.agg.pct, 1) + "%</td></tr>"
            );
          })
          .join("")
      : official.length
        ? official
            .slice(0, 5)
            .map(function (t) {
              const max = t.max || 700;
              return (
                "<tr><td>" + esc(t.rank) + "</td><td>" + esc(t.name) + "</td><td>" +
                esc(t.class || "—") + "</td><td>—</td><td>" + fmt(t.total) + " / " + fmt(max) +
                "</td><td>" + fmt(max ? (t.total / max) * 100 : null, 1) + "%</td></tr>"
              );
            })
            .join("")
        : '<tr><td colspan="6">لا توجد درجات مرصودة.</td></tr>';

    const inner =
      '<div class="print-section"><h3>المؤشرات العامة</h3>' + info + "</div>" +
      '<div class="print-section"><h3>متوسط الأداء في المواد</h3>' +
      '<table class="print-table"><thead><tr><th>المادة</th><th>النوع</th><th>المرصود</th><th>المتوسط</th><th>أعلى</th><th>أدنى</th><th>نسبة النجاح</th></tr></thead><tbody>' +
      subjectRows + "</tbody></table></div>" +
      '<div class="print-section"><h3>توزيع المستويات</h3>' +
      '<table class="print-table"><thead><tr><th>المستوى</th><th>عدد الطلاب</th><th>النسبة</th></tr></thead><tbody>' +
      distRows + "</tbody></table></div>" +
      '<div class="print-section"><h3>أوائل الصف</h3>' +
      '<table class="print-table"><thead><tr><th>الترتيب</th><th>اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>المجموع</th><th>النسبة</th></tr></thead><tbody>' +
      topRows + "</tbody></table></div>" +
      (classesCount
        ? '<div class="print-note">عدد الفصول المسجلة لهذا الصف: ' + classesCount + " فصل.</div>"
        : "");

    printReport("تقرير لوحة المتابعة", yearData().label + " — " + term.label, inner, "portrait");
  }

  function printCardsReport() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) {
      window.alert("لا توجد بيانات لطباعتها.");
      return;
    }
    const rows = sortedRowsForList(metricsForScope());
    const withMarks = rows.filter(function (m) { return m.agg.pct != null; });
    const avg = avgPct(rows);
    const pass = passStats(rows);

    const info =
      '<div class="print-info-grid">' +
      printInfo("الصف", grade.label) +
      printInfo("الفصل الدراسي", term.label) +
      printInfo("الفصل / المجموعة", scopeLabel()) +
      printInfo("عدد الكروت", String(rows.length)) +
      printInfo("المرصودون", String(withMarks.length)) +
      printInfo("متوسط الأداء", avg == null ? "—" : fmt(avg, 1) + "%") +
      printInfo("نسبة النجاح", pass.rate == null ? "—" : fmt(pass.rate, 1) + "%") +
      printInfo("العام الدراسي", yearData().label) +
      "</div>";

    const body = rows.length
      ? rows
          .map(function (m, i) {
            return (
              "<tr><td>" + (i + 1) + "</td><td>" + esc(m.st.name) + "</td><td>" +
              esc(m.st.class || "—") + "</td><td>" + esc(m.st.seat == null ? "—" : m.st.seat) + "</td><td>" +
              (m.agg.pct == null ? "—" : fmt(m.agg.total) + " / " + fmt(m.agg.max)) + "</td><td>" +
              (m.agg.pct == null ? "—" : fmt(m.agg.pct, 1) + "%") + "</td><td>" +
              (m.rank == null ? "—" : m.rank) + "</td><td>" + esc(m.status.label) + "</td></tr>"
            );
          })
          .join("")
      : '<tr><td colspan="8">لا توجد كروت لعرضها.</td></tr>';

    const inner =
      '<div class="print-section"><h3>بيانات الكروت</h3>' + info + "</div>" +
      '<div class="print-section"><h3>ملخص أداء الطلاب</h3>' +
      '<table class="print-table"><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>المجموع</th><th>النسبة</th><th>الترتيب</th><th>النتيجة</th></tr></thead><tbody>' +
      body + "</tbody></table></div>";

    printReport("تقرير كروت الطلاب", yearData().label + " — " + term.label, inner, "portrait");
  }

  function printOfficialTopsReport() {
    const grade = gradeData();
    const tops = officialTops();
    if (!grade || !tops.length) {
      window.alert("لا توجد نتائج لطباعتها.");
      return;
    }
    const rows = tops
      .map(function (t) {
        return (
          "<tr><td>" + esc(t.rank) + "</td><td>" + esc(t.name) + "</td><td>" +
          esc(t.class || "—") + "</td><td>" + fmt(t.total, 1) + "</td><td>" + fmt(t.max || 700) + "</td></tr>"
        );
      })
      .join("");

    const inner =
      '<div class="print-section"><h3>بيانات الكشف الرسمي</h3>' +
      '<div class="print-info-grid">' +
      printInfo("الصف", grade.label) +
      printInfo("العام الدراسي", yearData().label) +
      printInfo("عدد الأوائل", String(tops.length)) +
      printInfo("المجموع الكلي", "من " + fmt(tops[0].max || 700)) +
      "</div></div>" +
      '<div class="print-section"><h3>كشف الأوائل</h3>' +
      '<table class="print-table"><thead><tr><th>الترتيب</th><th>اسم الطالب</th><th>الفصل</th><th>المجموع</th><th>من</th></tr></thead><tbody>' +
      rows + "</tbody></table></div>" +
      '<div class="print-note">هذا الكشف مستخرج من كشف الأوائل الرسمي المتاح لهذا الصف.</div>';

    printReport("كشف الأوائل الرسمي", "العام الدراسي " + yearData().label, inner, "portrait");
  }

  function printTopReport() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) {
      window.alert("لا توجد بيانات لطباعتها.");
      return;
    }
    const metrics = metricsForScope();
    const ranked = metrics
      .filter(function (m) { return m.rank != null; })
      .sort(function (a, b) {
        return a.rank - b.rank ||
          (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat);
      });

    if (!ranked.length) {
      if (officialTops().length) printOfficialTopsReport();
      else window.alert("لا توجد نتائج لطباعتها.");
      return;
    }

    const top = ranked[0];
    const info =
      '<div class="print-info-grid">' +
      printInfo("الصف", grade.label) +
      printInfo("الفصل الدراسي", term.label) +
      printInfo("الفصل / المجموعة", scopeLabel()) +
      printInfo("عدد الطلاب المرتبين", String(ranked.length)) +
      printInfo("الأول", top.st.name) +
      printInfo("أعلى نسبة", fmt(top.agg.pct, 1) + "%") +
      "</div>";

    const rows = ranked
      .map(function (m) {
        return (
          "<tr><td>" + esc(m.rank) + "</td><td>" + esc(m.st.name) + "</td><td>" +
          esc(m.st.class || "—") + "</td><td>" + esc(m.st.seat == null ? "—" : m.st.seat) + "</td><td>" +
          fmt(m.agg.total) + " / " + fmt(m.agg.max) + "</td><td>" + fmt(m.agg.pct, 1) + "%</td><td>" +
          esc(m.status.label) + "</td></tr>"
        );
      })
      .join("");

    const inner =
      '<div class="print-section"><h3>بيانات الترتيب</h3>' + info + "</div>" +
      '<div class="print-section"><h3>كشف الأوائل</h3>' +
      '<table class="print-table"><thead><tr><th>الترتيب</th><th>اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>المجموع</th><th>النسبة</th><th>النتيجة</th></tr></thead><tbody>' +
      rows + "</tbody></table></div>";

    printReport("كشف الأوائل", yearData().label + " — " + term.label, inner, "portrait");
  }

  function printStatsReport() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) {
      window.alert("لا توجد بيانات لطباعتها.");
      return;
    }
    const metrics = metricsForScope();
    const withMarks = metrics.filter(function (m) { return m.agg.pct != null; });
    const avg = avgPct(metrics);
    const pass = passStats(metrics);
    const stats = subjectStats(metrics, state.term);
    const dist = distributionOf(metrics);
    const coreStats = stats.filter(function (s) { return s.sj.core; });
    const sortedStats = (coreStats.length ? coreStats : stats).slice().sort(function (a, b) { return a.avg - b.avg; });
    const best = sortedStats[sortedStats.length - 1] || null;
    const worst = sortedStats[0] || null;
    const list = scopedStudents(true);

    const info =
      '<div class="print-info-grid">' +
      printInfo("الصف", grade.label) +
      printInfo("الفصل الدراسي", term.label) +
      printInfo("عدد الطلاب", String(metrics.length)) +
      printInfo("المرصودون", String(withMarks.length)) +
      printInfo("متوسط الأداء", avg == null ? "—" : fmt(avg, 1) + "%") +
      printInfo("نسبة النجاح", pass.rate == null ? "—" : fmt(pass.rate, 1) + "%") +
      printInfo("أفضل مادة", best ? best.sj.name : "—") +
      printInfo("أضعف مادة", worst ? worst.sj.name : "—") +
      "</div>";

    const subjectRows = stats.length
      ? stats
          .map(function (s) {
            const passRate = s.count ? (s.pass / s.count) * 100 : 0;
            return (
              "<tr><td class=\"subject-name\">" + esc(s.sj.name) + "</td><td>" +
              (s.sj.core ? "أساسية" : "مساعدة") + "</td><td>" + s.count + "</td><td>" +
              fmt(s.avg, 1) + "%</td><td>" + fmt(s.max, 1) + "%</td><td>" + fmt(s.min, 1) + "%</td><td>" +
              fmt(passRate, 0) + "%</td></tr>"
            );
          })
          .join("")
      : '<tr><td colspan="7">لا توجد درجات مرصودة.</td></tr>';

    const distRows = dist
      .map(function (d) {
        return "<tr><td>" + esc(d.label) + "</td><td>" + d.count + "</td><td>" + fmt(d.pct, 1) + "%</td></tr>";
      })
      .join("");

    const classRows = (grade.classes || []).length
      ? grade.classes
          .map(function (cls) {
            const sub = grade.students.filter(function (s) { return s.class === cls; });
            const m = computeMetrics(sub, state.term);
            const a = avgPct(m);
            const p = passStats(m);
            return (
              "<tr><td>" + esc(cls) + "</td><td>" + sub.length + "</td><td>" +
              (a == null ? "—" : fmt(a, 1) + "%") + "</td><td>" +
              (p.rate == null ? "—" : fmt(p.rate, 1) + "%") + "</td></tr>"
            );
          })
          .join("")
      : '<tr><td colspan="4">لا توجد فصول مسجلة.</td></tr>';

    const termRows = (grade.terms || [])
      .map(function (t) {
        const m = computeMetrics(list, t.id);
        const a = avgPct(m);
        const count = m.filter(function (x) { return x.agg.pct != null; }).length;
        return (
          "<tr><td>" + esc(t.label) + "</td><td>" + (a == null ? "—" : fmt(a, 1) + "%") +
          "</td><td>" + count + "</td></tr>"
        );
      })
      .join("");

    const inner =
      '<div class="print-section"><h3>المؤشرات العامة</h3>' + info + "</div>" +
      '<div class="print-section"><h3>تحليل المواد</h3>' +
      '<table class="print-table"><thead><tr><th>المادة</th><th>النوع</th><th>المرصود</th><th>المتوسط</th><th>أعلى</th><th>أدنى</th><th>نسبة النجاح</th></tr></thead><tbody>' +
      subjectRows + "</tbody></table></div>" +
      '<div class="print-section"><h3>توزيع المستويات</h3>' +
      '<table class="print-table"><thead><tr><th>المستوى</th><th>عدد الطلاب</th><th>النسبة</th></tr></thead><tbody>' +
      distRows + "</tbody></table></div>" +
      '<div class="print-section"><h3>مقارنة الفصول</h3>' +
      '<table class="print-table"><thead><tr><th>الفصل</th><th>عدد الطلاب</th><th>المتوسط</th><th>نسبة النجاح</th></tr></thead><tbody>' +
      classRows + "</tbody></table></div>" +
      '<div class="print-section"><h3>مقارنة الفصول الدراسية</h3>' +
      '<table class="print-table"><thead><tr><th>الفصل الدراسي</th><th>المتوسط</th><th>عدد المرصودين</th></tr></thead><tbody>' +
      termRows + "</tbody></table></div>";

    printReport("تقرير الإحصائيات", yearData().label + " — " + term.label, inner, "portrait");
  }

  function printDirectoryReport() {
    const grade = gradeData();
    const term = termData();
    if (!grade || !term) {
      window.alert("لا توجد بيانات لطباعتها.");
      return;
    }
    const base = metricsForScope();
    const q = state.query.trim();
    const nq = normAr(q);
    let rows = base.filter(function (m) {
      if (!q) return true;
      return normAr(m.st.name).includes(nq) || String(m.st.seat == null ? "" : m.st.seat).includes(q);
    });
    rows = rows.slice().sort(function (a, b) {
      return String(a.st.class || "").localeCompare(String(b.st.class || ""), "ar") ||
        (a.st.seat == null ? 9999 : a.st.seat) - (b.st.seat == null ? 9999 : b.st.seat);
    });

    const males = rows.filter(function (m) { return m.st.gender === "ذكر"; }).length;
    const females = rows.filter(function (m) { return m.st.gender === "أنثى"; }).length;

    const info =
      '<div class="print-info-grid">' +
      printInfo("العام الدراسي", yearData().label) +
      printInfo("الصف", grade.label) +
      printInfo("الفصل / المجموعة", scopeLabel()) +
      printInfo("الإجمالي", String(rows.length)) +
      printInfo("ذكور", String(males)) +
      printInfo("إناث", String(females)) +
      printInfo("الفصول", String((grade.classes || []).length)) +
      (q ? printInfo("نتائج البحث", q) : printInfo("الفصل الدراسي", term.label)) +
      "</div>";

    const body = rows.length
      ? rows
          .map(function (m, i) {
            const st = m.st;
            return (
              "<tr><td>" + (i + 1) + "</td><td>" + esc(st.name) + "</td><td>" +
              esc(st.class || "—") + "</td><td>" + esc(st.seat == null ? "—" : st.seat) + "</td><td>" +
              esc(st.gender || "—") + "</td><td>" + esc(st.religion || "—") + "</td><td>" +
              esc(st.enrollment || st.status || "—") + "</td><td>" + esc(m.status.label) + "</td></tr>"
            );
          })
          .join("")
      : '<tr><td colspan="8">لا يوجد طلاب مطابقون.</td></tr>';

    const inner =
      '<div class="print-section"><h3>بيانات الدليل</h3>' + info + "</div>" +
      '<div class="print-section"><h3>قائمة الطلاب</h3>' +
      '<table class="print-table"><thead><tr><th>م</th><th>اسم الطالب</th><th>الفصل</th><th>الجلوس</th><th>النوع</th><th>الديانة</th><th>حالة القيد</th><th>النتيجة</th></tr></thead><tbody>' +
      body + "</tbody></table></div>";

    printReport("دليل الطلاب", yearData().label + " — " + grade.label, inner, "portrait");
  }

  function printAboutReport() {
    const school = schoolData();
    const info =
      '<div class="print-info-grid">' +
      printInfo("اسم المدرسة", school.name) +
      printInfo("الإدارة التعليمية", school.management) +
      printInfo("المحافظة", school.governorate) +
      printInfo("مدير المدرسة", school.principal) +
      printInfo("منسق الجودة", school.quality) +
      printInfo("مسؤول الكنترول", school.control) +
      printInfo("حاسب الكنترول", school.computer) +
      printInfo("تاريخ البيانات", DATA.generatedAt) +
      "</div>";

    let coverage = "";
    Object.keys(DATA.years).forEach(function (yid) {
      const y = DATA.years[yid];
      Object.keys(y.grades)
        .sort(function (a, b) { return Number(a) - Number(b); })
        .forEach(function (gid) {
          const g = y.grades[gid];
          const terms = (g.terms || []).map(function (t) {
            return t.label + (termHasData(g, t.id) ? "" : " (غير مرصود)");
          });
          coverage +=
            "<tr><td>" + esc(y.label) + "</td><td>" + esc(g.label) + "</td><td>" + g.students.length +
            "</td><td>" + (g.classes || []).length + "</td><td>" + esc(terms.join(" · ")) + "</td></tr>";
        });
    });

    const notes = [
      "بيانات العام 2025/2026 كاملة لجميع الصفوف من الأول إلى السادس، وتشمل درجات الفصلين والنتيجة النهائية.",
      "ملفات العام 2024/2025 جزئية: الصف السادس يحتوي على درجات الفصل الأول فقط، والصفوف الثالث والرابع والخامس تحتوي على بيانات الطلاب دون درجات مرصودة.",
      "نتائج العام 2023/2024 تعتمد على التقييم الوصفي للصفين الرابع والسادس، مع كشوف أوائل رسمية للصفين الرابع والخامس.",
      "كشوف الأوائل الرسمية للعام 2023/2024 مجموعها من 700 درجة، وتم استخراج الأسماء من ملفات PDF الرسمية.",
      "جميع البيانات تُقرأ من ملفات الكنترول الأصلية، ولا يتم تعديل أي درجة داخل البرنامج."
    ];

    const inner =
      '<div class="print-section"><h3>بيانات المدرسة</h3>' + info + "</div>" +
      '<div class="print-section"><h3>تغطية البيانات</h3>' +
      '<table class="print-table"><thead><tr><th>العام الدراسي</th><th>الصف</th><th>عدد الطلاب</th><th>الفصول</th><th>الفصول الدراسية المتاحة</th></tr></thead><tbody>' +
      coverage + "</tbody></table></div>" +
      '<div class="print-section"><h3>ملاحظات البيانات</h3>' +
      notes
        .map(function (note) { return '<div class="print-note-item">• ' + esc(note) + "</div>"; })
        .join("") +
      "</div>";

    printReport("بيانات البرنامج والتغطية", "نظام كنترول " + schoolShort() + " — " + DATA.generatedAt, inner, "portrait");
  }

  function printContentReport(view) {
    const key = CONTENT_KEYS[view];
    const item = (key && state.content[key]) || { title: VIEW_TITLES[view] || '', body: '' };
    const body = esc(item.body || '').replace(/\n/g, '<br>');
    printReport(item.title || VIEW_TITLES[view] || 'تقرير', 'وثيقة/بيان مدرسي قابل للتعديل والحفظ',
      '<div class="print-section"><h3>' + esc(item.title || VIEW_TITLES[view] || '') + '</h3>' +
      '<div class="print-note-lines" style="min-height:180px;line-height:1.9;font-size:12px">' + (body || 'لا يوجد محتوى.') + '</div></div>', 'portrait');
  }

  function printCurrentReport() {
    if (state.view === "results") printResultsSheet();
    else if (state.view === "cards") printCardsReport();
    else if (state.view === "top") printTopReport();
    else if (state.view === "stats") printStatsReport();
    else if (state.view === "directory") printDirectoryReport();
    else if (state.view === "teachers") printTeachersReport();
    else if (state.view === "students") printStudentsReport();
    else if (state.view === "resultsHub") {
      const years = Object.keys(DATA.years || {}).sort().reverse();
      const rows = [];
      years.forEach(function (yk) {
        const y = DATA.years[yk];
        const gradeKeys = sortedGradeKeys(yk);
        gradeKeys.forEach(function (gk) {
          const g = (y.grades || {})[gk];
          rows.push('<tr><td>' + esc(y.label || yk) + '</td><td>' + esc((g && (g.short||g.label)) || gk) + '</td><td>' + ((g && g.students) ? g.students.length : 0) + '</td><td>' + esc((g && g.note) || (y.note||'')) + '</td></tr>');
        });
      });
      printReport('تصدير CSV للطباعة', 'معاينة ملفات CSV الجاهزة', '<div class="print-section"><h3>ملفات CSV للطباعة</h3><table class="p-table"><thead><tr><th>ملف CSV</th><th>الصف</th><th>عدد الطلاب</th><th>الفصل</th></tr></thead><tbody>' + rows.join('') + '</tbody></table></div>');
      }
    else if (state.view === "vision" || state.view === "childRights" || state.view === "controlSystem" || state.view === "bylaws") printContentReport(state.view);
    else if (state.view === "about") printAboutReport();
    else printDashboardReport();
  }

  function exportCSV() {
    const pack = visibleResultRows();
    if (!pack.rows.length) {
      window.alert("لا توجد نتائج لتصديرها.");
      return;
    }
    const grade = gradeData();
    const term = termData();
    const header = ["م", "اسم الطالب", "الفصل", "رقم الجلوس"]
      .concat(pack.allSubjects.map(function (sj) { return sj.name; }))
      .concat(["المجموع", "من", "النسبة", "الترتيب", "النتيجة"]);
    const lines = [header];
    pack.rows.forEach(function (m, i) {
      const line = [i + 1, m.st.name, m.st.class, m.st.seat == null ? "" : m.st.seat];
      pack.allSubjects.forEach(function (sj) {
        const mark = markOf(m.st, state.term, sj);
        if (!mark) line.push("");
        else if (mark.v != null) line.push(mark.v);
        else line.push(mark.e || mark.s || "");
      });
      line.push(m.agg.pct == null ? "" : m.agg.total);
      line.push(m.agg.pct == null ? "" : m.agg.max);
      line.push(m.agg.pct == null ? "" : m.agg.pct);
      line.push(m.rank == null ? "" : m.rank);
      line.push(m.status.label);
      lines.push(line);
    });
    const csv =
      "\uFEFF" +
      lines
        .map(function (line) {
          return line
            .map(function (cell) {
              return '"' + String(cell == null ? "" : cell).replace(/"/g, '""') + '"';
            })
            .join(",");
        })
        .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ("نتائج_" + (grade ? grade.short : "") + "_" + (term ? term.label : "") + ".csv").replace(/[\\/:*?"<>|]/g, "-");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  /* ------------------------------------------------------------------------
     Selectors / chrome
     ------------------------------------------------------------------------ */
  function syncSelectors() {
    const y = yearData();
    if (!y) return;

    els.year.innerHTML = yearKeys
      .map(function (id) { return '<option value="' + esc(id) + '">' + esc(DATA.years[id].label) + "</option>"; })
      .join("");
    els.year.value = state.year;

    const keys = sortedGradeKeys();
    if (!keys.includes(state.grade)) state.grade = keys.includes("6") ? "6" : keys[0];
    els.grade.innerHTML = keys
      .map(function (id) {
        const g = y.grades[id];
        return '<option value="' + esc(id) + '">' + esc(g.label) + " — " + g.students.length + " طالب</option>";
      })
      .join("");
    els.grade.value = state.grade;

    const grade = gradeData();
    const terms = (grade && grade.terms) || [];
    const termIds = terms.map(function (t) { return t.id; });
    if (!termIds.includes(state.term)) state.term = defaultTermId(grade);
    els.term.innerHTML = terms
      .map(function (t) {
        return '<option value="' + esc(t.id) + '">' + esc(t.label) + (termHasData(grade, t.id) ? "" : " — لا توجد درجات") + "</option>";
      })
      .join("");
    els.term.value = state.term;

    const classes = (grade && grade.classes) || [];
    if (state.cls !== "all" && !classes.includes(state.cls)) state.cls = "all";
    els.cls.innerHTML =
      '<option value="all">كل الفصول (' + (grade ? grade.students.length : 0) + ")</option>" +
      classes.map(function (c) { return '<option value="' + esc(c) + '">فصل ' + esc(c) + "</option>"; }).join("");
    els.cls.value = state.cls;

    els.search.value = state.query;
    els.searchClear.hidden = !state.query;

    updateNav();
    updateTopbar();
    persist();
  }

  function updateNav() {
    document.querySelectorAll(".nav-item").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.view === state.view);
    });
  }

  function updateTopbar() {
    const school = schoolData();
    const viewEmoji = {
      home: "🏠", resultsHub: "📊", controlSystem: "🗂️", vision: "🌟", childRights: "🧸", students: "🎓",
      teachers: "👩‍🏫", bylaws: "📜", dashboard: "📊", results: "📋", cards: "🪪",
      top: "🏆", stats: "📈", directory: "📒", about: "ℹ️"
    };
    const viewAnim = {
      home: "pop", resultsHub: "bounce", controlSystem: "float", vision: "twinkle", childRights: "bounce",
      students: "float", teachers: "sway", bylaws: "twinkle", dashboard: "float",
      results: "sway", cards: "pop", top: "bounce", stats: "float",
      directory: "sway", about: "twinkle"
    };
    const emoji = viewEmoji[state.view] || "📌";
    els.topbarTitle.innerHTML =
      '<span class="title-emoji ' + (viewAnim[state.view] || "float") + '">' + emoji + "</span>" +
      esc(VIEW_TITLES[state.view] || "الرئيسية");
    const grade = gradeData();
    els.topbarSubtitle.textContent = school.name + (grade ? " · " + grade.short : "");
    els.topbarYear.textContent = "العام الدراسي " + (yearData() ? yearData().label : "");
    if (els.footerSchool) {
      els.footerSchool.textContent = school.name + " — " + school.management;
    }
    if (els.brandSub) els.brandSub.textContent = schoolShort();
    updateFilters();
    document.title = "كنترول " + schoolShort() + " | نظام إدارة المدرسة";
  }

  /* الصف/الفصل يظهران فقط في شاشات الكنترول والنتائج وبيانات الطلاب */
  const FILTER_VIEWS = {
    controlSystem: 1, dashboard: 1, results: 1, cards: 1, top: 1,
    stats: 1, directory: 1, students: 1
  };
  function updateFilters() {
    if (!els.filtersBar) return;
    els.filtersBar.hidden = !FILTER_VIEWS[state.view];
  }

  async function api(path, options) {
    const method = (options && options.method) || "GET";
    let payload = null;
    if (options && options.body) {
      try { payload = JSON.parse(options.body); } catch (e) { payload = options.body; }
    }

    if (window.pywebview && window.pywebview.api && window.pywebview.api.route) {
      return window.pywebview.api.route(method, path, payload);
    }

    // في وضع سطح المكتب قد تتأخر واجهة pywebview لحظة تحميل الصفحة
    const desktopLike = location.protocol === "file:" || /pywebview/i.test(navigator.userAgent || "");
    if (desktopLike) {
      const ready = await waitForDesktop(2500);
      if (ready) return window.pywebview.api.route(method, path, payload);
    }

    const opts = Object.assign({ headers: { 'Content-Type': 'application/json' } }, options || {});
    const res = await fetch(path, opts);
    const data = await res.json().catch(function () { return {}; });
    if (!res.ok) throw new Error(data.error || ('HTTP ' + res.status));
    return data;
  }

  function waitForDesktop(timeout) {
    return new Promise(function (resolve) {
      if (window.pywebview && window.pywebview.api) return resolve(true);
      let settled = false;
      const done = function (ok) {
        if (settled) return;
        settled = true;
        window.removeEventListener("pywebviewready", onReady);
        resolve(ok);
      };
      const onReady = function () { done(!!(window.pywebview && window.pywebview.api)); };
      window.addEventListener("pywebviewready", onReady);
      setTimeout(function () { done(!!(window.pywebview && window.pywebview.api)); }, timeout || 2500);
    });
  }

  async function loadTeachers(force) {
    if (state.teachers.length && !force) return state.teachers;
    const data = await api('/api/teachers');
    state.teachers = data.items || [];
    state.dbReady = true;
    state.dbError = '';
    return state.teachers;
  }

  async function loadStudents(force) {
    const q = state.studentsQuery.trim();
    const grade = state.studentsGrade || '';
    const params = new URLSearchParams();
    if (grade) params.set('grade', grade);
    if (q) params.set('q', q);
    const data = await api('/api/students' + (params.toString() ? '?' + params.toString() : ''));
    state.students = data.items || [];
    state.studentGrades = data.grades || state.studentGrades || [];
    state.dbReady = true;
    state.dbError = '';
    return state.students;
  }

  const CONTENT_KEYS = {
    vision: 'vision_mission',
    childRights: 'child_rights',
    controlSystem: 'control_system',
    bylaws: 'bylaws'
  };

  async function loadContent(view, force) {
    const key = CONTENT_KEYS[view];
    if (!key) return null;
    if (state.content[key] && !force) return state.content[key];
    const data = await api('/api/content/' + encodeURIComponent(key));
    state.content[key] = data.item || { key: key, title: VIEW_TITLES[view] || '', body: '' };
    state.dbReady = true;
    state.dbError = '';
    return state.content[key];
  }

  async function saveContent(view) {
    const key = CONTENT_KEYS[view];
    if (!key) return;
    const titleEl = document.getElementById('contentTitleInput');
    const bodyEl = document.getElementById('contentBodyInput');
    const item = {
      title: titleEl ? titleEl.value.trim() : ((state.content[key] && state.content[key].title) || VIEW_TITLES[view] || ''),
      body: bodyEl ? bodyEl.value : ((state.content[key] && state.content[key].body) || '')
    };
    const data = await api('/api/content/' + encodeURIComponent(key), {
      method: 'PUT',
      body: JSON.stringify(item)
    });
    state.content[key] = data.item || Object.assign({ key: key }, item);
    state.dbReady = true;
    state.dbError = '';
  }

  function renderContentView(view) {
    const key = CONTENT_KEYS[view];
    const item = (key && state.content[key]) || { title: VIEW_TITLES[view] || '', body: '', updated_at: '' };
    const updated = item.updated_at ? ('آخر حفظ: ' + esc(item.updated_at)) : 'لم يتم الحفظ بعد.';
    return '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
      '<div class="view-actions">' +
        '<button class="btn" data-action="reload-content" data-viewname="' + esc(view) + '">' + icon('spark') + ' تحديث</button>' +
        '<button class="btn" data-action="print-report">' + icon('print') + ' طباعة</button>' +
        '<button class="btn primary" data-action="save-content" data-viewname="' + esc(view) + '">' + icon('check') + ' حفظ</button>' +
      '</div></div>' +
      dbNotice() +
      '<div class="panel content-panel">' +
        '<div class="panel-head"><div><h3>' + esc(item.title || VIEW_TITLES[view] || '') + '</h3><p id="contentSaveStatus">' + updated + '</p></div></div>' +
        '<div class="content-form">' +
          '<label class="content-label">عنوان القسم</label>' +
          '<input id="contentTitleInput" class="content-title-input" type="text" value="' + esc(item.title || VIEW_TITLES[view] || '') + '">' +
          '<label class="content-label">المحتوى</label>' +
          '<textarea id="contentBodyInput" class="content-body-input" rows="18">' + esc(item.body || '') + '</textarea>' +
          '<div class="content-hint">يتم الحفظ في ملف <code>school_data.db</code> داخل نفس المجلد بعد تشغيل <code>server.py</code>.</div>' +
        '</div>' +
      '</div>';
  }


  function dbNotice() {
    if (state.dbReady) return '';
    return '<div class="notice warn" style="margin-bottom:14px"><span class="n-ico">' + icon('alert') + '</span><div>' +
      '<b>قاعدة البيانات غير متصلة.</b> لحفظ الإضافة والتعديل في SQLite شغّل الملف <code>server.py</code> ثم افتح البرنامج من العنوان <code>http://127.0.0.1:8000/</code>.' +
      (state.dbError ? '<div style="margin-top:4px;color:#8a4b00">' + esc(state.dbError) + '</div>' : '') +
      '</div></div>';
  }

  const TEACHER_TYPES = ["معينين", "بالحصة", "اداريين"];

  function teacherType(t) {
    const raw = normAr((t && t.type) || "");
    if (!raw) return "معينين";
    if (raw.indexOf("حص") !== -1) return "بالحصة";
    if (raw.indexOf("اداري") !== -1) return "اداريين";
    return "معينين";
  }

  function teacherTypeSelect(value) {
    const current = teacherType({ type: value });
    return '<label class="settings-field"><span>التصنيف</span><select name="type">' +
      TEACHER_TYPES.map(function (k) {
        return '<option value="' + esc(k) + '"' + (k === current ? ' selected' : '') + '>' + esc(k) + '</option>';
      }).join("") + '</select></label>';
  }

  function teacherMoveBtns(t) {
    return '<button class="btn sm" data-action="move-teacher" data-id="' + esc(t.id) + '" data-dir="up" title="أعلى">▲</button>' +
      '<button class="btn sm" data-action="move-teacher" data-id="' + esc(t.id) + '" data-dir="down" title="أسفل">▼</button>';
  }

  function teacherTypeChips(all) {
    const counts = { "الكل": all.length };
    TEACHER_TYPES.forEach(function (k) { counts[k] = 0; });
    all.forEach(function (t) { counts[teacherType(t)] = (counts[teacherType(t)] || 0) + 1; });
    return '<div class="teacher-types">' + ["الكل"].concat(TEACHER_TYPES).map(function (k) {
      const active = (state.teachersType || "الكل") === k;
      return '<button class="type-chip' + (active ? ' is-active' : '') + '" data-action="teachers-type" data-type="' + esc(k) + '">' +
        esc(k) + '<span>' + (counts[k] || 0) + '</span></button>';
    }).join("") + '</div>';
  }

  async function moveTeacher(id, dir) {
    const all = (state.teachers || []).slice();
    const idx = all.findIndex(function (t) { return String(t.id) === String(id); });
    const next = idx + (dir === "up" ? -1 : 1);
    if (idx < 0 || next < 0 || next >= all.length) return;
    const tmp = all[idx];
    all[idx] = all[next];
    all[next] = tmp;
    try {
      for (let i = 0; i < all.length; i++) {
        const t = all[i];
        if (Number(t.sort_order) === i + 1) continue;
        await api('/api/teachers/' + t.id, { method: 'PUT', body: JSON.stringify(Object.assign({}, t, { sort_order: i + 1 })) });
      }
      await loadTeachers(true);
      renderView();
    } catch (err) {
      window.alert('تعذر حفظ الترتيب. تأكد من تشغيل server.py.\n' + (err && err.message ? err.message : ''));
    }
  }

  function teacherRows(list) {
    if (!list.length) return '<tr><td colspan="10" style="text-align:center;padding:18px;color:#6a8296">لا توجد بيانات.</td></tr>';
    const reorder = !!state.teachersReorder;
    return list.map(function (t, i) {
      return '<tr>' +
        '<td>' + (i + 1) + '</td>' +
        '<td class="name-cell">' + esc(t.name || '') + '</td>' +
        '<td>' + esc(t.code || '') + '</td>' +
        '<td>' + esc(t.national_id || '') + '</td>' +
        '<td>' + esc(t.role_grade || '') + '</td>' +
        '<td>' + esc(t.subject || '') + '</td>' +
        '<td>' + esc(t.stage || '') + '</td>' +
        '<td><span class="type-pill t-' + (teacherType(t) === "بالحصة" ? "hissa" : teacherType(t) === "اداريين" ? "admin" : "appointed") + '">' + esc(teacherType(t)) + '</span></td>' +
        '<td>' + esc(t.workplace || '') + '</td>' +
        '<td><div class="row-actions">' +
          (reorder ? teacherMoveBtns(t) : '') +
          '<button class="btn sm" data-action="edit-teacher" data-id="' + esc(t.id) + '">تعديل</button>' +
          '<button class="btn sm danger" data-action="delete-teacher" data-id="' + esc(t.id) + '">حذف</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');
  }

  function tcRow(label, value) {
    if (!value) return "";
    return '<div class="tc-row"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
  }

  function teacherCards(list) {
    if (!list.length) {
      return '<div class="empty"><div class="empty-ico">' + icon('user') + '</div><b>لا توجد بيانات</b><p>أضف أول عامل من زر «إضافة عامل».</p></div>';
    }
    return '<div class="teacher-cards">' + list.map(function (t) {
      const isHissa = /حصة|حصص/.test(t.type || "");
      const emoji = isHissa ? "🧑‍🏫" : "👩‍🏫";
      return (
        '<article class="teacher-card">' +
          '<div class="tc-top">' +
            '<span class="tc-avatar">' + esc(initials(t.name)) + '</span>' +
            '<div class="tc-id"><b>' + esc(t.name || '—') + '</b><small>' + esc(t.role_grade || t.type || 'عامل بالمدرسة') + '</small></div>' +
            '<span class="tc-emoji ' + (isHissa ? "sway" : "float") + '">' + emoji + '</span>' +
          '</div>' +
          '<div class="tc-body">' +
            tcRow('الكود', t.code) +
            tcRow('التخصص', t.subject) +
            tcRow('المرحلة', t.stage) +
            tcRow('مقر العمل', t.workplace) +
            tcRow('المؤهل', t.qualification) +
          '</div>' +
          '<div class="tc-actions">' +
            (state.teachersReorder ? teacherMoveBtns(t) : '') +
            '<button class="btn sm" data-action="edit-teacher" data-id="' + esc(t.id) + '">تعديل</button>' +
            '<button class="btn sm danger" data-action="delete-teacher" data-id="' + esc(t.id) + '">حذف</button>' +
          '</div>' +
        '</article>'
      );
    }).join('') + '</div>';
  }

  function renderTeachers() {
    const q = normAr(state.teachersQuery || '');
    const allTeachers = state.teachers || [];
    const activeType = state.teachersType || "الكل";
    const list = allTeachers.filter(function (t) {
      if (activeType !== "الكل" && teacherType(t) !== activeType) return false;
      if (!q) return true;
      const hay = normAr([t.name, t.code, t.national_id, t.role_grade, t.subject, t.stage, t.type, t.workplace].join(' '));
      return hay.indexOf(q) !== -1;
    });
    const cardsMode = state.teachersView === "cards";
    const viewToggle =
      '<div class="seg-toggle" role="group" aria-label="طريقة العرض">' +
        '<button class="seg-btn' + (!cardsMode ? ' is-active' : '') + '" data-action="teachers-view" data-mode="table">' +
          icon('table') + '<span>جدول</span></button>' +
        '<button class="seg-btn' + (cardsMode ? ' is-active' : '') + '" data-action="teachers-view" data-mode="cards">' +
          icon('cards') + '<span>كروت</span></button>' +
      '</div>';
    const content = cardsMode ? teacherCards(list) :
      '<div class="table-wrap"><table class="data-table"><thead><tr>' +
        '<th>م</th><th>الاسم</th><th>الكود</th><th>الرقم القومي</th><th>الصفة / الدرجة</th><th>التخصص</th><th>المرحلة</th><th>النوع</th><th>مقر العمل</th><th>إجراءات</th>' +
      '</tr></thead><tbody>' + teacherRows(list) + '</tbody></table></div>';
    return '<div class="view-head"><div><h2>بيانات العاملين</h2>' +
      '<p>إضافة وتعديل وحفظ بيانات العاملين والمعلمين في قاعدة بيانات SQLite داخل مجلد البرنامج.</p></div>' +
      '<div class="view-actions">' +
        viewToggle +
        '<button class="btn' + (state.teachersReorder ? ' primary' : '') + '" data-action="teachers-reorder">' + (state.teachersReorder ? '✔ تم الترتيب' : '⇅ إعادة الترتيب') + '</button>' +
        '<button class="btn" data-action="reload-teachers">' + icon('spark') + ' تحديث</button>' +
        '<button class="btn" data-action="print-report">' + icon('print') + ' طباعة القائمة</button>' +
        '<button class="btn primary" data-action="add-teacher">' + icon('user') + ' إضافة عامل</button>' +
      '</div></div>' +
      dbNotice() +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>' + (cardsMode ? 'كروت العاملين' : 'قائمة العاملين') + '</h3><p>العدد: ' + list.length + (q ? ' من أصل ' + allTeachers.length : '') + (state.teachersReorder ? ' — استخدم ▲ ▼ لتغيير الترتيب' : '') + '</p></div>' +
          '<div class="inline-tools"><label class="mini-search"><span>' + icon('search') + '</span><input id="teachersQuery" type="search" placeholder="بحث بالاسم / الكود / الرقم القومي / المادة..." value="' + esc(state.teachersQuery || '') + '"></label></div>' +
        '</div>' +
        teacherTypeChips(allTeachers) +
        content +
      '</div>';
  }

  /* ترتيب الطلاب: افتراضيًا الذكور أبجديًا ثم الإناث أبجديًا */
  function derivedGender(s) {
    if (!s) return "";
    if (s.gender) return s.gender;
    const nid = String(s.national_id || "").replace(/\D/g, "");
    if (nid.length === 14) return (Number(nid.charAt(12)) % 2 === 1) ? "ذكر" : "انثى";
    return "";
  }

  function genderRank(value) {
    const g = normAr(typeof value === "object" ? derivedGender(value) : (value || ""));
    if (!g) return 2;
    if (g.indexOf("ذكر") === 0) return 0;
    if (g.indexOf("انث") === 0) return 1;
    return 2;
  }

  function compareNames(a, b) {
    const an = String(a || "").trim();
    const bn = String(b || "").trim();
    return normAr(an).localeCompare(normAr(bn), "ar") || an.localeCompare(bn, "ar");
  }

  function sortStudents(list) {
    const conf = state.studentsSort || { key: "name", dir: 1 };
    const dir = conf.dir === -1 ? -1 : 1;
    const arr = (list || []).slice();
    arr.sort(function (a, b) {
      let res = 0;
      if (conf.key === "name") {
        // الذكور أولًا ثم الإناث دائمًا، والاتجاه يخص الترتيب الأبجدي داخل كل مجموعة
        res = genderRank(a) - genderRank(b);
        if (res === 0) res = compareNames(a.student_name, b.student_name) * dir;
        return res;
      }
      let va, vb;
      if (conf.key === "seq") { va = Number(a.seq) || 0; vb = Number(b.seq) || 0; }
      else if (conf.key === "gender") { va = genderRank(a); vb = genderRank(b); }
      else if (conf.key === "age") { va = Number(a.age_on_oct) || 0; vb = Number(b.age_on_oct) || 0; }
      else {
        const map = { grade: "grade", class: "class_name", birth: "birth_date", nid: "national_id", phone: "guardian_phone", address: "address" };
        const field = map[conf.key] || "student_name";
        va = a[field] || "";
        vb = b[field] || "";
      }
      if (typeof va === "number" && typeof vb === "number") res = va - vb;
      else res = String(va).localeCompare(String(vb), "ar", { numeric: true });
      if (res === 0) res = compareNames(a.student_name, b.student_name);
      return res * dir;
    });
    return arr;
  }

  function toggleStudentSort(key) {
    const conf = state.studentsSort || { key: "name", dir: 1 };
    if (conf.key === key) {
      state.studentsSort = { key: key, dir: conf.dir === 1 ? -1 : 1 };
    } else {
      state.studentsSort = { key: key, dir: 1 };
    }
    renderView();
    persist();
  }

  function sortTh(key, label) {
    const conf = state.studentsSort || { key: "name", dir: 1 };
    const active = conf.key === key;
    const dir = active ? conf.dir : 0;
    const mark = dir === 1 ? "▲" : dir === -1 ? "▼" : "⇅";
    return '<th class="sortable' + (active ? ' is-sorted' : '') + '" data-sort-key="' + esc(key) + '" title="اضغط للترتيب حسب ' + esc(label) + '">' +
      '<span class="th-label">' + esc(label) + '</span>' +
      '<span class="sort-ind' + (dir === 1 ? ' asc' : dir === -1 ? ' desc' : '') + '">' + mark + '</span></th>';
  }

  function studentRows(list) {
    if (!list.length) return '<tr><td colspan="11" style="text-align:center;padding:18px;color:#6a8296">لا توجد بيانات.</td></tr>';
    return list.map(function (s, i) {
      return '<tr>' +
        '<td>' + esc(s.seq || (i + 1)) + '</td>' +
        '<td class="name-cell">' + esc(s.student_name || '') + '</td>' +
        '<td>' + esc(s.national_id || '') + '</td>' +
        '<td>' + esc(s.grade || '') + '</td>' +
        '<td>' + esc(s.class_name || '') + '</td>' +
        '<td><span class="gender-pill ' + (/انث/.test(normAr(s.gender || '')) ? 'female' : /ذكر/.test(normAr(s.gender || '')) ? 'male' : '') + '">' + esc(s.gender || '—') + '</span></td>' +
        '<td>' + esc(s.birth_date || '') + '</td>' +
        '<td>' + esc(s.age_on_oct || '') + '</td>' +
        '<td>' + esc(s.guardian_phone || '') + '</td>' +
        '<td>' + esc(s.address || '') + '</td>' +
        '<td><div class="row-actions">' +
          '<button class="btn sm" data-action="edit-student" data-id="' + esc(s.id) + '">تعديل</button>' +
          '<button class="btn sm danger" data-action="delete-student" data-id="' + esc(s.id) + '">حذف</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');
  }

  function renderStudents() {
    const list = sortStudents(state.students || []);
    const grades = state.studentGrades || [];
    const gradeOptions = '<option value="">كل الصفوف</option>' + grades.map(function (g) {
      return '<option value="' + esc(g) + '"' + (state.studentsGrade === g ? ' selected' : '') + '>' + esc(g) + '</option>';
    }).join('');
    return '<div class="view-head"><div><h2>بيانات الطلاب</h2>' +
      '<p>إضافة وتعديل وحفظ بيانات الطلاب في قاعدة بيانات SQLite داخل مجلد البرنامج.</p></div>' +
      '<div class="view-actions">' +
        '<button class="btn" data-action="reload-students">' + icon('spark') + ' تحديث</button>' +
        '<button class="btn" data-action="print-report">' + icon('print') + ' طباعة القائمة</button>' +
        '<button class="btn primary" data-action="add-student">' + icon('users') + ' إضافة طالب</button>' +
      '</div></div>' +
      dbNotice() +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>سجل الطلاب</h3><p>العدد: ' + list.length + ' — الترتيب: الذكور أبجديًا ثم الإناث أبجديًا</p></div>' +
          '<div class="inline-tools">' +
            '<label class="mini-search"><span>' + icon('search') + '</span><input id="studentsQuery" type="search" placeholder="بحث بالاسم / الرقم القومي / الفصل / الهاتف..." value="' + esc(state.studentsQuery || '') + '"></label>' +
            '<select id="studentsGradeFilter" class="mini-select">' + gradeOptions + '</select>' +
          '</div>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr>' +
          sortTh('seq', 'م') +
          sortTh('name', 'اسم الطالب') +
          sortTh('nid', 'الرقم القومي') +
          sortTh('grade', 'الصف') +
          sortTh('class', 'الفصل') +
          sortTh('gender', 'النوع') +
          sortTh('birth', 'تاريخ الميلاد') +
          sortTh('age', 'السن في 1/10') +
          sortTh('phone', 'هاتف ولي الأمر') +
          sortTh('address', 'العنوان') +
          '<th>إجراءات</th>' +
        '</tr></thead><tbody>' + studentRows(list) + '</tbody></table></div>' +
      '</div>';
  }

  function openTeacherForm(teacher) {
    const t = teacher || {};
    state.editingTeacherId = t.id || null;
    const title = t.id ? 'تعديل بيانات عامل' : 'إضافة عامل جديد';
    els.modalCard.innerHTML =
      '<div class="modal-letterhead">' +
      '<div class="ml-brand ml-school"><img src="' + LOGO_SCHOOL + '" alt="شعار المدرسة"><span><b>' + esc(schoolShort()) + '</b><small>' + esc(adminShort()) + '</small></span></div>' +
      '<div class="ml-title">' + esc(title) + '</div>' +
      '<div class="ml-brand ml-admin"><span><b>' + esc(adminShort()) + '</b><small>محافظة ' + esc(schoolData().governorate) + '</small></span><img src="' + LOGO_ADMIN + '" alt="شعار الإدارة"></div>' +
      '</div>' +
      '<div class="modal-head"><div class="avatar lg">' + icon('user') + '</div><div class="m-id"><h2>' + esc(title) + '</h2><p>يتم حفظ البيانات في قاعدة SQLite داخل مجلد البرنامج.</p></div>' +
      '<button class="modal-close" data-action="close-modal" aria-label="إغلاق">' + icon('x') + '</button></div>' +
      '<div class="modal-body"><form id="teacherForm" class="settings-form">' +
        settingsField('name','الاسم', t.name) +
        settingsField('code','الكود', t.code) +
        settingsField('national_id','الرقم القومي', t.national_id) +
        settingsField('role_grade','الصفة / الدرجة', t.role_grade) +
        settingsField('subject','التخصص / المادة', t.subject) +
        teacherTypeSelect(t.type) +
        settingsField('stage','المرحلة', t.stage) +
        settingsField('workplace','مقر العمل', t.workplace) +
        settingsField('qualification','المؤهل', t.qualification) +
        settingsField('decision','القرار', t.decision) +
        settingsField('hire_date','تاريخ التعيين', t.hire_date) +
        settingsField('start_date','تاريخ مباشرة العمل', t.start_date) +
        settingsField('hissa_p','حصص ابتدائي', t.hissa_p) +
        settingsField('hissa_prep','حصص إعدادي', t.hissa_prep) +
        settingsField('sort_order','ترتيب العرض', t.sort_order == null ? '' : t.sort_order) +
      '<div class="modal-actions"><button type="button" class="btn" data-action="close-modal">إلغاء</button><span class="spacer"></span><button type="submit" class="btn primary">حفظ</button></div>' +
      '</form></div>';
    els.modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function openStudentForm(student) {
    const s = student || { governorate:'كفرالشيخ', administration:'شرق كفر الشيخ', school_name:'العونة للتعليم الاساسى', nationality:'مصري' };
    state.editingStudentId = s.id || null;
    const title = s.id ? 'تعديل بيانات طالب' : 'إضافة طالب جديد';
    els.modalCard.innerHTML =
      '<div class="modal-letterhead">' +
      '<div class="ml-brand ml-school"><img src="' + LOGO_SCHOOL + '" alt="شعار المدرسة"><span><b>' + esc(schoolShort()) + '</b><small>' + esc(adminShort()) + '</small></span></div>' +
      '<div class="ml-title">' + esc(title) + '</div>' +
      '<div class="ml-brand ml-admin"><span><b>' + esc(adminShort()) + '</b><small>محافظة ' + esc(schoolData().governorate) + '</small></span><img src="' + LOGO_ADMIN + '" alt="شعار الإدارة"></div>' +
      '</div>' +
      '<div class="modal-head"><div class="avatar lg">' + icon('users') + '</div><div class="m-id"><h2>' + esc(title) + '</h2><p>يتم حفظ البيانات في قاعدة SQLite داخل مجلد البرنامج.</p></div>' +
      '<button class="modal-close" data-action="close-modal" aria-label="إغلاق">' + icon('x') + '</button></div>' +
      '<div class="modal-body"><form id="studentForm" class="settings-form">' +
        settingsField('seq','م', s.seq) +
        settingsField('student_name','اسم الطالب', s.student_name) +
        settingsField('national_id','الرقم القومي', s.national_id) +
        settingsField('grade','الصف', s.grade) +
        settingsField('class_name','الفصل', s.class_name) +
        settingsField('gender','النوع', s.gender) +
        settingsField('birth_date','تاريخ الميلاد', s.birth_date) +
        settingsField('age_on_oct','السن في 1/10', s.age_on_oct) +
        settingsField('nationality','الجنسية', s.nationality) +
        settingsField('guardian_phone','هاتف ولي الأمر', s.guardian_phone) +
        settingsField('address','العنوان', s.address) +
        settingsField('vaccination','التطعيم', s.vaccination) +
        settingsField('governorate','المحافظة', s.governorate) +
        settingsField('administration','الإدارة التعليمية', s.administration) +
        settingsField('school_name','اسم المدرسة', s.school_name) +
        settingsField('notes','ملاحظات', s.notes) +
      '<div class="modal-actions"><button type="button" class="btn" data-action="close-modal">إلغاء</button><span class="spacer"></span><button type="submit" class="btn primary">حفظ</button></div>' +
      '</form></div>';
    els.modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  async function saveTeacherForm(form) {
    const data = {};
    ['name','code','national_id','role_grade','subject','type','stage','workplace','qualification','decision','hire_date','start_date','hissa_p','hissa_prep','sort_order'].forEach(function (k) {
      const el = form.elements[k];
      data[k] = el ? el.value.trim() : '';
    });
    if (state.editingTeacherId) await api('/api/teachers/' + state.editingTeacherId, { method:'PUT', body: JSON.stringify(data) });
    else await api('/api/teachers', { method:'POST', body: JSON.stringify(data) });
    closeModal();
    await loadTeachers(true);
    renderView();
  }

  async function saveStudentForm(form) {
    const data = {};
    ['seq','student_name','national_id','grade','class_name','gender','birth_date','age_on_oct','nationality','guardian_phone','address','vaccination','governorate','administration','school_name','notes'].forEach(function (k) {
      const el = form.elements[k];
      data[k] = el ? el.value.trim() : '';
    });
    if (state.editingStudentId) await api('/api/students/' + state.editingStudentId, { method:'PUT', body: JSON.stringify(data) });
    else await api('/api/students', { method:'POST', body: JSON.stringify(data) });
    closeModal();
    await loadStudents(true);
    renderView();
  }

  function printTeachersReport() {
    const q = normAr(state.teachersQuery || '');
    const list = (state.teachers || []).filter(function (t) {
      if (!q) return true;
      const hay = normAr([t.name, t.code, t.national_id, t.role_grade, t.subject, t.stage, t.type, t.workplace].join(' '));
      return hay.indexOf(q) !== -1;
    });
    const rows = list.map(function (t, i) {
      return '<tr><td>' + (i+1) + '</td><td class="name-cell">' + esc(t.name||'') + '</td><td>' + esc(t.code||'') + '</td><td>' + esc(t.national_id||'') + '</td><td>' + esc(t.role_grade||'') + '</td><td>' + esc(t.subject||'') + '</td><td>' + esc(t.stage||'') + '</td><td>' + esc(t.type||'') + '</td></tr>';
    }).join('') || '<tr><td colspan="8">لا توجد بيانات.</td></tr>';
    printReport('تقرير بيانات العاملين', 'إجمالي السجلات: ' + list.length,
      '<div class="print-section"><h3>قائمة العاملين</h3>' +
      '<table class="print-table"><thead><tr><th>م</th><th>الاسم</th><th>الكود</th><th>الرقم القومي</th><th>الصفة / الدرجة</th><th>التخصص</th><th>المرحلة</th><th>النوع</th></tr></thead><tbody>' + rows + '</tbody></table></div>',
      'landscape');
  }

  function printStudentsReport() {
    const list = sortStudents(state.students || []);
    const title = 'تقرير بيانات الطلاب' + (state.studentsGrade ? ' - ' + state.studentsGrade : '');
    const rows = list.map(function (s, i) {
      return '<tr><td>' + esc(s.seq || (i+1)) + '</td><td class="name-cell">' + esc(s.student_name||'') + '</td><td>' + esc(s.national_id||'') + '</td><td>' + esc(s.grade||'') + '</td><td>' + esc(s.class_name||'') + '</td><td>' + esc(s.gender||'') + '</td><td>' + esc(s.birth_date||'') + '</td><td>' + esc(s.guardian_phone||'') + '</td></tr>';
    }).join('') || '<tr><td colspan="8">لا توجد بيانات.</td></tr>';
    printReport(title, 'إجمالي السجلات: ' + list.length,
      '<div class="print-section"><h3>بيانات الطلاب</h3>' +
      '<table class="print-table"><thead><tr><th>م</th><th>اسم الطالب</th><th>الرقم القومي</th><th>الصف</th><th>الفصل</th><th>النوع</th><th>تاريخ الميلاد</th><th>هاتف ولي الأمر</th></tr></thead><tbody>' + rows + '</tbody></table></div>',
      'landscape');
  }

  /* ------------------------------------------------------------------------
     الصفحة الرئيسية: أيقونات الأقسام
     ------------------------------------------------------------------------ */
  /* الصفحة الرئيسية: 3 أقسام رئيسية */
  /* الصفحة الرئيسية: 3 أقسام رئيسية */
  const HOME_SECTIONS = [
    { key: "students", emoji: "🎓", anim: "float", title: "بيانات الطلاب", desc: "سجل الطلاب الكامل مع البحث والتعديل والترتيب والطباعة.", view: "students" },
    { key: "teachers", emoji: "👩‍🏫", anim: "sway", title: "بيانات العاملين", desc: "بيانات المعلمين والعاملين بالمدرسة مع عرض جدول/كروت.", view: "teachers" },
    { key: "results", emoji: "📊", anim: "bounce", title: "نتائج السنوات السابقة", desc: "نتائج الكنترول لكل الأعوام والصفوف المتوفرة بنفس طريقة العرض الحالية.", view: "resultsHub" }
  ];

  const HOME_GROUPS = [
    {
      label: "وثائق وإعدادات المدرسة",
      hint: "تظهر عند الحاجة",
      items: [
        { view: "vision", emoji: "🌟", anim: "twinkle", title: "الرؤية والرسالة", desc: "رؤية المدرسة ورسالتها" },
        { view: "childRights", emoji: "🧸", anim: "bounce", title: "وثيقة حقوق الطفل", desc: "حقوق الطفل وواجباته" },
        { view: "controlSystem", emoji: "🗂️", anim: "float", title: "نظام الكنترول", desc: "أعمال وإجراءات الكنترول" },
        { view: "bylaws", emoji: "📜", anim: "twinkle", title: "اللائحة الداخلية", desc: "لائحة المدرسة الداخلية" },
        { view: "forms", emoji: "📄", anim: "float", title: "النماذج والسجلات", desc: "الإحصاء والجودة والهيكل التنظيمي والصحة والمكتبة - قابلة للتعديل والطباعة" },
        { view: "about", emoji: "ℹ️", anim: "sway", title: "عن البرنامج", desc: "معلومات وبيانات المدرسة" },
        { action: "open-rooms", emoji: "🪑", anim: "float", title: "المحتويات المادية", desc: "محتويات الفصول والمعامل والحديقة" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     المحتويات المادية للفصول والمعامل (من ملف محتويات الفصول)
     ------------------------------------------------------------------------ */
  const ROOMS_DATA = {
    area: 40,
    classes: [
      { label: "فصل 1ب", students: "36" },
      { label: "فصل 2ب", students: "46" },
      { label: "فصل 3ب", students: "32" },
      { label: "فصل 4ب", students: "" },
      { label: "فصل 5ب", students: "" },
      { label: "فصل 6ب", students: "" }
    ],
    classItems: [
      "سبورة عادية", "لوحة المكتب التنفيذي", "دسكات طلبة", "كشاف 3 لمبة",
      "لوحات تعليمية", "مروحة سقف", "كرسى معلم", "مكتب معلم"
    ],
    computerLab: [
      { name: "جهاز كمبيوتر بمشتملته", count: "5" },
      { name: "طربيزة كمبيوتر", count: "3" },
      { name: "دسكات طلبة", count: "" },
      { name: "كشاف 3 لمبة", count: "4" },
      { name: "كرسى معلم", count: "" },
      { name: "مروحة سقف", count: "" },
      { name: "لوحات تعليمية", count: "" }
    ],
    science: [
      { day: "الأحد", slots: [] },
      { day: "الاثنين", slots: [] },
      { day: "الثلاثاء", slots: [["الأولى", "هند 5ب"], ["الثالثة", "6ب هند"], ["الخامسة", "هند 4ب"]] },
      { day: "الأربعاء", slots: [] },
      { day: "الخميس", slots: [["الأولى", "هند 5ب"], ["الثانية", "هند 6ب"], ["الثالثة", "هند 6ب"], ["الرابعة", "هند 4ب"], ["الخامسة", "هند 4ب"]] }
    ],
    plants: [
      "ريحان", "ياسمين", "بنسوان", "لافندر", "ورد بلدي", "صبار", "مانجو", "رمان",
      "جوافة", "خوخ", "تفاح", "بشملة", "ليمون", "قاقا", "ام الفروكهة",
      "مشمش", "يوسف افندى", "تين", "برتقال", "زيتون", "عنب"
    ]
  };

  let roomsTab = "classes";

  function roomsTabBtn(key, label, activeTab) {
    return '<button type="button" class="rooms-tab' + (activeTab === key ? ' is-active' : '') + '" data-action="rooms-tab" data-tab="' + esc(key) + '">' + esc(label) + '</button>';
  }

  function roomsClassesHtml() {
    const d = ROOMS_DATA;
    const head = d.classes.map(function (c) { return '<th>' + esc(c.label) + '</th>'; }).join("");
    const rows = d.classItems.map(function (item) {
      return '<tr><td class="name-cell">' + esc(item) + '</td>' +
        d.classes.map(function () { return '<td class="rooms-mark">✓</td>'; }).join("") + '</tr>';
    }).join("");
    const students = '<tr class="rooms-total"><td class="name-cell">عدد التلاميذ</td>' +
      d.classes.map(function (c) { return '<td>' + esc(c.students || "—") + '</td>'; }).join("") + '</tr>';
    const area = '<tr class="rooms-total"><td class="name-cell">مساحة الفصل (م²)</td>' +
      d.classes.map(function () { return '<td>' + d.area + '</td>'; }).join("") + '</tr>';
    return '<div class="table-wrap" style="max-height:none"><table class="data rooms-matrix"><thead><tr><th>اسم الصنف</th>' + head + '</tr></thead><tbody>' + rows + students + area + '</tbody></table></div>' +
      '<p class="rooms-note">العدد غير مذكور في الملف لكل صنف، لذلك وضعت علامة ✓. الفصول من الرابع إلى السادس بلا عدد تلاميذ في الملف.</p>';
  }

  function roomsLabHtml() {
    const rows = ROOMS_DATA.computerLab.map(function (item, i) {
      return '<tr><td>' + (i + 1) + '</td><td class="name-cell">' + esc(item.name) + '</td><td>' + esc(item.count || "—") + '</td></tr>';
    }).join("");
    return '<div class="table-wrap" style="max-height:none"><table class="data"><thead><tr><th>م</th><th>اسم الصنف</th><th>العدد</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="rooms-note">معلم الحاسب الآلي: غير مذكور في الملف. مدير المدرسة: محمد عبدالعزيز.</p>';
  }

  function roomsScienceHtml() {
    const boxes = ROOMS_DATA.science.map(function (row) {
      const list = row.slots.length
        ? '<ul class="rooms-list">' + row.slots.map(function (s) {
            return '<li><span>الحصة ' + esc(s[0]) + '</span><b>' + esc(s[1]) + '</b></li>';
          }).join("") + '</ul>'
        : '<p class="rooms-empty">لا حصص</p>';
      return '<div class="rooms-box"><h4>' + esc(row.day) + '</h4>' + list + '</div>';
    }).join("");
    return '<div class="rooms-grid">' + boxes + '</div>' +
      '<p class="rooms-note">جدول تشغيل معمل العلوم كما ورد في الملف. أمين المعمل: ريحان. مدير المدرسة: محمد عبدالعزيز.</p>';
  }

  function roomsPlantsHtml() {
    const chips = ROOMS_DATA.plants.map(function (name) {
      return '<span class="rooms-chip">' + esc(name) + '</span>';
    }).join("");
    return '<div class="rooms-chips">' + chips + '</div>' +
      '<p class="rooms-note">قائمة النباتات والشتلات كما وردت في نهاية الملف دون عنوان.</p>';
  }

  function openRoomsModal(tab) {
    if (tab) roomsTab = tab;
    const s = schoolData();
    const bodies = { classes: roomsClassesHtml, lab: roomsLabHtml, science: roomsScienceHtml, plants: roomsPlantsHtml };
    const body = (bodies[roomsTab] || roomsClassesHtml)();
    els.modalCard.innerHTML =
      '<div class="modal-letterhead">' +
      '<div class="ml-brand ml-school"><img src="' + LOGO_SCHOOL + '" alt="شعار مدرسة العونة">' +
      "<span><b>" + esc(schoolShort()) + "</b><small>" + esc(adminShort()) + "</small></span></div>" +
      '<div class="ml-title">المحتويات المادية</div>' +
      '<div class="ml-brand ml-admin"><span><b>' + esc(adminShort()) + "</b><small>محافظة " + esc(s.governorate || "") + "</small></span>" +
      '<img src="' + LOGO_ADMIN + '" alt="شعار إدارة شرق كفر الشيخ التعليمية"></div>' +
      "</div>" +
      '<div class="modal-head"><div class="avatar lg">' + icon("school") + '</div>' +
      '<div class="m-id"><h2>المحتويات المادية للفصول والمعامل</h2><p>مساحة الفصل ' + ROOMS_DATA.area + ' م² — مدرسة العونة تعليم أساسي</p>' +
      '<div class="m-badges"><span class="badge">' + ROOMS_DATA.classes.length + ' فصول</span>' +
      '<span class="badge">معمل حاسب آلي</span><span class="badge">معمل علوم</span></div></div>' +
      '<button class="modal-close" data-action="close-modal" aria-label="إغلاق">' + icon("x") + '</button></div>' +
      '<div class="modal-body">' +
      '<div class="rooms-tabs">' +
        roomsTabBtn("classes", "الفصول", roomsTab) +
        roomsTabBtn("lab", "معمل الحاسب الآلي", roomsTab) +
        roomsTabBtn("science", "معمل العلوم", roomsTab) +
        roomsTabBtn("plants", "النباتات", roomsTab) +
      '</div>' + body +
      '<div class="modal-actions"><span class="spacer"></span>' +
      '<button type="button" class="btn" data-action="close-modal">إغلاق</button></div>' +
      '</div>';
    els.modal.hidden = false;
    document.body.classList.add("modal-open");
    els.modal.scrollTop = 0;
  }

  function renderHome() {
    const school = schoolData();
    const primary = HOME_SECTIONS.map(function (item) {
      return (
        '<button class="home-card home-card-primary" data-action="goto" data-view="' + esc(item.view) + '">' +
          '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
          '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
          '<span class="home-go">?</span>' +
        '</button>'
      );
    }).join("");

    const groups = HOME_GROUPS.map(function (group) {
      const cards = group.items.map(function (item) {
        return (
          '<button class="home-card" ' + (item.action
            ? 'data-action="' + esc(item.action) + '"'
            : 'data-action="goto" data-view="' + esc(item.view) + '"') + '>' +
            '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
            '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
            '<span class="home-go">?</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section class="home-group">' +
          '<div class="home-group-head"><h2>' + esc(group.label) + '</h2><p>' + esc(group.hint) + '</p></div>' +
          '<div class="home-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join("");

    return (
      '<div class="home-hero">' +
        '<div class="home-hero-text">' +
          '<span class="home-eyebrow">لوحة الأقسام</span>' +
          '<h2>' + 'مرحبًا بكم في نظام ' + esc(schoolShort()) + '</h2>' +
          '<p>اختر القسم الذي تريد فتحه. الأقسام الرئيسية ثلاثة: بيانات الطلاب، بيانات العاملين، ونتائج السنوات السابقة.</p>' +
        '</div>' +
        '<div class="home-hero-art" aria-hidden="true">' +
          '<span class="hero-emoji float">??</span>' +
          '<span class="hero-emoji twinkle">?</span>' +
          '<span class="hero-emoji bounce">??</span>' +
          '<span class="hero-emoji sway">??</span>' +
        '</div>' +
      '</div>' +
      '<section class="home-group home-group-primary">' +
        '<div class="home-group-head"><h2>الأقسام الرئيسية</h2><p>الدخول السريع إلى الأقسام الثلاثة</p></div>' +
        '<div class="home-grid home-grid-primary">' + primary + '</div>' +
      '</section>' + groups
    );
  }

  function renderResultsHub() {
    const years = Object.keys(DATA.years || {}).sort().reverse();
    const blocks = years.map(function (yk) {
      const y = DATA.years[yk];
      const grades = y && y.grades ? y.grades : {};
      const gradeKeys = sortedGradeKeys(yk);
      const gradeBtns = gradeKeys.map(function (gk) {
        const g = grades[gk];
        const count = (g && g.students) ? g.students.length : 0;
        const active = state.year === yk && state.grade === gk;
        return '<button class="year-grade-btn' + (active ? ' is-active' : '') + '" data-action="open-results" data-year="' + esc(yk) + '" data-grade="' + esc(gk) + '">' +
          '<span class="yg-name">' + esc((g && (g.short || g.label)) || ("?? " + gk)) + '</span>' +
          '<span class="yg-count">' + count + ' طالب</span>' +
        '</button>';
      }).join("");
      return '<article class="year-card">' +
        '<div class="year-card-head"><div><h3>📅 ' + esc(y.label || yk) + '</h3><p>' + esc(y.note || "نتائج العام الدراسي") + '</p></div>' +
        '<span class="year-pill">' + gradeKeys.length + ' صفوف</span></div>' +
        '<div class="year-grade-list">' + (gradeBtns || '<div class="muted">لا توجد صفوف متاحة.</div>') + '</div>' +
      '</article>';
    }).join("");

    const quick =
      '<div class="hub-quick">' +
        '<button class="btn primary" data-action="goto" data-view="dashboard"><span class="emoji float">📊</span> لوحة المتابعة</button>' +
        '<button class="btn" data-action="goto" data-view="results"><span class="emoji sway">📋</span> جدول النتائج</button>' +
        '<button class="btn" data-action="goto" data-view="cards"><span class="emoji pop">🪪</span> كروت الطلاب</button>' +
        '<button class="btn" data-action="goto" data-view="top"><span class="emoji bounce">🏆</span> الأوائل</button>' +
        '<button class="btn" data-action="goto" data-view="stats"><span class="emoji float">📈</span> الإحصائيات</button>' +
        '<button class="btn" data-action="goto" data-view="tracking"><span class="emoji pop">📉</span> تتبع التطور</button>' +
        '<button class="btn" data-action="goto" data-view="directory"><span class="emoji sway">📒</span> دليل الطلاب</button>' +
      '</div>';

    return '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + ' طباعة</button></div></div>' +
      '<div class="panel"><div class="panel-head"><div><h3>فتح سريع</h3><p>العام الحالي المحدد: ' + esc((yearData() && yearData().label) || "") + ' — ' + esc((gradeData() && gradeData().short) || "") + '</p></div></div>' +
      '<div class="panel-body">' + quick + '</div></div>' +
      '<div class="years-grid">' + blocks + '</div>';
  }


  function yearOrder(){ return Object.keys(DATA.years||{}).sort(); }
  function yearShortLabel(y){ return (y&& (y.short||y.label)) || ''; }
  function normName(n){ return normAr(n).replace(/[^\u0621-\u064A0-9 ]/g,'').replace(/\s+/g,' ').trim(); }
  function findStudentInGrade(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return null;
    var nn=normName(name);
    return (g.students||[]).find(function(s){ return normName(s.name)===nn; }) || (g.students||[]).find(function(s){ var a=normName(s.name); return a && (a.indexOf(nn)>-1 || nn.indexOf(a)>-1); }) || null;
  }
  function bestTermForGrade(g){
    if(!g) return null;
    var terms=(g.terms||[]).slice();
    var pref=['final','term2','term1'];
    for(var i=0;i<pref.length;i++){ var t=terms.find(function(x){return x.id===pref[i];}); if(t && termHasData(g,t.id)) return t; }
    for(var j=terms.length-1;j>=0;j--){ if(termHasData(g,terms[j].id)) return terms[j]; }
    return terms[terms.length-1] || terms[0] || null;
  }
  function studentYearMetric(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var st=findStudentInGrade(yearId,gradeId,name); if(!st) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var m=studentMetrics(st,t.id);
    return {yearId:yearId,label:yearShortLabel(y),pct:m.agg.pct,total:m.agg.total,max:m.agg.max,grade:g,term:t,student:st};
  }
  function subjectYearMetric(yearId, gradeId, subjectId){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sj=(g.subjects||[]).find(function(s){return s.id===subjectId;}); if(!sj) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sum=0,count=0;
    (g.students||[]).forEach(function(st){
      var mk=markOf(st,t.id,sj); var p=subjectPercent(sj,mk);
      if(p!=null){ sum+=p; count++; }
    });
    return {yearId:yearId,label:yearShortLabel(y),pct: count? (sum/count):null, avg: count? (sum/count):null, count:count, term:t, subject:sj};
  }
  function collectTrackStudents(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.students||[]).forEach(function(st){ var k=normName(st.name); if(!k||map[k]) return; map[k]=true; list.push({name:st.name, key:k}); });
    });
    return list.sort(function(a,b){ return a.name.localeCompare(b.name,'ar'); });
  }
  function collectTrackSubjects(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.subjects||[]).forEach(function(sj){ if(map[sj.id]) return; map[sj.id]=true; list.push({id:sj.id,name:sj.name}); });
    });
    return list;
  }
  function chartSVG(series, opts){
    opts=opts||{}; var W=860,H=340,pad={l:58,r:24,t:24,b:46};
    var vals=series.map(function(x){return x.value;}).filter(function(v){return v!=null;});
    var max = opts.max!=null?opts.max:(vals.length? Math.max(100, Math.ceil(Math.max.apply(null,vals)/10)*10):100);
    if (max<=0) max=100;
    var innerW=W-pad.l-pad.r, innerH=H-pad.t-pad.b;
    var n=series.length || 1;
    var xFor=function(i){ return pad.l + (n===1? innerW/2 : (i*(innerW/(n-1)))); };
    var yFor=function(v){ var vv=Math.max(0,Math.min(max,Number(v)||0)); return pad.t + innerH - (vv/max)*innerH; };
    var grid=''; for(var i=0;i<=5;i++){ var v=(max/5)*i; var y=yFor(v); grid += '<line x1="'+pad.l+'" y1="'+y+'" x2="'+(W-pad.r)+'" y2="'+y+'" stroke="#d7e3f1" stroke-dasharray="4 4"/><text x="'+(pad.l-10)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+fmt(v,0)+(opts.suffix||'')+'</text>'; }
    var marks=''; var bars=''; var linePts=''; var pts=[];
    series.forEach(function(p,i){
      var x=xFor(i); var label=esc(p.label||'');
      marks += '<text x="'+x+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#334155">'+label+'</text>';
      if(p.value==null){
        marks += '<text x="'+x+'" y="'+(pad.t+innerH/2)+'" text-anchor="middle" font-size="11" fill="#94a3b8">لا توجد بيانات</text>';
        return;
      }
      var y=yFor(p.value); pts.push([x,y,p]);
      var bw=Math.min(96, innerW/Math.max(3,n)*0.45);
      bars += '<rect x="'+(x-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+Math.max(0,(pad.t+innerH-y))+'" rx="8" fill="url(#gBar)"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></rect>';
      bars += '<text x="'+x+'" y="'+Math.max(pad.t+12,y-8)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">'+fmt(p.value,1)+(opts.suffix||'')+'</text>';
      linePts += '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#0f8a5f" stroke="#fff" stroke-width="2"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></circle>';
    });
    var line=''; var area='';
    if(pts.length){
      var poly=pts.map(function(pt){return pt[0]+','+pt[1];}).join(' ');
      area='<polygon points="'+pts[0][0]+','+(pad.t+innerH)+' '+poly+' '+pts[pts.length-1][0]+','+(pad.t+innerH)+'" fill="url(#gArea)"></polygon>';
      line = '<polyline points="'+poly+'" fill="none" stroke="#0f8a5f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + linePts;
    }
    var body = (opts.type==='line' ? (area+line) : (bars + line));
    return '<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'" width="100%" height="340" role="img" aria-label="رسم بياني">'
      + '<defs><linearGradient id="gBar" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#4ccba3"/><stop offset="100%" stop-color="#1f8f6a"/></linearGradient>'
      + '<linearGradient id="gArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity="0.35"/><stop offset="100%" stop-color="#34d399" stop-opacity="0.02"/></linearGradient></defs>'
      + grid + body + marks + '</svg></div>';
  }
  function renderTracking(){
    var gradeId = state.grade;
    var mode = state.trackingMode || 'student';
    var chartType = state.chartType || 'bar';
    var valueMode = state.chartValueMode || 'percent';
    var students = collectTrackStudents(gradeId);
    var subjects = collectTrackSubjects(gradeId);
    if(!state.trackSubject && subjects.length) state.trackSubject = subjects[0].id;
    if(!state.trackStudentId && students.length) state.trackStudentId = students[0].key;
    var q = normName(state.trackStudentQuery||'');
    var filteredStudents = q ? students.filter(function(s){ return normName(s.name).indexOf(q)>-1; }) : students;
    var selectedStudent = students.find(function(s){return s.key===state.trackStudentId;}) || filteredStudents[0] || students[0] || null;
    if(selectedStudent) state.trackStudentId = selectedStudent.key;
    var selectedSubject = subjects.find(function(s){return s.id===state.trackSubject;}) || subjects[0] || null;
    if(selectedSubject) state.trackSubject = selectedSubject.id;

    var series=[], title='', subtitle='', tableHead='', tableRows='';
    if(mode==='student'){
      var name = selectedStudent ? selectedStudent.name : '';
      series = yearOrder().map(function(yid){
        var m = name ? studentYearMetric(yid, gradeId, name) : {label: yearShortLabel(DATA.years[yid]), pct:null,total:null,max:null};
        var val = valueMode==='score' ? m.total : m.pct;
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تتبع درجات الطالب عبر الأعوام';
      subtitle = name ? ('الطالب: ' + name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر طالبًا لعرض المسار';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>المجموع</th><th>النسبة</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.total==null?'—':fmt(m.total,1)+' / '+fmt(m.max,0))+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    } else {
      var sj = selectedSubject;
      series = yearOrder().map(function(yid){
        var m = sj ? subjectYearMetric(yid, gradeId, sj.id) : {label:yearShortLabel(DATA.years[yid]), pct:null, count:0};
        var val = m.pct; // percent for fair comparison
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تطور نتائج المادة عبر الأعوام';
      subtitle = sj ? ('المادة: ' + sj.name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر مادة';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>متوسط النسبة</th><th>عدد الطلاب المرصودين</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td><td>'+(m.count||0)+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    }

    var hasData = series.some(function(p){return p.value!=null;});
    var chart = hasData ? chartSVG(series, {type:chartType, max:(valueMode==='score' && mode==='student'?undefined:100), suffix:(valueMode==='score' && mode==='student'?'':'%')}) : miniEmpty('لا توجد بيانات كافية للرسم لهذا الاختيار.');

    var studentOptions = filteredStudents.slice(0,400).map(function(s){
      return '<option value="'+esc(s.key)+'"'+(selectedStudent&&s.key===selectedStudent.key?' selected':'')+'>'+esc(s.name)+'</option>';
    }).join('');

    var subjectOptions = subjects.map(function(sj){ return '<option value="'+esc(sj.id)+'"'+(selectedSubject&&sj.id===selectedSubject.id?' selected':'')+'>'+esc(sj.name)+'</option>'; }).join('');

    var modeBtns = '<div class="segmented">'+
      '<button class="btn sm '+(mode==='student'?'primary':'')+'" data-action="track-mode" data-mode="student">تتبع طالب</button>'+
      '<button class="btn sm '+(mode==='subject'?'primary':'')+'" data-action="track-mode" data-mode="subject">تطور مادة</button>'+
    '</div>';
    var chartBtns = '<div class="segmented">'+
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة</button>'+
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>'+
    '</div>';
    var valueBtns = (mode==='student') ? ('<div class="segmented">'+
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>'+
      '<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'+
    '</div>') : '<div class="muted" style="padding:8px 0">يتم عرض تطور المادة بالنسبة المئوية لمقارنة عادلة بين الأعوام.</div>';

    var selector = (mode==='student')
      ? ('<div class="field"><label>بحث عن الطالب</label><input id="trackStudentQuery" class="input" type="search" placeholder="اكتب اسم الطالب..." value="'+esc(state.trackStudentQuery||'')+'"></div>'
        + '<div class="field"><label>الطالب</label><select id="trackStudentId" class="input">'+(studentOptions||'<option value="">لا يوجد طلاب</option>')+'</select></div>')
      : ('<div class="field"><label>المادة</label><select id="trackSubject" class="input">'+(subjectOptions||'<option value="">لا توجد مواد</option>')+'</select></div>');

    return '<div class="view-head"><div><h2>تتبع التطور عبر الأعوام</h2><p>يعرض تطور درجات الطالب أو نتائج المادة عبر الأعوام المتاحة (2024 / 2025 / 2026) للصف المحدد من الأعلى. يتم استخدام آخر فصل/نتيجة مرصودة لكل عام.</p></div><div class="view-actions"><button class="btn" data-action="print-report">'+icon("print")+' طباعة</button></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>خيارات التتبع</h3><p>بدّل بين الطالب/المادة، ونوع الرسم (أعمدة/خطي)، وطريقة العرض (نسبة/درجة) للطالب.</p></div></div>'
      + '<div class="panel-body"><div class="track-controls">'+modeBtns+chartBtns+valueBtns+'</div><div class="track-controls" style="margin-top:10px">'+selector+'</div></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>'+esc(title)+'</h3><p>'+esc(subtitle)+'</p></div><div class="panel-actions"><span class="pill">'+esc(chartType==='line'?'خطي':'أعمدة')+'</span><span class="pill">'+esc((mode==='student'&&valueMode==='score')?'درجة':'نسبة %')+'</span></div></div><div class="panel-body">'+chart+'</div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>تفاصيل القيم</h3><p>الأرقام المستخدمة في الرسم.</p></div></div><div class="table-wrap"><table class="data"><thead>'+tableHead+'</thead><tbody>'+tableRows+'</tbody></table></div></div>';
  }
  function renderHome() {
    const school = schoolData();
    const primary = HOME_SECTIONS.map(function (item) {
      return (
        '<button class="home-card home-card-primary" data-action="goto" data-view="' + esc(item.view) + '">' +
          '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
          '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
          '<span class="home-go">?</span>' +
        '</button>'
      );
    }).join("");

    const groups = HOME_GROUPS.map(function (group) {
      const cards = group.items.map(function (item) {
        return (
          '<button class="home-card" ' + (item.action
            ? 'data-action="' + esc(item.action) + '"'
            : 'data-action="goto" data-view="' + esc(item.view) + '"') + '>' +
            '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
            '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
            '<span class="home-go">?</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section class="home-group">' +
          '<div class="home-group-head"><h2>' + esc(group.label) + '</h2><p>' + esc(group.hint) + '</p></div>' +
          '<div class="home-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join("");

    return (
      '<div class="home-hero">' +
        '<div class="home-hero-text">' +
          '<span class="home-eyebrow">لوحة الأقسام</span>' +
          '<h2>' + 'مرحبًا بكم في نظام ' + esc(schoolShort()) + '</h2>' +
          '<p>اختر القسم الذي تريد فتحه. الأقسام الرئيسية ثلاثة: بيانات الطلاب، بيانات العاملين، ونتائج السنوات السابقة.</p>' +
        '</div>' +
        '<div class="home-hero-art" aria-hidden="true">' +
          '<span class="hero-emoji float">??</span>' +
          '<span class="hero-emoji twinkle">?</span>' +
          '<span class="hero-emoji bounce">??</span>' +
          '<span class="hero-emoji sway">??</span>' +
        '</div>' +
      '</div>' +
      '<section class="home-group home-group-primary">' +
        '<div class="home-group-head"><h2>الأقسام الرئيسية</h2><p>الدخول السريع إلى الأقسام الثلاثة</p></div>' +
        '<div class="home-grid home-grid-primary">' + primary + '</div>' +
      '</section>' + groups
    );
  }

  function renderResultsHub() {
    const years = Object.keys(DATA.years || {}).sort().reverse();
    const blocks = years.map(function (yk) {
      const y = DATA.years[yk];
      const grades = y && y.grades ? y.grades : {};
      const gradeKeys = sortedGradeKeys(yk);
      const gradeBtns = gradeKeys.map(function (gk) {
        const g = grades[gk];
        const count = (g && g.students) ? g.students.length : 0;
        const active = state.year === yk && state.grade === gk;
        return '<button class="year-grade-btn' + (active ? ' is-active' : '') + '" data-action="open-results" data-year="' + esc(yk) + '" data-grade="' + esc(gk) + '">' +
          '<span class="yg-name">' + esc((g && (g.short || g.label)) || ("?? " + gk)) + '</span>' +
          '<span class="yg-count">' + count + ' طالب</span>' +
        '</button>';
      }).join("");
      return '<article class="year-card">' +
        '<div class="year-card-head"><div><h3>📅 ' + esc(y.label || yk) + '</h3><p>' + esc(y.note || "نتائج العام الدراسي") + '</p></div>' +
        '<span class="year-pill">' + gradeKeys.length + ' صفوف</span></div>' +
        '<div class="year-grade-list">' + (gradeBtns || '<div class="muted">لا توجد صفوف متاحة.</div>') + '</div>' +
      '</article>';
    }).join("");

    const quick =
      '<div class="hub-quick">' +
        '<button class="btn primary" data-action="goto" data-view="dashboard"><span class="emoji float">📊</span> لوحة المتابعة</button>' +
        '<button class="btn" data-action="goto" data-view="results"><span class="emoji sway">📋</span> جدول النتائج</button>' +
        '<button class="btn" data-action="goto" data-view="cards"><span class="emoji pop">🪪</span> كروت الطلاب</button>' +
        '<button class="btn" data-action="goto" data-view="top"><span class="emoji bounce">🏆</span> الأوائل</button>' +
        '<button class="btn" data-action="goto" data-view="stats"><span class="emoji float">📈</span> الإحصائيات</button>' +
        '<button class="btn" data-action="goto" data-view="tracking"><span class="emoji pop">📉</span> تتبع التطور</button>' +
        '<button class="btn" data-action="goto" data-view="directory"><span class="emoji sway">📒</span> دليل الطلاب</button>' +
      '</div>';

    return '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + ' طباعة</button></div></div>' +
      '<div class="panel"><div class="panel-head"><div><h3>فتح سريع</h3><p>العام الحالي المحدد: ' + esc((yearData() && yearData().label) || "") + ' — ' + esc((gradeData() && gradeData().short) || "") + '</p></div></div>' +
      '<div class="panel-body">' + quick + '</div></div>' +
      '<div class="years-grid">' + blocks + '</div>';
  }


  function yearOrder(){ return Object.keys(DATA.years||{}).sort(); }
  function yearShortLabel(y){ return (y&& (y.short||y.label)) || ''; }
  function normName(n){ return normAr(n).replace(/[^\u0621-\u064A0-9 ]/g,'').replace(/\s+/g,' ').trim(); }
  function findStudentInGrade(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return null;
    var nn=normName(name);
    return (g.students||[]).find(function(s){ return normName(s.name)===nn; }) || (g.students||[]).find(function(s){ var a=normName(s.name); return a && (a.indexOf(nn)>-1 || nn.indexOf(a)>-1); }) || null;
  }
  function bestTermForGrade(g){
    if(!g) return null;
    var terms=(g.terms||[]).slice();
    var pref=['final','term2','term1'];
    for(var i=0;i<pref.length;i++){ var t=terms.find(function(x){return x.id===pref[i];}); if(t && termHasData(g,t.id)) return t; }
    for(var j=terms.length-1;j>=0;j--){ if(termHasData(g,terms[j].id)) return terms[j]; }
    return terms[terms.length-1] || terms[0] || null;
  }
  function studentYearMetric(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var st=findStudentInGrade(yearId,gradeId,name); if(!st) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var m=studentMetrics(st,t.id);
    return {yearId:yearId,label:yearShortLabel(y),pct:m.agg.pct,total:m.agg.total,max:m.agg.max,grade:g,term:t,student:st};
  }
  function subjectYearMetric(yearId, gradeId, subjectId){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sj=(g.subjects||[]).find(function(s){return s.id===subjectId;}); if(!sj) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sum=0,count=0;
    (g.students||[]).forEach(function(st){
      var mk=markOf(st,t.id,sj); var p=subjectPercent(sj,mk);
      if(p!=null){ sum+=p; count++; }
    });
    return {yearId:yearId,label:yearShortLabel(y),pct: count? (sum/count):null, avg: count? (sum/count):null, count:count, term:t, subject:sj};
  }
  function collectTrackStudents(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.students||[]).forEach(function(st){ var k=normName(st.name); if(!k||map[k]) return; map[k]=true; list.push({name:st.name, key:k}); });
    });
    return list.sort(function(a,b){ return a.name.localeCompare(b.name,'ar'); });
  }
  function collectTrackSubjects(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.subjects||[]).forEach(function(sj){ if(map[sj.id]) return; map[sj.id]=true; list.push({id:sj.id,name:sj.name}); });
    });
    return list;
  }
  function chartSVG(series, opts){
    opts=opts||{}; var W=860,H=340,pad={l:58,r:24,t:24,b:46};
    var vals=series.map(function(x){return x.value;}).filter(function(v){return v!=null;});
    var max = opts.max!=null?opts.max:(vals.length? Math.max(100, Math.ceil(Math.max.apply(null,vals)/10)*10):100);
    if (max<=0) max=100;
    var innerW=W-pad.l-pad.r, innerH=H-pad.t-pad.b;
    var n=series.length || 1;
    var xFor=function(i){ return pad.l + (n===1? innerW/2 : (i*(innerW/(n-1)))); };
    var yFor=function(v){ var vv=Math.max(0,Math.min(max,Number(v)||0)); return pad.t + innerH - (vv/max)*innerH; };
    var grid=''; for(var i=0;i<=5;i++){ var v=(max/5)*i; var y=yFor(v); grid += '<line x1="'+pad.l+'" y1="'+y+'" x2="'+(W-pad.r)+'" y2="'+y+'" stroke="#d7e3f1" stroke-dasharray="4 4"/><text x="'+(pad.l-10)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+fmt(v,0)+(opts.suffix||'')+'</text>'; }
    var marks=''; var bars=''; var linePts=''; var pts=[];
    series.forEach(function(p,i){
      var x=xFor(i); var label=esc(p.label||'');
      marks += '<text x="'+x+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#334155">'+label+'</text>';
      if(p.value==null){
        marks += '<text x="'+x+'" y="'+(pad.t+innerH/2)+'" text-anchor="middle" font-size="11" fill="#94a3b8">لا توجد بيانات</text>';
        return;
      }
      var y=yFor(p.value); pts.push([x,y,p]);
      var bw=Math.min(96, innerW/Math.max(3,n)*0.45);
      bars += '<rect x="'+(x-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+Math.max(0,(pad.t+innerH-y))+'" rx="8" fill="url(#gBar)"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></rect>';
      bars += '<text x="'+x+'" y="'+Math.max(pad.t+12,y-8)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">'+fmt(p.value,1)+(opts.suffix||'')+'</text>';
      linePts += '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#0f8a5f" stroke="#fff" stroke-width="2"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></circle>';
    });
    var line=''; var area='';
    if(pts.length){
      var poly=pts.map(function(pt){return pt[0]+','+pt[1];}).join(' ');
      area='<polygon points="'+pts[0][0]+','+(pad.t+innerH)+' '+poly+' '+pts[pts.length-1][0]+','+(pad.t+innerH)+'" fill="url(#gArea)"></polygon>';
      line = '<polyline points="'+poly+'" fill="none" stroke="#0f8a5f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + linePts;
    }
    var body = (opts.type==='line' ? (area+line) : (bars + line));
    return '<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'" width="100%" height="340" role="img" aria-label="رسم بياني">'
      + '<defs><linearGradient id="gBar" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#4ccba3"/><stop offset="100%" stop-color="#1f8f6a"/></linearGradient>'
      + '<linearGradient id="gArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity="0.35"/><stop offset="100%" stop-color="#34d399" stop-opacity="0.02"/></linearGradient></defs>'
      + grid + body + marks + '</svg></div>';
  }
  function renderTracking(){
    var gradeId = state.grade;
    var mode = state.trackingMode || 'student';
    var chartType = state.chartType || 'bar';
    var valueMode = state.chartValueMode || 'percent';
    var students = collectTrackStudents(gradeId);
    var subjects = collectTrackSubjects(gradeId);
    if(!state.trackSubject && subjects.length) state.trackSubject = subjects[0].id;
    if(!state.trackStudentId && students.length) state.trackStudentId = students[0].key;
    var q = normName(state.trackStudentQuery||'');
    var filteredStudents = q ? students.filter(function(s){ return normName(s.name).indexOf(q)>-1; }) : students;
    var selectedStudent = students.find(function(s){return s.key===state.trackStudentId;}) || filteredStudents[0] || students[0] || null;
    if(selectedStudent) state.trackStudentId = selectedStudent.key;
    var selectedSubject = subjects.find(function(s){return s.id===state.trackSubject;}) || subjects[0] || null;
    if(selectedSubject) state.trackSubject = selectedSubject.id;

    var series=[], title='', subtitle='', tableHead='', tableRows='';
    if(mode==='student'){
      var name = selectedStudent ? selectedStudent.name : '';
      series = yearOrder().map(function(yid){
        var m = name ? studentYearMetric(yid, gradeId, name) : {label: yearShortLabel(DATA.years[yid]), pct:null,total:null,max:null};
        var val = valueMode==='score' ? m.total : m.pct;
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تتبع درجات الطالب عبر الأعوام';
      subtitle = name ? ('الطالب: ' + name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر طالبًا لعرض المسار';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>المجموع</th><th>النسبة</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.total==null?'—':fmt(m.total,1)+' / '+fmt(m.max,0))+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    } else {
      var sj = selectedSubject;
      series = yearOrder().map(function(yid){
        var m = sj ? subjectYearMetric(yid, gradeId, sj.id) : {label:yearShortLabel(DATA.years[yid]), pct:null, count:0};
        var val = m.pct; // percent for fair comparison
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تطور نتائج المادة عبر الأعوام';
      subtitle = sj ? ('المادة: ' + sj.name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر مادة';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>متوسط النسبة</th><th>عدد الطلاب المرصودين</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td><td>'+(m.count||0)+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    }

    var hasData = series.some(function(p){return p.value!=null;});
    var chart = hasData ? chartSVG(series, {type:chartType, max:(valueMode==='score' && mode==='student'?undefined:100), suffix:(valueMode==='score' && mode==='student'?'':'%')}) : miniEmpty('لا توجد بيانات كافية للرسم لهذا الاختيار.');

    var studentOptions = filteredStudents.slice(0,400).map(function(s){
      return '<option value="'+esc(s.key)+'"'+(selectedStudent&&s.key===selectedStudent.key?' selected':'')+'>'+esc(s.name)+'</option>';
    }).join('');

    var subjectOptions = subjects.map(function(sj){ return '<option value="'+esc(sj.id)+'"'+(selectedSubject&&sj.id===selectedSubject.id?' selected':'')+'>'+esc(sj.name)+'</option>'; }).join('');

    var modeBtns = '<div class="segmented">'+
      '<button class="btn sm '+(mode==='student'?'primary':'')+'" data-action="track-mode" data-mode="student">تتبع طالب</button>'+
      '<button class="btn sm '+(mode==='subject'?'primary':'')+'" data-action="track-mode" data-mode="subject">تطور مادة</button>'+
    '</div>';
    var chartBtns = '<div class="segmented">'+
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة</button>'+
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>'+
    '</div>';
    var valueBtns = (mode==='student') ? ('<div class="segmented">'+
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>'+
      '<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'+
    '</div>') : '<div class="muted" style="padding:8px 0">يتم عرض تطور المادة بالنسبة المئوية لمقارنة عادلة بين الأعوام.</div>';

    var selector = (mode==='student')
      ? ('<div class="field"><label>بحث عن الطالب</label><input id="trackStudentQuery" class="input" type="search" placeholder="اكتب اسم الطالب..." value="'+esc(state.trackStudentQuery||'')+'"></div>'
        + '<div class="field"><label>الطالب</label><select id="trackStudentId" class="input">'+(studentOptions||'<option value="">لا يوجد طلاب</option>')+'</select></div>')
      : ('<div class="field"><label>المادة</label><select id="trackSubject" class="input">'+(subjectOptions||'<option value="">لا توجد مواد</option>')+'</select></div>');

    return '<div class="view-head"><div><h2>تتبع التطور عبر الأعوام</h2><p>يعرض تطور درجات الطالب أو نتائج المادة عبر الأعوام المتاحة (2024 / 2025 / 2026) للصف المحدد من الأعلى. يتم استخدام آخر فصل/نتيجة مرصودة لكل عام.</p></div><div class="view-actions"><button class="btn" data-action="print-report">'+icon("print")+' طباعة</button></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>خيارات التتبع</h3><p>بدّل بين الطالب/المادة، ونوع الرسم (أعمدة/خطي)، وطريقة العرض (نسبة/درجة) للطالب.</p></div></div>'
      + '<div class="panel-body"><div class="track-controls">'+modeBtns+chartBtns+valueBtns+'</div><div class="track-controls" style="margin-top:10px">'+selector+'</div></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>'+esc(title)+'</h3><p>'+esc(subtitle)+'</p></div><div class="panel-actions"><span class="pill">'+esc(chartType==='line'?'خطي':'أعمدة')+'</span><span class="pill">'+esc((mode==='student'&&valueMode==='score')?'درجة':'نسبة %')+'</span></div></div><div class="panel-body">'+chart+'</div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>تفاصيل القيم</h3><p>الأرقام المستخدمة في الرسم.</p></div></div><div class="table-wrap"><table class="data"><thead>'+tableHead+'</thead><tbody>'+tableRows+'</tbody></table></div></div>';
  }
  function renderHome() {
    const school = schoolData();
    const primary = HOME_SECTIONS.map(function (item) {
      return (
        '<button class="home-card home-card-primary" data-action="goto" data-view="' + esc(item.view) + '">' +
          '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
          '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
          '<span class="home-go">?</span>' +
        '</button>'
      );
    }).join("");

    const groups = HOME_GROUPS.map(function (group) {
      const cards = group.items.map(function (item) {
        return (
          '<button class="home-card" ' + (item.action
            ? 'data-action="' + esc(item.action) + '"'
            : 'data-action="goto" data-view="' + esc(item.view) + '"') + '>' +
            '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
            '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
            '<span class="home-go">?</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section class="home-group">' +
          '<div class="home-group-head"><h2>' + esc(group.label) + '</h2><p>' + esc(group.hint) + '</p></div>' +
          '<div class="home-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join("");

    return (
      '<div class="home-hero">' +
        '<div class="home-hero-text">' +
          '<span class="home-eyebrow">لوحة الأقسام</span>' +
          '<h2>' + 'مرحبًا بكم في نظام ' + esc(schoolShort()) + '</h2>' +
          '<p>اختر القسم الذي تريد فتحه. الأقسام الرئيسية ثلاثة: بيانات الطلاب، بيانات العاملين، ونتائج السنوات السابقة.</p>' +
        '</div>' +
        '<div class="home-hero-art" aria-hidden="true">' +
          '<span class="hero-emoji float">??</span>' +
          '<span class="hero-emoji twinkle">?</span>' +
          '<span class="hero-emoji bounce">??</span>' +
          '<span class="hero-emoji sway">??</span>' +
        '</div>' +
      '</div>' +
      '<section class="home-group home-group-primary">' +
        '<div class="home-group-head"><h2>الأقسام الرئيسية</h2><p>الدخول السريع إلى الأقسام الثلاثة</p></div>' +
        '<div class="home-grid home-grid-primary">' + primary + '</div>' +
      '</section>' + groups
    );
  }

  function renderResultsHub() {
    const years = Object.keys(DATA.years || {}).sort().reverse();
    const blocks = years.map(function (yk) {
      const y = DATA.years[yk];
      const grades = y && y.grades ? y.grades : {};
      const gradeKeys = sortedGradeKeys(yk);
      const gradeBtns = gradeKeys.map(function (gk) {
        const g = grades[gk];
        const count = (g && g.students) ? g.students.length : 0;
        const active = state.year === yk && state.grade === gk;
        return '<button class="year-grade-btn' + (active ? ' is-active' : '') + '" data-action="open-results" data-year="' + esc(yk) + '" data-grade="' + esc(gk) + '">' +
          '<span class="yg-name">' + esc((g && (g.short || g.label)) || ("?? " + gk)) + '</span>' +
          '<span class="yg-count">' + count + ' طالب</span>' +
        '</button>';
      }).join("");
      return '<article class="year-card">' +
        '<div class="year-card-head"><div><h3>📅 ' + esc(y.label || yk) + '</h3><p>' + esc(y.note || "نتائج العام الدراسي") + '</p></div>' +
        '<span class="year-pill">' + gradeKeys.length + ' صفوف</span></div>' +
        '<div class="year-grade-list">' + (gradeBtns || '<div class="muted">لا توجد صفوف متاحة.</div>') + '</div>' +
      '</article>';
    }).join("");

    const quick =
      '<div class="hub-quick">' +
        '<button class="btn primary" data-action="goto" data-view="dashboard"><span class="emoji float">📊</span> لوحة المتابعة</button>' +
        '<button class="btn" data-action="goto" data-view="results"><span class="emoji sway">📋</span> جدول النتائج</button>' +
        '<button class="btn" data-action="goto" data-view="cards"><span class="emoji pop">🪪</span> كروت الطلاب</button>' +
        '<button class="btn" data-action="goto" data-view="top"><span class="emoji bounce">🏆</span> الأوائل</button>' +
        '<button class="btn" data-action="goto" data-view="stats"><span class="emoji float">📈</span> الإحصائيات</button>' +
        '<button class="btn" data-action="goto" data-view="tracking"><span class="emoji pop">📉</span> تتبع التطور</button>' +
        '<button class="btn" data-action="goto" data-view="directory"><span class="emoji sway">📒</span> دليل الطلاب</button>' +
      '</div>';

    return '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + ' طباعة</button></div></div>' +
      '<div class="panel"><div class="panel-head"><div><h3>فتح سريع</h3><p>العام الحالي المحدد: ' + esc((yearData() && yearData().label) || "") + ' — ' + esc((gradeData() && gradeData().short) || "") + '</p></div></div>' +
      '<div class="panel-body">' + quick + '</div></div>' +
      '<div class="years-grid">' + blocks + '</div>';
  }


  function yearOrder(){ return Object.keys(DATA.years||{}).sort(); }
  function yearShortLabel(y){ return (y&& (y.short||y.label)) || ''; }
  function normName(n){ return normAr(n).replace(/[^\u0621-\u064A0-9 ]/g,'').replace(/\s+/g,' ').trim(); }
  function findStudentInGrade(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return null;
    var nn=normName(name);
    return (g.students||[]).find(function(s){ return normName(s.name)===nn; }) || (g.students||[]).find(function(s){ var a=normName(s.name); return a && (a.indexOf(nn)>-1 || nn.indexOf(a)>-1); }) || null;
  }
  function bestTermForGrade(g){
    if(!g) return null;
    var terms=(g.terms||[]).slice();
    var pref=['final','term2','term1'];
    for(var i=0;i<pref.length;i++){ var t=terms.find(function(x){return x.id===pref[i];}); if(t && termHasData(g,t.id)) return t; }
    for(var j=terms.length-1;j>=0;j--){ if(termHasData(g,terms[j].id)) return terms[j]; }
    return terms[terms.length-1] || terms[0] || null;
  }
  function studentYearMetric(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var st=findStudentInGrade(yearId,gradeId,name); if(!st) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var m=studentMetrics(st,t.id);
    return {yearId:yearId,label:yearShortLabel(y),pct:m.agg.pct,total:m.agg.total,max:m.agg.max,grade:g,term:t,student:st};
  }
  function subjectYearMetric(yearId, gradeId, subjectId){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sj=(g.subjects||[]).find(function(s){return s.id===subjectId;}); if(!sj) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sum=0,count=0;
    (g.students||[]).forEach(function(st){
      var mk=markOf(st,t.id,sj); var p=subjectPercent(sj,mk);
      if(p!=null){ sum+=p; count++; }
    });
    return {yearId:yearId,label:yearShortLabel(y),pct: count? (sum/count):null, avg: count? (sum/count):null, count:count, term:t, subject:sj};
  }
  function collectTrackStudents(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.students||[]).forEach(function(st){ var k=normName(st.name); if(!k||map[k]) return; map[k]=true; list.push({name:st.name, key:k}); });
    });
    return list.sort(function(a,b){ return a.name.localeCompare(b.name,'ar'); });
  }
  function collectTrackSubjects(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.subjects||[]).forEach(function(sj){ if(map[sj.id]) return; map[sj.id]=true; list.push({id:sj.id,name:sj.name}); });
    });
    return list;
  }
  function chartSVG(series, opts){
    opts=opts||{}; var W=860,H=340,pad={l:58,r:24,t:24,b:46};
    var vals=series.map(function(x){return x.value;}).filter(function(v){return v!=null;});
    var max = opts.max!=null?opts.max:(vals.length? Math.max(100, Math.ceil(Math.max.apply(null,vals)/10)*10):100);
    if (max<=0) max=100;
    var innerW=W-pad.l-pad.r, innerH=H-pad.t-pad.b;
    var n=series.length || 1;
    var xFor=function(i){ return pad.l + (n===1? innerW/2 : (i*(innerW/(n-1)))); };
    var yFor=function(v){ var vv=Math.max(0,Math.min(max,Number(v)||0)); return pad.t + innerH - (vv/max)*innerH; };
    var grid=''; for(var i=0;i<=5;i++){ var v=(max/5)*i; var y=yFor(v); grid += '<line x1="'+pad.l+'" y1="'+y+'" x2="'+(W-pad.r)+'" y2="'+y+'" stroke="#d7e3f1" stroke-dasharray="4 4"/><text x="'+(pad.l-10)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+fmt(v,0)+(opts.suffix||'')+'</text>'; }
    var marks=''; var bars=''; var linePts=''; var pts=[];
    series.forEach(function(p,i){
      var x=xFor(i); var label=esc(p.label||'');
      marks += '<text x="'+x+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#334155">'+label+'</text>';
      if(p.value==null){
        marks += '<text x="'+x+'" y="'+(pad.t+innerH/2)+'" text-anchor="middle" font-size="11" fill="#94a3b8">لا توجد بيانات</text>';
        return;
      }
      var y=yFor(p.value); pts.push([x,y,p]);
      var bw=Math.min(96, innerW/Math.max(3,n)*0.45);
      bars += '<rect x="'+(x-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+Math.max(0,(pad.t+innerH-y))+'" rx="8" fill="url(#gBar)"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></rect>';
      bars += '<text x="'+x+'" y="'+Math.max(pad.t+12,y-8)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">'+fmt(p.value,1)+(opts.suffix||'')+'</text>';
      linePts += '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#0f8a5f" stroke="#fff" stroke-width="2"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></circle>';
    });
    var line=''; var area='';
    if(pts.length){
      var poly=pts.map(function(pt){return pt[0]+','+pt[1];}).join(' ');
      area='<polygon points="'+pts[0][0]+','+(pad.t+innerH)+' '+poly+' '+pts[pts.length-1][0]+','+(pad.t+innerH)+'" fill="url(#gArea)"></polygon>';
      line = '<polyline points="'+poly+'" fill="none" stroke="#0f8a5f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + linePts;
    }
    var body = (opts.type==='line' ? (area+line) : (bars + line));
    return '<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'" width="100%" height="340" role="img" aria-label="رسم بياني">'
      + '<defs><linearGradient id="gBar" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#4ccba3"/><stop offset="100%" stop-color="#1f8f6a"/></linearGradient>'
      + '<linearGradient id="gArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity="0.35"/><stop offset="100%" stop-color="#34d399" stop-opacity="0.02"/></linearGradient></defs>'
      + grid + body + marks + '</svg></div>';
  }
  function renderTracking(){
    var gradeId = state.grade;
    var mode = state.trackingMode || 'student';
    var chartType = state.chartType || 'bar';
    var valueMode = state.chartValueMode || 'percent';
    var students = collectTrackStudents(gradeId);
    var subjects = collectTrackSubjects(gradeId);
    if(!state.trackSubject && subjects.length) state.trackSubject = subjects[0].id;
    if(!state.trackStudentId && students.length) state.trackStudentId = students[0].key;
    var q = normName(state.trackStudentQuery||'');
    var filteredStudents = q ? students.filter(function(s){ return normName(s.name).indexOf(q)>-1; }) : students;
    var selectedStudent = students.find(function(s){return s.key===state.trackStudentId;}) || filteredStudents[0] || students[0] || null;
    if(selectedStudent) state.trackStudentId = selectedStudent.key;
    var selectedSubject = subjects.find(function(s){return s.id===state.trackSubject;}) || subjects[0] || null;
    if(selectedSubject) state.trackSubject = selectedSubject.id;

    var series=[], title='', subtitle='', tableHead='', tableRows='';
    if(mode==='student'){
      var name = selectedStudent ? selectedStudent.name : '';
      series = yearOrder().map(function(yid){
        var m = name ? studentYearMetric(yid, gradeId, name) : {label: yearShortLabel(DATA.years[yid]), pct:null,total:null,max:null};
        var val = valueMode==='score' ? m.total : m.pct;
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تتبع درجات الطالب عبر الأعوام';
      subtitle = name ? ('الطالب: ' + name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر طالبًا لعرض المسار';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>المجموع</th><th>النسبة</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.total==null?'—':fmt(m.total,1)+' / '+fmt(m.max,0))+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    } else {
      var sj = selectedSubject;
      series = yearOrder().map(function(yid){
        var m = sj ? subjectYearMetric(yid, gradeId, sj.id) : {label:yearShortLabel(DATA.years[yid]), pct:null, count:0};
        var val = m.pct; // percent for fair comparison
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تطور نتائج المادة عبر الأعوام';
      subtitle = sj ? ('المادة: ' + sj.name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر مادة';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>متوسط النسبة</th><th>عدد الطلاب المرصودين</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td><td>'+(m.count||0)+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    }

    var hasData = series.some(function(p){return p.value!=null;});
    var chart = hasData ? chartSVG(series, {type:chartType, max:(valueMode==='score' && mode==='student'?undefined:100), suffix:(valueMode==='score' && mode==='student'?'':'%')}) : miniEmpty('لا توجد بيانات كافية للرسم لهذا الاختيار.');

    var studentOptions = filteredStudents.slice(0,400).map(function(s){
      return '<option value="'+esc(s.key)+'"'+(selectedStudent&&s.key===selectedStudent.key?' selected':'')+'>'+esc(s.name)+'</option>';
    }).join('');

    var subjectOptions = subjects.map(function(sj){ return '<option value="'+esc(sj.id)+'"'+(selectedSubject&&sj.id===selectedSubject.id?' selected':'')+'>'+esc(sj.name)+'</option>'; }).join('');

    var modeBtns = '<div class="segmented">'+
      '<button class="btn sm '+(mode==='student'?'primary':'')+'" data-action="track-mode" data-mode="student">تتبع طالب</button>'+
      '<button class="btn sm '+(mode==='subject'?'primary':'')+'" data-action="track-mode" data-mode="subject">تطور مادة</button>'+
    '</div>';
    var chartBtns = '<div class="segmented">'+
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة</button>'+
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>'+
    '</div>';
    var valueBtns = (mode==='student') ? ('<div class="segmented">'+
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>'+
      '<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'+
    '</div>') : '<div class="muted" style="padding:8px 0">يتم عرض تطور المادة بالنسبة المئوية لمقارنة عادلة بين الأعوام.</div>';

    var selector = (mode==='student')
      ? ('<div class="field"><label>بحث عن الطالب</label><input id="trackStudentQuery" class="input" type="search" placeholder="اكتب اسم الطالب..." value="'+esc(state.trackStudentQuery||'')+'"></div>'
        + '<div class="field"><label>الطالب</label><select id="trackStudentId" class="input">'+(studentOptions||'<option value="">لا يوجد طلاب</option>')+'</select></div>')
      : ('<div class="field"><label>المادة</label><select id="trackSubject" class="input">'+(subjectOptions||'<option value="">لا توجد مواد</option>')+'</select></div>');

    return '<div class="view-head"><div><h2>تتبع التطور عبر الأعوام</h2><p>يعرض تطور درجات الطالب أو نتائج المادة عبر الأعوام المتاحة (2024 / 2025 / 2026) للصف المحدد من الأعلى. يتم استخدام آخر فصل/نتيجة مرصودة لكل عام.</p></div><div class="view-actions"><button class="btn" data-action="print-report">'+icon("print")+' طباعة</button></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>خيارات التتبع</h3><p>بدّل بين الطالب/المادة، ونوع الرسم (أعمدة/خطي)، وطريقة العرض (نسبة/درجة) للطالب.</p></div></div>'
      + '<div class="panel-body"><div class="track-controls">'+modeBtns+chartBtns+valueBtns+'</div><div class="track-controls" style="margin-top:10px">'+selector+'</div></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>'+esc(title)+'</h3><p>'+esc(subtitle)+'</p></div><div class="panel-actions"><span class="pill">'+esc(chartType==='line'?'خطي':'أعمدة')+'</span><span class="pill">'+esc((mode==='student'&&valueMode==='score')?'درجة':'نسبة %')+'</span></div></div><div class="panel-body">'+chart+'</div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>تفاصيل القيم</h3><p>الأرقام المستخدمة في الرسم.</p></div></div><div class="table-wrap"><table class="data"><thead>'+tableHead+'</thead><tbody>'+tableRows+'</tbody></table></div></div>';
  }
  function renderHome() {
    const school = schoolData();
    const primary = HOME_SECTIONS.map(function (item) {
      return (
        '<button class="home-card home-card-primary" data-action="goto" data-view="' + esc(item.view) + '">' +
          '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
          '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
          '<span class="home-go">?</span>' +
        '</button>'
      );
    }).join("");

    const groups = HOME_GROUPS.map(function (group) {
      const cards = group.items.map(function (item) {
        return (
          '<button class="home-card" ' + (item.action
            ? 'data-action="' + esc(item.action) + '"'
            : 'data-action="goto" data-view="' + esc(item.view) + '"') + '>' +
            '<span class="home-emoji ' + esc(item.anim) + '">' + item.emoji + '</span>' +
            '<span class="home-card-text"><b>' + esc(item.title) + '</b><small>' + esc(item.desc) + '</small></span>' +
            '<span class="home-go">?</span>' +
          '</button>'
        );
      }).join("");
      return (
        '<section class="home-group">' +
          '<div class="home-group-head"><h2>' + esc(group.label) + '</h2><p>' + esc(group.hint) + '</p></div>' +
          '<div class="home-grid">' + cards + '</div>' +
        '</section>'
      );
    }).join("");

    return (
      '<div class="home-hero">' +
        '<div class="home-hero-text">' +
          '<span class="home-eyebrow">لوحة الأقسام</span>' +
          '<h2>' + 'مرحبًا بكم في نظام ' + esc(schoolShort()) + '</h2>' +
          '<p>اختر القسم الذي تريد فتحه. الأقسام الرئيسية ثلاثة: بيانات الطلاب، بيانات العاملين، ونتائج السنوات السابقة.</p>' +
        '</div>' +
        '<div class="home-hero-art" aria-hidden="true">' +
          '<span class="hero-emoji float">??</span>' +
          '<span class="hero-emoji twinkle">?</span>' +
          '<span class="hero-emoji bounce">??</span>' +
          '<span class="hero-emoji sway">??</span>' +
        '</div>' +
      '</div>' +
      '<section class="home-group home-group-primary">' +
        '<div class="home-group-head"><h2>الأقسام الرئيسية</h2><p>الدخول السريع إلى الأقسام الثلاثة</p></div>' +
        '<div class="home-grid home-grid-primary">' + primary + '</div>' +
      '</section>' + groups
    );
  }

  function renderResultsHub() {
    const years = Object.keys(DATA.years || {}).sort().reverse();
    const blocks = years.map(function (yk) {
      const y = DATA.years[yk];
      const grades = y && y.grades ? y.grades : {};
      const gradeKeys = sortedGradeKeys(yk);
      const gradeBtns = gradeKeys.map(function (gk) {
        const g = grades[gk];
        const count = (g && g.students) ? g.students.length : 0;
        const active = state.year === yk && state.grade === gk;
        return '<button class="year-grade-btn' + (active ? ' is-active' : '') + '" data-action="open-results" data-year="' + esc(yk) + '" data-grade="' + esc(gk) + '">' +
          '<span class="yg-name">' + esc((g && (g.short || g.label)) || ("?? " + gk)) + '</span>' +
          '<span class="yg-count">' + count + ' طالب</span>' +
        '</button>';
      }).join("");
      return '<article class="year-card">' +
        '<div class="year-card-head"><div><h3>📅 ' + esc(y.label || yk) + '</h3><p>' + esc(y.note || "نتائج العام الدراسي") + '</p></div>' +
        '<span class="year-pill">' + gradeKeys.length + ' صفوف</span></div>' +
        '<div class="year-grade-list">' + (gradeBtns || '<div class="muted">لا توجد صفوف متاحة.</div>') + '</div>' +
      '</article>';
    }).join("");

    const quick =
      '<div class="hub-quick">' +
        '<button class="btn primary" data-action="goto" data-view="dashboard"><span class="emoji float">📊</span> لوحة المتابعة</button>' +
        '<button class="btn" data-action="goto" data-view="results"><span class="emoji sway">📋</span> جدول النتائج</button>' +
        '<button class="btn" data-action="goto" data-view="cards"><span class="emoji pop">🪪</span> كروت الطلاب</button>' +
        '<button class="btn" data-action="goto" data-view="top"><span class="emoji bounce">🏆</span> الأوائل</button>' +
        '<button class="btn" data-action="goto" data-view="stats"><span class="emoji float">📈</span> الإحصائيات</button>' +
        '<button class="btn" data-action="goto" data-view="tracking"><span class="emoji pop">📉</span> تتبع التطور</button>' +
        '<button class="btn" data-action="goto" data-view="directory"><span class="emoji sway">📒</span> دليل الطلاب</button>' +
      '</div>';

    return '<div class="view-head"><div><h2>نتائج السنوات السابقة</h2>' +
      '<p>اختر العام الدراسي ثم الصف لعرض النتائج بنفس شاشات المتابعة والنتائج والطباعة الحالية. يتم عرض السنوات والصفوف المتوفرة بياناتها فقط.</p></div>' +
      '<div class="view-actions"><button class="btn" data-action="print-report">' + icon("print") + ' طباعة</button></div></div>' +
      '<div class="panel"><div class="panel-head"><div><h3>فتح سريع</h3><p>العام الحالي المحدد: ' + esc((yearData() && yearData().label) || "") + ' — ' + esc((gradeData() && gradeData().short) || "") + '</p></div></div>' +
      '<div class="panel-body">' + quick + '</div></div>' +
      '<div class="years-grid">' + blocks + '</div>';
  }


  function yearOrder(){ return Object.keys(DATA.years||{}).sort(); }
  function yearShortLabel(y){ return (y&& (y.short||y.label)) || ''; }
  function normName(n){ return normAr(n).replace(/[^\u0621-\u064A0-9 ]/g,'').replace(/\s+/g,' ').trim(); }
  function findStudentInGrade(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return null;
    var nn=normName(name);
    return (g.students||[]).find(function(s){ return normName(s.name)===nn; }) || (g.students||[]).find(function(s){ var a=normName(s.name); return a && (a.indexOf(nn)>-1 || nn.indexOf(a)>-1); }) || null;
  }
  function bestTermForGrade(g){
    if(!g) return null;
    var terms=(g.terms||[]).slice();
    var pref=['final','term2','term1'];
    for(var i=0;i<pref.length;i++){ var t=terms.find(function(x){return x.id===pref[i];}); if(t && termHasData(g,t.id)) return t; }
    for(var j=terms.length-1;j>=0;j--){ if(termHasData(g,terms[j].id)) return terms[j]; }
    return terms[terms.length-1] || terms[0] || null;
  }
  function studentYearMetric(yearId, gradeId, name){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var st=findStudentInGrade(yearId,gradeId,name); if(!st) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,total:null,max:null,grade:g};
    var m=studentMetrics(st,t.id);
    return {yearId:yearId,label:yearShortLabel(y),pct:m.agg.pct,total:m.agg.total,max:m.agg.max,grade:g,term:t,student:st};
  }
  function subjectYearMetric(yearId, gradeId, subjectId){
    var y=DATA.years[yearId]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sj=(g.subjects||[]).find(function(s){return s.id===subjectId;}); if(!sj) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0,missing:true};
    var t=bestTermForGrade(g); if(!t) return {yearId:yearId,label:yearShortLabel(y),pct:null,avg:null,count:0};
    var sum=0,count=0;
    (g.students||[]).forEach(function(st){
      var mk=markOf(st,t.id,sj); var p=subjectPercent(sj,mk);
      if(p!=null){ sum+=p; count++; }
    });
    return {yearId:yearId,label:yearShortLabel(y),pct: count? (sum/count):null, avg: count? (sum/count):null, count:count, term:t, subject:sj};
  }
  function collectTrackStudents(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.students||[]).forEach(function(st){ var k=normName(st.name); if(!k||map[k]) return; map[k]=true; list.push({name:st.name, key:k}); });
    });
    return list.sort(function(a,b){ return a.name.localeCompare(b.name,'ar'); });
  }
  function collectTrackSubjects(gradeId){
    var map={}; var list=[];
    yearOrder().forEach(function(yid){
      var y=DATA.years[yid]; var g=y&&y.grades&&y.grades[gradeId]; if(!g) return;
      (g.subjects||[]).forEach(function(sj){ if(map[sj.id]) return; map[sj.id]=true; list.push({id:sj.id,name:sj.name}); });
    });
    return list;
  }
  function chartSVG(series, opts){
    opts=opts||{}; var W=860,H=340,pad={l:58,r:24,t:24,b:46};
    var vals=series.map(function(x){return x.value;}).filter(function(v){return v!=null;});
    var max = opts.max!=null?opts.max:(vals.length? Math.max(100, Math.ceil(Math.max.apply(null,vals)/10)*10):100);
    if (max<=0) max=100;
    var innerW=W-pad.l-pad.r, innerH=H-pad.t-pad.b;
    var n=series.length || 1;
    var xFor=function(i){ return pad.l + (n===1? innerW/2 : (i*(innerW/(n-1)))); };
    var yFor=function(v){ var vv=Math.max(0,Math.min(max,Number(v)||0)); return pad.t + innerH - (vv/max)*innerH; };
    var grid=''; for(var i=0;i<=5;i++){ var v=(max/5)*i; var y=yFor(v); grid += '<line x1="'+pad.l+'" y1="'+y+'" x2="'+(W-pad.r)+'" y2="'+y+'" stroke="#d7e3f1" stroke-dasharray="4 4"/><text x="'+(pad.l-10)+'" y="'+(y+4)+'" text-anchor="end" font-size="11" fill="#64748b">'+fmt(v,0)+(opts.suffix||'')+'</text>'; }
    var marks=''; var bars=''; var linePts=''; var pts=[];
    series.forEach(function(p,i){
      var x=xFor(i); var label=esc(p.label||'');
      marks += '<text x="'+x+'" y="'+(H-10)+'" text-anchor="middle" font-size="12" fill="#334155">'+label+'</text>';
      if(p.value==null){
        marks += '<text x="'+x+'" y="'+(pad.t+innerH/2)+'" text-anchor="middle" font-size="11" fill="#94a3b8">لا توجد بيانات</text>';
        return;
      }
      var y=yFor(p.value); pts.push([x,y,p]);
      var bw=Math.min(96, innerW/Math.max(3,n)*0.45);
      bars += '<rect x="'+(x-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+Math.max(0,(pad.t+innerH-y))+'" rx="8" fill="url(#gBar)"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></rect>';
      bars += '<text x="'+x+'" y="'+Math.max(pad.t+12,y-8)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">'+fmt(p.value,1)+(opts.suffix||'')+'</text>';
      linePts += '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#0f8a5f" stroke="#fff" stroke-width="2"><title>'+label+': '+fmt(p.value,1)+(opts.suffix||'')+'</title></circle>';
    });
    var line=''; var area='';
    if(pts.length){
      var poly=pts.map(function(pt){return pt[0]+','+pt[1];}).join(' ');
      area='<polygon points="'+pts[0][0]+','+(pad.t+innerH)+' '+poly+' '+pts[pts.length-1][0]+','+(pad.t+innerH)+'" fill="url(#gArea)"></polygon>';
      line = '<polyline points="'+poly+'" fill="none" stroke="#0f8a5f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + linePts;
    }
    var body = (opts.type==='line' ? (area+line) : (bars + line));
    return '<div class="chart-box"><svg viewBox="0 0 '+W+' '+H+'" width="100%" height="340" role="img" aria-label="رسم بياني">'
      + '<defs><linearGradient id="gBar" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#4ccba3"/><stop offset="100%" stop-color="#1f8f6a"/></linearGradient>'
      + '<linearGradient id="gArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#34d399" stop-opacity="0.35"/><stop offset="100%" stop-color="#34d399" stop-opacity="0.02"/></linearGradient></defs>'
      + grid + body + marks + '</svg></div>';
  }
  function renderTracking(){
    var gradeId = state.grade;
    var mode = state.trackingMode || 'student';
    var chartType = state.chartType || 'bar';
    var valueMode = state.chartValueMode || 'percent';
    var students = collectTrackStudents(gradeId);
    var subjects = collectTrackSubjects(gradeId);
    if(!state.trackSubject && subjects.length) state.trackSubject = subjects[0].id;
    if(!state.trackStudentId && students.length) state.trackStudentId = students[0].key;
    var q = normName(state.trackStudentQuery||'');
    var filteredStudents = q ? students.filter(function(s){ return normName(s.name).indexOf(q)>-1; }) : students;
    var selectedStudent = students.find(function(s){return s.key===state.trackStudentId;}) || filteredStudents[0] || students[0] || null;
    if(selectedStudent) state.trackStudentId = selectedStudent.key;
    var selectedSubject = subjects.find(function(s){return s.id===state.trackSubject;}) || subjects[0] || null;
    if(selectedSubject) state.trackSubject = selectedSubject.id;

    var series=[], title='', subtitle='', tableHead='', tableRows='';
    if(mode==='student'){
      var name = selectedStudent ? selectedStudent.name : '';
      series = yearOrder().map(function(yid){
        var m = name ? studentYearMetric(yid, gradeId, name) : {label: yearShortLabel(DATA.years[yid]), pct:null,total:null,max:null};
        var val = valueMode==='score' ? m.total : m.pct;
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تتبع درجات الطالب عبر الأعوام';
      subtitle = name ? ('الطالب: ' + name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر طالبًا لعرض المسار';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>المجموع</th><th>النسبة</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.total==null?'—':fmt(m.total,1)+' / '+fmt(m.max,0))+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    } else {
      var sj = selectedSubject;
      series = yearOrder().map(function(yid){
        var m = sj ? subjectYearMetric(yid, gradeId, sj.id) : {label:yearShortLabel(DATA.years[yid]), pct:null, count:0};
        var val = m.pct; // percent for fair comparison
        return {label:m.label, value:(val==null?null:Number(val)), meta:m};
      });
      title = 'تطور نتائج المادة عبر الأعوام';
      subtitle = sj ? ('المادة: ' + sj.name + ' — ' + ((gradeData()&&gradeData().label)||'')) : 'اختر مادة';
      tableHead = '<tr><th>العام الدراسي</th><th>الفصل/المرجع</th><th>متوسط النسبة</th><th>عدد الطلاب المرصودين</th></tr>';
      tableRows = series.map(function(p){ var m=p.meta||{}; return '<tr><td>'+esc(p.label)+'</td><td>'+esc(m.term?m.term.label:'—')+'</td><td>'+(m.pct==null?'—':fmt(m.pct,1)+'%')+'</td><td>'+(m.count||0)+'</td></tr>'; }).join('') || '<tr><td colspan="4" class="muted">لا توجد بيانات.</td></tr>';
    }

    var hasData = series.some(function(p){return p.value!=null;});
    var chart = hasData ? chartSVG(series, {type:chartType, max:(valueMode==='score' && mode==='student'?undefined:100), suffix:(valueMode==='score' && mode==='student'?'':'%')}) : miniEmpty('لا توجد بيانات كافية للرسم لهذا الاختيار.');

    var studentOptions = filteredStudents.slice(0,400).map(function(s){
      return '<option value="'+esc(s.key)+'"'+(selectedStudent&&s.key===selectedStudent.key?' selected':'')+'>'+esc(s.name)+'</option>';
    }).join('');

    var subjectOptions = subjects.map(function(sj){ return '<option value="'+esc(sj.id)+'"'+(selectedSubject&&sj.id===selectedSubject.id?' selected':'')+'>'+esc(sj.name)+'</option>'; }).join('');

    var modeBtns = '<div class="segmented">'+
      '<button class="btn sm '+(mode==='student'?'primary':'')+'" data-action="track-mode" data-mode="student">تتبع طالب</button>'+
      '<button class="btn sm '+(mode==='subject'?'primary':'')+'" data-action="track-mode" data-mode="subject">تطور مادة</button>'+
    '</div>';
    var chartBtns = '<div class="segmented">'+
      '<button class="btn sm '+(chartType==='bar'?'primary':'')+'" data-action="chart-type" data-chart="bar">أعمدة</button>'+
      '<button class="btn sm '+(chartType==='line'?'primary':'')+'" data-action="chart-type" data-chart="line">خطي</button>'+
    '</div>';
    var valueBtns = (mode==='student') ? ('<div class="segmented">'+
      '<button class="btn sm '+(valueMode==='percent'?'primary':'')+'" data-action="chart-value" data-value="percent">نسبة %</button>'+
      '<button class="btn sm '+(valueMode==='score'?'primary':'')+'" data-action="chart-value" data-value="score">درجة</button>'+
    '</div>') : '<div class="muted" style="padding:8px 0">يتم عرض تطور المادة بالنسبة المئوية لمقارنة عادلة بين الأعوام.</div>';

    var selector = (mode==='student')
      ? ('<div class="field"><label>بحث عن الطالب</label><input id="trackStudentQuery" class="input" type="search" placeholder="اكتب اسم الطالب..." value="'+esc(state.trackStudentQuery||'')+'"></div>'
        + '<div class="field"><label>الطالب</label><select id="trackStudentId" class="input">'+(studentOptions||'<option value="">لا يوجد طلاب</option>')+'</select></div>')
      : ('<div class="field"><label>المادة</label><select id="trackSubject" class="input">'+(subjectOptions||'<option value="">لا توجد مواد</option>')+'</select></div>');

    return '<div class="view-head"><div><h2>تتبع التطور عبر الأعوام</h2><p>يعرض تطور درجات الطالب أو نتائج المادة عبر الأعوام المتاحة (2024 / 2025 / 2026) للصف المحدد من الأعلى. يتم استخدام آخر فصل/نتيجة مرصودة لكل عام.</p></div><div class="view-actions"><button class="btn" data-action="print-report">'+icon("print")+' طباعة</button></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>خيارات التتبع</h3><p>بدّل بين الطالب/المادة، ونوع الرسم (أعمدة/خطي)، وطريقة العرض (نسبة/درجة) للطالب.</p></div></div>'
      + '<div class="panel-body"><div class="track-controls">'+modeBtns+chartBtns+valueBtns+'</div><div class="track-controls" style="margin-top:10px">'+selector+'</div></div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>'+esc(title)+'</h3><p>'+esc(subtitle)+'</p></div><div class="panel-actions"><span class="pill">'+esc(chartType==='line'?'خطي':'أعمدة')+'</span><span class="pill">'+esc((mode==='student'&&valueMode==='score')?'درجة':'نسبة %')+'</span></div></div><div class="panel-body">'+chart+'</div></div>'
      + '<div class="panel"><div class="panel-head"><div><h3>تفاصيل القيم</h3><p>الأرقام المستخدمة في الرسم.</p></div></div><div class="table-wrap"><table class="data"><thead>'+tableHead+'</thead><tbody>'+tableRows+'</tbody></table></div></div>';
  }
  /* ------------------------------------------------------------------------
     النماذج والسجلات: نماذج جاهزة ببيانات افتراضية قابلة للتعديل والطباعة
     ------------------------------------------------------------------------ */
  const FORMS_KEY = "school-forms-v1";
  let FORMS_STATE = null;
  let FORMS_DB = null;
  let formsDbTimer = null;

  function formsList() { return window.SCHOOL_FORMS || []; }
  function cloneData(v) { return JSON.parse(JSON.stringify(v)); }

  // إزالة عمود المسلسل المكرر من الجداول التي تحتوي عمود "م" أصلاً
  function normalizeFormSections(secs) {
    return (secs || []).map(function (sec) {
      if (sec.type !== "table" || !Array.isArray(sec.columns) || !sec.columns.length) return sec;
      if (String(sec.columns[0]).trim() !== "م") return sec;
      return {
        type: sec.type,
        title: sec.title,
        columns: sec.columns.slice(1),
        rows: (sec.rows || []).map(function (r) { return r.slice(1); })
      };
    });
  }

  function formsState() {
    if (FORMS_STATE) return FORMS_STATE;
    let savedForms = null;
    try { savedForms = JSON.parse(localStorage.getItem(FORMS_KEY) || "null"); } catch (e) { savedForms = null; }
    FORMS_STATE = {};
    formsList().forEach(function (doc) {
      const dbSecs = FORMS_DB && FORMS_DB[doc.id];
      const savedSecs = savedForms && savedForms[doc.id];
      const secs = (Array.isArray(dbSecs) && dbSecs.length) ? dbSecs
        : ((Array.isArray(savedSecs) && savedSecs.length) ? savedSecs : cloneData(doc.sections));
      FORMS_STATE[doc.id] = normalizeFormSections(secs);
    });
    return FORMS_STATE;
  }

  // تحميل النماذج المعدلة من قاعدة البيانات (school_data.db) مرة عند بدء التشغيل
  async function loadFormsDb() {
    try {
      const data = await api('/api/forms');
      const map = {};
      (data.items || []).forEach(function (it) {
        try {
          const secs = JSON.parse(it.body || "[]");
          if (Array.isArray(secs) && secs.length) map[it.id] = secs;
        } catch (e) { /* تجاهل السجل التالف */ }
      });
      FORMS_DB = map;
      FORMS_STATE = null;
      if (state.view === "forms") renderView();
    } catch (e) { /* يعمل بدون قاعدة البيانات */ }
  }

  // حفظ النموذج في قاعدة البيانات بعد توقف الكتابة لحظات
  function saveFormDocDb(id) {
    if (!id) return Promise.resolve();
    const secs = formsState()[id];
    if (!secs) return Promise.resolve();
    return api('/api/forms/' + encodeURIComponent(id), {
      method: 'PUT',
      body: JSON.stringify({ sections: secs })
    }).then(function () {
      if (!FORMS_DB) FORMS_DB = {};
      FORMS_DB[id] = secs;
    }).catch(function () { /* يبقى الحفظ المحلي */ });
  }

  function saveFormsState() {
    try { localStorage.setItem(FORMS_KEY, JSON.stringify(formsState())); } catch (e) { /* ignore */ }
    const id = state.formDoc;
    if (!id) return;
    clearTimeout(formsDbTimer);
    formsDbTimer = setTimeout(function () { saveFormDocDb(id); }, 500);
  }

  function currentFormDoc() {
    const id = state.formDoc;
    return formsList().filter(function (d) { return d.id === id; })[0] || null;
  }

  function formCellValue(val) { return val == null ? "" : String(val); }

  function renderFormsList() {
    const cards = formsList().map(function (doc) {
      return '<button class="home-card" data-action="open-form" data-doc="' + esc(doc.id) + '">' +
        '<span class="home-emoji float">' + doc.emoji + '</span>' +
        '<span class="home-card-text"><b>' + esc(doc.title) + '</b><small>' + esc(doc.desc) + '</small></span>' +
        '<span class="home-go">؟</span></button>';
    }).join("");
    return '<div class="view-head"><div><h2>النماذج والسجلات</h2><p>نماذج جاهزة مملوءة ببيانات المدرسة الحالية. كل نموذج مقسم إلى أقسام. اضغط على أي خانة لتعديلها، ويُحفظ التعديل تلقائيًا. لكل نموذج زر طباعة.</p></div>' +
      '<div class="view-actions"><button class="btn" data-action="goto" data-view="home">الرئيسية</button></div></div>' +
      '<div class="home-grid">' + cards + '</div>';
  }

  function renderFormSection(sec, i) {
    let inner = "";
    if (sec.type === "table") {
      const cols = sec.columns || [];
      const head = '<tr><th>م</th>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") + '<th class="row-actions no-print form-del-col"></th></tr>';
      const rows = (sec.rows || []).map(function (row, r) {
        const cells = [String(r + 1)].concat(row).map(function (cell, c) {
          const cls = c === 0 ? ' class="form-serial"' : "";
          return '<td' + cls + ' contenteditable="' + (c === 0 ? "false" : "true") + '" data-form-cell="' + i + '" data-row="' + r + '" data-col="' + c + '">' + esc(formCellValue(cell)) + '</td>';
        }).join("");
        return '<tr>' + cells + '<td class="row-actions no-print form-del-col"><button type="button" class="btn sm ghost" data-action="form-del-row" data-sec="' + i + '" data-row="' + r + '" title="حذف الصف">✕</button></td></tr>';
      }).join("");
      const wide = (cols.length + 2) > 6 ? " wide" : "";
      inner = '<div class="table-wrap"><table class="data form-table' + wide + '"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>';
    } else if (sec.type === "kv") {
      const rows = (sec.rows || []).map(function (row, r) {
        return '<tr>' +
          '<td class="form-kv-key" contenteditable="true" data-form-kv="' + i + '" data-row="' + r + '" data-col="0">' + esc(formCellValue(row[0])) + '</td>' +
          '<td contenteditable="true" data-form-kv="' + i + '" data-row="' + r + '" data-col="1">' + esc(formCellValue(row[1])) + '</td>' +
          '<td class="row-actions no-print form-del-col"><button type="button" class="btn sm ghost" data-action="form-del-row" data-sec="' + i + '" data-row="' + r + '" title="حذف الصف">✕</button></td></tr>';
      }).join("");
      inner = '<div class="table-wrap"><table class="data form-table form-kv"><tbody>' + rows + '</tbody></table></div>';
    } else {
      inner = '<div class="form-text" contenteditable="true" data-form-text="' + i + '">' + esc(sec.text || "") + '</div>';
    }
    return '<div class="panel form-section">' +
      '<div class="panel-head"><div><h3 contenteditable="true" data-form-title="' + i + '">' + esc(sec.title || "") + '</h3></div>' +
      '<div class="panel-actions no-print"><button type="button" class="btn sm ghost" data-action="form-add-row" data-sec="' + i + '">+ صف</button></div></div>' +
      '<div class="panel-body form-body">' + inner + '</div></div>';
  }

  function renderFormDoc(doc) {
    const secs = formsState()[doc.id] || [];
    return '<div class="view-head"><div><h2>' + esc(doc.title) + '</h2><p>عدّل أي خانة مباشرة. يُحفظ التعديل تلقائيًا على هذا الجهاز. استخدم زر الطباعة لطباعة النموذج كاملًا أو قسمًا واحدًا.</p></div>' +
      '<div class="view-actions">' +
        '<button class="btn primary" data-action="form-print">' + icon("print") + ' طباعة النموذج</button>' +
        '<button class="btn" data-action="form-back">رجوع للقائمة</button>' +
        '<button class="btn" data-action="form-reset">استعادة البيانات الافتراضية</button>' +
      '</div></div>' +
      '<p class="form-hint no-print">عدد الأقسام: ' + secs.length + ' — انقر على العنوان أو الخانة لتعديلها.</p>' +
      secs.map(renderFormSection).join("");
  }

  function renderForms() {
    const doc = currentFormDoc();
    return doc ? renderFormDoc(doc) : renderFormsList();
  }

  function printFormDoc() {
    const doc = currentFormDoc();
    if (!doc) return;
    const secs = formsState()[doc.id] || [];
    let maxCols = 0;
    secs.forEach(function (s) {
      const n = s.type === "table" ? ((s.columns || []).length + 1) : (s.type === "kv" ? 2 : 0);
      if (n > maxCols) maxCols = n;
    });
    const body = secs.map(function (s, i) {
      let inner = "";
      if (s.type === "table") {
        const cols = s.columns || [];
        const head = '<tr><th>م</th>' + cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join("") + '</tr>';
        const rows = (s.rows || []).map(function (row, r) {
          return '<tr>' + [String(r + 1)].concat(row).map(function (cell) { return '<td>' + esc(formCellValue(cell)) + '</td>'; }).join("") + '</tr>';
        }).join("");
        inner = '<table class="print-table' + (cols.length + 1 > 11 ? ' wide-print' : '') + '"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table>';
      } else if (s.type === "kv") {
        inner = '<table class="print-table"><tbody>' + (s.rows || []).map(function (row) {
          return '<tr><td class="form-kv-key">' + esc(formCellValue(row[0])) + '</td><td>' + esc(formCellValue(row[1])) + '</td></tr>';
        }).join("") + '</tbody></table>';
      } else {
        inner = '<p class="form-print-text">' + esc(s.text || "") + '</p>';
      }
      return '<div class="print-section form-print-section"><h3>' + (i + 1) + '. ' + esc(s.title || "") + '</h3>' + inner + '</div>';
    }).join("");
    printDoc('<div class="print-doc">' + printHeader(doc.title, "نموذج قابل للتعديل - " + schoolShort()) + body + printReportFooter() + '</div>', maxCols > 6 ? "landscape" : "portrait");
  }

  function addFormRow(secIndex) {
    const doc = currentFormDoc();
    if (!doc) return;
    const sec = formsState()[doc.id][Number(secIndex)];
    if (!sec) return;
    if (sec.type === "table") sec.rows.push(new Array((sec.columns || []).length).fill(""));
    else if (sec.type === "kv") sec.rows.push(["", ""]);
    else return;
    saveFormsState();
    renderView();
  }

  function delFormRow(secIndex, rowIndex) {
    const doc = currentFormDoc();
    if (!doc) return;
    const sec = formsState()[doc.id][Number(secIndex)];
    if (!sec || !Array.isArray(sec.rows)) return;
    sec.rows.splice(Number(rowIndex), 1);
    saveFormsState();
    renderView();
  }

  function resetFormDoc() {
    const doc = currentFormDoc();
    if (!doc) return;
    formsState()[doc.id] = normalizeFormSections(cloneData(doc.sections));
    saveFormsState();
    clearTimeout(formsDbTimer);
    saveFormDocDb(doc.id);
    renderView();
  }

  function applyFormEdit(el) {
    const doc = currentFormDoc();
    if (!doc) return;
    const secs = formsState()[doc.id];
    const value = el.innerText.replace(/\u00a0/g, " ");
    if (el.dataset.formCell != null) {
      const sec = secs[Number(el.dataset.formCell)];
      if (!sec || !sec.rows) return;
      const r = Number(el.dataset.row), c = Number(el.dataset.col);
      if (!sec.rows[r]) return;
      if (c === 0) return; // عمود المسلسل تلقائي
      sec.rows[r][c - 1] = value;
    } else if (el.dataset.formKv != null) {
      const sec = secs[Number(el.dataset.formKv)];
      const r = Number(el.dataset.row), c = Number(el.dataset.col);
      if (!sec || !sec.rows || !sec.rows[r]) return;
      sec.rows[r][c] = value;
    } else if (el.dataset.formTitle != null) {
      const sec = secs[Number(el.dataset.formTitle)];
      if (sec) sec.title = value.trim();
    } else if (el.dataset.formText != null) {
      const sec = secs[Number(el.dataset.formText)];
      if (sec) sec.text = value;
    } else {
      return;
    }
    saveFormsState();
  }

  function renderView() {
    const renderers = {
      home: renderHome,
      forms: renderForms,
      resultsHub: renderResultsHub,
      dashboard: renderDashboard,
      vision: function(){ return renderContentView('vision'); },
      childRights: function(){ return renderContentView('childRights'); },
      controlSystem: function(){ return renderContentView('controlSystem'); },
      results: renderResults,
      cards: renderCards,
      tracking: renderTracking,
      top: renderTop,
      stats: renderStats,
      directory: renderDirectory,
      students: renderStudents,
      teachers: renderTeachers,
      bylaws: function(){ return renderContentView('bylaws'); },
      about: renderAbout
    };
    const fn = renderers[state.view] || renderDashboard;
    els.viewRoot.innerHTML = fn();
    afterRender();
  }

  /* ------------------------------------------------------------------------
     تعديل الواجهة: ترتيب كروت الرئيسية بالسحب والإفلات
     ------------------------------------------------------------------------ */
  const HOME_ORDER_KEY = "school-home-order-v1";
  let dragCard = null;

  function homeOrder() {
    try {
      const v = JSON.parse(localStorage.getItem(HOME_ORDER_KEY) || "[]");
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }

  function saveHomeOrder(keys) {
    try { localStorage.setItem(HOME_ORDER_KEY, JSON.stringify(keys)); } catch (e) { /* ignore */ }
  }

  function homeCardKey(el) {
    return el.dataset.view || el.dataset.action || "";
  }

  function applyHomeOrder() {
    const order = homeOrder();
    if (!order.length) return;
    Array.prototype.forEach.call(els.viewRoot.querySelectorAll(".home-grid"), function (grid) {
      const cards = Array.prototype.slice.call(grid.children);
      cards.sort(function (a, b) {
        const ia = order.indexOf(homeCardKey(a));
        const ib = order.indexOf(homeCardKey(b));
        return (ia < 0 ? 9999 : ia) - (ib < 0 ? 9999 : ib);
      });
      cards.forEach(function (card) { grid.appendChild(card); });
    });
  }

  function saveHomeOrderFromDom() {
    const keys = [];
    Array.prototype.forEach.call(els.viewRoot.querySelectorAll(".home-grid .home-card"), function (card) {
      const k = homeCardKey(card);
      if (k) keys.push(k);
    });
    saveHomeOrder(keys);
  }

  function enhanceHome() {
    applyHomeOrder();
    const hero = els.viewRoot.querySelector(".home-hero-text");
    if (!hero) return;
    const bar = document.createElement("div");
    bar.className = "home-edit-bar";
    bar.innerHTML =
      '<button type="button" class="btn' + (state.homeEdit ? " primary" : "") + '" data-action="home-edit">' +
        (state.homeEdit ? "✔ حفظ وإنهاء الترتيب" : "✥ تعديل الواجهة") + "</button>" +
      '<button type="button" class="btn" data-action="print-shown">' + icon("print") + " طباعة المعروض</button>" +
      (state.homeEdit ? '<span class="home-edit-hint">اسحب الكارت وأفلته في المكان المطلوب. يتم حفظ الترتيب تلقائيًا.</span>' : "");
    hero.appendChild(bar);
    if (state.homeEdit) els.viewRoot.classList.add("home-edit-mode");

    Array.prototype.forEach.call(els.viewRoot.querySelectorAll(".home-card"), function (card) {
      card.draggable = !!state.homeEdit;
      if (!state.homeEdit) return;
      card.addEventListener("dragstart", function (e) {
        dragCard = card;
        card.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          try { e.dataTransfer.setData("text/plain", homeCardKey(card)); } catch (err) { /* ignore */ }
        }
      });
      card.addEventListener("dragend", function () {
        card.classList.remove("dragging");
        dragCard = null;
        saveHomeOrderFromDom();
        renderView();
      });
      card.addEventListener("dragover", function (e) {
        if (!dragCard || dragCard === card || dragCard.parentNode !== card.parentNode) return;
        e.preventDefault();
        const box = card.getBoundingClientRect();
        const rightHalf = (e.clientX - (box.left + box.width / 2)) > 0;
        card.parentNode.insertBefore(dragCard, rightHalf ? card : card.nextSibling);
      });
    });
  }

  /* ------------------------------------------------------------------------
     طباعة المعروض: زر في كل شاشة + مقاس الورق المناسب
     ------------------------------------------------------------------------ */
  function printShownOrientation(root) {
    let maxCols = 0;
    Array.prototype.forEach.call(root.querySelectorAll("table"), function (t) {
      const head = t.querySelector("thead tr");
      const body = t.querySelector("tbody tr");
      const cols = head ? head.children.length : (body ? body.children.length : 0);
      if (cols > maxCols) maxCols = cols;
    });
    return maxCols > 6 ? "landscape" : "portrait";
  }

  function printShown() {
    const root = els.viewRoot.cloneNode(true);
    Array.prototype.forEach.call(
      root.querySelectorAll(".view-actions, .inline-tools, .seg-toggle, .teacher-types, .row-actions, .home-edit-bar, .home-go, .no-print"),
      function (n) { if (n.parentNode) n.parentNode.removeChild(n); }
    );
    Array.prototype.forEach.call(root.querySelectorAll("button, input, select, textarea"), function (n) {
      if (n.parentNode) n.parentNode.removeChild(n);
    });
    const title = VIEW_TITLES[state.view] || "تقرير";
    const meta = [
      yearData() ? yearData().label : "",
      gradeData() ? gradeData().label : "",
      termData() ? termData().label : ""
    ].filter(Boolean).join(" · ");
    const orientation = printShownOrientation(root);
    const body =
      '<div class="print-doc print-live">' +
      printHeader(title, meta || "المعروض على الشاشة") +
      '<div class="print-live-body">' + root.innerHTML + "</div>" +
      printReportFooter() + "</div>";
    printDoc(body, orientation);
  }

  function addPrintShownButton() {
    if (state.view === "home" || state.view === "forms") return;
    const actions = els.viewRoot.querySelector(".view-head .view-actions");
    if (!actions || actions.querySelector('[data-action="print-shown"]')) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.setAttribute("data-action", "print-shown");
    btn.innerHTML = icon("print") + " طباعة المعروض";
    actions.appendChild(btn);
  }

  function afterRender() {
    if (state.view === "home") enhanceHome();
    addPrintShownButton();
  }

  async function setView(view) {
    if (!VIEW_TITLES[view]) return;
    if (view !== "forms") state.formDoc = null;
    state.view = view;
    updateNav();
    updateTopbar();
    renderView();
    persist();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (view === 'home') return;
    if (view === 'teachers' || view === 'students' || CONTENT_KEYS[view]) {
      try {
        if (view === 'teachers') await loadTeachers(false);
        if (view === 'students') await loadStudents(false);
        if (CONTENT_KEYS[view]) await loadContent(view, false);
        state.dbError = '';
      } catch (err) {
        state.dbReady = false;
        state.dbError = err && err.message ? err.message : String(err);
      }
      if (state.view === view) renderView();
    }
  }

  function openSidebar() {
    if (!els.overlay) return;
    els.overlay.hidden = false;
    document.body.classList.add("sidebar-open");
  }

  function closeSidebar() {
    if (els.overlay) els.overlay.hidden = true;
    document.body.classList.remove("sidebar-open");
  }

  /* ------------------------------------------------------------------------
     Events
     ------------------------------------------------------------------------ */
  async function handleViewAction(el) {
    const action = el.dataset.action;
    try {
      if (action === "goto") {
        setView(el.dataset.view);
      } else if (action === "home-edit") {
        state.homeEdit = !state.homeEdit;
        renderView();
      } else if (action === "print-shown") {
        printShown();
      } else if (action === "open-form") {
        state.formDoc = el.dataset.doc || null;
        renderView();
      } else if (action === "form-back") {
        state.formDoc = null;
        renderView();
      } else if (action === "form-print") {
        printFormDoc();
      } else if (action === "form-add-row") {
        addFormRow(el.dataset.sec);
      } else if (action === "form-del-row") {
        delFormRow(el.dataset.sec, el.dataset.row);
      } else if (action === "form-reset") {
        resetFormDoc();
      } else if (action === "teachers-type") {
        state.teachersType = el.dataset.type || "الكل";
        persist();
        renderView();
      } else if (action === "teachers-reorder") {
        state.teachersReorder = !state.teachersReorder;
        renderView();
      } else if (action === "move-teacher") {
        await moveTeacher(el.dataset.id, el.dataset.dir);
      } else if (action === "open-rooms") {
        openRoomsModal("classes");
      } else if (action === "chart-type") {
        state.chartType = el.dataset.chart || 'bar';
        renderView();
        persist();
      } else if (action === "chart-value") {
        state.chartValueMode = el.dataset.value || 'percent';
        renderView();
        persist();
      } else if (action === "track-mode") {
        state.trackingMode = el.dataset.mode || 'student';
        renderView();
        persist();
      } else if (action === "open-results") {
        const y = el.dataset.year;
        const g = el.dataset.grade;
        if (y && DATA.years[y]) {
          state.year = y;
          const yData = DATA.years[y];
          state.grade = (g && yData.grades && yData.grades[g]) ? g : (Object.keys(yData.grades||{})[0] || state.grade);
          const grade = (yData.grades || {})[state.grade];
          const termIds = ((grade && grade.terms) || []).map(function (t) { return t.id; });
          state.term = termIds.includes(state.term) ? state.term : (defaultTermId(grade) || (termIds[0] || null));
          state.cls = "all";
          state.query = "";
          syncSelectors();
          persist();
          setView("dashboard");
        }
      } else if (action === "set-term") {
        state.term = el.dataset.term;
        els.term.value = state.term;
        renderView();
        persist();
      } else if (action === "print-sheet") {
        printResultsSheet();
      } else if (action === "print-report") {
        printCurrentReport();
      } else if (action === "open-settings") {
        openSettings();
      } else if (action === "export") {
        exportCSV();
      } else if (action === "add-teacher") {
        openTeacherForm(null);
      } else if (action === "edit-teacher") {
        const t = (state.teachers || []).find(function (x) { return String(x.id) === String(el.dataset.id); });
        openTeacherForm(t || null);
      } else if (action === "delete-teacher") {
        if (!confirm('هل تريد حذف هذا السجل؟')) return;
        await api('/api/teachers/' + el.dataset.id, { method: 'DELETE' });
        await loadTeachers(true);
        renderView();
      } else if (action === "reload-teachers") {
        await loadTeachers(true);
        renderView();
      } else if (action === "teachers-view") {
        state.teachersView = el.dataset.mode === "cards" ? "cards" : "table";
        renderView();
        persist();
      } else if (action === "add-student") {
        openStudentForm(null);
      } else if (action === "edit-student") {
        const s = (state.students || []).find(function (x) { return String(x.id) === String(el.dataset.id); });
        openStudentForm(s || null);
      } else if (action === "delete-student") {
        if (!confirm('هل تريد حذف هذا الطالب؟')) return;
        await api('/api/students/' + el.dataset.id, { method: 'DELETE' });
        await loadStudents(true);
        renderView();
      } else if (action === "reload-students") {
        await loadStudents(true);
        renderView();
      } else if (action === "save-content") {
        const view = el.dataset.viewname || state.view;
        await saveContent(view);
        if (state.view === view) renderView();
        const st = document.getElementById('contentSaveStatus');
        if (st) st.textContent = 'تم الحفظ بنجاح.';
      } else if (action === "reload-content") {
        const view = el.dataset.viewname || state.view;
        await loadContent(view, true);
        if (state.view === view) renderView();
      }
    } catch (err) {
      window.alert('تعذر تنفيذ العملية. تأكد من تشغيل server.py ثم أعد المحاولة.\n' + (err && err.message ? err.message : ''));
    }
  }

  function bindEvents() {
    els.year.addEventListener("change", function () {
      state.year = els.year.value;
      const y = yearData();
      state.grade = y.grades["6"] ? "6" : sortedGradeKeys()[0];
      state.term = null;
      state.cls = "all";
      state.query = "";
      syncSelectors();
      renderView();
    });

    els.grade.addEventListener("change", function () {
      state.grade = els.grade.value;
      state.term = null;
      state.cls = "all";
      state.query = "";
      syncSelectors();
      renderView();
    });

    els.term.addEventListener("change", function () {
      state.term = els.term.value;
      renderView();
      persist();
    });

    els.cls.addEventListener("change", function () {
      state.cls = els.cls.value;
      renderView();
      persist();
    });

    els.search.addEventListener("input", function () {
      state.query = els.search.value;
      els.searchClear.hidden = !state.query;
      renderView();
    });

    els.searchClear.addEventListener("click", function () {
      state.query = "";
      els.search.value = "";
      els.searchClear.hidden = true;
      els.search.focus();
      renderView();
    });

    els.viewRoot.addEventListener("input", function (e) {
      const ft = e.target;
      if (ft && (ft.dataset.formCell != null || ft.dataset.formKv != null || ft.dataset.formTitle != null || ft.dataset.formText != null)) {
        applyFormEdit(ft);
        return;
      }
      if (e.target && e.target.id === 'trackStudentQuery') {
        state.trackStudentQuery = e.target.value;
        renderView();
        var input = document.getElementById('trackStudentQuery');
        if (input) { input.focus(); input.selectionStart = input.selectionEnd = input.value.length; }
        return;
      }
      if (e.target && e.target.id === 'teachersQuery') {
        state.teachersQuery = e.target.value;
        renderView();
        const input = document.getElementById('teachersQuery');
        if (input) { input.focus(); input.selectionStart = input.selectionEnd = input.value.length; }
      }
      if (e.target && e.target.id === 'studentsQuery') {
        state.studentsQuery = e.target.value;
        clearTimeout(window.__studentsSearchTimer);
        window.__studentsSearchTimer = setTimeout(async function () {
          try { await loadStudents(true); } catch (err) { state.dbError = err.message || String(err); state.dbReady = false; }
          if (state.view === 'students') {
            const active = document.activeElement;
            const pos = active && active.id === 'studentsQuery' ? active.selectionStart : null;
            renderView();
            const input = document.getElementById('studentsQuery');
            if (input) { input.focus(); if (pos != null) input.selectionStart = input.selectionEnd = pos; }
          }
        }, 300);
      }
    });

    document.querySelectorAll(".nav-item").forEach(function (btn) {
      btn.addEventListener("click", function () { setView(btn.dataset.view); });
    });

    if (els.menuBtn) els.menuBtn.addEventListener("click", openSidebar);
    if (els.overlay) els.overlay.addEventListener("click", closeSidebar);
    if (els.homeBtn) els.homeBtn.addEventListener("click", function () { setView("home"); });
    if (els.settingsBtn) els.settingsBtn.addEventListener("click", openSettings);

    els.viewRoot.addEventListener("click", function (e) {
      if (state.homeEdit && e.target.closest(".home-card")) {
        e.preventDefault();
        return;
      }
      const sortEl = e.target.closest("[data-sort-key]");
      if (sortEl && els.viewRoot.contains(sortEl)) {
        toggleStudentSort(sortEl.dataset.sortKey);
        return;
      }
      const actionEl = e.target.closest("[data-action]");
      if (actionEl && els.viewRoot.contains(actionEl)) {
        handleViewAction(actionEl);
        return;
      }
      const studentEl = e.target.closest("[data-student]");
      if (studentEl && els.viewRoot.contains(studentEl)) {
        openStudent(studentEl.dataset.student);
      }
    });

    els.viewRoot.addEventListener("change", async function (e) {
      if (e.target && e.target.id === 'trackStudentId') { state.trackStudentId = e.target.value; renderView(); return; }
      if (e.target && e.target.id === 'trackSubject') { state.trackSubject = e.target.value; renderView(); return; }
      if (e.target && e.target.id === 'studentsGradeFilter') {
        state.studentsGrade = e.target.value;
        try { await loadStudents(true); } catch (err) { state.dbError = err.message || String(err); state.dbReady = false; }
        if (state.view === 'students') renderView();
        return;
      }
      const el = e.target.closest("[data-action]");
      if (!el) return;
      if (el.dataset.action === "sort") {
        state.sort = el.value;
        persist();
        renderView();
      } else if (el.dataset.action === "toggle-activities") {
        state.showActivities = el.checked;
        persist();
        renderView();
      }
    });

    els.modal.addEventListener("click", function (e) {
      if (e.target === els.modal) {
        closeModal();
        return;
      }
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;
      if (actionEl.dataset.action === "close-modal") closeModal();
      if (actionEl.dataset.action === "rooms-tab") openRoomsModal(actionEl.dataset.tab);
      if (actionEl.dataset.action === "print-student") printStudentCard(actionEl.dataset.student);
      if (actionEl.dataset.action === "reset-settings") resetSchoolSettings();
    });

    els.modal.addEventListener("submit", async function (e) {
      const settingsForm = e.target.closest("#schoolSettingsForm");
      const teacherForm = e.target.closest("#teacherForm");
      const studentForm = e.target.closest("#studentForm");
      if (!settingsForm && !teacherForm && !studentForm) return;
      e.preventDefault();
      try {
        if (settingsForm) {
          const values = {};
          Object.keys(SCHOOL_DEFAULTS).forEach(function (key) {
            const input = settingsForm.elements[key];
            values[key] = input ? input.value : "";
          });
          state.school = saveSchoolSettings(values);
          closeModal();
          updateTopbar();
          renderView();
          return;
        }
        if (teacherForm) { await saveTeacherForm(teacherForm); return; }
        if (studentForm) { await saveStudentForm(studentForm); return; }
      } catch (err) {
        window.alert('تعذر الحفظ في قاعدة البيانات. تأكد من تشغيل server.py.\n' + (err && err.message ? err.message : ''));
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!els.modal.hidden) closeModal();
        else closeSidebar();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    [LOGO_SCHOOL, LOGO_ADMIN].forEach(function (src) {
      const img = new Image();
      img.src = src;
    });
    document.querySelectorAll("[data-icon]").forEach(function (el) {
      el.innerHTML = icon(el.dataset.icon);
    });

    const y = yearData();
    const keys = sortedGradeKeys();
    if (saved && saved.grade && y.grades[saved.grade]) state.grade = saved.grade;
    if (!state.grade || !keys.includes(state.grade)) state.grade = keys.includes("6") ? "6" : keys[0];

    const grade = gradeData();
    const termIds = ((grade && grade.terms) || []).map(function (t) { return t.id; });
    if (saved && saved.term && termIds.includes(saved.term)) state.term = saved.term;
    if (!state.term) state.term = defaultTermId(grade);

    const classes = (grade && grade.classes) || [];
    if (saved && saved.cls && (saved.cls === "all" || classes.includes(saved.cls))) state.cls = saved.cls;
    if (saved && saved.sort) state.sort = saved.sort;

    syncSelectors();
    bindEvents();
    renderView();
    loadFormsDb();
    if (state.view === 'teachers' || state.view === 'students' || CONTENT_KEYS[state.view]) {
      (async function () {
        try {
          if (state.view === 'teachers') await loadTeachers(false);
          if (state.view === 'students') await loadStudents(false);
          if (CONTENT_KEYS[state.view]) await loadContent(state.view, false);
        } catch (err) {
          state.dbReady = false;
          state.dbError = err && err.message ? err.message : String(err);
        }
        renderView();
      })();
    }
  }

  init();
})();
