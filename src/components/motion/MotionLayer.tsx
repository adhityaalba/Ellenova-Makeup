"use client";

import { useEffect } from "react";

/**
 * Satu koreografi untuk seluruh halaman (GSAP + ScrollTrigger + Lenis).
 * - Hero: tirai pelaminan terbuka, judul naik dari mask, garis ogee digambar.
 * - Section: reveal & stagger sekali jalan, garis paes digambar saat masuk viewport.
 * - Portofolio: rail horizontal di-pin di desktop; mobile memakai scroll-snap native.
 * - Proses: garis emas tumbuh mengikuti scroll.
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

        // Process line grows with scroll
        const line = document.querySelector("[data-process-line]");
        if (line) {
          gsap.fromTo(
            line,
            { strokeDasharray: 100, strokeDashoffset: 100 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: { trigger: "[data-process]", start: "top 70%", end: "bottom 60%", scrub: true },
            },
          );
          gsap.utils.toArray<HTMLElement>("[data-process-step]").forEach((step) => {
            gsap.from(step, {
              x: 20,
              autoAlpha: 0,
              duration: 0.9,
              ease: "expo.out",
              scrollTrigger: { trigger: step, start: "top 80%", once: true },
            });
          });
        }

        // Horizontal portfolio rail (desktop only)
        const mm = gsap.matchMedia();
        mm.add("(min-width: 56rem)", () => {
          const rail = document.querySelector<HTMLElement>("[data-rail]");
          const section = document.querySelector<HTMLElement>("[data-rail-section]");
          if (!rail || !section) return;
          const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth);
          gsap.to(rail, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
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
