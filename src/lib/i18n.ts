export type Locale = "en" | "id";

export interface Dictionary {
  nav: {
    story: string;
    projects: string;
    arsenal: string;
    contact: string;
    downloadCv: string;
    noirTooltip: string;
  };
  hero: {
    issue: string;
    headline: string;
    subheadline: string;
    ctaProjects: string;
    ctaContact: string;
    wantedHeader: string;
    currentArc: string;
  };
  experience: {
    title: string;
    subtitle: string;
  };
  projects: {
    title: string;
    subtitle: string;
    filters: {
      all: string;
      dataScience: string;
      backend: string;
      fullStack: string;
    };
    viewCaseStudy: string;
    internalBadge: string;
  };
  skills: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    sendButton: string;
    copyEmail: string;
    copied: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      story: "Story",
      projects: "Bounty Board",
      arsenal: "Arsenal",
      contact: "Contact",
      downloadCv: "Download CV",
      noirTooltip: "Toggle Spider-Noir Mode",
    },
    hero: {
      issue: "ISSUE #01 • YOGYAKARTA, ID",
      headline:
        "Hi, I'm Variel Marasi Sirait. I build backend systems and data models that hold up in production.",
      subheadline:
        "7th-semester Information Systems student at Universitas Amikom Yogyakarta and Backend Developer intern at Disnaker Sleman. I focus on Data Science, Backend Engineering, and Full Stack web development.",
      ctaProjects: "Explore Bounty Board",
      ctaContact: "Contact Me",
      wantedHeader: "WANTED — FOR HIRE",
      currentArc: "CURRENT ARC: Intern @ Disnaker Sleman",
    },
    experience: {
      title: "Origin Story & Work Arc",
      subtitle: "Academic foundation and real-world engineering experience.",
    },
    projects: {
      title: "The Bounty Board",
      subtitle:
        "Selected engineering and data science work. Click any card for architecture notes and metrics.",
      filters: {
        all: "All",
        dataScience: "Data Science",
        backend: "Backend",
        fullStack: "Full Stack",
      },
      viewCaseStudy: "Read Case Study",
      internalBadge: "INTERNAL AGENCY PROJECT",
    },
    skills: {
      title: "Tech Arsenal",
      subtitle: "Tools and technologies grouped by engineering track.",
    },
    contact: {
      title: "Send a Signal",
      subtitle:
        "Open for Data Science, Backend, or Full Stack roles and freelance projects. Send a message below or copy my email directly.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      sendButton: "Send Message",
      copyEmail: "Copy Email",
      copied: "Copied!",
    },
  },
  id: {
    nav: {
      story: "Perjalanan",
      projects: "Proyek",
      arsenal: "Keahlian",
      contact: "Kontak",
      downloadCv: "Unduh CV",
      noirTooltip: "Aktifkan Mode Spider-Noir",
    },
    hero: {
      issue: "EDISI #01 • YOGYAKARTA, ID",
      headline:
        "Halo, saya Variel Marasi Sirait. Saya membangun sistem backend dan model data yang siap jalan di produksi.",
      subheadline:
        "Mahasiswa semester 7 Sistem Informasi di Universitas Amikom Yogyakarta dan magang Backend Developer di Disnaker Sleman. Fokus saya ada di Data Science, Backend Engineering, dan Full Stack web development.",
      ctaProjects: "Lihat Bounty Board",
      ctaContact: "Hubungi Saya",
      wantedHeader: "WANTED — FOR HIRE",
      currentArc: "ARC SAAT INI: Magang @ Disnaker Sleman",
    },
    experience: {
      title: "Perjalanan & Pengalaman",
      subtitle: "Fondasi akademik dan pengalaman rekayasa perangkat lunak nyata.",
    },
    projects: {
      title: "Papan Proyek (Bounty Board)",
      subtitle:
        "Proyek pilihan di bidang data dan backend. Klik kartu mana pun untuk melihat arsitektur dan metriknya.",
      filters: {
        all: "Semua",
        dataScience: "Data Science",
        backend: "Backend",
        fullStack: "Full Stack",
      },
      viewCaseStudy: "Baca Studi Kasus",
      internalBadge: "PROYEK INTERNAL INSTANSI",
    },
    skills: {
      title: "Keahlian & Teknologi",
      subtitle: "Perangkat dan teknologi yang dikelompokkan sesuai bidang.",
    },
    contact: {
      title: "Kirim Pesan",
      subtitle:
        "Terbuka untuk peluang kerja maupun proyek freelance di bidang Data Science, Backend, atau Full Stack. Kirim pesan di bawah atau salin email saya langsung.",
      nameLabel: "Nama",
      emailLabel: "Email",
      messageLabel: "Pesan",
      sendButton: "Kirim Pesan",
      copyEmail: "Salin Email",
      copied: "Tersalin!",
    },
  },
};

