"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Make every animated element visible, whatever state an animation left it in. */
function showAll() {
  document.querySelectorAll<HTMLElement>("[data-reveal],[data-wipe],[data-credit],[data-title]").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
    el.style.clipPath = "none";
  });
}

/**
 * The site's motion. Renders nothing.
 *
 * Kept light on purpose: only transform, opacity and clip-path are animated, so the browser never
 * re-lays out the page; scroll animations run through ScrollTrigger and most play once; and nothing
 * moves for people who ask their system for less motion.
 *
 * - [data-push]   the hero still eases in from slightly closer, then drifts as the page scrolls
 * - [data-title]  the hero title rises in, then the credit is revealed like a caption card
 * - [data-wipe]   film stills wipe in from the left when they reach the screen
 * - [data-strip]  the film strip's rows slide past in opposite directions, tied to the scroll
 * - [data-reveal] everything else fades up, a few at a time
 */
export default function Motion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      try {
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const push = document.querySelector<HTMLElement>("[data-push]");
          if (push && push.parentElement) {
            gsap.fromTo(push, { scale: 1.12 }, { scale: 1, duration: 2.8, ease: "power2.out" });
            gsap.to(push.parentElement, {
              yPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: push.parentElement, start: "top top", end: "bottom top", scrub: true },
            });
          }

          const title = document.querySelector("[data-title]");
          const credit = document.querySelector("[data-credit]");
          if (title) {
            const tl = gsap.timeline({ delay: 0.2 });
            tl.fromTo(title, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
            if (credit) {
              tl.fromTo(
                credit,
                { clipPath: "inset(0 100% 0 0)" },
                { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "steps(12)" },
                "-=0.3",
              );
            }
          }

          gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
            gsap.fromTo(
              el,
              { clipPath: "inset(0 100% 0 0)" },
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 1.1,
                ease: "power3.inOut",
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              },
            );
          });

          gsap.utils.toArray<HTMLElement>("[data-strip]").forEach((row) => {
            const dir = row.dataset.strip === "right" ? 1 : -1;
            gsap.fromTo(
              row,
              { x: 0 },
              {
                x: () => dir * Math.max(0, row.scrollWidth - window.innerWidth) * 0.45,
                ease: "none",
                scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
              },
            );
          });

          const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
          gsap.set(items, { opacity: 0, y: 32 });
          ScrollTrigger.batch(items, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
          });
        });
        mm.add("(prefers-reduced-motion: reduce)", () => {
          showAll();
        });
      } catch {
        showAll();
      }

      let cancelled = false;
      document.fonts?.ready
        .then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        })
        .catch(() => {});

      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  // Safety net: if the motion has not run after a few seconds (blocked script, odd layout), show everything on screen.
  useEffect(() => {
    const t = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && getComputedStyle(el).opacity === "0") {
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });
    }, 3000);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
