import type { Metadata } from "next";
import { Syne, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { StudioProvider } from "@/components/navigation/StudioProvider";
import { MobileQuickBar } from "@/components/navigation/MobileQuickBar";
import { GlassOrbsBackdrop } from "@/components/background/GlassOrbsBackdrop";
import { ParticleCloudSculpture } from "@/components/background/ParticleCloudSculpture";
import { PROFILE } from "@/data/profile";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pingakshgaur.vercel.app";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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
