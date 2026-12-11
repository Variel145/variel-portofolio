import type { Locale } from "@/lib/i18n";

export interface ExperienceItem {
  id: string;
  arcLabel: string;
  role: Record<Locale, string>;
  organization: string;
  period: Record<Locale, string>;
  summary: Record<Locale, string>;
  highlights: string[];
  accent: "red" | "blue";
}

export const experienceList: ExperienceItem[] = [
  {
    id: "disnaker-sleman",
    arcLabel: "ARC #01 • ACTIVE",
    role: {
      en: "Backend Developer Intern",
      id: "Magang Backend Developer",
    },
    organization: "Disnaker Sleman (Dinas Tenaga Kerja Kab. Sleman)",
    period: {
      en: "2026 – Present",
      id: "2026 – Sekarang",
    },
    summary: {
      en: "Building the backend for a public job portal featuring a career-interest self-assessment test. I designed the database schema, wrote the assessment scoring and matching logic, added automated tests, and handled authentication and input security checks.",
      id: "Membangun sisi backend untuk portal lowongan kerja publik yang dilengkapi fitur tes self-assessment minat karir. Saya merancang skema database, menulis logika penilaian dan pencocokan karir, membuat automated testing, serta menangani autentikasi dan keamanan input.",
    },
    highlights: [
      "Database Design",
      "Self-Assessment Logic",
      "Automated Testing",
      "Security Hardening",
    ],
    accent: "red",
  },
  {
    id: "amikom-yogyakarta",
    arcLabel: "ARC #02 • ORIGIN",
    role: {
      en: "Information Systems Student (Semester 7)",
      id: "Mahasiswa Sistem Informasi (Semester 7)",
    },
    organization: "Universitas Amikom Yogyakarta",
    period: {
      en: "2023 – Present",
      id: "2023 – Sekarang",
    },
    summary: {
      en: "Studying enterprise information systems, relational database modeling, Python data analysis, and end-to-end web development through coursework and applied lab projects.",
      id: "Mempelajari sistem informasi enterprise, pemodelan database relasional, analisis data dengan Python, serta pengembangan web end-to-end melalui perkuliahan dan proyek praktikum.",
    },
    highlights: [
      "Data Science & ML",
      "System Analysis",
      "REST API Design",
      "Full Stack Web",
    ],
    accent: "blue",
  },
];

