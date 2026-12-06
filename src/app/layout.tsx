import type { Metadata } from "next";
import "./globals.css";
import { StudioProvider } from "@/components/navigation/StudioProvider";
import { MobileQuickBar } from "@/components/navigation/MobileQuickBar";
import { GlassOrbsBackdrop } from "@/components/background/GlassOrbsBackdrop";
import { ParticleCloudSculpture } from "@/components/background/ParticleCloudSculpture";
import { PROFILE } from "@/data/profile";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pingakshgaur.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PROFILE.name} — AI Systems, Software Dev & Product`,
  description: PROFILE.headline,
  openGraph: {
    title: `${PROFILE.name} — AI Systems, Software Dev & Product`,
    description: PROFILE.headline,
    url: SITE_URL,
    siteName: PROFILE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — AI Systems, Software Dev & Product`,
    description: PROFILE.headline,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  email: `mailto:${PROFILE.links.email}`,
  jobTitle: "AI Systems & Software Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Presidency University, Bengaluru",
  },
  sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
};

const themeInitScript = `try{if(localStorage.getItem("pg-portfolio-theme")==="light"){document.documentElement.classList.add("light-theme");}}catch(e){}`;

// Adaptive device-tier detection (runs before first paint): only genuinely low-end phones
// (<= 2GB RAM, <= 2 cores, Save-Data, or Reduced Motion) skip real-time backdrop-filter blur.
// Background chrome orbs & translucent glass styling stay 100% visible on ALL devices.
const perfTierScript = `try{var d=document.documentElement,n=navigator,m=window.matchMedia;localStorage.removeItem("pg-perf-tier");if(m&&m("(max-width: 1023px)").matches){var mem=n.deviceMemory||8,cores=n.hardwareConcurrency||8,c=n.connection||{},rm=m("(prefers-reduced-motion: reduce)").matches,stored=localStorage.getItem("pg-perf-tier-v2");if(stored==="lite"||mem<=2||cores<=2||c.saveData||rm){d.classList.add("perf-lite");}}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;600&family=Syne:wght@600;700;800&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: perfTierScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen pt-14 pb-24 antialiased lg:pt-0 lg:pb-0">
        <StudioProvider>
          <GlassOrbsBackdrop />
          <ParticleCloudSculpture />
          <div className="relative z-10">{children}</div>
          <MobileQuickBar />
        </StudioProvider>
      </body>
    </html>
  );
}
