"use client";

import { useEffect, useMemo, useState } from "react";
import gsap from "gsap";
import {
  siReact,
  siJavascript,
  siTypescript,
  siOpenjdk,
  siSpringboot,
  siNodedotjs,
  siDocker,
  siMongodb,
  siPostgresql,
  siGit,
  siTailwindcss,
  siNextdotjs,
} from "simple-icons";
import { stopLenis, startLenis } from "@/lib/lenis";

const PRELOADER_KEY = "zp_preloader_shown";

const TECH_ICONS = [
  siReact,
  siJavascript,
  siTypescript,
  siOpenjdk,
  siSpringboot,
  siNodedotjs,
  siDocker,
  siMongodb,
  siPostgresql,
  siGit,
  siTailwindcss,
  siNextdotjs,
];

export function PreloaderGate() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let alreadyShown = true;
    try {
      alreadyShown = Boolean(sessionStorage.getItem(PRELOADER_KEY));
    } catch {}
    if (!alreadyShown) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(true);
    }
  }, []);

  if (!show) return null;
  return <Preloader onDone={() => setShow(false)} />;
}

function Preloader({ onDone }: { onDone: () => void }) {
  const ring = useMemo(
    () =>
      TECH_ICONS.map((_, i) => {
        const angle = (i / TECH_ICONS.length) * Math.PI * 2;
        const radius = 150;
        return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
      }),
    []
  );

  const scatter = useMemo(() => {
    if (typeof window === "undefined") return TECH_ICONS.map(() => ({ x: 0, y: 0 }));
    return TECH_ICONS.map(() => ({
      x: gsap.utils.random(-window.innerWidth / 2.4, window.innerWidth / 2.4),
      y: gsap.utils.random(-window.innerHeight / 2.4, window.innerHeight / 2.4),
    }));
  }, []);

  useEffect(() => {
    stopLenis();
    document.body.style.overflow = "hidden";

    const finish = () => {
      try {
        sessionStorage.setItem(PRELOADER_KEY, "1");
      } catch {}
      document.body.style.overflow = "";
      startLenis();
      onDone();
    };

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const tl = gsap.timeline({ onComplete: finish });
      tl.to(".pl-overlay", { opacity: 0, duration: 0.3 });
      return () => {
        tl.kill();
        document.body.style.overflow = "";
        startLenis();
      };
    }

    const icons = gsap.utils.toArray<HTMLElement>(".pl-icon");
    gsap.set(icons, {
      x: (i: number) => ring[i].x,
      y: (i: number) => ring[i].y,
    });

    const tl = gsap.timeline({ onComplete: finish });

    tl.from(icons, {
      x: (i: number) => scatter[i].x,
      y: (i: number) => scatter[i].y,
      opacity: 0,
      scale: 0.2,
      rotate: () => gsap.utils.random(-90, 90),
      duration: 0.9,
      stagger: 0.06,
      ease: "back.out(1.5)",
    })
      .fromTo(
        ".pl-mono",
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2.2)" },
        "-=0.3"
      )
      .fromTo(
        ".pl-loading",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4 },
        "-=0.2"
      )
      .to({}, { duration: 0.6 })
      .to(".pl-center", { opacity: 0, scale: 0.92, duration: 0.35, ease: "power2.in" })
      .to(".pl-panel-top", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "-=0.1")
      .to(".pl-panel-bottom", { yPercent: 100, duration: 0.85, ease: "power4.inOut" }, "<");

    return () => {
      tl.kill();
      document.body.style.overflow = "";
      startLenis();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="pl-overlay fixed inset-0 z-[100] overflow-hidden bg-[#0a0a0a]">
      <div className="pl-center absolute inset-0 z-10 flex flex-col items-center justify-center">
        <div className="relative h-[360px] w-[360px] flex items-center justify-center">
          {TECH_ICONS.map((icon, i) => (
            <TechIcon key={icon.title} icon={icon} index={i} />
          ))}

          <div className="pl-mono absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm flex items-center justify-center shadow-[0_0_60px_rgba(109,40,217,0.45)]">
                <span className="text-3xl font-bold tracking-tight text-white">
                  ZP<span className="text-primary">.</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pl-loading mt-4 flex items-center gap-3">
          <span className="text-xs font-medium tracking-[0.35em] text-zinc-400">
            LOADING
          </span>
          <span className="flex items-center gap-1">
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "120ms" }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: "240ms" }}
            />
          </span>
        </div>
      </div>

      <div className="pl-panel-top absolute top-0 left-0 right-0 h-1/2 bg-[#0a0a0a] pointer-events-none" />
      <div className="pl-panel-bottom absolute bottom-0 left-0 right-0 h-1/2 bg-[#0a0a0a] pointer-events-none" />
    </div>
  );
}

function TechIcon({
  icon,
  index,
}: {
  icon: (typeof TECH_ICONS)[number];
  index: number;
}) {
  const dark = icon.hex.toLowerCase() === "000000";
  const fill = dark ? "#d4d4d8" : `#${icon.hex}`;
  const color = dark ? "#d4d4d8" : `#${icon.hex}`;

  return (
    <div
      className="pl-icon absolute left-1/2 top-1/2 opacity-0 will-change-transform"
      style={{ width: 44, height: 44 }}
      data-index={index}
    >
      <svg
        viewBox="0 0 24 24"
        width={44}
        height={44}
        fill={fill}
        className="drop-shadow-[0_0_14px_rgba(167,139,250,0.35)]"
      >
        <path d={icon.path} />
      </svg>
      <span
        className="absolute left-1/2 -translate-x-1/2 top-full mt-1 text-[9px] font-medium uppercase tracking-wider whitespace-nowrap"
        style={{ color }}
        aria-hidden
      >
        {icon.title.replace("OpenJDK", "Java").replace("Next.js", "Next")}
      </span>
    </div>
  );
}
