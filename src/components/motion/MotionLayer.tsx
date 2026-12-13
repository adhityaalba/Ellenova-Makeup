"use client";

import { useEffect } from "react";

/**
 * Satu koreografi untuk seluruh halaman (GSAP + ScrollTrigger + Lenis).
 * - Hero: tirai pelaminan terbuka, judul naik dari mask, garis ogee digambar.
 * - Section: reveal & stagger sekali jalan, garis paes digambar saat masuk viewport.
 * - Proses: garis emas tumbuh mengikuti scroll; parallax halus pada foto besar.
 * prefers-reduced-motion: semua dilewati, konten tampil apa adanya.
 */
export function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Anchor links lewat Lenis agar konsisten dengan smooth scroll
      const onAnchor = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const target = document.querySelector(a.getAttribute("href")!);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -72 });
        history.replaceState(null, "", a.getAttribute("href"));
      };
      document.addEventListener("click", onAnchor);

      const ctx = gsap.context(() => {
        // Hero entrance
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        // Tirai dibuka oleh CSS (tetap jalan tanpa JS); GSAP menambah zoom foto & teks.
        tl.from("[data-hero-frame] .photo", { scale: 1.12, duration: 2.2 }, 0.2)
          .from("[data-hero-line]", { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.35)
          .from("[data-hero-fade]", { y: 18, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.6)
          .from("[data-monument]", { yPercent: 30, autoAlpha: 0, duration: 1.8 }, 0.5);

        const heroOutline = document.querySelector<SVGPathElement>(".hero__frame-line path");
        if (heroOutline) {
          const len = heroOutline.getTotalLength();
          tl.fromTo(heroOutline, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" }, 0.9);
        }

        // Monument wordmark drifts slowly as hero scrolls away
        gsap.to("[data-monument]", {
          xPercent: -8,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });

        // Generic reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 32,
            autoAlpha: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-stagger-item]"), {
            y: 24,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });

        // Paes dividers draw in
        gsap.utils.toArray<SVGSVGElement>(".paes-divider").forEach((svg) => {
          const path = svg.querySelector("path");
          if (!path) return;
          const len = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: svg, start: "top 90%", once: true } },
          );
        });

        // Garis proses tumbuh mengikuti scroll (desktop), langkah muncul berurutan
        const line = document.querySelector(".steps__line");
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: "left center",
              ease: "none",
              scrollTrigger: { trigger: "[data-process]", start: "top 80%", end: "bottom 55%", scrub: true },
            },
          );
        }
        gsap.from("[data-process-step]", {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-process]", start: "top 80%", once: true },
        });

        // Parallax halus pada foto besar
        gsap.utils.toArray<HTMLElement>(".skin__media .photo img, .attire__media .photo img").forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.closest("section"), start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      cleanup = () => {
        ctx.revert();
        document.removeEventListener("click", onAnchor);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
