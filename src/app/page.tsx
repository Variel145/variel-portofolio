import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ExperienceSection />

        {/* Placeholders for Tahap 3 & Tahap 4 sections */}
        <section
          id="projects"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t-[2.5px] border-[var(--ink)]"
        >
          <div className="comic-panel p-6 text-center font-mono text-sm text-[var(--ink-muted)]">
            Bounty Board (4 Projects + /projects/[slug]) — coming in Tahap 3
          </div>
        </section>

        <section
          id="arsenal"
          className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t-[2.5px] border-[var(--ink)]"
        >
          <div className="comic-panel p-6 text-center font-mono text-sm text-[var(--ink-muted)]">
            Tech Arsenal & Den Den Mushi Contact — coming in Tahap 4
          </div>
        </section>
      </main>
    </div>
  );
}
