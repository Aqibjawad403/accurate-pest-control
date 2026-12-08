"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, type KeyboardEvent } from "react";
import styles from "./DirectorySidebarList.module.css";

type SidebarItem = {
  title: string;
};

export default function DirectorySidebarList({
  items,
  activeIndex,
  onSelect,
}: {
  items: readonly SidebarItem[];
  activeIndex: number | null;
  onSelect: (index: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const liquidRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const prevActiveRef = useRef<number | null>(null);
  const animatingRef = useRef(false);
  const reduceMotionRef = useRef(false);

  const getItemY = (index: number) => {
    const item = itemRefs.current[index];
    const container = containerRef.current;
    if (!item || !container) return null;

    const button = item.querySelector("button");
    const target = button ?? item;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    return {
      y: targetRect.top - containerRect.top,
      height: targetRect.height,
    };
  };

  const placeLiquid = (index: number, animate: boolean) => {
    const liquid = liquidRef.current;
    const trail = trailRef.current;
    if (!liquid || !trail) return;

    const metrics = getItemY(index);
    if (!metrics) return;

    const { y, height } = metrics;
    const transform = `translate3d(0, ${y}px, 0)`;

    liquid.style.height = `${height}px`;
    trail.style.height = `${height}px`;

    if (!animate || reduceMotionRef.current) {
      animatingRef.current = false;
      liquid.classList.remove(styles.liquidMoving);
      trail.classList.remove(styles.trailMoving);
      liquid.style.transition = "none";
      trail.style.transition = "none";
      liquid.style.transform = transform;
      trail.style.transform = transform;
      void liquid.offsetWidth;
      liquid.style.transition = "";
      trail.style.transition = "";
      liquid.classList.add(styles.liquidReady);
      trail.classList.add(styles.liquidReady);
      return;
    }

    animatingRef.current = true;
    liquid.classList.add(styles.liquidReady);
    trail.classList.add(styles.liquidReady);
    liquid.classList.add(styles.liquidMoving);
    trail.classList.add(styles.trailMoving);
    liquid.style.transform = transform;
    trail.style.transform = transform;

    window.setTimeout(() => {
      animatingRef.current = false;
      liquid.classList.remove(styles.liquidMoving);
      trail.classList.remove(styles.trailMoving);
    }, 520);
  };

  useEffect(() => {
    reduceMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  useLayoutEffect(() => {
    if (activeIndex === null) {
      liquidRef.current?.classList.remove(styles.liquidReady);
      trailRef.current?.classList.remove(styles.liquidReady);
      prevActiveRef.current = null;
      return;
    }

    // Click already started the liquid move — don't snap/cancel it.
    if (prevActiveRef.current === activeIndex) {
      if (!animatingRef.current) {
        placeLiquid(activeIndex, false);
      }
      return;
    }

    const changed = prevActiveRef.current !== null;
    placeLiquid(activeIndex, changed);
    prevActiveRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      if (activeIndex === null || animatingRef.current) return;
      placeLiquid(activeIndex, false);
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [activeIndex]);

  const handleSelect = (index: number) => {
    if (index === activeIndex) return;
    placeLiquid(index, true);
    prevActiveRef.current = index;
    onSelect(index);
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    handleSelect(index);
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <span ref={trailRef} className={`${styles.liquid} ${styles.trail}`} aria-hidden>
        <span className={styles.liquidBlob} />
      </span>
      <span ref={liquidRef} className={styles.liquid} aria-hidden>
        <span className={styles.liquidBlob} />
      </span>

      <ul className={styles.list}>
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const isLast = index === items.length - 1;

          return (
            <li
              key={item.title}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={styles.item}
              data-gsap-sidebar-item
            >
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`${styles.button} ${isActive ? styles.buttonActive : ""}`}
              >
                <span className={styles.label}>{item.title}</span>
                <span className={styles.arrow} aria-hidden>
                  <Image
                    src={isActive ? "/arrow.svg" : "/arrow-white.svg"}
                    alt=""
                    width={12}
                    height={11}
                  />
                </span>
              </button>
              {!isLast ? <div className={styles.divider} /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
