import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { StudioProvider } from "@/components/navigation/StudioProvider";
import { MobileQuickBar } from "@/components/navigation/MobileQuickBar";
import { GlassOrbsBackdrop } from "@/components/background/GlassOrbsBackdrop";
import { ParticleCloudSculpture } from "@/components/background/ParticleCloudSculpture";
import { PROFILE } from "@/data/profile";
import {
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
  SITE_URL,
  buildRootJsonLd,
} from "@/lib/seo";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070708" },
    { media: "(prefers-color-scheme: light)", color: "#dce0e7" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: PROFILE.name,
  title: {
    default: SITE_TITLE,
    template: `%s | ${PROFILE.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: PROFILE.name,
    locale: "en_IN",
    type: "profile",
    firstName: "Pingaksh",
    lastName: "Gaur",
    username: "PingakshGaur",
    images: [
      {
        url: "/opengraph-image?v=2",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image?v=2"],
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

const rootJsonLd = buildRootJsonLd();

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </head>
      <body className="min-h-screen pt-14 pb-24 antialiased lg:pt-0 lg:pb-0">
        <StudioProvider>
          <GlassOrbsBackdrop />
          <ParticleCloudSculpture />
          <div className="relative z-10">{children}</div>
          <MobileQuickBar />
        </StudioProvider>
        <Analytics />
      </body>
    </html>
  );
}
