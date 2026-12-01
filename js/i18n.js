// i18n.js — translation loading and language switching (vanilla JS, no deps)
(function () {
  "use strict";

  const SUPPORTED = ["en", "ru", "kk"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "portfolio-lang";

  const LANG_LABELS = {
    en: "English",
    ru: "Русский",
    kk: "Қазақша",
  };

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(nav)) return nav;
    return DEFAULT_LANG;
  }

  function persistLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage may be unavailable; ignore */
    }
  }

  async function loadDict(lang) {
    const prefix = window.location.pathname.includes("/pages/") ? "../" : "";
    const res = await fetch(`${prefix}i18n/${lang}.json`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Failed to load i18n/${lang}.json`);
    return res.json();
  }

  function deepGet(obj, path) {
    return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
  }

  // page key derived from <body data-page>
  function pageKey() {
    return document.body.getAttribute("data-page") || "home";
  }

  function setText(key, value) {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => {
      el.textContent = value;
    });
  }

  function setAttr(key, attr, value) {
    document.querySelectorAll(`[data-i18n-attr="${key}|${attr}"]`).forEach(
      (el) => {
        el.setAttribute(attr, value);
      }
    );
  }

  function setHTML(key, value) {
    document.querySelectorAll(`[data-i18n-html="${key}"]`).forEach((el) => {
      el.innerHTML = value;
    });
  }

  function applyTranslations(dict) {
    // generic: iterate all [data-i18n] elements and resolve dotted path
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = deepGet(dict, key);
      if (typeof val === "string") el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = deepGet(dict, key);
      if (typeof val === "string") el.innerHTML = val;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      const [key, attr] = spec.split("|");
      const val = deepGet(dict, key);
      if (typeof val === "string") el.setAttribute(attr, val);
    });

    // document metadata
    const pk = pageKey();
    const meta = dict.meta && dict.meta[pk];
    if (meta) {
      if (meta.title) document.title = meta.title;
      const desc = document.querySelector('meta[name="description"]');
      if (desc && meta.description) desc.setAttribute("content", meta.description);
    }
    document.documentElement.setAttribute("lang", window.__lang);

    // language selector options
    document.querySelectorAll(".lang-select option").forEach((opt) => {
      opt.textContent = LANG_LABELS[opt.value] || opt.value;
    });
    const sel = document.querySelector(".lang-select");
    if (sel) sel.value = window.__lang;
    const menuToggle = document.querySelector(".menu-toggle");
    if (menuToggle) {
      menuToggle.dataset.openLabel = dict.menuToggle;
      menuToggle.dataset.closeLabel = dict.menuClose;
      if (menuToggle.getAttribute("aria-expanded") !== "true") {
        menuToggle.setAttribute("aria-label", dict.menuToggle);
      }
    }

    // home language chips
    document.querySelectorAll(".lang-chip").forEach((chip) => {
      const code = chip.getAttribute("data-lang-code");
      chip.setAttribute("aria-pressed", String(code === window.__lang));
      const label = dict.lang && dict.lang[code] ? dict.lang[code] : code;
      chip.textContent = label;
    });
  }

  // exposed API
  window.I18N = {
    SUPPORTED,
    DEFAULT_LANG,
    LANG_LABELS,
    detectLang,
    persistLang,
    loadDict,
    applyTranslations,
    pageKey,
    get current() {
      return window.__lang || DEFAULT_LANG;
    },
  };
})();
