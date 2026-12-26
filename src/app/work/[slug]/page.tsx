import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Scale,
  Sparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { SITE_URL, buildProjectJsonLd } from "@/lib/seo";
import { InteractiveArchitecture } from "@/components/case-study/InteractiveArchitecture";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  const pageUrl = `${SITE_URL}/work/${project.slug}`;
  const pageTitle = `${project.title} — ${PROFILE.name}`;
  const description = project.resumeSummary ?? project.summary;

  return {
    title: project.title,
    description,
    keywords: [project.title, project.category, ...project.stack, PROFILE.name],
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: pageUrl,
      siteName: PROFILE.name,
      locale: "en_IN",
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const otherProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const projectJsonLd = buildProjectJsonLd(project);

  return (
    <article className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      {/* Top Action Bar */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <Link
          href="/#projects"
          className="btn-3d-raised inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-xs text-[var(--fg-primary)] backdrop-blur-md"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
          <span>Back</span>
        </Link>

        <div className="flex min-w-0 items-center gap-2.5">
          {otherProject && (
            <Link
              href={`/work/${otherProject.slug}`}
              className="btn-3d-raised inline-flex min-w-0 items-center gap-1.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] px-3 py-2 font-mono text-xs text-[var(--fg-secondary)] backdrop-blur-md hover:text-[var(--fg-primary)]"
            >
              <span className="truncate">{otherProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          )}
        </div>
      </div>

      {/* Wide Landscape Visual Architecture Sheet */}
      <LiquidGlassCard variant="bright" className="overflow-visible p-5 sm:p-7 lg:overflow-hidden">
        {/* Landscape Header: Title & Stack Left | Visual Metrics + Top-Right Icon-Only GitHub */}
        <header className="relative flex flex-col justify-between gap-5 border-b border-[var(--border-glass)] pb-5 lg:flex-row lg:items-end">
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass)] px-2.5 py-0.5 text-[var(--fg-primary)]"
                >
                  <Sparkles className="h-3 w-3" />
                  {project.category}
                </span>
                <span className="text-[var(--fg-muted)]">{project.timeframe}</span>
                <span className="hidden text-[var(--fg-subtle)] sm:inline">·</span>
                <span className="text-[var(--fg-secondary)]">{project.role}</span>
              </div>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open GitHub Repository"
                  aria-label="Open GitHub Repository"
                  className="btn-3d-raised inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#0d1117] text-white hover:border-white/50 hover:bg-[#161b22] lg:hidden"
                >
                  <GitHubMark className="h-4.5 w-4.5" />
                </a>
              )}
            </div>

            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-1 text-sm text-[var(--fg-muted)]">{project.subtitle}</p>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="rounded-lg border border-[var(--border-glass)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right: 3-Column Single-Row Visual Metric Tiles + Desktop GitHub */}
          <div className="flex items-center gap-2.5 lg:shrink-0">
            <div className="grid w-full grid-cols-3 gap-1.5 sm:gap-2 lg:w-auto">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] px-2 py-2 text-left sm:px-3.5 sm:py-2.5 lg:bg-[var(--surface-inset)] lg:backdrop-blur-md"
                >
                  <p className="font-mono text-[8.5px] leading-tight uppercase tracking-wide text-[var(--fg-secondary)] sm:text-[10px] sm:tracking-wider">
                    {m.label}
                  </p>
                  <p className="mt-1 font-display text-[12px] leading-tight font-bold text-[var(--fg-primary)] sm:mt-0.5 sm:text-base">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open GitHub Repository"
                aria-label="Open GitHub Repository"
                className="btn-3d-raised hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#0d1117] text-white hover:border-white/50 hover:bg-[#161b22] lg:inline-flex"
              >
                <GitHubMark className="h-5 w-5" />
              </a>
            )}
          </div>
        </header>

        {/* MOBILE (< lg): Fan-Stacked Interactive System Pipeline right above 01 · The Challenge */}
        <div className="mt-5 lg:hidden">
          <InteractiveArchitecture
            nodes={project.architecture}
            title="Interactive System Pipeline"
            embedded
          />
        </div>

        {/* Visual 3-Step Story Strip (Problem → Build → Impact) */}
        <section className="mt-5 grid gap-3.5 md:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-primary)]">
              <Compass className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
              01 · The Challenge
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {project.tldr.problem}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-primary)]">
              <Wrench className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
              02 · What I Built
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {project.tldr.solution}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-primary)]">
              <Zap className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
              03 · Real Impact
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {project.tldr.impact}
            </p>
          </div>
        </section>

        {/* Landscape 2-Column Main Body: Interactive Visual Architecture Left (lg+) | Trade-offs & Outcomes Right */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left (7 cols, Desktop lg+): Interactive Visual System Pipeline */}
          <div className="hidden lg:col-span-7 lg:block">
            <InteractiveArchitecture
              nodes={project.architecture}
              title="Interactive System Pipeline"
              embedded
            />
          </div>

          {/* Right (5 cols): Key Engineering Trade-offs + Verified Outcomes */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <section className="flex-1 rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 sm:p-5 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                <Scale className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                Key Design Decisions
              </div>
              <div className="mt-3 space-y-3">
                {project.tradeoffs.map((t) => (
                  <div
                    key={t.title}
                    className="border-b border-[var(--border-glass)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-xs font-semibold text-[var(--fg-primary)]">{t.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                      {t.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 sm:p-5 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Key Outcomes
              </p>
              <ul className="mt-2.5 space-y-2">
                {project.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--torch-blue)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </LiquidGlassCard>
    </article>
  );
}
