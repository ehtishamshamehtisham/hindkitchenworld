"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapHomeEffects() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>("main section");
      sections.forEach((sec, index) => {
        if (index === 0) {
          gsap.from(sec.children, {
            y: 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
          return;
        }

        gsap.from(sec, {
          y: 12,
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sec,
            start: "top 98%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

