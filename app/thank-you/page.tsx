import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ThankYouContent } from "./ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You — Phd Fx & Gold Trader",
  description:
    "Your registration is confirmed. Follow the next steps to activate your 15-day free VIP trial or plan with Phd Fx & Gold Trader.",
};

export default function ThankYouPage() {
  return (
    <div className="ty-page">
      <nav className="site-nav">
        <div className="wrap">
          <Link className="logo" href="/">
            <i>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 4 3 5-6" />
              </svg>
            </i>
            <span className="brand">Phd Fx &amp; Gold Trader</span>
          </Link>
          <div className="links">
            <Link className="btn ghost" href="/">
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <main className="ty-main">
        <Suspense
          fallback={
            <div className="ty-card">
              <p>Loading your confirmation...</p>
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </main>
    </div>
  );
}
