import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import CareersForm from "@/components/CareersForm";
import HomeAnimations from "@/components/HomeAnimations";
import { pageMetadata } from "@/lib/seo";
import styles from "./CareersPage.module.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = pageMetadata({
  title: "Careers | Accurate Pest Control Services LLC",
  description:
    "Explore career opportunities and submit your application to Accurate Pest Control Services LLC.",
  path: "/careers",
  image: bannerImages.careers,
  imageAlt: "Careers at Accurate Pest Control Services LLC",
});

export default function CareersPage() {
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
            src={bannerImages.careers}
            alt="Professionals collaborating on career opportunities"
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
              Careers
            </h1>
            <p className="mt-3 text-[18px] leading-[var(--line-height-normal)] font-normal max-sm:text-[15px]">
              <Link href="/" className="transition-opacity hover:opacity-80">
                Home
              </Link>
              <span aria-hidden="true"> &gt; </span>
              <span aria-current="page">Careers</span>
            </p>
          </div>
        </div>
      </section>

      <main className={`${styles.main} ${inter.className}`}>
        <section className={styles.intro} aria-labelledby="careers-intro-title">
          <h2 id="careers-intro-title" className={styles.introTitle}>
            Your Career Starts Here
          </h2>
          <p className={styles.introDescription}>
            We&apos;re always looking for motivated and talented individuals to
            join our growing team. Submit your application and take the first
            step toward building a rewarding career with us.
          </p>
        </section>

        <section className={styles.formCard} aria-labelledby="career-form-title">
          <h2 id="career-form-title" className={styles.formTitle}>
            Let&apos;s Grow Together
          </h2>

          <CareersForm />
        </section>
      </main>
    </HomeAnimations>
  );
}
