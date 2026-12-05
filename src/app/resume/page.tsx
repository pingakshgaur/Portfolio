"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Mail, MapPin } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { SkillLogoGrid } from "@/components/resume/SkillLogoGrid";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-[1340px] px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Action Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          style={{ boxShadow: "var(--shadow-elevated)" }}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 font-mono text-xs text-[var(--fg-primary)] backdrop-blur-md transition hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <a
          href={PROFILE.links.cvPath}
          download="Pingaksh_Gaur_CV.pdf"
          style={{ boxShadow: "var(--shadow-elevated)" }}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-solid-bg)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-solid-fg)] transition hover:-translate-y-0.5 hover:opacity-90"
        >
          <Download className="h-4 w-4" />
          Download CV
        </a>
      </div>

      {/* Wide Landscape Liquid-Glass Resume Sheet (with unified cursor glare & 3D ridges) */}
      <LiquidGlassCard variant="bright" className="p-5 sm:p-7">
        {/* Landscape Header: Name Left | Contact & Brand Links Right */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--border-glass)] pb-5 lg:flex-row lg:items-center">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
              Data Science Undergrad · AI Systems, Software Dev &amp; Process Automation
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-2">
            <span
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-glass)] px-3 py-1.5 text-[var(--fg-secondary)]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              {PROFILE.links.email}
            </span>
            <span
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-glass)] px-3 py-1.5 text-[var(--fg-secondary)]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {PROFILE.location}
            </span>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#0d1117] px-3 py-1.5 text-white transition hover:border-white/50 hover:bg-[#161b22]"
            >
              <GitHubMark className="h-3.5 w-3.5 shrink-0" />
              github.com/PingakshGaur
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0A66C2] bg-[#0A66C2] px-3 py-1.5 text-white transition hover:bg-[#004182]"
            >
              <LinkedInMark className="h-3.5 w-3.5 shrink-0" />
              linkedin.com/in/PingakshGaur
            </a>
          </div>
        </header>

        {/* Compact Full-Width Summary Strip */}
        <section className="border-b border-[var(--border-glass)] py-4">
          <div className="flex flex-col gap-1.5 lg:flex-row lg:items-baseline lg:gap-5">
            <h2 className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              Summary
            </h2>
            <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
              Data Science undergraduate with practical experience in software development,
              debugging, and process automation. Proficient in Python, React, Django, PostgreSQL,
              and Git, with internship experience collaborating across HR, operations, and
              engineering teams to deliver technical solutions.
            </p>
          </div>
        </section>

        {/* Landscape 2-Column Body (Flush Top & Bottom Alignment) */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left Column (7 cols): Experience + Projects + Extra Curriculars */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Experience */}
            <section
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
            >
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Experience
              </h2>
              {PROFILE.experience.map((exp) => (
                <div key={exp.company} className="mt-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                      {exp.role} — {exp.company}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--fg-secondary)]">
                    Assisted in developing, enhancing, and maintaining the internal Applicant
                    Tracking System (ATS) to automate recruitment operations. Collaborated across
                    HR, Operations, and Engineering teams to ship workspace features, resolve
                    root-cause bugs through system testing, and author technical documentation and
                    operational workflow playbooks.
                  </p>
                </div>
              ))}
            </section>

            {/* Projects (Clean Split Columns with Hairline Divider — No Nested Boxes) */}
            <section
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
            >
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Projects
              </h2>
              <div className="mt-3.5 grid divide-y divide-[var(--border-glass)] md:grid-cols-2 md:divide-x md:divide-y-0">
                {PROJECTS.map((proj, idx) => (
                  <div
                    key={proj.slug}
                    className={
                      idx === 0
                        ? "pb-4 md:pr-5 md:pb-0"
                        : "pt-4 md:pt-0 md:pl-5"
                    }
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                          0{idx + 1} //
                        </span>
                        <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                          {proj.title}
                        </h3>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Live Preview"
                            aria-label={`Open ${proj.title} Live Preview`}
                            style={{
                              backgroundColor: "var(--preview-btn-bg)",
                              color: "var(--preview-btn-fg)",
                            }}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-black/15 transition hover:-translate-y-0.5 hover:brightness-105"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="GitHub Repository"
                          aria-label={`Open ${proj.title} GitHub Repository`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-[#0d1117] text-white transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-[#161b22]"
                        >
                          <GitHubMark className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <p className="mt-1.5 font-mono text-[10.5px] text-[var(--fg-muted)]">
                      {proj.stack.slice(0, 5).join(" · ")}
                    </p>

                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                      {proj.slug === "tatvax"
                        ? "Offline-resilient AI learning platform supporting 16 Indian languages (text, voice, and photo Q&A) grounded in school notes, powered by 12 AI providers plus a free offline study mode. Features role-based dashboards for students, teachers, and principals, a 62% lighter mobile PWA, and 210 automated tests."
                        : "Voice-controlled Python desktop assistant that automates everyday Windows tasks—launching apps, running web searches, managing system files, and controlling Spotify via natural speech. Uses offline-first pyttsx3 voice synthesis with configurable profiles and deterministic command guardrails."}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Extra Curriculars (Moved under Projects as a concise 2–3 line paragraph) */}
            <section
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
            >
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Extra Curriculars
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--fg-secondary)]">
                Actively coordinate and host technical competitions within the Presidency University
                tech club, strengthening event operations and team communication. Cleared internal
                qualification for Smart India Hackathon (SIH&apos;25) and built working solutions on
                real problem statements to win university hackathons with cash prizes.
              </p>
            </section>
          </div>

          {/* Right Column (5 cols): Skills & AI Tooling + Education (evenly balanced height) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Skills & AI Tooling (Official Symbol Logos per Category) */}
            <section
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="flex-1 rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
            >
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Skills &amp; AI Tooling
              </h2>
              <SkillLogoGrid />
            </section>

            {/* Education */}
            <section
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="flex-1 rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
            >
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Education
              </h2>
              <div className="mt-3.5 space-y-3.5">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-b border-[var(--border-glass)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="text-[13px] font-semibold text-[var(--fg-primary)]">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)]">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
