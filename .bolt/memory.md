# Project memory

## Product intent & audience

- Personal portfolio for Yerbolsyn Omirzak, Information Systems student at KBTU focused on information security.
- Static site deployable to any basic web host by uploading files; no frameworks, build step, or backend.
- Audience: visitors seeking a quick overview of education, subjects, interests, projects, and plans.

## Brand personality & voice

- "Cyber terminal meets dark fantasy" mood; original, restrained, not generic.
- Honest, short placeholder texts only where owner wrote TODO; real texts to be written by owner later.
- No invented facts, awards, grades, or achievements.

## Visual design & UX direction

- Dark theme; monospace accents for headings; restrained green accent color.
- Subtle fade-in animations.
- Fully responsive from 360px to 1920px; collapsible mobile menu; no horizontal scrolling.
- Semantic HTML (header/nav/main/footer), alt text, visible keyboard focus, WCAG AA contrast, keyboard-accessible menu and language selector, meaningful page titles.
- Shared header with navigation and language selector on every page; shared footer.

## Decisions, constraints & rationale

- 7 pages: Home, Education, Subjects, Interests & Achievements, Projects, Plans, Contact & Privacy.
- i18n: all text in separate JSON files (i18n/kk.json, i18n/ru.json, i18n/en.json), loaded via JS fetch; requires local server to preview (python3 -m http.server).
- Language switching updates html lang, page title, meta description in place; persists choice in localStorage; default English; UTF-8.
- No private data: no phone, email, home address, or grades anywhere.
- GitHub link only: https://github.com/Erbolsyn259.
- OS security project uses placeholder `[TODO: describe the project]` on Interests and Projects pages.
- Interests: gardening, former esports (Brawl Stars), cybersecurity, films/series (dark fantasy, indie, horror; story-focused), music.
- Education: KBTU (Information Systems), previous school "ShITiY".
- Subjects: Operating Systems Security, Network Security, Cybersecurity Fundamentals, C++ (strong), other basic CS.
- Plans: DevOps, cryptography, blockchain.
- No login, database, analytics, or unrequested features.
- README.md and AGENTS.md included; AGENTS.md defines scope, conventions, rules, and acceptance criteria (3 languages complete, responsive, no private data, no broken links).

## Open questions & assumptions

- Owner will write real project description later by editing `achievementPlaceholder` and `osProjectPlaceholder` keys in the three i18n JSON files.
- Final accent green exact shade may need verification against WCAG AA on dark background.
- "ShITiY" school full name/years left unspecified; owner may add later.