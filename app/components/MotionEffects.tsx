"use client";

import { useEffect, useState } from "react";

export function MotionEffects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Scroll progress bar & navbar scrolled state
    const nav = document.querySelector(".site-nav");
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      if (nav) {
        nav.classList.toggle("scrolled", scrollTop > 16);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // 2. Scroll-triggered reveal animations
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));

      // 3. Mouse-tracking spotlight on interactive cards
      const glowCards = document.querySelectorAll<HTMLElement>(".card-glow");
      const onPointerMove = (e: PointerEvent) => {
        const card = e.currentTarget as HTMLElement;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      glowCards.forEach((card) =>
        card.addEventListener("pointermove", onPointerMove, { passive: true })
      );

      // 4. Hero ambient mouse parallax
      const hero = document.querySelector<HTMLElement>(".hero");
      const onHeroMove = (e: PointerEvent) => {
        if (!hero) return;
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        hero.style.setProperty("--hx", `${x.toFixed(1)}%`);
        hero.style.setProperty("--hy", `${y.toFixed(1)}%`);
      };
      hero?.addEventListener("pointermove", onHeroMove, { passive: true });

      // 5. Tactile ripple animation on button tap/click
      const onBtnPointerDown = (e: PointerEvent) => {
        const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn");
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        btn.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      };
      document.addEventListener("pointerdown", onBtnPointerDown, { passive: true });

      return () => {
        window.removeEventListener("scroll", onScroll);
        observer.disconnect();
        glowCards.forEach((card) =>
          card.removeEventListener("pointermove", onPointerMove)
        );
        hero?.removeEventListener("pointermove", onHeroMove);
        document.removeEventListener("pointerdown", onBtnPointerDown);
      };
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // 5. Meta Pixel & Google Ads / GA4 CTA click tracking hook
  useEffect(() => {
    const onCtaClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cta]"
      );
      if (!target) return;
      const ctaName = target.dataset.cta;
      const w = window as unknown as {
        fbq?: (...args: unknown[]) => void;
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof w.fbq === "function") {
        w.fbq("track", "Lead", { content_name: ctaName });
      }
      if (typeof w.gtag === "function") {
        w.gtag("event", "conversion_cta_click", {
          event_category: "engagement",
          event_label: ctaName,
        });
      }
    };
    document.addEventListener("click", onCtaClick);
    return () => document.removeEventListener("click", onCtaClick);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress / 100})` }}
      aria-hidden="true"
    />
  );
}
