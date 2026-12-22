/* =========================================================
   DANDOU Jenovi — Portfolio · main script
   Vanilla JS · no dependencies
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const LAB_BASE = "https://github.com/jenov-i/sysadmin-lab/tree/main/";

  const PAGES = ["home", "about", "lab", "projects", "experience", "contact"];
  const ALIASES = { top: "home", skills: "about", journey: "experience" };

  const state = {
    lang: "fr",
    theme: "dark",
    page: "home",
    filter: "all",
    labCat: "all",
    labQuery: "",
    projectId: null,
    labSlug: null,
    lastFocus: null,
    countersDone: false,
    toastTimer: null
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */

  function t(key) {
    const dict = I18N[state.lang] || I18N.fr;
    const value = dict[key] !== undefined ? dict[key] : I18N.fr[key];
    return value !== undefined ? value : key;
  }

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  /* ---------- language ---------- */

  function storedLang() {
    try {
      const saved = localStorage.getItem("jd-lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (err) { /* storage unavailable */ }
    return "fr";
  }

  function renderAboutTags() {
    const list = $("#about-tags");
    if (!list) return;
    const tags = t("about.tags");
    const arr = Array.isArray(tags) ? tags : [];
    list.textContent = "";
    arr.forEach((tag) => {
      const li = document.createElement("li");
      li.className = "tag mono";
      li.textContent = tag;
      list.appendChild(li);
    });
  }

  function applyI18n(lang) {
    state.lang = lang === "en" ? "en" : "fr";
    try { localStorage.setItem("jd-lang", state.lang); } catch (err) { /* ignore */ }

    document.documentElement.lang = state.lang;
    document.title = t("meta.title");

    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", t("meta.title"));
    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.fr && I18N.fr[key]);
      if (typeof value === "string") el.textContent = value;
    });

    $$("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const value = (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.fr && I18N.fr[key]);
      if (typeof value === "string") el.innerHTML = value;
    });

    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.fr && I18N.fr[key]);
      if (typeof value === "string") el.setAttribute("placeholder", value);
    });

    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const value = (I18N[state.lang] && I18N[state.lang][key]) ?? (I18N.fr && I18N.fr[key]);
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    const langBtn = $("#lang-toggle");
    if (langBtn) {
      const label = state.lang === "fr" ? "FR / EN — Switch to English" : "FR / EN — Passer en français";
      langBtn.setAttribute("aria-label", label);
      langBtn.setAttribute("title", label);
      $(".lang-fr", langBtn).classList.toggle("is-active", state.lang === "fr");
      $(".lang-en", langBtn).classList.toggle("is-active", state.lang === "en");
    }

    const menuBtn = $("#menu-toggle");
    if (menuBtn && !menuBtn.classList.contains("is-open")) {
      menuBtn.setAttribute("aria-label", t("a11y.menu"));
    }

    $$(".modal-close").forEach((btn) => btn.setAttribute("aria-label", t("a11y.close")));
    $$("[data-copy]").forEach((btn) => { btn.textContent = t("contact.copy"); });

    renderAboutTags();
    renderLabChips();
    renderLabs();
    renderProjects(state.filter);
    if (state.projectId) renderModal(state.projectId, false);
    if (state.labSlug) renderLabModal(state.labSlug, false);
    syncThemeButton();
    refreshGlitch();
  }

  /* ---------- theme ---------- */

  function preferredTheme() {
    try {
      const saved = localStorage.getItem("jd-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (err) { /* storage unavailable */ }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function syncThemeButton() {
    const btn = $("#theme-toggle");
    if (!btn) return;
    const label = state.theme === "light" ? t("a11y.theme.toDark") : t("a11y.theme.toLight");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function applyTheme(theme, persist = true) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    if (persist) {
      try { localStorage.setItem("jd-theme", state.theme); } catch (err) { /* ignore */ }
    }
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#faf4ee" : "#0a0705");
    syncThemeButton();
  }

  function initTheme() {
    const btn = $("#theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = state.theme === "light" ? "dark" : "light";
        applyTheme(next, true);
        toast(t(next === "light" ? "toast.theme.light" : "toast.theme.dark"));
      });
    }
    try {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      const onChange = (event) => {
        let saved = null;
        try { saved = localStorage.getItem("jd-theme"); } catch (err) { /* ignore */ }
        if (!saved) applyTheme(event.matches ? "light" : "dark", false);
      };
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", onChange);
      else if (typeof mq.addListener === "function") mq.addListener(onChange);
    } catch (err) { /* ignore */ }
  }

  /* ---------- glitch on big orange titles ---------- */

  const GLITCH_SELECTOR = ".hero-title .grad, .page-title .grad, .section-title .grad";

  function refreshGlitch() {
    $$(GLITCH_SELECTOR).forEach((title) => {
      title.classList.add("glitch-title");
      title.setAttribute("data-text", title.textContent);

      if (!title.querySelector(":scope > .glitch-scan")) {
        const scan = document.createElement("span");
        scan.className = "glitch-scan";
        scan.setAttribute("aria-hidden", "true");
        title.appendChild(scan);
      }
    });
  }

  /* ---------- custom cursor ---------- */

  function initCursor() {
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (coarse || reduceMotion || !document.body) return;

    const root = document.documentElement;
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    dot.setAttribute("aria-hidden", "true");
    ring.setAttribute("aria-hidden", "true");
    document.body.append(ring, dot);

    const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary, .project-card, .lab-row, .contact-card";
    const TEXT = "input, textarea, [contenteditable='true']";
    let x = -100, y = -100, rx = -100, ry = -100, shown = false;

    const show = () => {
      if (shown) return;
      shown = true;
      root.classList.add("has-cursor");
      document.body.classList.add("cursor-visible");
    };
    const hide = () => {
      shown = false;
      root.classList.remove("has-cursor");
      document.body.classList.remove("cursor-visible");
    };

    document.addEventListener("pointermove", (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      dot.style.translate = `${x}px ${y}px`;
      if (!shown) {
        rx = x;
        ry = y;
        ring.style.translate = `${rx}px ${ry}px`;
      }
      show();
    }, { passive: true });

    document.addEventListener("pointerover", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const text = !!target.closest(TEXT);
      root.classList.toggle("cursor-text", text);
      root.classList.toggle("cursor-active", !text && !!target.closest(INTERACTIVE));
    }, { passive: true });

    document.addEventListener("pointerdown", () => root.classList.add("cursor-down"), { passive: true });
    document.addEventListener("pointerup", () => root.classList.remove("cursor-down"), { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    document.documentElement.addEventListener("mouseenter", show);
    window.addEventListener("blur", () => {
      hide();
      root.classList.remove("cursor-down");
    });

    (function loop() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.translate = `${rx}px ${ry}px`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- lab catalogue ---------- */

  const normalize = (value) => String(value)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  function labCatLabel(id) {
    const cat = LAB_CATS.find((item) => item.id === id);
    return cat ? cat[state.lang] || cat.fr : id;
  }

  function renderLabChips() {
    const wrap = $("#lab-filters");
    if (!wrap) return;
    wrap.textContent = "";

    const add = (id, label, count) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter mono" + (state.labCat === id ? " is-active" : "");
      btn.setAttribute("data-cat", id);
      btn.setAttribute("aria-pressed", String(state.labCat === id));
      btn.textContent = label;
      const num = document.createElement("span");
      num.className = "filter-n";
      num.textContent = String(count);
      btn.appendChild(num);
      wrap.appendChild(btn);
    };

    add("all", t("lab.cat.all"), LABS.length);
    LAB_CATS.forEach((cat) => {
      const count = LABS.filter((lab) => lab.cat === cat.id).length;
      if (count) add(cat.id, cat[state.lang] || cat.fr, count);
    });
  }

  function renderLabs() {
    const list = $("#lab-list");
    if (!list) return;

    const query = normalize(state.labQuery.trim());
    const labs = LABS.filter((lab) => {
      if (state.labCat !== "all" && lab.cat !== state.labCat) return false;
      if (!query) return true;
      const hay = normalize([
        lab.title.fr, lab.title.en, lab.slug, lab.cat, labCatLabel(lab.cat), lab.date
      ].join(" "));
      return query.split(/\s+/).every((word) => hay.includes(word));
    });

    const frag = document.createDocumentFragment();
    labs.forEach((lab) => {
      const li = document.createElement("li");
      li.className = "lab-row";

      const title = lab.title[state.lang] || lab.title.fr;
      const link = document.createElement("button");
      link.type = "button";
      link.className = "lab-link";
      link.setAttribute("data-lab", lab.slug);
      link.setAttribute("aria-label", title + " — " + t("lab.open"));
      link.textContent = title;

      const meta = document.createElement("span");
      meta.className = "lab-meta mono";
      const cat = document.createElement("span");
      cat.className = "lab-cat";
      cat.textContent = labCatLabel(lab.cat);
      meta.appendChild(cat);

      const arrow = document.createElement("span");
      arrow.className = "lab-arrow mono";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      li.append(link, meta, arrow);
      frag.appendChild(li);
    });

    list.textContent = "";
    list.appendChild(frag);

    const count = $("#lab-count");
    if (count) {
      count.textContent = t("lab.cat.count")
        .replace("{shown}", String(labs.length))
        .replace("{total}", String(LABS.length));
    }
    const empty = $("#lab-empty");
    if (empty) empty.hidden = labs.length !== 0;
  }

  function initLab() {
    const filters = $("#lab-filters");
    if (filters) {
      filters.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-cat]");
        if (!btn) return;
        state.labCat = btn.getAttribute("data-cat") || "all";
        renderLabChips();
        renderLabs();
      });
    }

    const search = $("#lab-search");
    if (search) {
      let timer = null;
      search.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          state.labQuery = search.value || "";
          renderLabs();
        }, 80);
      });
    }

    const list = $("#lab-list");
    if (list) {
      list.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-lab]");
        if (!btn) return;
        openLab(btn.getAttribute("data-lab"));
      });
    }
  }

  /* ---------- projects ---------- */

  function cardMarkup(project, index) {
    const title = esc(project.title[state.lang] || project.title.fr);
    const tagline = esc(project.tagline[state.lang] || project.tagline.fr);
    const tags = project.stack.slice(0, 4)
      .map((tag) => `<li>${esc(tag)}</li>`).join("");

    const demo = project.demo
      ? `<a class="project-demo mono" href="${esc(project.demo)}" aria-label="${esc(t("projects.demo"))} — ${title}">
           <span>${esc(t("projects.demo"))}</span>
           <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7m0 0H9m8 0v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
         </a>`
      : "";

    const num = String(index + 1).padStart(3, "0");

    return `
      <article class="project-card${project.featured ? " is-featured" : ""}" style="--d:${(index % 6) * 45}ms">
        <div class="project-top">
          <span class="project-cat mono">${esc(t("cat." + project.cat))}</span>
          <span class="project-index mono">${num}</span>
        </div>
        <h3>${title}</h3>
        <p class="project-tagline">${tagline}</p>
        <ul class="project-tags mono">${tags}</ul>
        <div class="project-actions">
          <button class="project-open mono" type="button" data-project="${esc(project.id)}"
                  aria-label="${esc(t("projects.open"))} — ${title}">
            <span>${esc(t("projects.open"))}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          ${demo}
        </div>
      </article>`;
  }

  function renderProjects(filter = "all") {
    const grid = $("#projects-grid");
    if (!grid) return;

    state.filter = filter;
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

    $$("#filters .filter").forEach((btn) => {
      const active = btn.getAttribute("data-filter") === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (!list.length) {
      grid.innerHTML = `<p class="projects-empty grid-empty mono">${esc(t("projects.empty"))}</p>`;
      return;
    }

    grid.innerHTML = list.map((project) => cardMarkup(project, PROJECTS.indexOf(project))).join("");
    $$("[data-project]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openProject(btn.getAttribute("data-project")));
    });
  }

  function renderModal(id, animate = true) {
    const project = PROJECTS.find((p) => p.id === id);
    const content = $("#modal-content");
    if (!project || !content) return;

    const lang = state.lang;
    const title = esc(project.title[lang] || project.title.fr);
    const tagline = esc(project.tagline[lang] || project.tagline.fr);
    const context = esc(project.context[lang] || project.context.fr);
    const result = esc(project.result[lang] || project.result.fr);

    content.innerHTML = `
      <div class="modal-head">
        <p class="modal-kicker mono">~/projects/${esc(project.id)} <span class="dim">·</span> ${esc(project.year)}</p>
        <h2 id="modal-title">${title}</h2>
        <p class="modal-tagline">${tagline}</p>
        <div class="modal-meta mono">
          <span class="pill">${esc(t("cat." + project.cat))}</span>
          <span class="pill">${esc(project.year)}</span>
          ${project.demo ? `<a class="pill pill-link" href="${esc(project.demo)}">↗ ${esc(t("projects.demo"))}</a>` : ""}
          ${project.repo ? `<a class="pill pill-link" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">↗ ${esc(t("projects.repo"))}</a>` : ""}
        </div>
      </div>
      <div class="modal-body">
        <section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.context"))} <span class="bracket">]</span></h3>
          <p>${context}</p>
        </section>
        <section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.missions"))} <span class="bracket">]</span></h3>
          <ul class="bullets">
            ${(project.bullets[lang] || project.bullets.fr).map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </section>
        <section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.result"))} <span class="bracket">]</span></h3>
          <p class="modal-result">${result}</p>
        </section>
        <section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.stack"))} <span class="bracket">]</span></h3>
          <ul class="chips">
            ${project.stack.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </section>
        ${project.fiche ? `<div class="modal-actions">
          <a class="btn btn-primary btn-sm" href="${esc(project.fiche)}" target="_blank" rel="noopener noreferrer">
            <span>${esc(t("projects.github"))}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>` : ""}
      </div>`;

    if (animate) {
      const panel = $("#project-modal .modal-panel");
      if (panel) panel.scrollTop = 0;
    }
  }

  function renderLabModal(slug, animate = true) {
    const lab = LABS.find((item) => item.slug === slug);
    const content = $("#modal-content");
    if (!lab || !content) return;

    const lang = state.lang;
    const title = esc(lab.title[lang] || lab.title.fr);
    const tagline = esc((lab.tagline && (lab.tagline[lang] || lab.tagline.fr)) || "");
    const context = esc((lab.context && (lab.context[lang] || lab.context.fr)) || "");
    const result = esc((lab.result && (lab.result[lang] || lab.result.fr)) || "");
    const bullets = (lab.bullets && (lab.bullets[lang] || lab.bullets.fr)) || [];
    const stack = lab.stack || [];

    content.innerHTML = `
      <div class="modal-head">
        <p class="modal-kicker mono">~/sysadmin-lab/${esc(lab.slug)} <span class="dim">·</span> ${esc(lab.date)}</p>
        <h2 id="modal-title">${title}</h2>
        ${tagline ? `<p class="modal-tagline">${tagline}</p>` : ""}
        <div class="modal-meta mono">
          <span class="pill">${esc(labCatLabel(lab.cat))}</span>
          ${lab.level ? `<span class="pill">${esc(t("level." + lab.level))}</span>` : ""}
          <span class="pill">${esc(lab.date)}</span>
        </div>
      </div>
      <div class="modal-body">
        ${context ? `<section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.context"))} <span class="bracket">]</span></h3>
          <p>${context}</p>
        </section>` : ""}
        ${bullets.length ? `<section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.missions"))} <span class="bracket">]</span></h3>
          <ul class="bullets">
            ${bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </section>` : ""}
        ${result ? `<section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.result"))} <span class="bracket">]</span></h3>
          <p class="modal-result">${result}</p>
        </section>` : ""}
        ${stack.length ? `<section>
          <h3 class="mono"><span class="bracket">[</span> ${esc(t("modal.stack"))} <span class="bracket">]</span></h3>
          <ul class="chips">
            ${stack.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </section>` : ""}
        <div class="modal-actions">
          <a class="btn btn-primary btn-sm" href="${esc(LAB_BASE + lab.slug)}" target="_blank" rel="noopener noreferrer">
            <span>${esc(t("modal.github"))}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>`;

    if (animate) {
      const panel = $("#project-modal .modal-panel");
      if (panel) panel.scrollTop = 0;
    }
  }

  function openProject(id) {
    const modal = $("#project-modal");
    if (!modal) return;

    state.labSlug = null;
    state.projectId = id;
    state.lastFocus = document.activeElement;
    renderModal(id);

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));

    const closeBtn = $(".modal-close", modal);
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }

  function openLab(slug) {
    const modal = $("#project-modal");
    if (!modal) return;

    state.projectId = null;
    state.labSlug = slug;
    state.lastFocus = document.activeElement;
    renderLabModal(slug);

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));

    const closeBtn = $(".modal-close", modal);
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }

  function closeModal() {
    const modal = $("#project-modal");
    if (!modal || modal.hidden) return;

    modal.classList.remove("is-open");
    state.projectId = null;
    state.labSlug = null;

    const finish = () => {
      modal.hidden = true;
      if (state.lastFocus && typeof state.lastFocus.focus === "function") {
        state.lastFocus.focus();
      }
      state.lastFocus = null;
    };

    if (reduceMotion) finish();
    else setTimeout(finish, 220);
  }

  /* ---------- counters ---------- */

  function runCounters() {
    if (state.countersDone) return;
    const stats = $("#stats");
    if (!stats) return;
    state.countersDone = true;

    $$("[data-count]", stats).forEach((el) => {
      const target = Number(el.getAttribute("data-count")) || 0;
      if (reduceMotion) {
        el.textContent = String(target);
        return;
      }
      const duration = 1200;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(frame);
        else el.textContent = String(target);
      }

      requestAnimationFrame(frame);
    });
  }

  /* ---------- navigation & router ---------- */

  function closeMenu() {
    const nav = $("#nav");
    const toggle = $("#menu-toggle");
    if (!nav || !toggle || !nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", t("a11y.menu"));
  }

  function initMenu() {
    const nav = $("#nav");
    const toggle = $("#menu-toggle");
    if (!nav || !toggle) return;

    toggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t("a11y.menu.close") : t("a11y.menu"));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (event.target.closest("#nav") || event.target.closest("#menu-toggle")) return;
      closeMenu();
    });
  }

  function currentRoute() {
    const raw = (location.hash || "").replace(/^#/, "");
    const id = ALIASES[raw] || raw;
    return PAGES.includes(id) ? id : null;
  }

  function showPage(id) {
    if (!PAGES.includes(id)) id = "home";
    state.page = id;

    $$(".page").forEach((page) => {
      const active = page.id === id;
      page.classList.toggle("is-active", active);
      page.setAttribute("aria-hidden", String(!active));
      if ("inert" in page) page.inert = !active;
    });

    $$(".nav-link").forEach((link) => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const page = document.getElementById(id);
    if (page) {
      page.scrollTop = 0;
      $$(".reveal", page).forEach((el, index) => {
        if (!el.classList.contains("is-visible")) {
          el.style.transitionDelay = `${Math.min(index * 45, 300)}ms`;
          el.classList.add("is-visible");
        }
      });
    }

    if (id === "home") runCounters();
    closeMenu();
  }

  function initRouter() {
    const initial = currentRoute();
    if (!initial) history.replaceState(null, "", "#home");
    showPage(initial || "home");

    window.addEventListener("hashchange", () => {
      const id = currentRoute();
      showPage(id || "home");
    });

    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.classList.contains("skip-link")) return;

      const raw = link.getAttribute("href").slice(1);
      const id = ALIASES[raw] || raw;
      if (!PAGES.includes(id)) return;

      event.preventDefault();
      closeMenu();

      if (state.page === id) {
        const page = document.getElementById(id);
        if (page) page.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
      } else {
        location.hash = "#" + id;
      }
    });

    $$(".skip-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const page = $(".page.is-active");
        if (!page) return;
        const target = page.querySelector("h1") || page;
        if (target !== page) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- terminal tabs ---------- */

  function initTerminal() {
    const tabs = $$(".term-tab");
    if (!tabs.length) return;

    const select = (name, focus = false) => {
      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-term-tab") === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focus) tab.focus();
      });
      $$(".term-panel").forEach((panel) => {
        const active = panel.getAttribute("data-term-panel") === name;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => select(tab.getAttribute("data-term-tab")));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const i = tabs.indexOf(tab);
        const next = tabs[(i + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        select(next.getAttribute("data-term-tab"), true);
      });
    });
  }

  /* ---------- contact / copy / toast ---------- */

  function initContact() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(value);
          toast(t("toast.copied"));
          btn.textContent = state.lang === "fr" ? "copié ✓" : "copied ✓";
        } catch (err) {
          const area = document.createElement("textarea");
          area.value = value;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          let ok = false;
          try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
          document.body.removeChild(area);
          toast(ok ? t("toast.copied") : t("toast.copyfail"));
          if (ok) btn.textContent = state.lang === "fr" ? "copié ✓" : "copied ✓";
        }
        setTimeout(() => { btn.textContent = t("contact.copy"); }, 2400);
      });
    });

    const form = $("#contact-form");
    if (!form) return;

    const error = $("#form-error");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = $("#f-name").value.trim();
      const email = $("#f-email").value.trim();
      const subjectField = $("#f-subject");
      const subject = subjectField.selectedOptions[0]
        ? subjectField.selectedOptions[0].textContent.trim()
        : subjectField.value;
      const message = $("#f-message").value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!name || !emailOk || !message) {
        if (error) error.hidden = false;
        (name ? (emailOk ? $("#f-message") : $("#f-email")) : $("#f-name")).focus();
        return;
      }

      if (error) error.hidden = true;

      const mailSubject = `[Portfolio] ${subject} — ${name}`;
      const body = [
        `Nom : ${name}`,
        `E-mail : ${email}`,
        "",
        message,
        "",
        "— Message envoyé depuis le portfolio de DANDOU Jenovi"
      ].join("\n");

      window.location.href = "mailto:dandoujenovi@gmail.com"
        + "?subject=" + encodeURIComponent(mailSubject)
        + "&body=" + encodeURIComponent(body);

      toast(t("toast.mail"));
    });

    ["#f-name", "#f-email", "#f-message"].forEach((sel) => {
      const field = $(sel);
      if (field) field.addEventListener("input", () => { if (error) error.hidden = true; });
    });
  }

  /* ---------- modals ---------- */

  function initModal() {
    const modal = $("#project-modal");
    if (!modal) return;

    $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));

    document.addEventListener("keydown", (event) => {
      const legal = $("#legal-modal");
      const open = !modal.hidden ? modal : (legal && !legal.hidden ? legal : null);
      if (!open) return;

      if (event.key === "Escape") {
        if (open === modal) closeModal();
        else closeLegal();
        return;
      }

      if (event.key === "Tab") {
        const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', open)
          .filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function openLegal() {
    const modal = $("#legal-modal");
    if (!modal) return;
    state.lastFocus = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    const closeBtn = $(".modal-close", modal);
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }

  function closeLegal() {
    const modal = $("#legal-modal");
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    const finish = () => {
      modal.hidden = true;
      if (state.lastFocus && typeof state.lastFocus.focus === "function") {
        state.lastFocus.focus();
      }
      state.lastFocus = null;
    };
    if (reduceMotion) finish();
    else setTimeout(finish, 220);
  }

  function initLegal() {
    const modal = $("#legal-modal");
    if (!modal) return;
    $$(".legal-open").forEach((btn) => btn.addEventListener("click", openLegal));
    $$("[data-legal-close]", modal).forEach((el) => el.addEventListener("click", closeLegal));
  }

  function boot() {
    state.lang = storedLang();
    state.theme = preferredTheme();
    applyTheme(state.theme, false);
    initTheme();

    const langBtn = $("#lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyI18n(state.lang === "fr" ? "en" : "fr");
        toast(t("toast.lang"));
      });
    }

    const filters = $("#filters");
    if (filters) {
      filters.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-filter]");
        if (btn) renderProjects(btn.getAttribute("data-filter"));
      });
    }

    $$("[data-filter-n]").forEach((el) => {
      const key = el.getAttribute("data-filter-n");
      const count = key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === key).length;
      el.textContent = String(count);
    });

    applyI18n(state.lang);
    initCursor();
    initTerminal();
    initMenu();
    initRouter();
    initLab();
    initContact();
    initModal();
    initLegal();

    const year = String(new Date().getFullYear());
    $$(".year").forEach((el) => { el.textContent = year; });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
