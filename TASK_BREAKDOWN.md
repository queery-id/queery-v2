# Task Breakdown: Queery.my.id V2

> Format mengikuti `directives/coding.md` Section 2: Acceptance Criteria

---

## Epic 1: Design (Phase 2)

### Task 1.1: Generate Stitch Designs → Agent: 🧠 Bambang (manual)
**Input:** Stitch prompts dari implementation plan
**Done When:**
- [x] Homepage design generated & approved
- [x] Portfolio page design generated & approved
- [x] About page design generated & approved
- [x] ZIP exported ke `projects/queery-v2/design/stitch-export/`

### Task 1.2: Slice Stitch Export ke Code → Agent: AG
**Input:** ZIP export dari Stitch
**Done When:**
- [x] HTML/CSS dari Stitch di-extract ke folder design/
- [x] Design tokens (warna, font, spacing) di-dokumentasi
- [x] Reference screenshots disimpan

---

## Epic 2: Foundation (Phase 3)

### Task 2.1: Setup Project + Design System → Agent: CCT
**Input:** Stitch export + design tokens
**Done When:**
- [x] `npm create vite@latest ./` berhasil
- [x] `css/style.css` berisi design system (vars, reset, typography, utilities)
- [x] `npm run dev` jalan tanpa error
- [x] Browser menampilkan halaman kosong dengan font + background benar

### Task 2.2: Shared Components (Nav + Footer) → Agent: CCT
**Input:** Design reference dari Stitch
**Done When:**
- [x] Sticky navbar ada di semua halaman (logo + 4 links)
- [x] Footer ada di semua halaman (social links + copyright)
- [x] Navigation links berfungsi antar halaman
- [x] Mobile hamburger menu berfungsi

---

## Epic 3: Pages (Phase 3)

### Task 3.1: Homepage → Agent: CCT/OCG
**Input:** `website-content-draft.md` + Stitch design
**Done When:**
- [x] Hero section: headline, subtext, 2 CTA buttons
- [x] Services section: 4 glassmorphism cards
- [x] CTA section bawah
- [x] Responsive di mobile (cards stack vertically)

### Task 3.2: Portfolio Page → Agent: CCT/OCG
**Input:** Real project data (names, descriptions, tools)
**Done When:**
- [x] Grid layout dengan minimal 3 project cards
- [x] Setiap card: thumbnail, title, tools badges, description
- [x] Filter tabs berfungsi (All, Web Apps, Data Viz, Automation)
- [x] Responsive di mobile

### Task 3.3: About Page → Agent: CCT/OCG
**Input:** Bio dari `website-content-draft.md`
**Done When:**
- [x] Bio section dengan foto placeholder
- [x] Skills section (Tableau, Power BI, QGIS, Python, Excel)
- [x] Experience timeline
- [x] Responsive di mobile

### Task 3.4: Contact Page → Agent: CCT/OCG
**Input:** Email + social links
**Done When:**
- [x] Contact form (Formspree integration)
- [x] Email + social links
- [x] CTA "Let's work together"
- [x] Form submission berhasil (test)

---

## Epic 4: Polish (Phase 3)

### Task 4.1: Animations + Micro-interactions → Agent: AG
**Input:** Semua halaman sudah structural-complete
**Done When:**
- [x] Scroll-triggered fade-in animations (IntersectionObserver)
- [x] Hover effects pada cards dan buttons
- [x] Smooth page transitions
- [x] Performance: no layout shift, no jank

### Task 4.2: SEO + Meta Tags → Agent: CCT
**Input:** Semua halaman
**Done When:**
- [x] Title tag unik per halaman
- [x] Meta description per halaman
- [x] Open Graph tags (title, description, image)
- [x] Semantic HTML (h1 hanya 1 per page, proper heading hierarchy)

---

## Epic 5: Review (Phase 4)

### Task 5.1: Browser Test + Screenshots → Agent: AG
**Input:** Semua halaman completed
**Done When:**
- [x] Screenshot desktop semua 4 halaman
- [x] Screenshot mobile semua 4 halaman
- [x] Semua links berfungsi
- [x] Lighthouse Performance > 90
- [x] Tidak ada console errors

---

## Epic 6: Deploy (Phase 5)

### Task 6.1: Deploy + DNS → Agent: CCT + 🧠 Bambang
**Input:** Production build
**Done When:**
- [x] `npm run build` sukses (CCT)
- [x] Push ke GitHub repo baru `queery-id/queery-v2` (CCT)
- [ ] Buat website baru di Hostinger hPanel — Vite app (🧠 Bambang)
- [ ] Connect GitHub repo → auto-deploy (🧠 Bambang)
- [ ] Preview URL berfungsi normal (🧠 Bambang)
- [ ] Switch domain queery.my.id ke V2 (🧠 Bambang)
- [ ] SSL valid
- [ ] Health check 200 (CCT)

### Task 6.2: Lesson Learned → Agent: AG + Bambang
**Input:** Refleksi seluruh project
**Done When:**
- [ ] File `directives/lessons/QUEERY_V2.md` tertulis
- [ ] Directives yang perlu diupdate sudah diupdate
- [ ] `projects/STATUS.md` sudah diupdate

---
*Created: 2026-02-26 | Agent: AG | Phase: 2 (Planning & Task Breakdown)*
