# Yerbolsyn Omirzak — Personal Portfolio

A static, multilingual personal portfolio website built with **plain HTML, CSS and vanilla JavaScript**. No frameworks, no build step, no backend — the files can be uploaded directly to any basic web host.

## Owner

**Yerbolsyn Omirzak** — Information Systems (IS) student at KBTU (Kazakh-British Technical University), focused on information security.

## Languages

The site supports three languages, with all text stored in separate translation files and loaded by JavaScript:

- **English (en)** — default
- **Russian (ru)**
- **Kazakh (kk)**

A language selector is visible in the header of every page. Switching language keeps the user on the same page, updates the `<html lang>` attribute, the page title, the meta description, and remembers the choice in `localStorage`.

## Pages

1. **Home** (`index.html`) — short introduction and language selector.
2. **Education** (`pages/education.html`) — KBTU (Information Systems) and previous school "ShITiY".
3. **Subjects** (`pages/subjects.html`) — Operating Systems Security, Network Security, Cybersecurity Fundamentals, C++ (strong skills), other basic CS subjects.
4. **Interests & Achievements** (`pages/interests.html`) — gardening, former esports player (Brawl Stars), cybersecurity, films & series (dark fantasy, indie, horror; story matters most), music. One achievement: a project on operating systems security.
5. **Projects** (`pages/projects.html`) — the OS security project card with a placeholder.
6. **Plans** (`pages/plans.html`) — DevOps, cryptography, blockchain.
7. **Contact & Privacy** (`pages/contact.html`) — link to GitHub and a short privacy statement.

## Folder structure

```
.
├── index.html              # Home page
├── style.css               # All styles (dark theme)
├── assets/
│   └── favicon.svg         # Site favicon
├── i18n/
│   ├── en.json             # English texts (default)
│   ├── ru.json             # Russian texts
│   └── kk.json             # Kazakh texts
├── js/
│   ├── i18n.js             # Translation loading + language switching
│   └── main.js             # Header/footer, nav, mobile menu, animations
├── pages/
│   ├── education.html
│   ├── subjects.html
│   ├── interests.html
│   ├── projects.html
│   ├── plans.html
│   └── contact.html
├── README.md               # This file
└── AGENTS.md               # Scope, conventions, rules, acceptance criteria
```

## How to run locally

Because the site loads translation files with `fetch()`, you need to serve the folder over HTTP (opening `index.html` directly with `file://` will block the fetches).

Pick any one of these from the project folder:

```bash
# Python 3
python3 -m http.server 8000

# Node (no install)
npx serve .
```

Then open (https://yerbolsyn.page.gd/index.html) in your browser.
Then open  in your browser.

## How to deploy

This is a static site — no build step is needed.

1. Upload **all** files and folders (`index.html`, `style.css`, `assets/`, `i18n/`, `js/`, `pages/`) to your web host, keeping the folder structure intact.
2. Make sure `index.html` is at the root of where the site is served.
3. Open the URL your host gives you.

Works on any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a basic web host via FTP/SFTP.

## Editing content

- **Texts:** edit the JSON files in `i18n/`. Each file has the same structure; keep keys identical across all three languages.
- **Real project description:** replace the `[TODO: describe the project]` placeholder in `i18n/*.json` (`interests.achievementPlaceholder` and `projects.osProjectPlaceholder`) with your own text.
- **Colors:** edit the CSS variables at the top of `style.css` (`:root`).
