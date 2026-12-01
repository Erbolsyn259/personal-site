// main.js — shared header/footer, navigation, mobile menu, animations
(function () {
  "use strict";

  const PAGES = [
    { key: "home", href: "index.html", icon: "»" },
    { key: "education", href: "pages/education.html", icon: "01" },
    { key: "subjects", href: "pages/subjects.html", icon: "02" },
    { key: "interests", href: "pages/interests.html", icon: "03" },
    { key: "projects", href: "pages/projects.html", icon: "04" },
    { key: "plans", href: "pages/plans.html", icon: "05" },
    { key: "contact", href: "pages/contact.html", icon: "06" },
  ];

  function relPrefix() {
    // are we inside /pages?
    return window.location.pathname.includes("/pages/") ? "../" : "";
  }

  function pageKey() {
    return document.body.getAttribute("data-page") || "home";
  }

  function buildHeader() {
    const prefix = relPrefix();
    const current = pageKey();

    const navLinks = PAGES.map((p) => {
      const isCurrent = p.key === current;
      return `<a class="nav-link" href="${prefix}${p.href}" data-i18n="nav.${p.key}"${
        isCurrent ? ' aria-current="page"' : ""
      }>${p.key}</a>`;
    }).join("");

    const langOptions = window.I18N.SUPPORTED.map(
      (l) => `<option value="${l}">${window.I18N.LANG_LABELS[l]}</option>`
    ).join("");

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="container header-inner">
        <a class="brand" href="${prefix}index.html" aria-label="Yerbolsyn Omirzak — home">
          <span class="brand-mark" aria-hidden="true"></span>
          <span class="brand-name">
            <span class="brand-full"><span data-i18n="brand">Yerbolsyn Omirzak</span> <span class="muted" data-i18n="tagline">IS Student · Information Security</span></span>
            <span class="brand-short" data-i18n="brandShort">Y. Omirzak</span>
          </span>
        </a>
        <nav class="primary-nav" id="primary-nav" aria-label="Primary">
          ${navLinks}
        </nav>
        <div class="header-actions">
          <div class="lang-selector">
            <label for="lang-select" class="visually-hidden" data-i18n="langLabel">Language</label>
            <select id="lang-select" class="lang-select" aria-describedby="lang-label">
              ${langOptions}
            </select>
          </div>
          <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">
            <span class="bars" aria-hidden="true"><span></span><span></span><span></span></span>
            <span class="menu-label visually-hidden" data-i18n="menuToggle">Open menu</span>
          </button>
        </div>
      </div>
    `;
    document.body.insertBefore(header, document.body.firstChild);

    // brand name translation handled via data-i18n on elements below if needed
    // (brand stays as a proper name; tagline not translated to keep identity)
  }

  function buildFooter() {
    const prefix = relPrefix();
    const year = new Date().getFullYear();
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-inner">
        <span>© ${year} <span data-i18n="footer.name">Yerbolsyn Omirzak</span>. <span data-i18n="footer.rights">All rights reserved.</span></span>
        <span data-i18n="footer.builtWith">Static site · HTML · CSS · JavaScript</span>
      </div>
    `;
    document.body.appendChild(footer);
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", toggle.dataset.openLabel || openLabel);
    }
    function open() {
      nav.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", toggle.dataset.closeLabel || closeLabel);
    }
    const openLabel = toggle.getAttribute("aria-label") || "Open menu";
    const closeLabel = openLabel.replace(/Open menu/i, "Close menu");

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      expanded ? close() : open();
    });

    // close on nav click (mobile)
    nav.addEventListener("click", (e) => {
      if (e.target.closest(".nav-link")) close();
    });

    // close on Escape / resize
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        close();
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1099) close();
    });
  }

  function initLangSelector() {
    const select = document.getElementById("lang-select");
    if (!select) return;
    select.value = window.I18N.current;
    select.addEventListener("change", () => {
      const lang = select.value;
      window.I18N.persistLang(lang);
      window.location.reload();
    });

    // home page language chips
    document.querySelectorAll(".lang-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const lang = chip.getAttribute("data-lang-code");
        if (!lang) return;
        window.I18N.persistLang(lang);
        window.location.reload();
      });
      chip.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          chip.click();
        }
      });
    });
  }

  function applyFadeIn() {
    const targets = document.querySelectorAll("[data-fade]");
    targets.forEach((el, i) => {
      el.classList.add("fade-in");
      el.style.animationDelay = `${Math.min(i, 6) * 0.06}s`;
    });
  }

  async function init() {
    window.__lang = window.I18N.detectLang();
    buildHeader();
    buildFooter();
    initMobileMenu();
    initLangSelector();

    let dict;
    try {
      dict = await window.I18N.loadDict(window.__lang);
    } catch (e) {
      console.error("i18n load failed:", e);
      // fallback to english
      window.__lang = "en";
      dict = await window.I18N.loadDict("en");
    }
    window.I18N.applyTranslations(dict);
    applyFadeIn();
    document.body.classList.add("ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
