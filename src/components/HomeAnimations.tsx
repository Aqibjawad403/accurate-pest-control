"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const HomeScopeContext =
  createContext<RefObject<HTMLElement | null> | null>(null);

/**
 * Animation shell. Pass `deferMotion` when GSAP must start inside a Suspense
 * boundary (e.g. pages with useSearchParams) so inline styles aren't applied
 * before those nodes hydrate — see HomeMotion.
 */
export default function HomeAnimations({
  children,
  deferMotion = false,
}: {
  children: ReactNode;
  deferMotion?: boolean;
}) {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <HomeScopeContext.Provider value={mainRef}>
      <main ref={mainRef} className="flex flex-1 flex-col">
        {children}
        {!deferMotion ? <HomeMotion /> : null}
      </main>
    </HomeScopeContext.Provider>
  );
}

/**
 * Mount inside the same Suspense boundary as useSearchParams consumers
 * (e.g. SectorsDirectory) so GSAP does not rewrite SSR markup pre-hydration.
 */
export function HomeMotion() {
  const scopeRef = useContext(HomeScopeContext);

  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      wheelMultiplier: 1.5,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh());

      /* Bugfree-style SplitText heading animation (style-3) */
      gsap.utils
        .toArray<HTMLElement>("[data-gsap-split]")
        .forEach((element) => {
          const split = SplitText.create(element, {
            type: "lines,words,chars",
            linesClass: "split-line",
          });

          gsap.set(element, { perspective: 400 });
          gsap.set(split.chars, { opacity: 0, x: 50 });

          const isHero = Boolean(element.closest("[data-gsap-section='hero']"));

          gsap.to(split.chars, {
            x: 0,
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1,
            ease: "back.out",
            stagger: 0.02,
            ...(isHero
              ? { delay: 0.45 }
              : {
                  scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true,
                  },
                }),
          });
        });

      /* Image wipe reveal like Bugfree at-animation-image-style-1 */
      gsap.utils
        .toArray<HTMLElement>("[data-gsap-reveal]")
        .forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            },
          );
        });

      const fromIf = (
        targets: gsap.TweenTarget | null | undefined,
        vars: gsap.TweenVars,
      ) => {
        const list = gsap.utils.toArray(targets ?? []);
        if (!list.length) return;
        gsap.from(list, vars);
      };

      const tlFromIf = (
        tl: gsap.core.Timeline,
        targets: gsap.TweenTarget | null | undefined,
        vars: gsap.TweenVars,
        position?: gsap.Position,
      ) => {
        const list = gsap.utils.toArray(targets ?? []);
        if (!list.length) return tl;
        return position === undefined
          ? tl.from(list, vars)
          : tl.from(list, vars, position);
      };

      /* Hero entrance — title handled by SplitText above */
      if (scope.querySelector("[data-gsap-hero='shell']")) {
        const heroShell = scope.querySelector<HTMLElement>(
          "[data-gsap-hero='shell']",
        );
        const heroNav = scope.querySelector<HTMLElement>(
          "[data-gsap-hero='nav']",
        );
        const heroBadge = scope.querySelector<HTMLElement>(
          "[data-gsap-hero='badge']",
        );
        const heroCopy = scope.querySelector<HTMLElement>(
          "[data-gsap-hero='copy']",
        );
        const heroButton = scope.querySelector<HTMLElement>(
          "[data-gsap-hero='button']",
        );

        const hero = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            // Hard guarantee: CTA never stays stuck invisible after remounts
            if (heroButton) {
              gsap.set(heroButton, {
                opacity: 1,
                visibility: "visible",
                clearProps: "transform",
              });
            }
          },
        });

        if (heroShell) {
          hero.fromTo(
            heroShell,
            { opacity: 0, scale: 1.04 },
            {
              opacity: 1,
              scale: 1,
              duration: 1.1,
              clearProps: "transform",
            },
          );
        }
        if (heroNav) {
          hero.fromTo(
            heroNav,
            { y: -40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              clearProps: "transform",
            },
            "-=0.75",
          );
        }
        if (heroBadge) {
          hero.fromTo(
            heroBadge,
            { x: -30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.55, clearProps: "transform" },
            "-=0.35",
          );
        }
        if (heroCopy) {
          hero.fromTo(
            heroCopy,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, clearProps: "transform" },
            "-=0.2",
          );
        }
        if (heroButton) {
          hero.fromTo(
            heroButton,
            { scale: 0.85, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              clearProps: "transform,opacity",
            },
            "-=0.35",
          );
        }
      }

      /* Scroll sections */
      gsap.utils
        .toArray<HTMLElement>("[data-gsap-section]")
        .forEach((section) => {
          const name = section.dataset.gsapSection;
          const trigger = { trigger: section, start: "top 82%", once: true };

          if (name === "certifications") {
            fromIf(section.querySelectorAll("[data-gsap-card]"), {
              scrollTrigger: trigger,
              y: 40,
              opacity: 0,
              scale: 0.94,
              stagger: 0.1,
              duration: 0.7,
              ease: "power3.out",
            });
          } else if (name === "about") {
            const countEls = gsap.utils.toArray<HTMLElement>(
              section.querySelectorAll("[data-gsap-count]"),
            );
            const aboutBadge = section.querySelector("[data-gsap-badge]");
            const aboutCopy = section.querySelector("[data-gsap-copy]");
            const aboutCards = section.querySelectorAll("[data-gsap-card]");

            const aboutTl = gsap.timeline({ scrollTrigger: trigger });

            if (aboutBadge) {
              aboutTl.from(aboutBadge, {
                x: -40,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
              });
            }
            if (aboutCopy) {
              aboutTl.from(
                aboutCopy,
                { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" },
                aboutBadge ? "-=0.35" : 0,
              );
            }
            if (aboutCards.length) {
              aboutTl.from(
                aboutCards,
                {
                  y: 50,
                  opacity: 0,
                  stagger: 0.12,
                  duration: 0.65,
                  ease: "power3.out",
                },
                aboutBadge || aboutCopy ? "-=0.3" : 0,
              );
            }
            if (countEls.length) {
              aboutTl.add(() => {
                countEls.forEach((el, index) => {
                  const end = Number(el.dataset.gsapCount ?? 0);
                  const suffix = el.dataset.gsapSuffix ?? "";
                  const proxy = { val: 0 };
                  el.textContent = `0${suffix}`;

                  gsap.to(proxy, {
                    val: end,
                    duration: 1.6,
                    delay: index * 0.12,
                    ease: "power2.out",
                    onUpdate: () => {
                      el.textContent = `${Math.round(proxy.val)}${suffix}`;
                    },
                  });
                });
              }, aboutCards.length ? "-=0.45" : 0);
            }
          } else if (name === "about-overview") {
            const aboutOverviewTl = gsap.timeline({ scrollTrigger: trigger });
            tlFromIf(aboutOverviewTl, section.querySelector("[data-gsap-copy]"), {
              y: 30,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
            });
            tlFromIf(
              aboutOverviewTl,
              section.querySelector("[data-gsap-action]"),
              { y: 24, opacity: 0, duration: 0.6, ease: "power3.out" },
              "-=0.25",
            );
          } else if (name === "principles") {
            fromIf(section.querySelectorAll("[data-gsap-card]"), {
              scrollTrigger: trigger,
              y: 55,
              opacity: 0,
              stagger: 0.16,
              duration: 0.8,
              ease: "power3.out",
            });
          } else if (name === "ceo-message") {
            fromIf(section.querySelectorAll("[data-gsap-copy]"), {
              scrollTrigger: trigger,
              y: 24,
              opacity: 0,
              stagger: 0.1,
              duration: 0.7,
              ease: "power3.out",
            });
          } else if (name === "services") {
            fromIf(section.querySelector("[data-gsap-badge]"), {
              scrollTrigger: trigger,
              scale: 0.75,
              opacity: 0,
              duration: 0.55,
              ease: "back.out(1.4)",
            });

            const overlapStack = section.querySelector(
              "[data-gsap-overlap-cards]",
            );
            if (overlapStack) {
              const cards = gsap.utils.toArray<HTMLElement>(
                overlapStack.querySelectorAll("[data-gsap-row]"),
              );

              cards.slice(0, -1).forEach((card, index) => {
                const nextCard = cards[index + 1];

                gsap.to(card, {
                  scale: 0.94,
                  transformOrigin: "center top",
                  ease: "none",
                  scrollTrigger: {
                    trigger: nextCard,
                    start: "top bottom",
                    end: () =>
                      `top ${
                        window.matchMedia("(max-width: 639px)").matches
                          ? 12
                          : 96 + (index + 1) * 12
                      }px`,
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                });
              });

              const refresh = () => ScrollTrigger.refresh();
              overlapStack.querySelectorAll("img").forEach((img) => {
                if (img.complete) return;
                img.addEventListener("load", refresh, { once: true });
              });
              requestAnimationFrame(refresh);
            } else {
              gsap.utils
                .toArray<HTMLElement>(
                  section.querySelectorAll("[data-gsap-row]"),
                )
                .forEach((row, index) => {
                  gsap.from(row, {
                    scrollTrigger: {
                      trigger: row,
                      start: "top 88%",
                      once: true,
                    },
                    x: index % 2 === 0 ? -60 : 60,
                    opacity: 0,
                    duration: 0.85,
                    ease: "power3.out",
                  });
                });
            }
          } else if (name === "how-it-works") {
            const howTl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true,
              },
            });
            const howCards = gsap.utils.toArray<HTMLElement>(
              section.querySelectorAll("[data-gsap-card]"),
            );
            const howNumbers = gsap.utils.toArray<HTMLElement>(
              section.querySelectorAll("[data-gsap-step-number]"),
            );

            tlFromIf(howTl, section.querySelector("[data-gsap-badge]"), {
              y: 20,
              opacity: 0,
              scale: 0.9,
              duration: 0.5,
              ease: "back.out(1.6)",
            });
            tlFromIf(
              howTl,
              section.querySelector("[data-gsap-copy]"),
              { y: 28, opacity: 0, duration: 0.65, ease: "power3.out" },
              "-=0.2",
            );
            if (howCards.length) {
              howTl.from(
                howCards,
                {
                  y: 60,
                  opacity: 0,
                  scale: 0.94,
                  filter: "blur(8px)",
                  duration: 0.85,
                  ease: "power3.out",
                  stagger: 0.16,
                  clearProps: "transform,filter",
                },
                "-=0.25",
              );
            }
            if (howNumbers.length) {
              howTl.from(
                howNumbers,
                {
                  scale: 0,
                  opacity: 0,
                  duration: 0.45,
                  ease: "back.out(1.8)",
                  stagger: 0.12,
                  clearProps: "transform",
                },
                "-=0.55",
              );
            }
            tlFromIf(
              howTl,
              section.querySelector("[data-gsap-cta]"),
              {
                y: 48,
                opacity: 0,
                duration: 0.75,
                ease: "power3.out",
                clearProps: "transform",
              },
              "-=0.15",
            );
            tlFromIf(
              howTl,
              section.querySelector("[data-gsap-action]"),
              {
                scale: 0.86,
                opacity: 0,
                duration: 0.5,
                ease: "back.out(1.5)",
                clearProps: "transform,opacity",
              },
              "-=0.35",
            );
          } else if (name === "team") {
            const teamCards = gsap.utils.toArray<HTMLElement>(
              section.querySelectorAll("[data-gsap-card]"),
            );

            const teamTl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true,
              },
            });

            // Home page omits description, so [data-gsap-copy] may be absent
            tlFromIf(teamTl, section.querySelector("[data-gsap-badge]"), {
              y: 20,
              opacity: 0,
              scale: 0.9,
              duration: 0.5,
              ease: "back.out(1.6)",
            });
            tlFromIf(
              teamTl,
              section.querySelectorAll("[data-gsap-copy]"),
              {
                y: 28,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
              },
              "-=0.2",
            );
            if (teamCards.length) {
              teamTl.from(
                teamCards,
                {
                  y: 70,
                  opacity: 0,
                  scale: 0.9,
                  filter: "blur(8px)",
                  duration: 0.9,
                  ease: "power3.out",
                  stagger: 0.16,
                  clearProps: "filter",
                },
                "-=0.25",
              );
            }
          } else if (name === "official-licenses") {
            const licensesTl = gsap.timeline({ scrollTrigger: trigger });
            tlFromIf(licensesTl, section.querySelector("[data-gsap-action]"), {
              y: 20,
              opacity: 0,
              duration: 0.55,
              ease: "power3.out",
            });
            tlFromIf(
              licensesTl,
              section.querySelectorAll("[data-gsap-card]"),
              {
                y: 40,
                opacity: 0,
                stagger: 0.12,
                duration: 0.7,
                ease: "power3.out",
              },
              "-=0.2",
            );
          } else if (name === "sectors-directory") {
            const sectorsTl = gsap.timeline({ scrollTrigger: trigger });
            tlFromIf(
              sectorsTl,
              section.querySelector("[data-gsap-sector-sidebar]"),
              {
                x: -45,
                opacity: 0,
                duration: 0.75,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "transform,opacity",
              },
            );
            tlFromIf(
              sectorsTl,
              section.querySelector("[data-gsap-sector-content]"),
              {
                x: 45,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out",
                immediateRender: false,
                clearProps: "transform,opacity",
              },
              "-=0.5",
            );
          } else if (name === "testimonials") {
            fromIf(section.querySelectorAll("[data-gsap-copy]"), {
              scrollTrigger: trigger,
              y: 36,
              opacity: 0,
              stagger: 0.12,
              duration: 0.7,
              ease: "power3.out",
            });
          } else if (name === "logos") {
            fromIf(section.querySelector("[data-gsap-logos]"), {
              scrollTrigger: trigger,
              y: 28,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
            });
          } else if (name === "clients") {
            const cards = gsap.utils.toArray<HTMLElement>(
              section.querySelectorAll("[data-gsap-card]"),
            );

            const clientsTl = gsap.timeline({ scrollTrigger: trigger });
            tlFromIf(clientsTl, section.querySelector("[data-gsap-badge]"), {
              y: 18,
              opacity: 0,
              scale: 0.92,
              duration: 0.5,
              ease: "back.out(1.6)",
            });
            tlFromIf(
              clientsTl,
              section.querySelector("[data-gsap-copy]"),
              { y: 28, opacity: 0, duration: 0.65, ease: "power3.out" },
              "-=0.2",
            );
            if (cards.length) {
              clientsTl.from(
                cards,
                {
                  opacity: 0,
                  y: 36,
                  scale: 0.88,
                  filter: "blur(10px)",
                  duration: 0.75,
                  ease: "power3.out",
                  stagger: {
                    amount: 1.15,
                    grid: "auto",
                    from: "start",
                  },
                },
                "-=0.25",
              );
            }
          } else if (name === "contact") {
            const contactTl = gsap.timeline({ scrollTrigger: trigger });
            tlFromIf(contactTl, section.querySelector("[data-gsap-badge]"), {
              y: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
            });
            tlFromIf(
              contactTl,
              section.querySelector("[data-gsap-copy]"),
              { y: 36, opacity: 0, duration: 0.75, ease: "power3.out" },
              "-=0.25",
            );
            tlFromIf(
              contactTl,
              section.querySelector("[data-gsap-card]"),
              { y: 50, opacity: 0, duration: 0.85, ease: "power3.out" },
              "-=0.45",
            );
          } else if (name === "insights") {
            fromIf(section.querySelector("[data-gsap-badge]"), {
              scrollTrigger: trigger,
              y: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
            });

            fromIf(section.querySelectorAll("[data-gsap-card]"), {
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true,
              },
              y: 55,
              opacity: 0,
              stagger: 0.14,
              duration: 0.8,
              ease: "power3.out",
            });
          }
        });
    }, scope);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      ctx.revert();
    };
  }, [scopeRef]);

  return null;
}
