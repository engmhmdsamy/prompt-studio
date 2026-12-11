import { t } from "./i18n.js";
import { CATEGORIES, TEMPLATES } from "./templates.js";
import {
  KINDS,
  generate,
  analyse,
  improve,
  extractVars,
  fillVars,
  titleFrom,
  counts,
} from "./engine.js";
import { AI, PRESETS } from "./ai.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

const LS = {
  set: "ps.settings.v1",
  fav: "ps.fav.v1",
  hist: "ps.hist.v1",
  draft: "ps.draft.v1",
};

const IDEA_EXAMPLES = {
  ar: {
    general: [
      "خطة محتوى شهر لمشروع صغير",
      "شرح مفهوم تقني لحد مش متخصص",
      "قائمة أسئلة لمقابلة عمل junior",
    ],
    web: [
      "صفحة هبوط لتطبيق حجز مواعيد للعيادات",
      "موقع لمكتبة أدوات مكتبية فيه طلب أونلاين",
      "لوحة تحكم لمتجر إلكتروني",
    ],
    app: [
      "تطبيق تذكير بالأدوية لكبار السن",
      "تطبيق مصاريف يومية بسيط",
      "تطبيق حجز ملاعب كورة",
    ],
    image: [
      "صورة منتج لعطر فاخر على رخام",
      "بورتريه لشاب مصري في مقهى دافئ",
      "شعار لمشروع طباعة صغير",
    ],
    video: [
      "إعلان ١٥ ثانية لمتجر ملابس",
      "ريلز عن ٣ أخطاء في الطباعة",
      "فيديو شرح لخدمة توصيل",
    ],
    marketing: [
      "بوست عن خصم نهاية العام",
      "حملة إيميل لمتجر أدوات مكتبية",
      "نصوص إعلان فيسبوك لمشروع جديد",
    ],
    business: [
      "خطة عمل لمكتبة صغيرة",
      "استراتيجية تسعير لخدمة تصميم",
      "عرض تقديمي لمشروع ناشئ",
    ],
    code: [
      "دالة تبحث في مصفوفة وترجع أول تطابق",
      "مراجعة كود React لمكوّن سلة",
      "استعلام SQL لأعلى ١٠ عملاء",
    ],
    writing: [
      "مقال عن اختيار لابتوب للطلبة",
      "قصة قصيرة عن العودة للبلدة",
      "تحسين سيرة ذاتية لوظيفة front-end",
    ],
  },
  en: {
    general: [
      "A one-month content plan for a small shop",
      "Explain a technical idea to a non-technical reader",
      "Interview questions for a junior developer",
    ],
    web: [
      "Landing page for a clinic booking app",
      "Site for a stationery shop with online orders",
      "Dashboard for an online store",
    ],
    app: [
      "Medicine reminder app for elderly users",
      "Simple daily expenses tracker",
      "Football pitch booking app",
    ],
    image: [
      "Product shot of a luxury perfume on marble",
      "Portrait of a young man in a warm café",
      "Logo for a small print shop",
    ],
    video: [
      "15-second ad for a clothing store",
      "Reel about three printing mistakes",
      "Explainer for a delivery service",
    ],
    marketing: [
      "Year-end sale post",
      "Email campaign for a stationery shop",
      "Facebook ad copy for a new business",
    ],
    business: [
      "Business plan for a small bookshop",
      "Pricing strategy for a design service",
      "Pitch deck for a startup",
    ],
    code: [
      "A function that returns the first match in an array",
      "Review a React cart component",
      "SQL query for the top 10 customers",
    ],
    writing: [
      "Article on choosing a laptop for students",
      "Short story about moving back home",
      "Rewrite a CV for a front-end role",
    ],
  },
};

const state = {
  lang: "ar",
  theme: "dark",
  view: "generate",
  kind: "general",
  level: "standard",
  tone: "pro",
  plang: "ar",
  cat: "all",
  q: "",
  fav: [],
  hist: [],
  savedTab: "fav",
  savedQ: "",
  out: "",
  outKind: "general",
  outTitle: "",
  varsBase: null,
  varsMap: {},
  edBase: null,
  edMap: {},
  activeTpl: null,
};

const tr = (k) => t(state.lang, k);
const lang = () => state.lang;

/* ---------------- storage ---------------- */

function loadAll() {
  try {
    const s = JSON.parse(localStorage.getItem(LS.set) || "{}");
    Object.assign(state, {
      lang: s.lang || "ar",
      theme: s.theme || "dark",
      kind: s.kind || "general",
      level: s.level || "standard",
      tone: s.tone || "pro",
      plang: s.plang || s.lang || "ar",
    });
  } catch (e) {
    /* defaults */
  }
  state.fav = read(LS.fav, []);
  state.hist = read(LS.hist, []);
  AI.load();
}

const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k) || "null") ?? d;
  } catch (e) {
    return d;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    toast("Storage full");
  }
};

function saveSettings() {
  write(LS.set, {
    lang: state.lang,
    theme: state.theme,
    kind: state.kind,
    level: state.level,
    tone: state.tone,
    plang: state.plang,
  });
}

/* ---------------- language & theme ---------------- */

function applyLang() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((el) => {
    el.textContent = tr(el.dataset.i18n);
  });
  $$("[data-i18n-ph]").forEach((el) => {
    el.placeholder = tr(el.dataset.i18nPh);
  });
  $$("#lang-seg button").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.lang === state.lang),
  );
  updateViewMeta();
  renderKinds();
  renderExamples();
  renderCatChips();
  renderTemplates();
  renderSaved();
  renderAIStatus();
  renderProviders();
  updateOutputMeta();
  updateEditorMeta();
  saveSettings();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const use = $("#theme-btn use");
  use.setAttribute("href", state.theme === "dark" ? "#i-moon" : "#i-sun");
  saveSettings();
}

function updateViewMeta() {
  $("#view-title").textContent = tr(`view.${state.view}.t`);
  $("#view-sub").textContent = tr(`view.${state.view}.s`);
}

/* ---------------- navigation ---------------- */

function go(view) {
  state.view = view;
  $$(".view").forEach((v) =>
    v.classList.toggle("is-active", v.id === `view-${view}`),
  );
  $$(".nav-item, .tabbar button").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.view === view),
  );
  updateViewMeta();
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (view === "templates")
    setTimeout(() => $("#tpl-search").focus({ preventScroll: true }), 120);
  if (view === "saved") renderSaved();
  if (view === "settings") renderProviders();
}

/* ---------------- toasts ---------------- */

function toast(msg) {
  const box = $("#toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = '<svg><use href="#i-check"/></svg><span></span>';
  el.querySelector("span").textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(6px)";
  }, 1900);
  setTimeout(() => el.remove(), 2300);
}

/* ---------------- generator ---------------- */

function renderKinds() {
  const box = $("#kind-select");
  box.innerHTML = "";
  KINDS.forEach((k) => {
    const b = document.createElement("button");
    b.className = "chip" + (state.kind === k.id ? " is-active" : "");
    b.innerHTML = `<svg><use href="#${k.icon}"/></svg><span></span>`;
    b.querySelector("span").textContent = k[lang()];
    b.onclick = () => {
      state.kind = k.id;
      renderKinds();
      renderExamples();
      saveSettings();
    };
    box.appendChild(b);
  });
}

function renderExamples() {
  const box = $("#idea-examples");
  const items = (IDEA_EXAMPLES[lang()] || IDEA_EXAMPLES.ar)[state.kind] || [];
  box.innerHTML = "";
  items.forEach((txt) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = txt;
    b.onclick = () => {
      $("#idea").value = txt;
      $("#idea").focus();
    };
    box.appendChild(b);
  });
}

async function runGenerate(useAI = false) {
  const idea = $("#idea").value.trim();
  if (!idea) {
    toast(tr("toast.needIdea"));
    $("#idea").focus();
    return;
  }

  if (useAI && AI.ready) {
    const btn = $("#gen-ai-btn");
    btn.disabled = true;
    toast(tr("toast.generating"));
    try {
      const text = await AI.generatePrompt(idea, {
        kind: state.kind,
        lang: state.plang,
        level: state.level,
        tone: state.tone,
      });
      showOutput(text, state.kind, titleFrom(idea, state.plang));
    } catch (err) {
      toast(tr("toast.aiFail"));
    } finally {
      btn.disabled = false;
    }
    return;
  }

  const text = generate(idea, {
    kind: state.kind,
    lang: state.plang,
    level: state.level,
    tone: state.tone,
  });
  showOutput(text, state.kind, titleFrom(idea, state.plang));
}

function showOutput(text, kind, title) {
  state.out = text;
  state.outKind = kind;
  state.outTitle = title || titleFrom(text, state.plang);
  const card = $("#gen-output-card");
  card.hidden = false;
  const ta = $("#gen-output");
  ta.value = text;
  const k = KINDS.find((x) => x.id === kind);
  $("#out-badge").textContent = k ? k[lang()] : "";
  $("#out-badge").dataset.kind = kind;
  updateOutputMeta();
  renderVarsInto($("#out-vars"), ta, "gen");
  pushHistory({ text, title: state.outTitle, kind, lang: state.plang });
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateOutputMeta() {
  const text = $("#gen-output").value || "";
  const c = counts(text);
  $("#out-meta").textContent =
    `${c.words} ${tr("meta.words")} · ${c.chars} ${tr("meta.chars")}`;
  $("#out-count").textContent = `${c.words} ${tr("meta.words")}`;
}

/* variables: build inputs and rewrite the textarea from a base snapshot */
function renderVarsInto(box, ta, scope) {
  const vars = extractVars(ta.value);
  if (!vars.length) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  box.hidden = false;
  box.innerHTML = "";
  const base = ta.value;
  if (scope === "gen") {
    state.varsBase = base;
    state.varsMap = {};
  } else {
    state.edBase = base;
    state.edMap = {};
  }

  vars.forEach((v) => {
    const wrap = document.createElement("label");
    wrap.className = "var";
    const span = document.createElement("span");
    span.textContent = v;
    const inp = document.createElement("input");
    inp.type = "text";
    inp.placeholder = "…";
    inp.oninput = () => {
      const map = scope === "gen" ? state.varsMap : state.edMap;
      const bs = scope === "gen" ? state.varsBase : state.edBase;
      map[v] = inp.value;
      ta.value = fillVars(bs, map);
      if (scope === "gen") {
        state.out = ta.value;
        updateOutputMeta();
      } else {
        updateEditorMeta();
      }
    };
    wrap.append(span, inp);
    box.appendChild(wrap);
  });
}

/* ---------------- history & favourites ---------------- */

function pushHistory(item) {
  const entry = {
    id: "h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title: item.title || titleFrom(item.text, item.lang),
    text: item.text,
    kind: item.kind || "general",
    lang: item.lang || state.plang,
    ts: Date.now(),
  };
  if (state.hist[0] && state.hist[0].text === entry.text) return;
  state.hist.unshift(entry);
  state.hist = state.hist.slice(0, 100);
  write(LS.hist, state.hist);
  if (state.view === "saved") renderSaved();
}

function isFav(text) {
  return state.fav.some((f) => f.text === text);
}

function toggleFav(text, title, kind) {
  const i = state.fav.findIndex((f) => f.text === text);
  if (i >= 0) {
    state.fav.splice(i, 1);
    toast(tr("toast.removed"));
  } else {
    state.fav.unshift({
      id: "f" + Date.now().toString(36),
      title: title || titleFrom(text, state.plang),
      text,
      kind: kind || "general",
      lang: state.plang,
      ts: Date.now(),
    });
    toast(tr("toast.saved"));
  }
  write(LS.fav, state.fav);
  if (state.view === "saved") renderSaved();
}

/* ---------------- templates ---------------- */

function renderCatChips() {
  const box = $("#cat-chips");
  if (!box) return;
  box.innerHTML = "";
  const all = document.createElement("button");
  all.className = "chip" + (state.cat === "all" ? " is-active" : "");
  all.textContent = tr("tpl.all");
  all.onclick = () => {
    state.cat = "all";
    renderCatChips();
    renderTemplates();
  };
  box.appendChild(all);
  CATEGORIES.forEach((c) => {
    const b = document.createElement("button");
    b.className = "chip" + (state.cat === c.id ? " is-active" : "");
    b.innerHTML = `<svg><use href="#${c.icon}"/></svg><span></span>`;
    b.querySelector("span").textContent = c[lang()];
    b.onclick = () => {
      state.cat = c.id;
      renderCatChips();
      renderTemplates();
    };
    box.appendChild(b);
  });
  const total = $("#tpl-total");
  if (total)
    total.textContent = `${TEMPLATES.length} ${lang() === "ar" ? "قالب" : "templates"}`;
  const nc = $("#nav-tpl-count");
  if (nc) nc.textContent = TEMPLATES.length;
}

function renderTemplates() {
  const grid = $("#tpl-grid");
  if (!grid) return;
  const q = state.q.trim().toLowerCase();
  const list = TEMPLATES.filter((tpl) => {
    if (state.cat !== "all" && tpl.cat !== state.cat) return false;
    if (!q) return true;
    const hay = [
      tpl.title.ar,
      tpl.title.en,
      tpl.desc.ar,
      tpl.desc.en,
      ...(tpl.tags || []),
      tpl.prompt.ar,
      tpl.prompt.en,
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  grid.innerHTML = "";
  $("#tpl-empty").hidden = list.length > 0;

  list.forEach((tpl) => {
    const cat = CATEGORIES.find((c) => c.id === tpl.cat);
    const card = document.createElement("article");
    card.className = "tpl";
    const fav = isFav(tpl.prompt[lang()]);
    card.innerHTML = `
      <div class="tpl-top">
        <div class="tpl-ico"><svg><use href="#${cat ? cat.icon : "i-spark"}"/></svg></div>
        <div class="tpl-title"></div>
      </div>
      <p class="tpl-desc"></p>
      <div class="tpl-tags">${(tpl.tags || [])
        .slice(0, 3)
        .map((x) => `<span class="tag">${escapeHtml(x)}</span>`)
        .join("")}</div>
      <div class="tpl-foot">
        <button class="icon-btn tpl-fav ${fav ? "on" : ""}" data-fav="1"><svg><use href="#i-star"/></svg></button>
        <button class="icon-btn" data-copy="1"><svg><use href="#i-copy"/></svg></button>
        <span class="tpl-use"><span>${tr("tpl.use")}</span><svg><use href="#i-arrow"/></svg></span>
      </div>`;
    card.querySelector(".tpl-title").textContent = tpl.title[lang()];
    card.querySelector(".tpl-desc").textContent = tpl.desc[lang()];
    card.onclick = (e) => {
      if (e.target.closest("[data-fav]")) {
        toggleFav(tpl.prompt[lang()], tpl.title[lang()], tpl.cat);
        card.querySelector("[data-fav]").classList.toggle("on");
        return;
      }
      if (e.target.closest("[data-copy]")) {
        copy(tpl.prompt[lang()]);
        return;
      }
      openModal(tpl);
    };
    grid.appendChild(card);
  });
}

function openModal(tpl) {
  state.activeTpl = tpl;
  const cat = CATEGORIES.find((c) => c.id === tpl.cat);
  $("#modal-cat").textContent = cat ? cat[lang()] : "";
  $("#modal-title").textContent = tpl.title[lang()];
  $("#modal-desc").textContent = tpl.desc[lang()];
  $("#modal-body").textContent = tpl.prompt[lang()];
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  state.activeTpl = null;
}

/* ---------------- improve ---------------- */

function runImprove() {
  const src = $("#imp-input").value.trim();
  if (!src) {
    toast(tr("toast.needText"));
    return;
  }
  const opts = {
    lang: /[\u0600-\u06FF]/.test(src) ? "ar" : "en",
    format: $("#opt-format").checked,
    constraints: $("#opt-constraints").checked,
    example: $("#opt-examples").checked,
    shorten: $("#opt-shorten").checked,
  };
  const res = improve(src, opts);
  renderAnalysis(res.analysis);
  $("#imp-out-wrap").hidden = false;
  $("#imp-output").value = res.text;
  state.out = res.text;
  state.outKind = "general";
  state.outTitle = titleFrom(src, opts.lang);
  $("#imp-result-card").scrollIntoView({
    behavior: "smooth",
    block: "nearest",
  });
}

function renderAnalysis(a) {
  $("#imp-empty").hidden = true;
  const scoreEl = $("#imp-score");
  scoreEl.textContent = a.score;
  scoreEl.className =
    "score " + (a.score >= 70 ? "good" : a.score >= 45 ? "mid" : "low");
  const dims = $("#imp-dims");
  dims.hidden = false;
  dims.innerHTML = "";
  a.dims.forEach((d) => {
    const row = document.createElement("div");
    row.className = "dim";
    row.innerHTML = `<span></span><span class="dim-val">${d.value}</span><div class="dim-bar"><i style="width:${d.value}%"></i></div>`;
    row.querySelector("span").textContent = d.label;
    dims.appendChild(row);
  });
  const gaps = $("#imp-gaps");
  gaps.hidden = false;
  gaps.innerHTML = "";
  const labels = {};
  a.dims.forEach((d) => {
    labels[d.key] = d.label;
  });
  if (!a.gaps.length) {
    const s = document.createElement("span");
    s.className = "gap ok";
    s.textContent = tr("imp.none");
    gaps.appendChild(s);
  } else {
    a.gaps.forEach((g) => {
      const s = document.createElement("span");
      s.className = "gap";
      s.textContent = labels[g] || g;
      gaps.appendChild(s);
    });
  }
}

/* ---------------- editor ---------------- */

function openEditor(text, title) {
  $("#ed-title").value = title || "";
  $("#ed-text").value = text || "";
  state.out = text || "";
  updateEditorMeta();
  renderVarsInto($("#ed-vars"), $("#ed-text"), "ed");
  go("editor");
}

function updateEditorMeta() {
  const c = counts($("#ed-text").value || "");
  $("#ed-count").textContent =
    `${c.words} ${tr("meta.words")} · ${c.chars} ${tr("meta.chars")}`;
}

/* ---------------- saved ---------------- */

function renderSaved() {
  const list = $("#saved-list");
  if (!list) return;
  const src = state.savedTab === "fav" ? state.fav : state.hist;
  const q = state.savedQ.trim().toLowerCase();
  const items = src.filter(
    (x) => !q || (x.title + " " + x.text).toLowerCase().includes(q),
  );

  $$("#saved-seg button").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.tab === state.savedTab),
  );
  list.innerHTML = "";
  $("#saved-foot").hidden = !src.length;

  if (!items.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = src.length
      ? tr("tpl.empty")
      : tr(state.savedTab === "fav" ? "empty.fav" : "empty.hist");
    list.appendChild(p);
    return;
  }

  items.forEach((it) => {
    const row = document.createElement("div");
    row.className = "item";
    const k = KINDS.find((x) => x.id === it.kind);
    const date = new Date(it.ts).toLocaleDateString(
      state.lang === "ar" ? "ar-EG" : "en-GB",
      { day: "numeric", month: "short" },
    );
    row.innerHTML = `
      <div class="item-main">
        <div class="item-title"></div>
        <div class="item-meta"><span class="badge soft">${escapeHtml(k ? k[lang()] : "")}</span><span>${date}</span></div>
      </div>
      <div class="item-actions">
        <button class="icon-btn" data-a="copy"><svg><use href="#i-copy"/></svg></button>
        <button class="icon-btn" data-a="open"><svg><use href="#i-pen"/></svg></button>
        <button class="icon-btn" data-a="del"><svg><use href="#i-trash"/></svg></button>
      </div>`;
    row.querySelector(".item-title").textContent = it.title;
    row.querySelector('[data-a="copy"]').onclick = () => copy(it.text);
    row.querySelector('[data-a="open"]').onclick = () =>
      openEditor(it.text, it.title);
    row.querySelector('[data-a="del"]').onclick = () => {
      const arr = state.savedTab === "fav" ? state.fav : state.hist;
      const i = arr.findIndex((x) => x.id === it.id);
      if (i >= 0) arr.splice(i, 1);
      write(state.savedTab === "fav" ? LS.fav : LS.hist, arr);
      renderSaved();
      toast(tr("toast.deleted"));
    };
    row.querySelector(".item-main").onclick = () =>
      openEditor(it.text, it.title);
    list.appendChild(row);
  });
}

/* ---------------- settings ---------------- */

function renderAIStatus() {
  const on = AI.ready;
  $("#ai-dot").classList.toggle("on", on);
  $("#ai-label").textContent = tr(on ? "ai.on" : "ai.local");
  $("#ai-note").textContent = tr(on ? "ai.onNote" : "ai.localNote");
  $("#ai-connect").textContent = tr(on ? "ai.on" : "ai.connect");
  $("#gen-ai-btn").hidden = !on;
  const st = $("#set-status");
  st.textContent = tr(on ? "set.statusOn" : "set.statusOff");
  st.classList.toggle("on", on);
  $("#set-base").value = AI.cfg.base || "";
  $("#set-model").value = AI.cfg.model || "";
  $("#set-key").value = AI.cfg.key || "";
}

function renderProviders() {
  const box = $("#providers");
  if (!box) return;
  box.innerHTML = "";
  PRESETS.forEach((p) => {
    const b = document.createElement("button");
    b.className = "chip" + (AI.cfg.preset === p.id ? " is-active" : "");
    b.textContent = p.name;
    b.onclick = () => {
      AI.save({ preset: p.id, base: p.base, model: p.model });
      renderProviders();
      renderAIStatus();
      $("#set-test-out").hidden = true;
    };
    box.appendChild(b);
  });
}

/* ---------------- copy / export ---------------- */

async function copy(text) {
  if (!text) {
    toast(tr("toast.nothing"));
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  toast(tr("toast.copied"));
}

function exportMenu(anchor, text, title) {
  if (!text) {
    toast(tr("toast.nothing"));
    return;
  }
  const old = $("#export-menu");
  if (old) old.remove();
  const menu = document.createElement("div");
  menu.id = "export-menu";
  menu.className = "menu";
  const opts = [
    ["md", tr("ex.md")],
    ["txt", tr("ex.txt")],
    ["json", tr("ex.json")],
  ];
  opts.forEach(([kind, label]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      download(kind, text, title);
      menu.remove();
    };
    menu.appendChild(b);
  });
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  const top = r.bottom + window.scrollY + 6;
  menu.style.top = `${top}px`;
  if (document.documentElement.dir === "rtl")
    menu.style.left = `${Math.max(12, r.left - 60)}px`;
  else menu.style.left = `${Math.min(window.innerWidth - 200, r.left)}px`;
  setTimeout(() => {
    const off = (ev) => {
      if (!menu.contains(ev.target)) {
        menu.remove();
        document.removeEventListener("click", off);
      }
    };
    document.addEventListener("click", off);
  }, 0);
}

function download(kind, text, title) {
  const safe =
    (title || "prompt")
      .replace(/[\\/:*?"<>|]+/g, "-")
      .slice(0, 60)
      .trim() || "prompt";
  let body = text;
  let mime = "text/plain;charset=utf-8";
  let ext = kind;
  if (kind === "md") {
    body = `# ${title || safe}\n\n${text}\n`;
    mime = "text/markdown;charset=utf-8";
  } else if (kind === "json") {
    body = JSON.stringify(
      {
        title: title || safe,
        prompt: text,
        kind: state.outKind,
        language: state.plang,
        exported_at: new Date().toISOString(),
      },
      null,
      2,
    );
    mime = "application/json;charset=utf-8";
  }
  saveFile(`${safe}.${ext}`, mime, body);
  toast(tr("toast.exported"));
}

/* In the Android app the WebView cannot download blobs, so a small native
   bridge writes the file into the phone's Downloads folder instead. */
function saveFile(name, mime, body) {
  const bridge = window.Android;
  if (bridge && typeof bridge.saveFile === "function") {
    try {
      bridge.saveFile(name, body);
      return;
    } catch (e) {
      /* fall through to the browser path */
    }
  }
  const blob = new Blob([body], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

/* ---------------- wiring ---------------- */

function bind() {
  $$(".nav-item, .tabbar button").forEach((b) => {
    b.onclick = () => go(b.dataset.view);
  });
  $$("[data-goto]").forEach((b) => {
    b.onclick = () => go(b.dataset.goto);
  });
  $("#menu-btn").onclick = () => $("#sidebar").classList.toggle("open");

  $$("#lang-seg button").forEach((b) => {
    b.onclick = () => {
      state.lang = b.dataset.lang;
      applyLang();
      renderTemplates();
      renderSaved();
    };
  });
  $("#theme-btn").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  };

  $$("#level-seg button").forEach((b) => {
    b.onclick = () => {
      state.level = b.dataset.level;
      $$("#level-seg button").forEach((x) =>
        x.classList.toggle("is-active", x === b),
      );
      saveSettings();
    };
  });
  $$("#prompt-lang-seg button").forEach((b) => {
    b.onclick = () => {
      state.plang = b.dataset.plang;
      $$("#prompt-lang-seg button").forEach((x) =>
        x.classList.toggle("is-active", x === b),
      );
      saveSettings();
    };
  });
  $("#tone").onchange = (e) => {
    state.tone = e.target.value;
    saveSettings();
  };

  $("#gen-btn").onclick = () => runGenerate(false);
  $("#gen-ai-btn").onclick = () => runGenerate(true);
  $("#dice-btn").onclick = () => {
    const items = (IDEA_EXAMPLES[lang()] || IDEA_EXAMPLES.ar)[state.kind] || [];
    $("#idea").value = items[Math.floor(Math.random() * items.length)] || "";
    $("#idea").focus();
  };
  $("#idea").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runGenerate(false);
    }
  });
  $("#gen-output").addEventListener("input", () => {
    state.out = $("#gen-output").value;
    updateOutputMeta();
  });

  // output card actions
  $$("#gen-output-card [data-act]").forEach((btn) => {
    btn.onclick = () => {
      const act = btn.dataset.act;
      if (act === "copy") copy($("#gen-output").value);
      else if (act === "fav")
        toggleFav($("#gen-output").value, state.outTitle, state.outKind);
      else if (act === "download")
        exportMenu(btn, $("#gen-output").value, state.outTitle);
      else if (act === "edit") {
        openEditor($("#gen-output").value, state.outTitle);
      } else if (act === "improve") {
        $("#imp-input").value = $("#gen-output").value;
        go("improve");
        runImprove();
      } else if (act === "close") {
        $("#gen-output-card").hidden = true;
      }
    };
  });

  // templates
  $("#tpl-search").oninput = (e) => {
    state.q = e.target.value;
    renderTemplates();
  };
  $("#tpl-search").addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.target.value = "";
      state.q = "";
      renderTemplates();
    }
  });

  // improve
  $("#imp-btn").onclick = runImprove;
  $("#imp-input").addEventListener("input", (e) => {
    const c = counts(e.target.value);
    $("#imp-len").textContent = `${c.words} ${tr("meta.words")}`;
  });
  $$("#imp-result-card [data-act]").forEach((btn) => {
    btn.onclick = () => {
      const val = $("#imp-output").value;
      if (btn.dataset.act === "copy") copy(val);
      if (btn.dataset.act === "fav")
        toggleFav(val, titleFrom(val, state.plang), "general");
      if (btn.dataset.act === "download")
        exportMenu(btn, val, titleFrom(val, state.plang));
    };
  });

  // editor
  $("#ed-text").addEventListener("input", () => {
    updateEditorMeta();
  });
  $("#ed-fill").onclick = () => {
    renderVarsInto($("#ed-vars"), $("#ed-text"), "ed");
    if ($("#ed-vars").hidden) toast(tr("toast.nothing"));
  };
  $("#ed-tpl").onclick = () => go("templates");
  $$("#view-editor [data-act]").forEach((btn) => {
    btn.onclick = () => {
      const act = btn.dataset.act;
      const val = $("#ed-text").value;
      const title = $("#ed-title").value.trim() || titleFrom(val, state.plang);
      if (act === "copy") copy(val);
      else if (act === "fav") toggleFav(val, title, "general");
      else if (act === "download") exportMenu(btn, val, title);
      else if (act === "improve") {
        $("#imp-input").value = val;
        go("improve");
        runImprove();
      } else if (act === "clear") {
        $("#ed-text").value = "";
        $("#ed-title").value = "";
        $("#ed-vars").hidden = true;
        updateEditorMeta();
      }
    };
  });

  // saved
  $$("#saved-seg button").forEach((b) => {
    b.onclick = () => {
      state.savedTab = b.dataset.tab;
      renderSaved();
    };
  });
  $("#saved-search").oninput = (e) => {
    state.savedQ = e.target.value;
    renderSaved();
  };
  $("#saved-clear").onclick = () => {
    if (state.savedTab === "fav") {
      state.fav = [];
      write(LS.fav, state.fav);
    } else {
      state.hist = [];
      write(LS.hist, state.hist);
    }
    renderSaved();
    toast(tr("toast.cleared"));
  };

  // modal
  $$("[data-close]").forEach((el) => {
    el.onclick = closeModal;
  });
  $("#modal-copy").onclick = () => {
    if (state.activeTpl) copy(state.activeTpl.prompt[lang()]);
  };
  $("#modal-fav").onclick = () => {
    if (state.activeTpl)
      toggleFav(
        state.activeTpl.prompt[lang()],
        state.activeTpl.title[lang()],
        state.activeTpl.cat,
      );
  };
  $("#modal-use").onclick = () => {
    if (!state.activeTpl) return;
    const tpl = state.activeTpl;
    closeModal();
    openEditor(tpl.prompt[lang()], tpl.title[lang()]);
  };

  // settings
  $("#set-save").onclick = () => {
    AI.save({
      base: $("#set-base").value.trim(),
      model: $("#set-model").value.trim(),
      key: $("#set-key").value.trim(),
    });
    renderAIStatus();
    toast(tr("toast.saved"));
  };
  $("#set-test").onclick = async () => {
    const out = $("#set-test-out");
    out.hidden = false;
    out.textContent = tr("toast.generating");
    AI.save({
      base: $("#set-base").value.trim(),
      model: $("#set-model").value.trim(),
      key: $("#set-key").value.trim(),
    });
    try {
      await AI.test();
      out.textContent = tr("toast.aiOk");
      out.style.color = "var(--ok)";
      renderAIStatus();
    } catch (err) {
      out.textContent = `${tr("toast.aiFail")} (${err.message})`;
      out.style.color = "var(--bad)";
    }
  };
  $("#set-clear").onclick = () => {
    AI.clear();
    renderAIStatus();
    $("#set-test-out").hidden = true;
    toast(tr("toast.cleared"));
  };
  $("#data-export").onclick = () => {
    const data = {
      favourites: state.fav,
      history: state.hist,
      exported_at: new Date().toISOString(),
      version: 1,
    };
    saveFile(
      `prompt-studio-backup-${new Date().toISOString().slice(0, 10)}.json`,
      "application/json;charset=utf-8",
      JSON.stringify(data, null, 2),
    );
    toast(tr("data.exported"));
  };
  $("#data-clear").onclick = () => {
    state.fav = [];
    state.hist = [];
    write(LS.fav, state.fav);
    write(LS.hist, state.hist);
    renderSaved();
    toast(tr("toast.cleared"));
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("#modal").hidden) closeModal();
      const m = $("#export-menu");
      if (m) m.remove();
    }
    if (
      e.key === "/" &&
      state.view === "templates" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      $("#tpl-search").focus();
    }
  });

  // restore segmented states
  $$("#level-seg button").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.level === state.level),
  );
  $$("#prompt-lang-seg button").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.plang === state.plang),
  );
  $("#tone").value = state.tone;
}

/* ---------------- init ---------------- */

function init() {
  loadAll();
  applyTheme();
  bind();
  applyLang();
  renderProviders();
  renderAIStatus();
  renderSaved();
  updateOutputMeta();
  go("generate");
}

init();
