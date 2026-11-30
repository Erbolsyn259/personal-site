# AGENTS.md

Guidance for anyone (human or AI agent) working on this portfolio project.

## Scope

A **static** personal portfolio website for **Yerbolsyn Omirzak** (Information Systems student at KBTU, focused on information security). Plain HTML, CSS, and vanilla JavaScript only — no frameworks, no build step, no backend, no database, no analytics, no login.

## Owner facts (do not invent beyond these)

- Name: Yerbolsyn Omirzak
- University: KBTU (Kazakh-British Technical University)
- Program: Information Systems (IS)
- Focus: information security
- Previous school: "ShITiY"
- Strong skill: C++
- Interests: gardening, former esports player (Brawl Stars), cybersecurity, films & series (dark fantasy, indie, horror; story matters most), music
- Achievement: one project on operating systems security (details are a `[TODO: describe the project]` placeholder until the owner writes them)
- GitHub: https://github.com/Erbolsyn259
- Future plans: DevOps, cryptography, blockchain

## Languages

- Kazakh (kk), Russian (ru), English (en) — default is **English**.
- All text lives in `i18n/kk.json`, `i18n/ru.json`, `i18n/en.json` and is loaded by JavaScript.
- A language selector must be visible in the header of **every** page.
- Switching language must: keep the user on the same page, update `html[lang]`, update `<title>` and the meta description, and remember the choice in `localStorage`.
- UTF-8 everywhere.

## Pages

1. Home — short introduction and language selector.
2. Education — KBTU (Information Systems), previous school "ShITiY".
3. Subjects — Operating Systems Security, Network Security, Cybersecurity Fundamentals, C++ (strong skills), other basic CS subjects.
4. Interests & Achievements — gardening, former esports player (Brawl Stars), cybersecurity, films & series, music; achievement = OS security project (placeholder).
5. Projects — the OS security project card with a placeholder.
6. Plans — DevOps, cryptography, blockchain.
7. Contact & Privacy — link to GitHub https://github.com/Erbolsyn259 and a short privacy statement.

Shared header (with nav + language selector) and shared footer are injected by `js/main.js`.

## Design

- Dark theme, "cyber terminal meets dark fantasy" mood.
- Monospace accents for headings.
- Restrained accent color (no purple/indigo unless requested).
- Subtle fade-in animations; respect `prefers-reduced-motion`.
- Original look — no copied templates.
- Fully responsive from 360px to 1920px, collapsible mobile menu, **no horizontal scrolling**.

## Quality bar

- Semantic HTML (`header`, `nav`, `main`, `footer`).
- `alt` text for images.
- Visible keyboard focus.
- WCAG AA contrast.
- Keyboard-accessible menu and language selector.
- Meaningful, per-page `<title>` and meta description in every language.

## Rules

- **Do not invent facts, awards, grades or achievements.** Only use what is listed above.
- **Do not add features the owner did not ask for.** No login, no database, no analytics, no contact form, no comments.
- **No private data.** No phone number, email address, home address, or grades anywhere.
- Use short, honest placeholder texts **only** where the owner wrote `[TODO: ...]`. Do not fill them with invented content.

## Conventions

- Folder structure as described in `README.md`.
- Translation keys are dotted paths (e.g. `nav.home`, `subjects.osSecurity`); keep keys identical across `en.json`, `ru.json`, `kk.json`.
- Pages set `<body data-page="...">` so the shared script knows which page is active (for nav highlight and meta).
- Pages under `pages/` reference assets with `../` prefixes; the root `index.html` does not.

## Acceptance criteria

- [ ] All 3 languages (en, ru, kk) are complete and every visible string is translated.
- [ ] Language selector works on every page; switching updates `html[lang]`, `<title>`, meta description, and persists to `localStorage`.
- [ ] Default language is English when no choice is saved.
- [ ] Responsive from 360px to 1920px with a working collapsible mobile menu and no horizontal scrolling.
- [ ] No private data (phone, email, address, grades) present anywhere.
- [ ] No broken internal links; GitHub link opens https://github.com/Erbolsyn259.
- [ ] Semantic HTML, visible focus, keyboard-accessible nav and language selector, WCAG AA contrast.
- [ ] No frameworks, no build step, no backend — files deploy as-is.
