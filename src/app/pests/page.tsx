import type { Metadata } from "next";
import Link from "next/link";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import ContactSection from "@/components/ContactSection";
import HomeAnimations from "@/components/HomeAnimations";
import Services, { HOME_PEST_CARD_MEDIA } from "@/components/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "General Pest Control Services in Dubai Get Free Inspection",
  description:
    "Best pest control services in Dubai by Accurate Pest Control Services LLC. General treatment for all common pests in homes and businesses. Free inspection.",
  path: "/pests",
  image: bannerImages.pests,
  imageAlt: "General pest control services in Dubai",
});

const PESTS_PAGE_CARD_MEDIA = {
  0: HOME_PEST_CARD_MEDIA[0], // Ants
  2: HOME_PEST_CARD_MEDIA[2], // Bed bugs
  3: HOME_PEST_CARD_MEDIA[3], // Rodents
};

export default function PestsPage() {
  return (
    <HomeAnimations>
      <section
        className="relative w-full pt-5 has-[#mobile-navigation-menu]:z-[100]"
        data-gsap-section="hero"
      >
        <div className="relative h-[420px] w-full overflow-visible rounded-[28px] bg-[#005F13] max-sm:h-auto max-sm:pb-8 sm:rounded-[40px]">
          <BannerMedia
            src={bannerImages.pests}
            alt="Pest control treatments for homes and businesses across Dubai"
            priority
          />
          <div className="hidden h-[120px] max-sm:block" aria-hidden="true" />

          <div className="absolute top-[270px] right-16 left-16 z-10 text-white max-sm:relative max-sm:top-auto max-sm:right-auto max-sm:left-auto max-sm:px-6">
            <h1 className="text-[55px] leading-none font-bold max-sm:text-[36px]">
              Pests & Services
            </h1>
            <p className="mt-3 text-[18px] leading-[var(--line-height-normal)] font-normal max-sm:text-[15px]">
              <Link href="/" className="transition-opacity hover:opacity-80">
                Home
              </Link>
              <span aria-hidden="true"> &gt; </span>
              <span aria-current="page">Pests & Services</span>
            </p>
          </div>
        </div>
      </section>

      <div data-gsap-section="services">
        <Services
          showViewAll={false}
          background="white"
          overlapCards
          overlapStyle="dividers"
          source="pests"
          badge="PESTS"
          title="Complete Pest Control Solutions for Every Environment"
          imageOverrides={PESTS_PAGE_CARD_MEDIA}
        />
      </div>
      <div data-gsap-section="services">
        <Services
          showViewAll={false}
          background="gray"
          overlapCards
          overlapStyle="dividers"
          source="services"
          badge="Services"
          title="Complete Pest Management Solutions"
          showNumbers={false}
          showTreatmentLabel={false}
        />
      </div>
      <ContactSection />
    </HomeAnimations>
  );
}
