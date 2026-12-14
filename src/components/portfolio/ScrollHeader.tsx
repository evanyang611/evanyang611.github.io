"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./portfolio.module.css";

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export default function ScrollHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = header.current;
    const cover = document.getElementById("intro");
    if (!bar || !cover) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let height = Math.max(1, cover.offsetHeight);
    let frame = 0;
    let lastBar = -1;
    let lastCover = -1;
    const render = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const nav = motion.matches ? Number(y >= 40) : smoothstep((y - 12) / Math.min(240, height * .27));
      const title = motion.matches ? 1 : 1 - smoothstep((y - 12) / (height * .44));
      if (nav !== lastBar) {
        const inactive = nav < .68;
        if (inactive && !bar.inert && bar.contains(document.activeElement)) {
          document.getElementById("name")?.focus({ preventScroll: true });
        }
        bar.inert = inactive;
        bar.dataset.state = nav === 0 ? "hidden" : "visible";
        bar.style.setProperty("--nav-opacity", String(nav));
        lastBar = nav;
      }
      if (title !== lastCover) {
        cover.style.setProperty("--cover-opacity", String(title));
        lastCover = title;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };
    const resize = new ResizeObserver(() => {
      height = Math.max(1, cover.offsetHeight);
      schedule();
    });
    resize.observe(cover);
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pageshow", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pageshow", schedule);
      motion.removeEventListener("change", schedule);
      bar.style.removeProperty("--nav-opacity");
      cover.style.removeProperty("--cover-opacity");
      bar.dataset.state = "static";
      bar.inert = false;
    };
  }, []);

  return <header ref={header} data-state="static" className={styles.masthead}>
    <div className={styles.header}>{children}</div>
  </header>;
}
