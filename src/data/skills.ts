import type { Locale } from "@/lib/i18n";

export interface SkillGroup {
  id: string;
  badge: string;
  title: Record<Locale, string>;
  accent: "gold" | "red" | "blue";
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "data-science",
    badge: "DEVIL FRUIT • DATA",
    title: {
      en: "Data Science & Machine Learning",
      id: "Data Science & Machine Learning",
    },
    accent: "gold",
    items: [
      "Python",
      "Pandas & NumPy",
      "Scikit-Learn",
      "SQL & Data Modeling",
      "Exploratory Data Analysis",
      "Data Visualization",
    ],
  },
  {
    id: "backend-security",
    badge: "SPIDER-SENSE • BACKEND",
    title: {
      en: "Backend & Security",
      id: "Backend & Keamanan",
    },
    accent: "red",
    items: [
      "Relational DB Design",
      "REST API Architecture",
      "Business & Scoring Logic",
      "Unit & Integration Testing",
      "Auth & Role-Based Access",
      "Input Validation & Hardening",
    ],
  },
  {
    id: "fullstack-tools",
    badge: "WEB-SHOOTERS • FULL STACK",
    title: {
      en: "Full Stack & Engineering Tools",
      id: "Full Stack & Perangkat",
    },
    accent: "blue",
    items: [
      "Next.js & React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Git & GitHub",
      "Docker",
    ],
  },
];

