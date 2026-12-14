import type { Metadata } from "next";
import { Suspense } from "react";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import HomeAnimations from "@/components/HomeAnimations";
import { eventsBreadcrumbSchema, eventsListSeo } from "@/data/events";
import { pageMetadata } from "@/lib/seo";
import EventsContent from "./EventsContent";
import styles from "./EventsPage.module.css";

export const metadata: Metadata = pageMetadata({
  title: eventsListSeo.title,
  description: eventsListSeo.description,
  path: "/events",
  image: bannerImages.events,
  imageAlt: "Accurate Pest Control events in UAE",
});

export default function EventsPage() {
  const breadcrumbSchema = eventsBreadcrumbSchema();

  return (
    <HomeAnimations>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <section
        className="relative w-full pt-5 has-[#mobile-navigation-menu]:z-[100]"
        data-gsap-section="hero"
      >
        <div className={styles.hero}>
          <BannerMedia
            src={bannerImages.events}
            alt="Industry conference and exhibition hall"
            priority
          />
          <h1 className={`${styles.heroTitle} z-10`} data-gsap-split>
            {eventsListSeo.h1}
          </h1>
        </div>
      </section>
      <Suspense
        fallback={
          <p className={styles.loadingState} role="status">
            Loading events...
          </p>
        }
      >
        <EventsContent />
      </Suspense>
    </HomeAnimations>
  );
}
