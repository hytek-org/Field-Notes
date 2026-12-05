import type { ReactNode } from "react";
import { StudioHeader } from "@/components/studio-header";

export const instant = false;

export default function StudioLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/20 text-foreground">
      <StudioHeader />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
