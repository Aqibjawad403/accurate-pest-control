"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import BannerMedia, { bannerImages } from "@/components/BannerMedia";
import { usePestShell } from "@/components/PestShellProvider";
import {
  formatPestTypeName,
  getPestDisplayName,
  getPestHref,
  getPestShortName,
  pestTreatments,
  serviceOptions,
} from "@/data/pest-services";

export default function ServicesHero() {
  const { selection, openPest } = usePestShell();
  const copyRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const firstTitle = useRef(true);

  const pestIndex =
    selection.mode === "service" ? null : selection.pestIndex;
  const serviceIndex =
    selection.mode === "service" ? selection.serviceIndex : null;
  const typeIndex = selection.mode === "type" ? selection.typeIndex : null;

  const pest = pestIndex != null ? pestTreatments[pestIndex] : null;
  const service = serviceIndex != null ? serviceOptions[serviceIndex] : null;
  const types = pest?.types ?? [];
  const activeType = pest && typeIndex != null ? types[typeIndex] : null;

  const typeTitle = activeType ? formatPestTypeName(activeType.name) : null;
  const pestTitle = pest ? getPestDisplayName(pest.title) : null;
  const serviceTitle = service?.title ?? null;
  const bannerTitle = typeTitle ?? pestTitle ?? serviceTitle ?? "Services";
  // Subtype pages use type hero/image; pest pages use pest hero when set.
  const bannerImage =
    activeType?.heroImage ||
    activeType?.image ||
    pest?.heroImage ||
    (pest && !activeType ? bannerImages.services : null) ||
    service?.heroImage ||
    service?.image ||
    bannerImages.services;
  const bannerAlt =
    (activeType?.heroImage || activeType?.image
      ? activeType.heroAlt || activeType.alt || typeTitle
      : null) ||
    (pest?.heroImage ? pest.heroAlt || pest.alt || pestTitle : null) ||
    ((service?.heroImage || service?.image) && !pest
      ? service.heroAlt || service.alt
      : null) ||
    bannerTitle;

  const pestShort = pest ? getPestShortName(pest.title) : null;
  const pestCrumb = pestShort
    ? `${pestShort.endsWith("s") ? pestShort : `${pestShort}s`} (Treatment)`
    : null;

  useEffect(() => {
    if (firstTitle.current) {
      firstTitle.current = false;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const copy = copyRef.current;
    const media = mediaRef.current;
    if (!copy) return;

    const tween = gsap.timeline({ defaults: { ease: "power2.out" } });
    tween.fromTo(
      copy,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, clearProps: "transform" },
    );
    if (media) {
      tween.fromTo(
        media,
        { opacity: 0.35, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.55, clearProps: "transform" },
        0,
      );
    }

    return () => {
      tween.kill();
    };
  }, [bannerTitle, bannerImage]);

  return (
    <section
      className="relative w-full pt-5 has-[#mobile-navigation-menu]:z-[100]"
      data-gsap-section="hero"
    >
      <div
        className="relative h-[420px] w-full overflow-visible rounded-[28px] bg-[#005F13] max-sm:h-auto max-sm:pb-8 sm:rounded-[40px]"
        data-gsap-hero="shell"
      >
        <div
          ref={mediaRef}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
        >
          <BannerMedia
            key={bannerImage}
            src={bannerImage}
            alt={bannerAlt}
            priority
            overlayOpacity={70}
          />
        </div>
        <div className="hidden h-[120px] max-sm:block" aria-hidden="true" />

        <div
          ref={copyRef}
          className="absolute top-[270px] right-16 left-16 z-10 text-white max-sm:relative max-sm:top-auto max-sm:right-auto max-sm:left-auto max-sm:px-6"
          data-gsap-hero="copy"
        >
          <h1
            key={bannerTitle}
            className="text-[55px] leading-none font-bold max-sm:text-[32px] max-sm:leading-[1.1]"
            data-gsap-split
          >
            {bannerTitle}
          </h1>
          <p className="mt-3 text-[18px] leading-[var(--line-height-normal)] font-normal max-sm:text-[15px] max-sm:leading-[1.45]">
            <Link href="/" className="transition-opacity hover:opacity-80">
              Home
            </Link>
            <span aria-hidden="true"> &gt; </span>
            {activeType && pestCrumb != null && pestIndex != null ? (
              <>
                <Link
                  href="/pests"
                  className="transition-opacity hover:opacity-80"
                >
                  Pests
                </Link>
                <span aria-hidden="true"> &gt; </span>
                <a
                  href={getPestHref(pestIndex)}
                  className="transition-opacity hover:opacity-80"
                  onClick={(event) => {
                    event.preventDefault();
                    openPest(pestIndex);
                  }}
                >
                  {pestCrumb}
                </a>
                <span aria-hidden="true"> &gt; </span>
                <span aria-current="page">{typeTitle}</span>
              </>
            ) : pestTitle ? (
              <>
                <Link
                  href="/pests"
                  className="transition-opacity hover:opacity-80"
                >
                  Pests
                </Link>
                <span aria-hidden="true"> &gt; </span>
                <span aria-current="page">{pestCrumb ?? pestTitle}</span>
              </>
            ) : serviceTitle ? (
              <>
                <Link
                  href="/services"
                  className="transition-opacity hover:opacity-80"
                >
                  Services
                </Link>
                <span aria-hidden="true"> &gt; </span>
                <span aria-current="page">{serviceTitle}</span>
              </>
            ) : (
              <span aria-current="page">Services</span>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
