# Project Context: Queery.my.id V2

> Dokumen ini dibaca oleh setiap agent di awal sesi. Update jika arsitektur berubah.

## Overview
Total rebuild portfolio freelancing dari WordPress V1 ke Static Site V2. Design via Google Stitch → build via Vite.

## Architecture
```
queery-v2/
├── index.html          ← Homepage (hero + services + CTA)
├── portfolio.html      ← Portfolio gallery (project cards)
├── about.html          ← Bio + skills + experience timeline
├── contact.html        ← Contact form + social links
├── css/
│   └── style.css       ← Design system (Stitch-based + custom)
├── js/
│   └── main.js         ← Navigation, animations, interactions
├── assets/
│   └── images/         ← Project screenshots, profile photo
└── design/
    └── stitch-export/  ← Stitch ZIP exports (reference only)
```

## Tech Stack
| Layer | Tech | Notes |
|-------|------|-------|
| Build | Vite | Dev server + production bundler |
| Markup | HTML5 | Semantic, SEO-optimized |
| Styling | Vanilla CSS | Custom properties, mobile-first |
| Scripting | Vanilla JS | IntersectionObserver, smooth scroll |
| Fonts | Google Fonts (Inter) | Via CDN |
| Hosting | TBD | Coolify static atau Cloudflare Pages |

## Design Tokens (from V1, refined for V2)
```css
--color-bg: #0f172a;
--color-card: rgba(30, 41, 59, 0.7);
--color-accent-1: #6366f1;  /* Indigo */
--color-accent-2: #8b5cf6;  /* Purple */
--color-text: #e2e8f0;
--color-text-muted: #94a3b8;
--font-primary: 'Inter', sans-serif;
```

## Key Files (Reference)
| File | Location |
|------|----------|
| Project Brief | `projects/queery-v2/PROJECT_BRIEF.md` |
| Task Breakdown | `projects/queery-v2/TASK_BREAKDOWN.md` |
| V1 Content Draft | `projects/Freelancing-Plan/website-content-draft.md` |
| V1 CSS Guide | `projects/Freelancing-Plan/homepage-styling-guide.md` |
| Coding Directives | `directives/coding.md` |

## Current Status
Phase 2 — Design (Stitch) in progress. Waiting for Bambang to generate designs.

---
*Created: 2026-02-26 | Last Updated: 2026-02-26*
