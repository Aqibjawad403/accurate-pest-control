import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bannerImages } from "@/components/BannerMedia";
import LegacySectorRedirect from "@/components/LegacySectorRedirect";
import {
  formatPestTypeName,
  getAllPestPageSlugs,
  getListingBlurb,
  getPestDisplayName,
  getPestTypeParagraphs,
  pestTreatments,
  resolvePestSlug,
  resolveServiceSlug,
  serviceOptions,
} from "@/data/pest-services";
import { pageMetadata, SITE_NAME, truncateMeta } from "@/lib/seo";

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

export function generateStaticParams() {
  return [...getAllPestPageSlugs(), ...LEGACY_SECTOR_SLUGS].map((slug) => ({
    slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if ((LEGACY_SECTOR_SLUGS as readonly string[]).includes(slug)) {
    return pageMetadata({
      title: `Pest Control Sectors | ${SITE_NAME}`,
      description:
        "Commercial pest control solutions across hotels, restaurants, offices, warehouses, and more across the UAE.",
      path: `/${slug}`,
      image: bannerImages.sectors,
    });
  }

  const pestMatch = resolvePestSlug(slug);
  if (pestMatch) {
    const pest = pestTreatments[pestMatch.pestIndex];
    if (!pest) {
      return { title: SITE_NAME };
    }

    if (pestMatch.typeIndex != null) {
      const type = pest.types?.[pestMatch.typeIndex];
      if (!type) {
        return { title: SITE_NAME };
      }
      const typeName = formatPestTypeName(type.name);
      const description = truncateMeta(
        getPestTypeParagraphs(pest, type)[0] || getListingBlurb(pest),
      );
      return pageMetadata({
        title: `${typeName} Control in Dubai | ${SITE_NAME}`,
        description,
        path: `/${slug}`,
        image:
          type.heroImage ||
          type.image ||
          pest.heroImage ||
          pest.image ||
          bannerImages.pests,
        imageAlt: type.heroAlt || type.alt || `${typeName} control in Dubai`,
      });
    }

    const pestName = getPestDisplayName(pest.title);
    return pageMetadata({
      title: `${pestName} Control in Dubai | ${SITE_NAME}`,
      description: truncateMeta(getListingBlurb(pest)),
      path: `/${slug}`,
      image: pest.heroImage || pest.image || bannerImages.pests,
      imageAlt: pest.heroAlt || pest.alt || `${pestName} control in Dubai`,
    });
  }

  const serviceMatch = resolveServiceSlug(slug);
  if (serviceMatch) {
    const service = serviceOptions[serviceMatch.serviceIndex];
    if (!service) {
      return { title: SITE_NAME };
    }
    return pageMetadata({
      title: `${service.title} in Dubai | ${SITE_NAME}`,
      description: truncateMeta(getListingBlurb(service)),
      path: `/${slug}`,
      image: service.heroImage || service.image || bannerImages.services,
      imageAlt:
        service.heroAlt || service.alt || `${service.title} in Dubai`,
    });
  }

  return { title: SITE_NAME };
}

export default async function PestSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if ((LEGACY_SECTOR_SLUGS as readonly string[]).includes(slug)) {
    return <LegacySectorRedirect />;
  }
  const serviceMatch = resolveServiceSlug(slug);
  if (!serviceMatch && !resolvePestSlug(slug)) {
    notFound();
  }

  // UI lives in the shared [slug] layout so sidebar navigations stay mounted.
  return null;
}
