"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { ComicPanel } from "@/components/comic/ComicPanel";
import { OnomatopoeiaPop } from "@/components/comic/OnomatopoeiaPop";
import { profileConfig } from "@/data/profile";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function Footer() {
  const { locale, t } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setValidationError(
        locale === "en"
          ? "Please fill in your name, email, and message."
          : "Mohon lengkapi nama, email, dan pesan terlebih dahulu."
      );
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setValidationError(
        locale === "en"
          ? "Please enter a valid email address."
          : "Mohon masukkan alamat email yang valid."
      );
      return;
    }

    setStatus("submitting");

    try {
      const endpoint = profileConfig.formspreeEndpoint;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        if (!res.ok) {
          throw new Error("Form submission failed");
        }
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      id="contact"
      className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-12 pb-16 border-t-[2.5px] border-[var(--ink)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Den Den Mushi Info & Quick Links */}
        <div className="lg:col-span-5 space-y-5">
          <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)]">
            DEN DEN MUSHI DISPATCH
          </span>
          <h2 className="font-display text-3xl sm:text-4xl tracking-wide pt-1">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            {t.contact.subtitle}
          </p>

          {/* Quick-Copy Email Control */}
          <div className="relative inline-flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="comic-btn inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs font-bold bg-[var(--bg-panel)] cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--spider-red)]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {copied ? t.contact.copied : `${t.contact.copyEmail}: ${profileConfig.email}`}
              </span>
            </button>
            <OnomatopoeiaPop
              text="SNAP!"
              visible={copied}
              color="gold"
              className="absolute -top-6 right-0"
            />
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold bg-[var(--bg-panel)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <a
              href={profileConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold bg-[var(--spider-blue)] text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 fill-current"
                aria-hidden="true"
              >
                <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h3.96v12H3V9Zm7.2 0h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.61c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.97V21H10.2V9Z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profileConfig.email}`}
              className="comic-btn inline-flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold bg-[var(--bg-panel)]"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <ComicPanel className="p-5 sm:p-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-bold mb-1.5"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Peter Parker / Monkey D. Luffy"
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border-2 border-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--spider-red)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-bold mb-1.5"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="recruiter@company.com"
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border-2 border-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--spider-red)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-bold mb-1.5"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    locale === "en"
                      ? "Tell me about the role or project..."
                      : "Ceritakan tentang posisi atau proyek yang ingin didiskusikan..."
                  }
                  className="w-full px-3 py-2 text-sm bg-[var(--bg-paper)] border-2 border-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--spider-red)]"
                />
              </div>

              {validationError && (
                <p
                  role="alert"
                  className="font-mono text-xs font-bold text-[var(--spider-red)]"
                >
                  {validationError}
                </p>
              )}

              {status === "success" && (
                <p
                  role="status"
                  className="font-mono text-xs font-bold px-3 py-2 bg-[var(--bounty-gold)] text-[#111111] border-2 border-[var(--ink)]"
                >
                  {locale === "en"
                    ? "Signal sent! Thanks for reaching out."
                    : "Pesan terkirim! Terima kasih sudah menghubungi saya."}
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="font-mono text-xs font-bold text-[var(--spider-red)]"
                >
                  {locale === "en"
                    ? "Could not send message right now. Please use Copy Email instead."
                    : "Gagal mengirim pesan saat ini. Silakan gunakan tombol Salin Email."}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="comic-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-[var(--spider-red)] text-white cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {status === "submitting"
                    ? locale === "en"
                      ? "Sending..."
                      : "Mengirim..."
                    : t.contact.sendButton}
                </span>
              </button>
            </form>
          </ComicPanel>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="mt-12 pt-6 border-t-2 border-dashed border-[var(--ink)]/30 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-[var(--ink-muted)]">
        <p>© 2026 {profileConfig.fullName}</p>
        <p>Comic Edition • Next.js + Tailwind + Framer Motion</p>
      </div>
    </footer>
  );
}

