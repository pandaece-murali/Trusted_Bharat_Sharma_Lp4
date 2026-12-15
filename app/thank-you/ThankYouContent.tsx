"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export function ThankYouContent() {
  const params = useSearchParams();
  const name = params.get("name")?.trim() || "";
  const plan = params.get("plan")?.trim() || "15-Day Free Trial";
  const broker = params.get("broker")?.trim() || "";
  const dest = params.get("dest")?.trim() || "";
  const isExternalDest = dest.startsWith("http");

  return (
    <div className="ty-card">
      <div className="ty-badge">
        <span className="ty-check" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 13 4 4L19 7" />
          </svg>
        </span>
        <span>Registration Confirmed</span>
      </div>

      <h1>
        Thank you{name ? `, ${name}` : ""}!
      </h1>
      <p className="ty-sub">
        Your details have been saved. Complete the quick steps below to activate
        your VIP access with <strong>Phd Fx &amp; Gold Trader</strong>.
      </p>

      <div className="ty-summary">
        <div className="ty-pill">
          <small>Selected Plan</small>
          <b>{plan}</b>
        </div>
        {broker ? (
          <div className="ty-pill">
            <small>Partner Broker</small>
            <b>{broker}</b>
          </div>
        ) : null}
      </div>

      <div className="ty-steps">
        <h2>Your next steps</h2>
        <ol>
          <li>
            <span className="ty-step-num">1</span>
            <div>
              <b>{broker ? `Open your ${broker} account` : "Complete your plan"}</b>
              <p>
                {broker
                  ? "Use the official partner button below to open your trading account."
                  : "Proceed to complete your selected plan checkout."}
              </p>
            </div>
          </li>
          <li>
            <span className="ty-step-num">2</span>
            <div>
              <b>Deposit &amp; place 1 trade</b>
              <p>
                For the 15-day free trial, deposit a minimum of $100
                (recommended $500–$1,000 USD) and place 1 trade.
              </p>
            </div>
          </li>
          <li>
            <span className="ty-step-num">3</span>
            <div>
              <b>Message us on WhatsApp to activate</b>
              <p>
                Send a quick confirmation message to{" "}
                <strong>+66 93 019 2187</strong> and we will add you to the VIP
                signals channel.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <div className="ty-actions">
        {isExternalDest ? (
          <a
            href={dest}
            target="_blank"
            rel="noopener noreferrer"
            className="btn cta"
          >
            {broker
              ? `Continue to ${broker} →`
              : `Continue to ${plan} →`}
          </a>
        ) : (
          <Link href="/#brokers" className="btn cta">
            View Partner Brokers →
          </Link>
        )}

        <a
          href="https://wa.me/66930192187"
          target="_blank"
          rel="noopener noreferrer"
          className="btn ghost"
        >
          Message on WhatsApp (+66 93 019 2187)
        </a>

        <Link href="/" className="ty-back-link">
          ← Return to Home Page
        </Link>
      </div>
    </div>
  );
}
