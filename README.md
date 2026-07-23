# FrankieJValdez.com Design Study

This repository is one of five independently deployable design options for the next version of FrankieJValdez.com. Each option presents the same verified portfolio, résumé, services, biography, and browser-game content through a different visual and interaction direction.

The options are preserved separately so they can be reviewed, tested, and compared without one design affecting another.

## Option A — The Machine Room Log

**Live preview:** https://frankstop.github.io/SiteOptionA/

Option A offers a green-phosphor operator transcript that treats the portfolio as an inspectable record of practical work. It combines local-business website services, selected projects, experience, biography, browser games, and direct contact in one continuous page.

### What this option offers

- A distinctive terminal-inspired visual system without requiring command-line interaction
- A compact single-page journey with fast hash navigation
- Evidence-first project descriptions and operational context
- Reduced-motion support, keyboard navigation, and clear focus states
- A lightweight React and Vite implementation

### Sections

Home, Work, Services, Experience, About, Browser Games, and Contact.

## Run locally

```bash
npm install
npm run dev
```

Vite serves this project at `http://localhost:5173/SiteOptionA/`.

## Validate

```bash
npm run lint
npm run build
```

## Project records

- `PRODUCT.md` — verified product and content context
- `DESIGN.md` — the Machine Room Log visual system
- `.impeccable/design.json` — design-system sidecar

The current public-site source remains shared in the original design workspace and is not duplicated here.
