import type { Metadata } from "next";
import React from "react";
import { PROFILE } from "@/data/profile";
import { SITE_URL, buildResumeJsonLd } from "@/lib/seo";

const resumeTitle = `Resume — ${PROFILE.name}`;
const resumeUrl = `${SITE_URL}/resume`;

export const metadata: Metadata = {
  title: "Resume",
  description: PROFILE.resumeCopy.summary,
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    title: resumeTitle,
    description: PROFILE.resumeCopy.summary,
    url: resumeUrl,
    siteName: PROFILE.name,
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: resumeTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: resumeTitle,
    description: PROFILE.resumeCopy.summary,
    images: ["/opengraph-image"],
  },
};

const resumeJsonLd = buildResumeJsonLd();

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeJsonLd) }}
      />
      {children}
    </>
  );
}
