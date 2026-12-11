# Blueprint Perencanaan & Copywriting Portofolio: Comic Edition (Spider-Verse × One Piece)

Dokumen ini merangkum seluruh keputusan desain dari wawancara **Q1–Q20** serta rancangan struktur, sistem visual, arsitektur Next.js, dan *copywriting* awal (EN/ID) yang ditulis natural tanpa klise AI (*humanizer*).

---

## 1. Ringkasan Keputusan Desain (Q1–Q20)

| Aspek | Keputusan |
| :--- | :--- |
| **Target & Positioning** | *Data Science*, *Backend Developer*, & *Full Stack Developer* dengan framing **Dual-Core** (*Data-Driven & Backend-Focused Full Stack Engineer*) + filter kategori (`All`, `Data Science`, `Backend`, `Full Stack`). |
| **Pengalaman Utama** | Magang di **Disnaker Sleman** — mengerjakan *backend* (database, logika program tes *self-assessment* minat karir, *testing*, dan keamanan) untuk web lowongan kerja. |
| **Tema & Nada** | *Comic-Book Mashup* (**Spider-Verse × Manga Panel One Piece**), nada **Playful-Profesional**. |
| **Tech Stack** | **Next.js (App Router) + React + Tailwind CSS + Framer Motion**. |
| **Palet & Mode** | *Light Comic Paper* (`#FAF8F5`) + tinta hitam (`#111111`) sebagai *default*, plus mode gelap **Spider-Noir** via *easter egg* Topi Jerami. |
| **Tipografi & Panel** | *Comic-Ink Neobrutalism* (border `2px–3px`, shadow solid `4px 4px 0px #111111`, *halftone*). Font: *Bangers / Space Grotesk* (judul), *Plus Jakarta Sans* (isi), *JetBrains Mono* (kode/metrik). |
| **Struktur Halaman** | Single-page *comic scroll* (6 section) + halaman studi kasus khusus `/projects/[slug]`. |
| **Visualisasi Proyek** | **4 Proyek Unggulan** (1 Backend Disnaker Sleman, 2 Data Science, 1 Full Stack) dengan diagram arsitektur bergaya komik + kartu metrik (*Spider-Sense* & *Bounty*). |
| **Bahasa** | Bahasa Inggris sebagai *default* + tombol *toggle* **EN / ID**. |
| **Privasi Magang** | Sanitasi & abstraksi arsitektur (tanpa membocorkan skema tabel asli, kredensial, atau repo internal). |
| **Mobile & Aset** | *Vertical Comic Strip* (1 kolom rapi di HP), *custom lightweight SVG*, Formspree/EmailJS + *Quick-Copy Email*, *Custom Comic OG Card*, dan dukungan `prefers-reduced-motion`. |

---

## 2. Sistem Visual & Design Tokens

### Palet Warna
- **Light Mode (Default — Comic Paper)**
  - Background utama: `#FAF8F5` (kertas komik hangat)
  - Background panel/kartu: `#FFFFFF`
  - Tinta & border: `#111111`
  - Aksen Spider-Man Red: `#E23636` (tombol aksi utama, badge *Spider-Sense*)
  - Aksen Spider-Man Blue: `#0057B8` (tautan, tag kategori Backend/Full Stack)
  - Aksen One Piece Gold: `#F4B41A` (nilai *Bounty*, sorotan *Wanted Poster*)
- **Dark Mode (Easter Egg — Spider-Noir)**
  - Background utama: `#0D0F14`
  - Background panel/kartu: `#161A23`
  - Tinta & border: `#EAEAEA` (dengan *hard shadow* `#E23636` atau `#000000`)

### Aturan Gaya Komik & Responsivitas
- **Panel Card**: `border: 2.5px solid #111111`, `box-shadow: 4px 4px 0px #111111`. Saat *hover*, panel terangkat (`translate(-2px, -2px)`) dan bayangan melebar ke `6px 6px 0px #111111`.
- **Onomatopoeia Micro-Interaction**: Label kecil seperti `THWIP!`, `DON!`, atau `SNAP!` muncul singkat saat pengguna menekan tombol CTA atau memicu *easter egg* Topi Jerami.
- **Mobile (`< 768px`)**: Seluruh grid asimetris berubah menjadi tumpukan vertikal 1 kolom (*Vertical Comic Strip*), dan diagram arsitektur otomatis bisa di-*scroll* horizontal (`overflow-x-auto`) agar tidak terpotong.
- **Aksesibilitas**: Bungkus animasi Framer Motion dengan `<MotionConfig reducedMotion="user">` agar pengguna dengan preferensi *reduced motion* tetap nyaman.

---

## 3. Arsitektur Folder Next.js (Rencana)

```text
src/
├── app/
│   ├── layout.tsx              # Font setup, metadata, OG Image, MotionConfig
│   ├── page.tsx                # Halaman utama (6 section comic scroll)
│   └── projects/[slug]/
│       └── page.tsx            # Halaman detail Case Study per proyek
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Log Pose & Web-Line progress, EN/ID toggle, CV
│   │   └── Footer.tsx          # Den Den Mushi contact form & quick links
│   ├── sections/
│   │   ├── HeroSection.tsx     # Cover Issue #01 + Wanted Poster
│   │   ├── ExperienceSection.tsx # Grand Line Arc timeline
│   │   ├── ProjectsSection.tsx # Bounty Board + Filter kategori
│   │   └── SkillsSection.tsx   # Devil Fruit & Web-Shooters Arsenal
│   ├── comic/
│   │   ├── ComicPanel.tsx      # Reusable Neobrutalist panel wrapper
│   │   ├── ArchitectureDiagram.tsx # Diagram alur komik untuk Backend/DS
│   │   ├── StrawHatEasterEgg.tsx   # Toggle Spider-Noir mode
│   │   └── OnomatopoeiaPop.tsx     # Efek teks komik saat interaksi
├── data/
│   ├── projects.ts             # Data 4 proyek + detail case study (EN & ID)
│   ├── experience.ts           # Data magang Disnaker Sleman & latar belakang
│   └── skills.ts               # Pengelompokan tech stack
└── lib/
    └── i18n.ts                 # Kamus copywriting EN / ID
```

---

## 4. Struktur 6 Section & Copywriting (`humanizer`-checked)

> [!NOTE]
> Semua teks di bawah ini sengaja ditulis langsung, spesifik, dan bebas dari klise AI (tanpa pola *"Not X, but Y"*, tanpa daftar tiga kata sifat generik, dan tanpa kalimat penutup dramatis). Bagian di dalam `[kurung siku]` adalah *placeholder* untuk kamu isi dengan data aslimu.

### Section 1: Navbar (*Log Pose & Web-Line*)
- **Brand**: `[NamaKamu].dev`
- **Menu**: `Story` · `Bounty Board` · `Arsenal` · `Contact` (ID: `Perjalanan` · `Proyek` · `Keahlian` · `Kontak`)
- **Kontrol kanan**: Toggle `EN / ID` · Ikon Topi Jerami (*Spider-Noir toggle*) · Tombol `Download CV`
- **Detail Komik**: Garis tipis di bagian paling bawah navbar bergerak mengikuti *scroll progress* seperti benang jaring (*Web-Line*).

---

### Section 2: Hero (*Cover Issue #01 / Wanted Banner*)

**Kolom Kiri (Intro & Aksi)**
- **Badge Issue**: `ISSUE #01 • YOGYAKARTA, ID`
- **Headline (EN)**:
  > Hi, I'm `[Nama Kamu]`. I build backend systems and data models that hold up in production.
- **Headline (ID)**:
  > Halo, saya `[Nama Kamu]`. Saya membangun sistem backend dan model data yang siap jalan di produksi.
- **Subheadline (EN)**:
  > Currently a Backend Developer intern at **Disnaker Sleman**, working on a job portal and career self-assessment platform. I focus on Data Science, Backend Engineering, and Full Stack web development.
- **Subheadline (ID)**:
  > Saat ini magang sebagai Backend Developer di **Disnaker Sleman**, mengerjakan portal lowongan kerja dan tes *self-assessment* minat karir. Fokus saya ada di Data Science, Backend Engineering, dan Full Stack web development.
- **CTA Buttons**:
  - Primary: `Explore Bounty Board` (ID: `Lihat Proyek`)
  - Secondary: `Contact Me` (ID: `Hubungi Saya`)

**Kolom Kanan (Wanted Poster Card)**
- **Header Poster**: `WANTED — FOR HIRE`
- **Visual**: Foto profil `[Nama Kamu]` dengan *treatment* frame tinta tebal + *halftone dot* di sudut (memakai ilustrasi/siluet *placeholder* sebelum foto asli dimasukkan).
- **Status Strip**: `CURRENT ARC: Intern @ Disnaker Sleman`
- **Bounty / Focus Tags**: `Data Science` · `Backend` · `Full Stack`

---

### Section 3: Experience (*Grand Line Arc*)

- **Judul Section (EN)**: `Origin Story & Work Arc` | **(ID)**: `Perjalanan & Pengalaman`
- **Panel 1 — Active Arc (Disnaker Sleman)**
  - **Peran**: `Backend Developer Intern — Disnaker Sleman`
  - **Periode**: `[Bulan Mulai] 2026 – Present`
  - **Deskripsi (EN)**:
    > Building the backend for a public job portal featuring a career-interest self-assessment test. I designed the database schema, wrote the assessment scoring and matching logic, added automated tests, and handled authentication and input security checks.
  - **Deskripsi (ID)**:
    > Membangun sisi backend untuk portal lowongan kerja publik yang dilengkapi fitur tes *self-assessment* minat karir. Saya merancang skema database, menulis logika penilaian dan pencocokan karir, membuat *automated testing*, serta menangani autentikasi dan keamanan input.
  - **Highlight Chips**: `Database Design` · `Assessment Logic` · `Automated Testing` · `Security Hardening`
- **Panel 2 — Placeholder Arc (Pendidikan / Organisasi / Proyek Sebelumnya)**
  - **Peran**: `[Informatics / Computer Science Student — Nama Kampus]`
  - **Periode**: `[Tahun Masuk] – Present`
  - **Deskripsi (EN)**:
    > `[Placeholder: Tuliskan fokus kuliah, lab, atau proyek riset data yang pernah kamu kerjakan, misalnya eksplorasi Python untuk machine learning dan pembuatan REST API.]`

---

### Section 4: Projects (*Bounty Board — 2×2 Grid*)

- **Judul Section (EN)**: `The Bounty Board` | **(ID)**: `Papan Proyek (Bounty Board)`
- **Filter Tabs**: `All (4)` · `Data Science (2)` · `Backend (1)` · `Full Stack (1)`

#### Proyek 1 (Flagship — Backend): Disnaker Sleman Job Portal & Self-Assessment
- **Label**: `INTERNAL AGENCY PROJECT` · **Bounty**: `฿ 500,000,000`
- **Ringkasan (EN)**:
  > Backend engine for a regional job portal and career-interest assessment test. Handles user responses, scoring rules, job category mapping, and role-based access without exposing raw database internals.
- **Ringkasan (ID)**:
  > Mesin backend untuk portal lowongan kerja daerah dan tes *self-assessment* minat karir. Mengelola jawaban pengguna, aturan skor, pemetaan kategori pekerjaan, serta kontrol akses berbasis peran.
- **Diagram Arsitektur Mini (dalam kartu)**:
  `[Client Form] → [Validation & Auth Guard] → [Assessment Scoring Engine] → [Relational DB]`
- **Spider-Sense Metrics (Placeholder)**: `[X] API Endpoints` · `[X] Test Cases Passing` · `RBAC & Input Sanitization`

#### Proyek 2 (Placeholder — Data Science #1): Career & Job Matching Model
- **Label**: `DATA SCIENCE` · **Bounty**: `฿ 350,000,000`
- **Ringkasan (EN)**:
  > `[Placeholder]` NLP and similarity-based recommendation model that matches user skill profiles against job descriptions and ranks relevant openings.
- **Ringkasan (ID)**:
  > `[Placeholder]` Model rekomendasi berbasis NLP yang mencocokkan profil keahlian pelamar dengan deskripsi lowongan kerja untuk mengurutkan peluang yang paling relevan.
- **Metrik (Placeholder)**: `[0.87] F1-Score` · `[TF-IDF / Cosine Similarity]`

#### Proyek 3 (Placeholder — Data Science #2): Predictive Analytics & Dashboard
- **Label**: `DATA SCIENCE` · **Bounty**: `฿ 300,000,000`
- **Ringkasan (EN)**:
  > `[Placeholder]` Classification pipeline and interactive dashboard to spot churn/trend patterns from tabular datasets and explain top driving features.
- **Ringkasan (ID)**:
  > `[Placeholder]` Pipeline klasifikasi dan dashboard interaktif untuk membaca pola tren dari data tabular serta menampilkan fitur yang paling berpengaruh.
- **Metrik (Placeholder)**: `[89%] ROC-AUC` · `[Scikit-Learn / Streamlit]`

#### Proyek 4 (Placeholder — Full Stack): End-to-End Web Application
- **Label**: `FULL STACK` · **Bounty**: `฿ 250,000,000`
- **Ringkasan (EN)**:
  > `[Placeholder]` Full-stack web app combining a responsive React/Next.js interface with a custom REST API, PostgreSQL database, and JWT authentication.
- **Ringkasan (ID)**:
  > `[Placeholder]` Aplikasi web *full-stack* yang memadukan antarmuka React/Next.js dengan REST API, database PostgreSQL, dan autentikasi JWT.
- **Metrik (Placeholder)**: `Next.js + Node/FastAPI + PostgreSQL`

#### Template Halaman Case Study (`/projects/[slug]`)
Setiap proyek saat diklik membuka halaman khusus dengan 5 blok:
1. **Header & Bounty**: Judul, kategori, peranmu, dan link demo/repo (atau badge *Sanitized Agency Project* untuk Disnaker Sleman).
2. **Problem & Goal**: Masalah nyata yang diselesaikan.
3. **Comic System Architecture**: Diagram alur komponen/data yang bersih.
4. **Implementation Notes**: Keputusan teknis (skema data, logika program, *testing*, keamanan, atau pemilihan model ML).
5. **Measured Outcomes**: Angka metrik atau hasil pengujian.

---

### Section 5: Skills (*Devil Fruit & Web-Shooters Arsenal*)

- **Judul Section (EN)**: `Tech Arsenal` | **(ID)**: `Keahlian & Teknologi`
- **3 Kelompok Kartu Komik**:
  1. **Data Science & ML**: `Python`, `Pandas`, `NumPy`, `Scikit-Learn`, `SQL`, `Data Visualization` *(sesuaikan dengan stack aslimu)*
  2. **Backend & Security**: `Node.js / Laravel / FastAPI [pilih milikmu]`, `PostgreSQL / MySQL`, `REST API`, `Unit & Integration Testing`, `Auth & Input Validation`
  3. **Full Stack & Tools**: `Next.js`, `React`, `TypeScript`, `Tailwind CSS`, `Git`, `Docker`

---

### Section 6: Contact (*Den Den Mushi / Daily Bugle Dispatch*)

- **Judul Section (EN)**: `Send a Signal` | **(ID)**: `Kirim Pesan`
- **Copywriting (EN)**:
  > Open for Data Science, Backend, or Full Stack roles and freelance projects. Send a message below or copy my email directly.
- **Copywriting (ID)**:
  > Terbuka untuk peluang kerja maupun proyek *freelance* di bidang Data Science, Backend, atau Full Stack. Kirim pesan lewat form di bawah atau salin email saya langsung.
- **Elemen**:
  - Form (`Name`, `Email`, `Message`, tombol `Send Message` via Formspree/EmailJS)
  - Tombol `Copy Email` (`[emailkamu@domain.com]`)
  - Tautan cepat: `GitHub` · `LinkedIn` · `Download CV`

---

## 5. Checklist Materi yang Perlu Kamu Siapkan

Sebelum atau saat kita masuk ke tahap *coding* Next.js nanti, siapkan data berikut untuk mengganti *placeholder*:
- [ ] **Nama lengkap / nama panggilan** untuk header & Wanted Poster
- [ ] **Foto profil** (nanti kita beri *treatment* frame komik + *halftone*)
- [ ] **File CV (PDF)** terbaru
- [ ] **Detail magang Disnaker Sleman** yang aman dipublikasikan (tech stack spesifik yang dipakai: misal Laravel/Node/Python, jenis DB, dan jenis testing-nya)
- [ ] **Daftar 2 proyek Data Science & 1 proyek Full Stack** aslimu (judul, ringkasan, metrik, link GitHub/demo)
- [ ] **Link sosial & email**: GitHub, LinkedIn, Email, serta akun Formspree/EmailJS (jika ingin form langsung aktif)
