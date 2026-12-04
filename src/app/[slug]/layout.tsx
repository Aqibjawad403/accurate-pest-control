import { Suspense, type ReactNode } from "react";
import { PestShellProvider } from "@/components/PestShellProvider";
import ServicesAnimations, {
  ServicesMotion,
} from "@/components/ServicesAnimations";
import ServicesDirectory from "@/components/ServicesDirectory";
import ServicesHero from "@/components/ServicesHero";
import {
  resolvePestSlug,
  resolveServiceSlug,
} from "@/data/pest-services";

const LEGACY_SECTOR_SLUGS = [
  "hotels-hospitality-sectors",
  "shopping-malls-sectors",
  "restaurants-sectors",
  "manufacturing-units-sectors",
  "hospitals-sectors",
  "commercial-buildings-sectors",
  "offices-sectors",
  "schools-sectors",
  "warehouse-sectors",
] as const;

/**
 * Shared shell stays mounted across slug changes. Sidebar clicks soft-swap
 * content via PestShellProvider (history.pushState) instead of Next routing.
 */
export default async function PestSlugLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isLegacy = (LEGACY_SECTOR_SLUGS as readonly string[]).includes(slug);
  const isDirectoryPage =
    !isLegacy &&
    Boolean(resolvePestSlug(slug) || resolveServiceSlug(slug));

  if (!isDirectoryPage) {
    return children;
  }

  return (
    <ServicesAnimations>
      <Suspense fallback={null}>
        <PestShellProvider initialPathname={`/${slug}`}>
          <ServicesHero />
          <ServicesDirectory />
          <ServicesMotion />
        </PestShellProvider>
      </Suspense>
      {children}
    </ServicesAnimations>
  );
}
