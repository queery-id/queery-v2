# Queery.my.id V2 — Project Process Documentation
## First Implementation of Project Lifecycle (Compound Engineering)

> Dokumen ini mencatat seluruh proses pembangunan queery.my.id V2 menggunakan framework **Project Lifecycle: Compound Engineering Edition**. Ini adalah project pertama yang menerapkan framework ini secara penuh.

---

## 📊 Project Overview

| Item | Detail |
|------|--------|
| **Project** | queery.my.id V2 — Freelancer Portfolio |
| **Stack** | Vite + Vanilla HTML/CSS/JS (Static Site) |
| **Design Tool** | Google Stitch (manual workflow) |
| **Timeline** | 1 hari (2026-02-26) |
| **Total Sessions** | 8+ sessions across 3 agents |
| **Total Commits** | 12+ atomic commits |

---

## Phase 1: IDEATION & SCOPE LOCKING

**Agent:** AG | **Session:** 1 | **Duration:** ~20 menit

### Apa yang dilakukan:
1. AG audit V1 (WordPress+Astra): single-page, portfolio kosong, buttons broken, slow
2. AG riset Freelancing-Plan docs (content draft, CSS guide, progress tracker)
3. AG buat Project Brief dengan 7 success criteria terukur
4. Bambang approve brief

### Artifacts yang dihasilkan:
- `projects/queery-v2/PROJECT_BRIEF.md`

### Prompt Starter yang digunakan:
```
lanjut plan overhaul total (https://queery.my.id/). total dari V1 ke V2. 
ambil PRD dan plan V1. 
kemudian kita develop ulang v2 dengan plan.
1. gunakan google stitch untuk design
2. refer flow project lifecycle dan context7
```

---

## Phase 2: PLANNING & TASK BREAKDOWN

**Agent:** AG | **Session:** 1 (lanjutan) | **Duration:** ~15 menit

### Apa yang dilakukan:
1. AG buat implementation plan (stack recommendation, site structure, design direction)
2. AG buat Task Breakdown (6 Epics, 12 Tasks) dengan acceptance criteria per `coding.md`
3. AG buat PROJECT_CONTEXT.md untuk cross-agent context sharing
4. Bambang approve plan

### Artifacts yang dihasilkan:
- `projects/queery-v2/TASK_BREAKDOWN.md`
- `projects/queery-v2/PROJECT_CONTEXT.md`

### Compliance Notes:
- ✅ Setiap task punya format `Task / Input / Done When`
- ✅ Agent assignment per task
- ✅ Estimasi sessions

---

## Phase 2A: DESIGN (Google Stitch — Manual Workflow)

### Task 1.1: Generate Stitch Designs → 🧠 Bambang

**Workflow:** AG siapkan prompts → Bambang generate manual di Stitch → Export ZIP

#### Stitch Prompt — Homepage:
```
Modern freelancer portfolio homepage, dark mode, single page layout.
Sticky navigation bar with logo "QueeryCraft" and links: Home, Portfolio, About, Contact.
Hero section: large headline "Data Simplified. Decisions Amplified." 
Subtext: "Transform your raw data into clear, actionable insights with 14+ years of experience in large-scale data operations."
Two CTA buttons: "Get Started" (primary, gradient indigo) and "View Portfolio" (outline white).
4 service cards in grid with glassmorphism effect:
1. Interactive Dashboards - Tableau & Power BI
2. Advanced Analysis - Statistical modeling  
3. Data Cleaning & Prep - Transform raw data
4. Geospatial Intelligence - QGIS & ArcGIS
Footer with social links (LinkedIn, GitHub, Email).
Color: deep navy background #0f172a, indigo-purple accents #6366f1 #8b5cf6.
Typography: Inter or Outfit. Premium, sleek, modern aesthetic.
```

#### Stitch Prompt — Portfolio Page:
```
Portfolio gallery page for a data analyst freelancer, dark mode.
Same navigation as homepage. Page title "My Work".
Grid of 5 project cards, each with: thumbnail image, project name, 
short description, tools used (as badges/tags), and "View Details" link.
Glassmorphism card style. Filter tabs at top: All, Web Apps, Data Viz, Automation.
Color: deep navy #0f172a, indigo-purple accents. Typography: Inter.
```

#### Stitch Prompt — About Page:
```
About page for a data analyst freelancer named Bambang Ruswanto, dark mode.
Same navigation. Large photo placeholder on left, bio text on right.
Bio: 14+ years experience in large-scale data operations, seismic data management
across Saudi Arabia, UAE, Oman, Indonesia. Now helping businesses with data visualization.
Skills section with progress bars or badges: Tableau, Power BI, QGIS, Python, Excel.
Experience timeline showing career progression.
Color: deep navy #0f172a, indigo-purple accents. Typography: Inter.
```

**Output:** 3 folder di `design/stitch-export/` (each with `code.html` + `screen.png`)

---

### Task 1.2: Slice Stitch Export → Agent: AG (Sesi Baru)

#### Prompt Starter:
```
Project: queery-v2
Task: 1.2 — Slice Stitch Export ke Code
Agent: AG
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Baca PROJECT_CONTEXT.md dan TASK_BREAKDOWN.md untuk context.
Stitch exports sudah ada di projects/queery-v2/design/stitch-export/ (3 folder).

Kerjakan Task 1.2 sesuai acceptance criteria:
- Extract HTML/CSS dari Stitch
- Dokumentasi design tokens (warna, font, spacing)
- Simpan reference screenshots

Ikuti directives/coding.md dan PROJECT_LIFECYCLE.md Phase 3.
Commit saat selesai: "Antigravity: [deskripsi]"
```

**Output:** `design/extracted-code/`, `design/design-tokens.md`

---

## Phase 3: BUILD (Iterative Development)

### Epic 2: Foundation

#### Task 2.1 + 2.2 → Agent: CCT (Sesi Baru)

##### Prompt Starter:
```
Project: queery-v2
Task: Epic 2 Foundation (Task 2.1 Setup Project + Task 2.2 Shared Components)
Agent: CCT
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Baca PROJECT_CONTEXT.md dan TASK_BREAKDOWN.md untuk konteks.
Lihat juga folder projects/queery-v2/design/ untuk design tokens dan referensi HTML/CSS dari Stitch.

Eksekusi:
1. Kerjakan Task 2.1 (Setup Vite + CSS design system)
2. Lanjut ke Task 2.2 (Buat shared components: Sidebar/Navbar + Footer)
3. Ikuti aturan coding di directives/coding.md (Vanilla CSS, Semantic HTML)

Gunakan `npm create vite@latest projects/queery-v2 -- --template vanilla`.
Verifikasi dengan menjalankan `npm run dev` dan pastikan tidak ada error.

Jika kedua task selesai dan lolos acceptance criteria, commit dengan pesan:
"Claude Code: Setup Vite foundation, design system, and shared components"
```

**Output:** Vite project, `css/style.css` (design system), `js/main.js`, 4 HTML files with shared nav+footer

---

### Epic 3: Pages

#### Task 3.1–3.4 → Agent: CCT (Sesi Baru)

##### Prompt Starter:
```
Project: queery-v2
Task: Epic 3 Pages (Task 3.1 Homepage, 3.2 Portfolio, 3.3 About, 3.4 Contact)
Agent: CCT
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Baca PROJECT_CONTEXT.md dan TASK_BREAKDOWN.md untuk konteks. Epic 2 Foundation sudah selesai.
Tugas kamu adalah mereplika HTML hasil ekstraksi Stitch ke dalam file HTML Vite.

Eksekusi:
1. Task 3.1 (index.html): Hero & Service cards
2. Task 3.2 (portfolio.html): Grid project cards dan filter tabs
3. Task 3.3 (about.html): Bio, Skills bar, dan Timeline
4. Task 3.4 (contact.html): Formspree contact form dan CTA

Aturan: Tiap task selesai, langsung git commit terpisah.
Pastikan `npm run dev` berjalan lancar dan navigasi antar halaman tidak rusak.
```

**Commits:** 4 atomic commits (1 per halaman) + 1 update checklist

---

### Epic 4: Polish

#### Task 4.1 → Agent: AG (Sesi Baru)

##### Prompt Starter:
```
Project: queery-v2
Task: 4.1 — Animations + Micro-interactions
Agent: AG
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Kerjakan Task 4.1 sesuai acceptance criteria:
- Scroll-triggered fade-in animations (IntersectionObserver)
- Hover effects pada cards dan buttons
- Smooth page transitions tanpa layout shift atau jank

Jalankan dev server `npm run dev` untuk preview.
Commit: "Antigravity: Implement Task 4.1 - Scroll animations, hover effects, and micro-interactions"
```

#### Task 4.2 → Agent: CCT (Sesi Baru)

##### Prompt Starter:
```
Project: queery-v2
Task: 4.2 — SEO + Meta Tags
Agent: CCT
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Kerjakan Task 4.2 untuk semua 4 file HTML:
- Title tag unik per halaman
- Meta description per halaman
- Open Graph tags (og:title, og:description, og:image, og:url)
- Semantic HTML (h1 hanya 1 per page)

Commit: "Claude Code: Implement Task 4.2 - SEO, Open Graph, and Semantic HTML formatting"
```

---

## Phase 4: REVIEW & QUALITY GATE

### Task 5.1 → Agent: AG (Sesi Baru) + 🧠 Bambang (Manual QA)

##### Prompt Starter:
```
Project: queery-v2
Task: 5.1 — Browser Test + Screenshots (Phase 4: Review & QA)
Agent: AG
Ref: projects/queery-v2/TASK_BREAKDOWN.md

Tugas kamu sekarang adalah murni sebagai Quality Assurance Tester.
Prasyarat: Website sedang berjalan di http://localhost:5173

Eksekusi:
1. Navigasi ke semua 4 halaman, ambil screenshot desktop
2. Screenshot mobile viewport
3. Periksa console errors
4. Estimasikan Lighthouse performance

Commit: "Antigravity: Complete Task 5.1 - Browser review, QA verifications, and screenshots captured"
```

### Manual QA oleh Bambang:
- ✅ 4 Desktop Screenshots (Home, Portfolio, About, Contact)
- ✅ 4 Mobile Screenshots
- ✅ 4 Lighthouse Reports
- ✅ Console: No errors

### Lighthouse Results:
| Page | Performance | Accessibility | Best Practices | SEO |
|------|------------|---------------|----------------|-----|
| Home | 57* | 95 | 100 | 92 |
| Portfolio | TBD | TBD | TBD | TBD |
| About | TBD | TBD | TBD | TBD |
| Contact | TBD | TBD | TBD | TBD |

*\*Performance score impacted by Chrome extensions + Vite dev mode. Expected >90 in production build.*

---

## Phase 5: DEPLOY & LEARNING LOG (Pending)

### Task 6.1: Deploy → CCT
### Task 6.2: Lesson Learned → AG + Bambang

---

## 🔧 Workflow Commands Integration Analysis

### Apa itu Workflow Commands?
Plugin CCT (EveryInc Compound Engineering) yang menambahkan 4 workflow commands otomatis.

### Di mana seharusnya diterapkan di project ini?

| Command | Phase | Kapan Gunakan | Status di Project Ini |
|---------|-------|---------------|----------------------|
| `/workflows:plan` | Phase 2 (Planning) | Saat CCT perlu riset codebase sebelum coding | ⏭️ **Skipped** — AG yang handle planning |
| `/workflows:work` | Phase 3 (Build) | Saat CCT eksekusi task via git worktrees | ⏭️ **Skipped** — CCT langsung coding manual |
| `/workflows:review` | Phase 4 (Review) | Saat CCT spawn 3 sub-agent review (Architecture, Security, Performance) | ⚠️ **Seharusnya diterapkan** |
| `/workflows:compound` | Phase 5 (Deploy & Logs) | Saat capturing learnings ke system knowledge | ⏳ **Belum** — bisa diterapkan di Task 6.2 |

### Rekomendasi untuk Project Selanjutnya:
1. **`/workflows:plan`** — Gunakan di Phase 2 jika CCT yang handle planning (bukan AG)
2. **`/workflows:work`** — Gunakan di Phase 3 untuk task yang melibatkan multiple branches atau complex refactoring
3. **`/workflows:review`** — **WAJIB** di Phase 4 sebelum deploy. Spawn 3 sub-agent: Architecture, Security, Performance
4. **`/workflows:compound`** — **WAJIB** di Phase 5 untuk capture learnings secara otomatis

---

## 📈 Lessons Learned (Draft)

### Apa yang berjalan baik:
- Atomic commits per task sangat membantu tracking progress
- Agent separation (AG design/review, CCT build) efektif
- Design-first approach (Stitch) menghasilkan UI yang konsisten
- Task Breakdown dengan acceptance criteria mencegah scope creep

### Apa yang perlu diperbaiki:
- Browser testing tool tidak jalan di Windows (fallback: manual QA oleh Bambang)
- Lighthouse Performance 57 (dev mode) — perlu optimize sebelum production
- `/workflows:review` belum diterapkan — seharusnya CCT spawn multi-agent review
- Formspree form belum terintegrasi (perlu setup Formspree account)

### Apa yang akan dilakukan berbeda:
- Terapkan `/workflows:review` dan `/workflows:compound` di project selanjutnya
- Siapkan Lighthouse testing di production build (bukan dev mode)
- Buat template prompt starter yang reusable

---

*Document created: 2026-02-26 | Agent: AG*
*Project: queery-v2 (First Compound Engineering Implementation)*
