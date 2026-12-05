import React from "react";
import { IdentityRail } from "@/components/studio/IdentityRail";
import { StudioWorkspace } from "@/components/studio/StudioWorkspace";

export default function HomePage() {
  return (
    <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[330px_minmax(0,1fr)] lg:py-8">
      <IdentityRail />
      <StudioWorkspace />
    </div>
  );
}
