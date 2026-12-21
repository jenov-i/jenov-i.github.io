/* =========================================================
   DANDOU Jenovi — Portfolio · interactions
   i18n FR/EN, catalogue des labs, projets + modale,
   navigation mobile, copie presse-papiers, révélations.
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const LAB_BASE = "https://github.com/jenov-i/sysadmin-lab/tree/main/";
  const EXT_ICON = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7"/></svg>';
  const ARROW_ICON = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg>';
  const EXT = 'target="_blank" rel="noopener"';

  const storage = {
    get(key, fallback) {
      try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
    }
  };

  const state = {
    lang: storage.get("jd-lang", "fr") === "en" ? "en" : "fr",
    labCat: "all",
    labQuery: "",
    projCat: "all",
    currentProj: null,
    lastFocus: null
  };

  const dom = {
    burger: $("#burger"),
    nav: $("#nav"),
    langBtn: $("#langBtn"),
    labChips: $("#labChips"),
    labList: $("#labList"),
    labSearch: $("#labSearch"),
    labCount: $("#labCount"),
    labEmpty: $("#labEmpty"),
    projFilters: $("#projFilters"),
    projGrid: $("#projGrid"),
    projDialog: $("#projDialog"),
    legalDialog: $("#legalDialog"),
    toast: $("#toast"),
    progress: $("#progressBar"),
    head: $(".site-head")
  };

  /* ---------------- i18n ---------------- */
  const t = (key) => {
    const dict = I18N[state.lang] || I18N.fr;
    return (key in dict) ? dict[key] : (I18N.fr[key] ?? key);
  };

  function applyLang(lang, persist = true) {
    state.lang = lang === "en" ? "en" : "fr";
    storage.set("jd-lang", state.lang);
    document.documentElement.lang = state.lang;
    document.title = t("meta.title");
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx < 0) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        el.setAttribute(attr, t(key));
      });
    });

    $$("#langBtn [data-lang]").forEach((span) => {
      span.classList.toggle("on", span.dataset.lang === state.lang);
    });

    // reset copy buttons labels
    $$(".copy").forEach((btn) => {
      if (btn.classList.contains("done")) btn.classList.remove("done");
      const label = btn.querySelector("[data-i18n]");
      if (label) label.textContent = t("contact.copy");
    });

    if (dom.burger) {
      dom.burger.setAttribute("aria-label", t(document.body.classList.contains("nav-open") ? "a11y.menu.close" : "a11y.menu.open"));
    }

    renderLabChips();
    renderLabs();
    renderProjects();
    if (state.currentProj && dom.projDialog && dom.projDialog.open) fillDialog(state.currentProj);
  }

  /* ---------------- Helpers ---------------- */
  const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const labCatLabel = (id) => {
    const c = LAB_CATS.find((x) => x.id === id);
    return c ? c[state.lang] : id;
  };

  function debounce(fn, wait = 90) {
    let id;
    return (...args) => {
      clearTimeout(id);
      id = setTimeout(() => fn(...args), wait);
    };
  }

  /* ---------------- Lab catalogue ---------------- */
  function renderLabChips() {
    if (!dom.labChips) return;
    dom.labChips.textContent = "";
    const add = (id, label, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.cat = id;
      btn.setAttribute("aria-pressed", String(state.labCat === id));
      const a = document.createElement("span");
      a.textContent = label;
      const b = document.createElement("span");
      b.className = "chip-n";
      b.textContent = String(count);
      btn.append(a, b);
      dom.labChips.append(btn);
    };
    add("all", t("lab.cat.all"), LABS.length);
    LAB_CATS.forEach((cat) => {
      const n = LABS.filter((lab) => lab.cat === cat.id).length;
      if (n) add(cat.id, cat[state.lang], n);
    });
  }

  function renderLabs() {
    if (!dom.labList) return;
    const q = normalize(state.labQuery.trim());
    const list = LABS.filter((lab) => {
      if (state.labCat !== "all" && lab.cat !== state.labCat) return false;
      if (!q) return true;
      const hay = normalize([
        lab.title.fr, lab.title.en, lab.slug, lab.cat, labCatLabel(lab.cat), lab.date
      ].join(" "));
      return q.split(/\s+/).every((word) => hay.includes(word));
    });

    const frag = document.createDocumentFragment();
    list.forEach((lab) => {
      const li = document.createElement("li");
      li.className = "lab-row";

      const meta = document.createElement("div");
      meta.className = "lab-meta";
      const cat = document.createElement("span");
      cat.className = "lab-cat";
      cat.textContent = labCatLabel(lab.cat);
      const time = document.createElement("time");
      time.className = "lab-date";
      time.dateTime = lab.date;
      time.textContent = lab.date;
      meta.append(cat, time);

      const link = document.createElement("a");
      link.className = "lab-link";
      link.href = LAB_BASE + lab.slug;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = lab.title[state.lang];

      const arrow = document.createElement("span");
      arrow.className = "lab-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.innerHTML = EXT_ICON;

      li.append(meta, link, arrow);
      frag.append(li);
    });

    dom.labList.textContent = "";
    dom.labList.append(frag);
    if (dom.labCount) {
      dom.labCount.textContent = t("lab.cat.count")
        .replace("{shown}", String(list.length))
        .replace("{total}", String(LABS.length));
    }
    if (dom.labEmpty) dom.labEmpty.hidden = list.length !== 0;
  }

  if (dom.labChips) {
    dom.labChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.labCat = btn.dataset.cat || "all";
      renderLabChips();
      renderLabs();
    });
  }
  if (dom.labSearch) {
    dom.labSearch.addEventListener("input", debounce(() => {
      state.labQuery = dom.labSearch.value || "";
      renderLabs();
    }, 80));
  }

  /* ---------------- Projects ---------------- */
  function renderProjects() {
    if (!dom.projGrid) return;
    const list = PROJECTS.filter((p) => state.projCat === "all" || p.cat === state.projCat);
    const frag = document.createDocumentFragment();

    list.forEach((p) => {
      const art = document.createElement("article");
      art.className = "proj";

      const top = document.createElement("p");
      top.className = "proj-top";
      const cat = document.createElement("span");
      cat.className = "proj-cat";
      cat.textContent = t("projects.filter." + p.cat);
      const year = document.createElement("span");
      year.className = "proj-year";
      year.textContent = p.year;
      top.append(cat, year);

      const h3 = document.createElement("h3");
      h3.textContent = p.title[state.lang];

      const tag = document.createElement("p");
      tag.className = "proj-tag";
      tag.textContent = p.tagline[state.lang];

      const stack = document.createElement("ul");
      stack.className = "stack";
      p.stack.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s;
        stack.append(li);
      });

      const foot = document.createElement("div");
      foot.className = "proj-foot";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "proj-btn";
      btn.dataset.id = p.id;
      btn.setAttribute("aria-haspopup", "dialog");
      btn.innerHTML = `<span></span>${ARROW_ICON}`;
      btn.querySelector("span").textContent = t("projects.open");
      foot.append(btn);

      if (p.demo) {
        const a = document.createElement("a");
        a.className = "proj-demo";
        a.href = p.demo;
        a.target = "_blank";
        a.rel = "noopener";
        a.innerHTML = `<span></span>${EXT_ICON}`;
        a.querySelector("span").textContent = t("projects.demo");
        foot.append(a);
      }

      art.append(top, h3, tag, stack, foot);
      frag.append(art);
    });

    dom.projGrid.textContent = "";
    dom.projGrid.append(frag);
  }

  if (dom.projFilters) {
    dom.projFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.projCat = btn.dataset.filter || "all";
      $$(".chip", dom.projFilters).forEach((c) => {
        c.setAttribute("aria-pressed", String(c === btn));
      });
      renderProjects();
    });
  }

  function fillDialog(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || !dom.projDialog) return;
    const l = state.lang;
    $("#dlgMeta").textContent = t("projects.filter." + p.cat) + " / " + p.year;
    $("#dlgTitle").textContent = p.title[l];
    $("#dlgTag").textContent = p.tagline[l];
    $("#dlgContext").textContent = p.context[l];
    $("#dlgResult").textContent = p.result[l];

    const bullets = $("#dlgBullets");
    bullets.textContent = "";
    (p.bullets[l] || []).forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      bullets.append(li);
    });

    const stack = $("#dlgStack");
    stack.textContent = "";
    p.stack.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      stack.append(li);
    });

    const links = $("#dlgLinks");
    links.textContent = "";
    const addLink = (href, label, primary) => {
      const a = document.createElement("a");
      a.className = "btn" + (primary ? " btn-ink" : "");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML = `<span></span>${EXT_ICON}`;
      a.querySelector("span").textContent = label;
      links.append(a);
    };
    if (p.demo) addLink(p.demo, t("projects.demo"), true);
    if (p.repo) addLink(p.repo, t("projects.repo"), !p.demo);
  }

  function openProject(id) {
    if (!dom.projDialog) return;
    state.currentProj = id;
    state.lastFocus = document.activeElement;
    fillDialog(id);
    if (typeof dom.projDialog.showModal === "function") {
      dom.projDialog.showModal();
    } else {
      dom.projDialog.setAttribute("open", "");
    }
    const closeBtn = $("#dlgClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  if (dom.projGrid) {
    dom.projGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".proj-btn");
      if (btn) openProject(btn.dataset.id);
    });
  }
  if (dom.projDialog) {
    $("#dlgClose").addEventListener("click", () => closeDialog(dom.projDialog));
    dom.projDialog.addEventListener("click", (e) => {
      if (e.target === dom.projDialog) closeDialog(dom.projDialog);
    });
    dom.projDialog.addEventListener("close", () => {
      state.currentProj = null;
      if (state.lastFocus && typeof state.lastFocus.focus === "function") state.lastFocus.focus();
    });
  }

  /* ---------------- Legal dialog ---------------- */
  const legalBtn = $("#legalBtn");
  if (legalBtn && dom.legalDialog) {
    legalBtn.addEventListener("click", () => {
      if (typeof dom.legalDialog.showModal === "function") dom.legalDialog.showModal();
      else dom.legalDialog.setAttribute("open", "");
    });
    $("#legalClose").addEventListener("click", () => closeDialog(dom.legalDialog));
    dom.legalDialog.addEventListener("click", (e) => {
      if (e.target === dom.legalDialog) closeDialog(dom.legalDialog);
    });
  }

  /* ---------------- Copy to clipboard ---------------- */
  let toastTimer, toastHide;
  function showToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = msg;
    dom.toast.classList.add("show");
    clearTimeout(toastTimer);
    clearTimeout(toastHide);
    toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 1900);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fall through */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy");
    if (!btn) return;
    const ok = await copyText(btn.dataset.copy || "");
    if (!ok) return;
    const label = btn.querySelector("[data-i18n]");
    btn.classList.add("done");
    if (label) label.textContent = t("contact.copied");
    showToast(t("contact.copiedToast"));
    clearTimeout(btn._timer);
    btn._timer = setTimeout(() => {
      btn.classList.remove("done");
      if (label) label.textContent = t("contact.copy");
    }, 1900);
  });

  /* ---------------- Language toggle ---------------- */
  if (dom.langBtn) {
    dom.langBtn.addEventListener("click", () => {
      applyLang(state.lang === "fr" ? "en" : "fr");
    });
  }

  /* ---------------- Mobile menu ---------------- */
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (dom.burger) {
      dom.burger.setAttribute("aria-expanded", String(open));
      dom.burger.setAttribute("aria-label", t(open ? "a11y.menu.close" : "a11y.menu.open"));
    }
  }
  if (dom.burger && dom.nav) {
    dom.burger.addEventListener("click", () => {
      setNav(!document.body.classList.contains("nav-open"));
    });
    dom.nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        setNav(false);
        dom.burger.focus();
      }
    });
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = (ev) => { if (ev.matches) setNav(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  /* ---------------- Header, progress, scrollspy ---------------- */
  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (dom.head) dom.head.classList.toggle("stuck", y > 6);
    if (dom.progress) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      dom.progress.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
  };
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  const navLinks = $$(".nav a[href^='#']");
  const spySections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && spySections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    spySections.forEach((s) => spy.observe(s));
  }

  /* ---------------- Reveal on scroll ---------------- */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal"))
          : [el];
        const i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i, 5) * 70 + "ms";
        el.classList.add("in");
        obs.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------------- Init ---------------- */
  applyLang(state.lang, false);
})();
