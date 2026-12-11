import type { Locale } from "@/lib/i18n";

export type ProjectCategory = "data-science" | "backend" | "full-stack";

export interface ArchitectureNode {
  label: string;
  sublabel?: string;
  highlight?: "red" | "blue" | "gold";
}

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  bounty: string;
  visibility: "internal-sanitized" | "public";
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  role: Record<Locale, string>;
  metrics: string[];
  stack: string[];
  architectureFlow: ArchitectureNode[];
  repoUrl?: string;
  demoUrl?: string;
  caseStudy: {
    problem: Record<Locale, string>;
    decisions: Record<Locale, string[]>;
    testingAndSecurity: Record<Locale, string[]>;
    outcomes: Record<Locale, string[]>;
  };
}

export const projectsList: ProjectItem[] = [
  {
    slug: "disnaker-sleman-job-portal",
    category: "backend",
    bounty: "฿ 500,000,000",
    visibility: "internal-sanitized",
    title: {
      en: "Disnaker Sleman Job Portal & Career Self-Assessment",
      id: "Portal Lowongan Kerja & Self-Assessment Disnaker Sleman",
    },
    summary: {
      en: "Backend engine for a regional job portal featuring a career-interest self-assessment test. Handles user responses, scoring rules, job category mapping, automated tests, and role-based access without exposing raw database internals.",
      id: "Mesin backend untuk portal lowongan kerja daerah yang dilengkapi tes self-assessment minat karir. Mengelola jawaban pengguna, aturan skor, pemetaan kategori pekerjaan, automated testing, dan kontrol akses berbasis peran.",
    },
    role: {
      en: "Backend Developer Intern — Disnaker Sleman",
      id: "Magang Backend Developer — Disnaker Sleman",
    },
    metrics: [
      "Sanitized Schema & API",
      "Automated Test Suite",
      "RBAC & Input Hardening",
    ],
    stack: [
      "Backend Framework",
      "Relational DB",
      "REST API",
      "Unit & Feature Testing",
      "Auth & Security",
    ],
    architectureFlow: [
      { label: "Assessment Form", sublabel: "Applicant UI" },
      { label: "Auth & Validation", sublabel: "Spider-Sense Guard", highlight: "red" },
      { label: "Scoring Engine", sublabel: "Interest Rules", highlight: "gold" },
      { label: "Relational DB", sublabel: "Normalized Schema", highlight: "blue" },
    ],
    caseStudy: {
      problem: {
        en: "Job seekers in Sleman often browse hundreds of openings without knowing which career paths fit their interests. The agency needed a reliable backend to store vacancies, run a structured career self-assessment test, and match results safely across public applicants and agency admins.",
        id: "Pencari kerja di Sleman sering melihat banyak lowongan tanpa tahu jalur karir mana yang cocok dengan minat mereka. Instansi membutuhkan backend yang andal untuk menyimpan lowongan, menjalankan tes self-assessment minat karir, dan memetakan hasilnya secara aman bagi pelamar maupun admin.",
      },
      decisions: {
        en: [
          "Normalized relational tables separating applicants, assessment question banks, weighted scoring rules, and job categories so admins can update questionnaires without code changes.",
          "Isolated the self-assessment scoring logic into dedicated service classes so scoring rules can be tested independently from HTTP controllers.",
          "Applied strict request validation and role-based authorization boundaries between applicant submissions and agency admin dashboards.",
        ],
        id: [
          "Menormalisasi tabel relasional yang memisahkan data pelamar, bank soal self-assessment, bobot skor, dan kategori pekerjaan agar admin dapat memperbarui kuesioner tanpa ubah kode.",
          "Memisahkan logika penilaian self-assessment ke dalam service layer tersendiri agar aturan skor bisa diuji terpisah dari controller HTTP.",
          "Menerapkan validasi request ketat dan batasan otorisasi berbasis peran antara pelamar publik dan dashboard admin instansi.",
        ],
      },
      testingAndSecurity: {
        en: [
          "Wrote automated unit tests covering score calculation edge cases (ties, incomplete payloads, out-of-range answers).",
          "Enforced parameterized queries, CSRF/auth guards, and input sanitization across submission endpoints.",
          "Internal table names, credentials, and repository links are omitted here to respect agency confidentiality.",
        ],
        id: [
          "Menulis automated unit test untuk kasus batas perhitungan skor (nilai seri, payload tidak lengkap, jawaban di luar rentang).",
          "Menerapkan parameterized query, proteksi autentikasi, dan sanitasi input di seluruh endpoint pengiriman data.",
          "Nama tabel asli, kredensial, dan tautan repo internal tidak ditampilkan demi menjaga kerahasiaan instansi.",
        ],
      },
      outcomes: {
        en: [
          "Delivered a structured database schema and deterministic career-interest scoring backend ready for frontend integration.",
          "Reduced manual regression checks by covering core scoring and validation flows with automated tests.",
          "Established clear role separation between job seekers and agency administrators.",
        ],
        id: [
          "Menghasilkan skema database terstruktur dan backend penilaian minat karir yang deterministik untuk integrasi frontend.",
          "Mengurangi pengecekan regresi manual melalui automated test pada alur penilaian dan validasi utama.",
          "Menetapkan pemisahan hak akses yang jelas antara pencari kerja dan administrator instansi.",
        ],
      },
    },
  },
  {
    slug: "career-skill-job-matcher",
    category: "data-science",
    bounty: "฿ 350,000,000",
    visibility: "public",
    title: {
      en: "Career & Job Matching Recommendation Model",
      id: "Model Rekomendasi Pencocokan Skill & Lowongan",
    },
    summary: {
      en: "[Placeholder] NLP and similarity-based recommendation pipeline that compares applicant skill profiles against job descriptions and ranks the closest career openings.",
      id: "[Placeholder] Pipeline rekomendasi berbasis NLP dan kemiripan teks yang membandingkan profil keahlian pelamar dengan deskripsi lowongan untuk mengurutkan peluang yang paling relevan.",
    },
    role: {
      en: "Data Scientist (Personal Project)",
      id: "Data Scientist (Proyek Pribadi)",
    },
    metrics: ["0.87 F1-Score (Placeholder)", "TF-IDF + Cosine Similarity", "Python Pipeline"],
    stack: ["Python", "Pandas", "Scikit-Learn", "NLP / TF-IDF", "FastAPI"],
    architectureFlow: [
      { label: "Raw Job Posts", sublabel: "CSV / JSON" },
      { label: "Text Cleaning", sublabel: "Tokenize & Normalize" },
      { label: "TF-IDF Vectorizer", sublabel: "Feature Matrix", highlight: "gold" },
      { label: "Ranked Matches", sublabel: "Cosine Top-K", highlight: "blue" },
    ],
    caseStudy: {
      problem: {
        en: "[Placeholder] Keyword search misses relevant job openings when applicants and employers phrase the same technical skills differently. This project tests a lightweight NLP pipeline to rank vacancies by semantic overlap.",
        id: "[Placeholder] Pencarian kata kunci biasa sering melewatkan lowongan yang relevan saat pelamar dan perusahaan menuliskan nama skill secara berbeda. Proyek ini menguji pipeline NLP ringan untuk mengurutkan lowongan berdasarkan kemiripan konten.",
      },
      decisions: {
        en: [
          "Built a reproducible preprocessing pipeline (lowercasing, stopword filtering, skill synonym normalization) in Scikit-Learn.",
          "Chose TF-IDF with cosine similarity as a fast, interpretable baseline before testing heavier embedding models.",
          "Wrapped the trained vectorizer behind a simple FastAPI endpoint so web apps can request top-K job matches.",
        ],
        id: [
          "Membangun pipeline prapemrosesan yang reprodusibel (lowercasing, filter stopword, normalisasi sinonim skill) di Scikit-Learn.",
          "Memilih TF-IDF dengan cosine similarity sebagai baseline cepat dan mudah dijelaskan sebelum mencoba model embedding yang lebih berat.",
          "Membungkus vectorizer terlatih ke dalam endpoint FastAPI sederhana agar aplikasi web dapat meminta rekomendasi top-K.",
        ],
      },
      testingAndSecurity: {
        en: [
          "Evaluated ranking precision on a labeled validation split to avoid data leakage.",
          "Validated API payload size limits and schema types using Pydantic.",
        ],
        id: [
          "Mengevaluasi presisi peringkat pada data validasi berlabel untuk mencegah kebocoran data.",
          "Memvalidasi batas ukuran payload dan tipe skema API menggunakan Pydantic.",
        ],
      },
      outcomes: {
        en: [
          "[Placeholder] Reached 0.87 F1-Score on top-5 career category matching.",
          "Produced sub-50ms inference responses for single-profile queries.",
        ],
        id: [
          "[Placeholder] Mencapai 0.87 F1-Score pada pencocokan kategori karir top-5.",
          "Menghasilkan waktu inferensi di bawah 50ms untuk kueri profil tunggal.",
        ],
      },
    },
  },
  {
    slug: "predictive-analytics-dashboard",
    category: "data-science",
    bounty: "฿ 300,000,000",
    visibility: "public",
    title: {
      en: "Predictive Churn & Workforce Analytics Dashboard",
      id: "Dashboard Prediksi Tren & Analitik Data Tabular",
    },
    summary: {
      en: "[Placeholder] Tabular classification workflow and interactive dashboard built to spot attrition patterns and highlight the strongest driving features.",
      id: "[Placeholder] Alur klasifikasi data tabular dan dashboard interaktif untuk membaca pola tren serta menampilkan fitur yang paling memengaruhi hasil prediksi.",
    },
    role: {
      en: "Data Scientist & Analyst (Personal Project)",
      id: "Data Scientist & Analis (Proyek Pribadi)",
    },
    metrics: ["89% ROC-AUC (Placeholder)", "Feature Importance", "Interactive Charts"],
    stack: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "Streamlit / Plotly"],
    architectureFlow: [
      { label: "Tabular Dataset", sublabel: "SQL / CSV" },
      { label: "EDA & Feature Eng", sublabel: "Encoding & Scaling" },
      { label: "Classifier Model", sublabel: "Cross-Validated", highlight: "gold" },
      { label: "Analytics UI", sublabel: "Drivers & Risk", highlight: "red" },
    ],
    caseStudy: {
      problem: {
        en: "[Placeholder] Raw spreadsheets make it hard for non-technical stakeholders to see which factors actually correlate with customer or workforce drop-off. This project pairs a classification model with an interpretable dashboard.",
        id: "[Placeholder] Data mentah dalam spreadsheet menyulitkan pemangku kepentingan non-teknis melihat faktor apa yang benar-benar memicu penurunan. Proyek ini menggabungkan model klasifikasi dengan dashboard yang mudah dibaca.",
      },
      decisions: {
        en: [
          "Compared Logistic Regression, Random Forest, and gradient-boosted trees using stratified k-fold cross-validation.",
          "Handled class imbalance with class weights and evaluated ROC-AUC alongside precision-recall rather than raw accuracy.",
          "Surfaced feature importance rankings directly beside segment filters in the dashboard.",
        ],
        id: [
          "Membandingkan Logistic Regression, Random Forest, dan gradient-boosted trees menggunakan stratified k-fold cross-validation.",
          "Menangani ketidakseimbangan kelas dengan class weights serta mengevaluasi ROC-AUC dan precision-recall, bukan sekadar akurasi mentah.",
          "Menampilkan peringkat feature importance berdampingan dengan filter segmen di dashboard.",
        ],
      },
      testingAndSecurity: {
        en: [
          "Verified deterministic train/test split seeds and null-handling checks before model training.",
          "Sanitized uploaded CSV columns to reject malformed schemas.",
        ],
        id: [
          "Memverifikasi seed pemisahan train/test deterministik dan pengecekan nilai kosong sebelum pelatihan model.",
          "Memvalidasi kolom CSV yang diunggah untuk menolak skema yang tidak sesuai.",
        ],
      },
      outcomes: {
        en: [
          "[Placeholder] Achieved 89% ROC-AUC on holdout evaluation data.",
          "Turned notebook experiments into a shareable decision dashboard.",
        ],
        id: [
          "[Placeholder] Mencapai 89% ROC-AUC pada data evaluasi holdout.",
          "Mengubah eksperimen notebook menjadi dashboard keputusan yang mudah dibagikan.",
        ],
      },
    },
  },
  {
    slug: "fullstack-workflow-web-app",
    category: "full-stack",
    bounty: "฿ 250,000,000",
    visibility: "public",
    title: {
      en: "End-to-End API-Driven Web Application",
      id: "Aplikasi Web Full-Stack Berbasis REST API",
    },
    summary: {
      en: "[Placeholder] Full-stack web application combining a responsive Next.js interface with a custom REST API, relational database, and JWT authentication.",
      id: "[Placeholder] Aplikasi web full-stack yang memadukan antarmuka Next.js responsif dengan REST API kustom, database relasional, dan autentikasi JWT.",
    },
    role: {
      en: "Full Stack Developer (Personal Project)",
      id: "Full Stack Developer (Proyek Pribadi)",
    },
    metrics: ["Next.js + REST API", "JWT Auth Flow", "PostgreSQL Schema"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js / FastAPI", "PostgreSQL"],
    architectureFlow: [
      { label: "Next.js Client", sublabel: "Responsive UI" },
      { label: "REST API Layer", sublabel: "JWT Middleware", highlight: "blue" },
      { label: "Service Logic", sublabel: "CRUD & Rules", highlight: "gold" },
      { label: "PostgreSQL", sublabel: "Indexed Tables", highlight: "red" },
    ],
    caseStudy: {
      problem: {
        en: "[Placeholder] Built to demonstrate complete end-to-end delivery from responsive frontend components to authenticated backend endpoints and persistent database migrations.",
        id: "[Placeholder] Dibangun untuk menunjukkan pengerjaan menyeluruh dari komponen frontend responsif hingga endpoint backend terautentikasi dan migrasi database.",
      },
      decisions: {
        en: [
          "Defined shared TypeScript interfaces between API responses and UI views to catch contract mismatches at compile time.",
          "Implemented token-based authentication with HTTP-only cookie storage and clear error states.",
          "Added database indexes on frequently filtered columns to keep list queries fast.",
        ],
        id: [
          "Mendefinisikan antarmuka TypeScript bersama antara respons API dan tampilan UI untuk mencegah ketidakcocokan kontrak saat kompilasi.",
          "Menerapkan autentikasi berbasis token dengan penyimpanan cookie HTTP-only serta penanganan status error yang jelas.",
          "Menambahkan indeks database pada kolom yang sering difilter agar kueri daftar tetap cepat.",
        ],
      },
      testingAndSecurity: {
        en: [
          "Tested auth middleware and CRUD endpoints against unauthorized access attempts.",
          "Validated form payloads on both client and server layers.",
        ],
        id: [
          "Menguji middleware autentikasi dan endpoint CRUD terhadap percobaan akses tidak sah.",
          "Memvalidasi payload form di sisi klien maupun server.",
        ],
      },
      outcomes: {
        en: [
          "[Placeholder] Shipped a complete full-stack reference app with clean separation between UI, API, and database layers.",
        ],
        id: [
          "[Placeholder] Merilis aplikasi referensi full-stack lengkap dengan pemisahan bersih antara lapisan UI, API, dan database.",
        ],
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsList.find((project) => project.slug === slug);
}

