import type { Metadata } from "next";
import Link from "next/link";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import ContactSection from "@/components/ContactSection";
import HomeAnimations from "@/components/HomeAnimations";
import Services from "@/components/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pest Control Services in Dubai | Accurate Pest Control",
  description:
    "Professional pest control services in Dubai by Accurate Pest Control Services LLC. Residential, commercial, emergency, fumigation, and specialized treatments.",
  path: "/services",
  image: bannerImages.services,
  imageAlt: "Professional pest control services in Dubai",
});

export default function ServicesPage() {
  return (
    <HomeAnimations>
      <section
        className="relative w-full pt-5 has-[#mobile-navigation-menu]:z-[100]"
        data-gsap-section="hero"
      >
        <div className="relative h-[420px] w-full overflow-visible rounded-[28px] bg-[#005F13] max-sm:h-auto max-sm:pb-8 sm:rounded-[40px]">
          <BannerMedia
            src={bannerImages.services}
            alt="Professional pest control services"
            priority
          />
          <div className="hidden h-[120px] max-sm:block" aria-hidden="true" />

          <div className="absolute top-[270px] right-16 left-16 z-10 text-white max-sm:relative max-sm:top-auto max-sm:right-auto max-sm:left-auto max-sm:px-6">
            <h1 className="text-[55px] leading-none font-bold max-sm:text-[36px]">
              Services
            </h1>
            <p className="mt-3 text-[18px] leading-[var(--line-height-normal)] font-normal max-sm:text-[15px]">
              <Link href="/" className="transition-opacity hover:opacity-80">
                Home
              </Link>
              <span aria-hidden="true"> &gt; </span>
              <span aria-current="page">Services</span>
            </p>
          </div>
        </div>
      </section>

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
