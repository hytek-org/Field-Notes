import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StudioHeader } from "@/components/studio-header";
import { requireEditor } from "@/lib/dal";

export const instant = false;
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function StudioLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  await requireEditor(lang);

  return (
    <div className="min-h-screen bg-muted/20 text-foreground">
      <StudioHeader />
      <main className="mx-auto max-w-350 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
