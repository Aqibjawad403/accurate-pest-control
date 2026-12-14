import type { Metadata } from "next";
import { bannerImages } from "@/components/BannerMedia";
import SectorsScreen from "@/components/SectorsScreen";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Commercial Pest Control Services in Dubai Get Free Quote",
  description:
    "Commercial pest control in Dubai by Accurate Pest Control Services LLC. Skilled expert team for hotels, restaurants, offices, and warehouses. Free inspection.",
  path: "/sectors",
  image: bannerImages.sectors,
  imageAlt: "Commercial pest control services in Dubai",
});

export default function SectorsPage() {
  return <SectorsScreen />;
}
