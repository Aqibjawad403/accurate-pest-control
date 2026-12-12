"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LOGO_REVEAL_SVG } from "@/components/logo-reveal-markup";
import styles from "./LogoReveal.module.css";

const SESSION_KEY = "accurate-logo-reveal-seen";

function prepareStrokeDraw(paths: SVGPathElement[]) {
  paths.forEach((path) => {
    const length = path.getTotalLength();
    const fill = path.getAttribute("fill") || "#000";
    path.dataset.fill = fill;
    gsap.set(path, {
      fill: "transparent",
      stroke: fill,
      strokeWidth: 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeDasharray: length,
      strokeDashoffset: length,
    });
  });
}

export default function LogoReveal() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [visible, setVisible] = useState(true);

  const dismiss = () => {
    timelineRef.current?.kill();
    timelineRef.current = null;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    document.documentElement.style.removeProperty("overflow");
    setVisible(false);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        setVisible(false);
        return;
      }
    } catch {
      /* private mode — still play once */
    }

    const overlay = overlayRef.current;
    const stage = stageRef.current;
    if (!overlay || !stage) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const finish = () => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      document.documentElement.style.removeProperty("overflow");
      setVisible(false);
    };

    if (reducedMotion) {
      finish();
      return;
    }

    document.documentElement.style.overflow = "hidden";

    const shieldOuter = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="shield-outer"] path',
    );
    const shieldInner = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="shield-inner"] path',
    );
    const iconGroup = stage.querySelector<SVGGElement>('[data-logo="icon"]');
    const accurate = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="accurate"] path',
    );
    const pestControl = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="pest-control"] path',
    );
    const services = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="services"] path',
    );
    const registered = stage.querySelectorAll<SVGPathElement>(
      '[data-logo="registered"] path',
    );

    prepareStrokeDraw([...shieldOuter, ...shieldInner]);

    if (iconGroup) {
      gsap.set(iconGroup, {
        opacity: 0,
        scale: 0.55,
        transformOrigin: "76px 85px",
      });
    }
    gsap.set([accurate, pestControl, services, registered], {
      opacity: 0,
      y: 10,
    });
    gsap.set(stage, { opacity: 1 });

    const fillIn = (paths: NodeListOf<SVGPathElement> | SVGPathElement[]) => {
      const list = Array.from(paths);
      list.forEach((path) => {
        gsap.to(path, {
          fill: path.dataset.fill || path.getAttribute("stroke") || "#000",
          strokeOpacity: 0,
          duration: 0.1,
          ease: "power2.out",
        });
      });
    };

    /* Total splash ≈ 1s (reveal + brief hold + fade) */
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.15,
          ease: "power2.inOut",
          onComplete: finish,
        });
      },
    });
    timelineRef.current = tl;

    tl.to(shieldOuter, {
      strokeDashoffset: 0,
      duration: 0.28,
      ease: "power2.inOut",
    })
      .to(
        shieldInner,
        {
          strokeDashoffset: 0,
          duration: 0.22,
          ease: "power2.inOut",
        },
        "-=0.14",
      )
      .add(() => fillIn([...shieldOuter, ...shieldInner]))
      .to(
        iconGroup,
        {
          opacity: 1,
          scale: 1,
          duration: 0.12,
          ease: "back.out(1.4)",
        },
        "-=0.02",
      )
      .to(
        accurate,
        {
          opacity: 1,
          y: 0,
          duration: 0.08,
          stagger: 0.012,
          ease: "power2.out",
        },
        "-=0.04",
      )
      .to(
        pestControl,
        {
          opacity: 1,
          y: 0,
          duration: 0.06,
          stagger: 0.008,
          ease: "power2.out",
        },
        "-=0.02",
      )
      .to(
        [...services, ...registered],
        {
          opacity: 1,
          y: 0,
          duration: 0.06,
          stagger: 0.005,
          ease: "power2.out",
        },
        "-=0.02",
      )
      .to({}, { duration: 1 });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      timelineRef.current?.kill();
      timelineRef.current = null;
      document.documentElement.style.removeProperty("overflow");
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      role="dialog"
      aria-label="Accurate Pest Control logo animation"
      aria-live="polite"
    >
      <div
        ref={stageRef}
        className={styles.stage}
        dangerouslySetInnerHTML={{ __html: LOGO_REVEAL_SVG }}
      />
      <button type="button" className={styles.skip} onClick={dismiss}>
        Skip
      </button>
    </div>
  );
}
