import type { Metadata } from "next";
import { Syne, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { StudioProvider } from "@/components/navigation/StudioProvider";
import { GlassOrbsBackdrop } from "@/components/background/GlassOrbsBackdrop";
import { ParticleCloudSculpture } from "@/components/background/ParticleCloudSculpture";
import { PROFILE } from "@/data/profile";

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
  title: `${PROFILE.name} — AI Systems, Software Dev & Product`,
  description: PROFILE.headline,
  openGraph: {
    title: `${PROFILE.name} — AI Systems, Software Dev & Product`,
    description: PROFILE.headline,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen antialiased">
        <StudioProvider>
          <GlassOrbsBackdrop />
          <ParticleCloudSculpture />
          <div className="relative z-10">{children}</div>
        </StudioProvider>
      </body>
    </html>
  );
}
