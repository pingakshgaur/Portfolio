import React from "react";
import Link from "next/link";
import { IdentityRail } from "@/components/studio/IdentityRail";
import { StudioWorkspace } from "@/components/studio/StudioWorkspace";
import { PROFILE, PROJECTS } from "@/data/profile";
import { buildHomeJsonLd } from "@/lib/seo";

const homeJsonLd = buildHomeJsonLd();

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* Mobile-first semantic H1 (IdentityRail provides the visible desktop H1 on lg+) */}
      <h1 className="sr-only lg:hidden">
        {PROFILE.name} — AI Systems, Software Developer &amp; Data Science Portfolio
      </h1>
      {/* Crawlable static links so search engines discover every case study and resume from "/" */}
      <nav aria-label="Portfolio directory" className="sr-only">
        <Link href="/resume">{PROFILE.name} Resume</Link>
        {PROJECTS.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`}>
            {project.title} — {project.subtitle}
          </Link>
        ))}
      </nav>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[330px_minmax(0,1fr)] lg:py-8">
        <IdentityRail />
        <StudioWorkspace />
      </div>
    </>
  );
}
