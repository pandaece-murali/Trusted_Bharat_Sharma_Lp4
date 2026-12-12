"use client";

import { useEffect, useState } from "react";

interface StickyConversionBarProps {
  telegramHref: string;
}

export function StickyConversionBar({
  telegramHref,
}: StickyConversionBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky-bar${visible ? " is-shown" : ""}`}
      role="region"
      aria-label="Quick trial signup"
    >
      <div className="sticky-bar-inner">
        <div className="sticky-copy">
          <b>15-Day Free VIP Trial</b>
          <span>Gold, BTC &amp; Forex · No fee to join</span>
        </div>
        <div className="sticky-acts">
          <a
            className="btn tg hide-sm"
            href={telegramHref}
            data-cta="sticky-telegram"
          >
            Free Channel
          </a>
          <a className="btn cta" href="#plans" data-cta="sticky-plans">
            View Plans →
          </a>
        </div>
      </div>
    </div>
  );
}
