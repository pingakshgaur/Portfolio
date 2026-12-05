import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.name}`,
  description: PROFILE.resumeCopy.summary,
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
