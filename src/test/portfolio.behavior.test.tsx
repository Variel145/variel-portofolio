import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { AppProviders } from "@/components/providers/AppProviders";
import Home from "@/app/page";
import { profileConfig } from "@/data/profile";

function renderHome() {
  return render(
    <AppProviders>
      <Home />
    </AppProviders>
  );
}

describe("Portfolio Behavioral Seams (PRD Testing Decisions)", () => {
  beforeEach(() => {
    document.documentElement.removeAttribute("data-theme");
  });

  it("filters Bounty Board projects by category and links each card to /projects/[slug]", async () => {
    const user = userEvent.setup();
    renderHome();

    // Default All (4)
    expect(screen.getAllByRole("link", { name: /Read Case Study/i })).toHaveLength(4);

    // Filter Backend (1)
    await user.click(screen.getByRole("tab", { name: /Backend \(1\)/i }));
    const backendLinks = screen.getAllByRole("link", { name: /Read Case Study/i });
    expect(backendLinks).toHaveLength(1);
    expect(backendLinks[0]).toHaveAttribute(
      "href",
      "/projects/disnaker-sleman-job-portal"
    );

    // Filter Data Science (2)
    await user.click(screen.getByRole("tab", { name: /Data Science \(2\)/i }));
    expect(screen.getAllByRole("link", { name: /Read Case Study/i })).toHaveLength(2);

    // Filter Full Stack (1)
    await user.click(screen.getByRole("tab", { name: /Full Stack \(1\)/i }));
    expect(screen.getAllByRole("link", { name: /Read Case Study/i })).toHaveLength(1);
  });

  it("toggles language between EN and ID without resetting active project filter", async () => {
    const user = userEvent.setup();
    renderHome();

    // Select Backend filter first
    await user.click(screen.getByRole("tab", { name: /Backend \(1\)/i }));
    expect(screen.getAllByRole("link", { name: /Read Case Study/i })).toHaveLength(1);

    // Toggle to Indonesian
    await user.click(screen.getByRole("button", { name: /Toggle language/i }));

    expect(
      screen.getByRole("heading", { name: /Halo, saya Variel Marasi Sirait/i })
    ).toBeInTheDocument();

    // Active Backend filter remains preserved
    expect(screen.getAllByRole("link", { name: /Baca Studi Kasus/i })).toHaveLength(1);
  });

  it("toggles Spider-Noir dark mode via the Straw Hat easter egg", async () => {
    const user = userEvent.setup();
    renderHome();

    const strawHatBtn = screen.getByRole("button", {
      name: /Toggle Spider-Noir Mode/i,
    });
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();

    await user.click(strawHatBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("spider-noir");

    await user.click(strawHatBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });

  it("validates contact form inputs, submits valid message, and supports Quick-Copy Email", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    renderHome();

    // Quick-Copy Email
    await user.click(screen.getByRole("button", { name: /Copy Email/i }));
    expect(writeText).toHaveBeenCalledWith(profileConfig.email);
    expect(screen.getByText(/Copied!/i)).toBeInTheDocument();

    // Reject empty submission
    await user.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /Please fill in your name, email, and message/i
    );

    // Reject invalid email
    await user.type(screen.getByLabelText(/^Name$/i), "Recruiter");
    await user.type(screen.getByLabelText(/^Email$/i), "not-an-email");
    await user.type(screen.getByLabelText(/^Message$/i), "Let's talk!");
    await user.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);

    // Accept valid submission
    await user.clear(screen.getByLabelText(/^Email$/i));
    await user.type(screen.getByLabelText(/^Email$/i), "hr@tech.io");
    await user.click(screen.getByRole("button", { name: /Send Message/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/Signal sent/i);
  });
});

