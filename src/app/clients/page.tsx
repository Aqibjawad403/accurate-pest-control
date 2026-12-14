import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import HomeAnimations from "@/components/HomeAnimations";
import { clientLogos } from "@/data/client-logos";
import { pageMetadata } from "@/lib/seo";
import styles from "./ClientsDirectory.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Pest Control Clients in Dubai Trusted by Leading Brands",
  description:
    "Brands trust Accurate Pest Control Services LLC for treatment. Our pest control clients in Dubai include hotels, restaurants, offices, warehouses, and more.",
  path: "/clients",
  image: bannerImages.clients,
  imageAlt: "Trusted pest control clients in Dubai",
});

export default function ClientsPage() {
  return (
    <HomeAnimations>
      <section
        className="relative w-full pt-5 has-[#mobile-navigation-menu]:z-[100]"
        data-gsap-section="hero"
      >
        <div
          className="relative h-[420px] w-full overflow-visible rounded-[28px] bg-[#005F13] max-sm:h-auto max-sm:pb-8 sm:rounded-[40px]"
          data-gsap-hero="shell"
        >
          <BannerMedia
            src={bannerImages.clients}
            alt="Business partners shaking hands"
            priority
          />
          <div className="hidden h-[120px] max-sm:block" aria-hidden="true" />

          <div
            className="absolute top-[270px] right-16 left-16 z-10 text-white max-sm:relative max-sm:top-auto max-sm:right-auto max-sm:left-auto max-sm:px-6"
            data-gsap-hero="copy"
          >
            <h1
              className="text-[55px] leading-none font-bold max-sm:text-[36px]"
              data-gsap-split
            >
              Our Clients
            </h1>
            <p className="mt-3 text-[18px] leading-[var(--line-height-normal)] font-normal max-sm:text-[15px]">
              <Link href="/" className="transition-opacity hover:opacity-80">
                Home
              </Link>
              <span aria-hidden="true"> &gt; </span>
              <span aria-current="page">Clients</span>
            </p>
          </div>
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="clients-heading"
        data-gsap-section="clients"
      >
        <div className={styles.intro}>
          <span className={styles.badge} data-gsap-badge>
            Trusted Partnerships
          </span>
          <h2 className={styles.heading} id="clients-heading" data-gsap-split>
            Organizations That Trust Us
          </h2>
          <p className={styles.description} data-gsap-copy>
            We are proud to protect the people, places, and businesses of our
            clients across the UAE.
          </p>
        </div>

        <div className={styles.logoGrid} aria-label="Client logos">
          {clientLogos.map((logo) => (
            <div
              className={`${styles.logoCell} image-zoom`}
              key={logo.image}
              data-gsap-card
            >
              <Image
                src={`/clients/${logo.image}.webp`}
                alt={logo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className={styles.logo}
              />
            </div>
          ))}
        </div>
      </section>
    </HomeAnimations>
  );
}
