"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { stopLenis, startLenis } from "@/lib/lenis";

const PRELOADER_KEY = "zp_preloader_shown";

const WORDS = ["ZAID", "PATEL"];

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

    const tl = gsap.timeline({ onComplete: finish });

    tl.from(".pl-letter", {
      opacity: 0,
      y: 60,
      rotateX: -90,
      duration: 0.7,
      stagger: 0.05,
      ease: "power3.out",
    })
      .fromTo(
        ".pl-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.4, ease: "power2.inOut" },
        "-=0.4"
      )
      .fromTo(
        ".pl-sub",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.4"
      )
      .to({}, { duration: 0.5 })
      .to(".pl-center", { opacity: 0, scale: 0.95, duration: 0.35, ease: "power2.in" })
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
        <div className="flex items-center gap-4 md:gap-6">
          {WORDS.map((word) => (
            <span
              key={word}
              className="inline-block whitespace-nowrap text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            >
              {word.split("").map((ch, ci) => (
                <span
                  key={ci}
                  className="pl-letter inline-block text-white opacity-0 [transform-style:preserve-3d] [perspective:400px] drop-shadow-[0_0_25px_rgba(167,139,250,0.4)]"
                >
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </div>

        <div className="mt-8 w-[280px] md:w-[340px] h-[3px] rounded-full bg-white/10 overflow-hidden">
          <div className="pl-line h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
        </div>

        <p className="pl-sub mt-5 text-sm tracking-[0.3em] text-muted-foreground opacity-0 uppercase">
          Software Engineer
        </p>
      </div>

      <div className="pl-panel-top absolute top-0 left-0 right-0 h-1/2 bg-[#0a0a0a] pointer-events-none" />
      <div className="pl-panel-bottom absolute bottom-0 left-0 right-0 h-1/2 bg-[#0a0a0a] pointer-events-none" />
    </div>
  );
}
