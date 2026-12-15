"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";

export interface PlanItem {
  name: string;
  price: string;
  per: string;
  was: string;
  hot?: string;
  pay: string;
  cond: boolean;
  image?: string;
  imageAlt?: string;
  imageKind?: "silver" | "gold";
  feat: string[];
  cta: string;
}

export interface BrokerItem {
  name: string;
  badge?: string;
  offer: string;
  image?: string;
  imageAlt?: string;
  url: string;
}

interface PlansAndBrokersFunnelProps {
  plans: PlanItem[];
  brokers: BrokerItem[];
}

function delayStyle(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

function renderBrokerMedia(broker: BrokerItem, idx: number) {
  if (broker.image) {
    return (
      <div className="bk-media bk-media-img">
        <Image
          src={broker.image}
          alt={broker.imageAlt ?? broker.name}
          width={640}
          height={426}
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  }

  if (idx === 0) {
    return (
      <div className="bk-media bk-media-1" aria-hidden="true">
        <svg
          className="bk-media-svg"
          viewBox="0 0 320 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="264" cy="36" r="34" fill="#FBBF24" fillOpacity="0.14" />
          <g stroke="#34D399" strokeWidth="2" strokeLinecap="round" opacity="0.55">
            <line x1="28" y1="84" x2="28" y2="112" />
            <rect x="23" y="90" width="10" height="16" rx="2" fill="#10B981" />
            <line x1="50" y1="70" x2="50" y2="108" />
            <rect x="45" y="78" width="10" height="22" rx="2" fill="#34D399" />
            <line x1="72" y1="54" x2="72" y2="98" />
            <rect x="67" y="62" width="10" height="26" rx="2" fill="#FBBF24" />
          </g>
          <g transform="translate(234, 24)">
            <path
              d="M14 8h32v14c0 9-7 16-16 16s-16-7-16-16V8Z"
              fill="#FBBF24"
              fillOpacity="0.24"
              stroke="#FBBF24"
              strokeWidth="2.2"
            />
            <path
              d="M14 12H7c0 7 3 11 7 12M46 12h7c0 7-3 11-7 12"
              stroke="#FBBF24"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M30 38v10M21 48h18"
              stroke="#FBBF24"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <text
              x="30"
              y="26"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="13"
              fontWeight="800"
            >
              $
            </text>
          </g>
        </svg>
        <span className="bk-media-pill">Monthly Reward</span>
        <strong>Chance to Earn $50K USD</strong>
        <span>Open Account &amp; Trade This Month</span>
      </div>
    );
  }

  return (
    <div className="bk-media bk-media-2" aria-hidden="true">
      <svg
        className="bk-media-svg"
        viewBox="0 0 320 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="262" cy="40" r="32" fill="#34D399" fillOpacity="0.14" />
        {/* Palm / Thailand silhouette */}
        <g stroke="#34D399" strokeWidth="2" strokeLinecap="round" opacity="0.65">
          <path d="M36 114c2-18 6-32 10-44" />
          <path d="M46 70c-10-4-18-1-22 6" />
          <path d="M46 70c-6-10-14-12-22-8" />
          <path d="M46 70c8-8 16-7 22 0" />
          <path d="M46 70c10-1 17 5 19 12" />
        </g>
        {/* Dubai skyline silhouette */}
        <g fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2">
          <path d="M254 114V66l4-26 4 26v48h-8Z" />
          <rect x="270" y="78" width="12" height="36" rx="1.5" />
          <rect x="234" y="86" width="12" height="28" rx="1.5" />
        </g>
        {/* Airplane arc */}
        <path
          d="M58 46 Q 155 12, 248 38"
          stroke="#FBBF24"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          opacity="0.7"
        />
        <g transform="translate(238, 24) rotate(12)">
          <path
            d="M2 10l18-4-7 7 5 8-3 1-6-6-5 2-2-2 4-3-4-3Z"
            fill="#FBBF24"
          />
        </g>
      </svg>
      <span className="bk-media-pill">Bonus + Trips Offer</span>
      <strong>$200 Bonus + Thailand &amp; Dubai</strong>
      <span>Earn $200 per signup · Exclusive Trips</span>
    </div>
  );
}

const STORAGE_KEY = "phd_fx_lead_registered";

export function PlansAndBrokersFunnel({
  plans,
  brokers,
}: PlansAndBrokersFunnelProps) {
  const router = useRouter();
  const [registered, setRegistered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [telegram, setTelegram] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>(
    plans[0]?.name ?? "Trial"
  );
  const [selectedBroker, setSelectedBroker] = useState<string>(
    brokers[0]?.name ?? ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [destinationUrl, setDestinationUrl] = useState<string | null>(null);
  const [destinationLabel, setDestinationLabel] = useState<string>(
    "Continue →"
  );

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setRegistered(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  function openFormForPlan(plan: PlanItem) {
    setError(null);
    setSubmitted(false);
    setSelectedPlan(plan.name);
    if (plan.cond) {
      if (!selectedBroker && brokers[0]) {
        setSelectedBroker(brokers[0].name);
      }
    }
    setModalOpen(true);
  }

  function resolveDestination(planName: string, brokerName: string) {
    const planObj = plans.find((p) => p.name === planName);
    const brokerObj = brokers.find((b) => b.name === brokerName);

    if (planObj && !planObj.cond && planObj.pay.startsWith("http")) {
      return {
        url: planObj.pay,
        label: `Continue to ${planObj.name} Plan →`,
      };
    }
    if (brokerObj) {
      return {
        url: brokerObj.url,
        label: `Open ${brokerObj.name} Account →`,
      };
    }
    return {
      url: "#brokers",
      label: "View Partner Brokers →",
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }

    if (selectedPlan === "Trial" && !selectedBroker) {
      setError("Please choose a partner broker for the 15-day free trial.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/ghl-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          telegram: telegram.trim(),
          plan: selectedPlan,
          broker: selectedBroker,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setRegistered(true);

      const dest = resolveDestination(selectedPlan, selectedBroker);
      setDestinationUrl(dest.url);
      setDestinationLabel(dest.label);
      setSubmitted(true);

      // Fire Meta Pixel / GA4 lead conversion if present
      const w = window as unknown as {
        fbq?: (...args: unknown[]) => void;
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof w.fbq === "function") {
        w.fbq("track", "Lead", {
          content_name: `${selectedPlan} - ${selectedBroker || "Direct"}`,
        });
      }
      if (typeof w.gtag === "function") {
        w.gtag("event", "generate_lead", {
          event_category: "funnel",
          event_label: `${selectedPlan} | ${selectedBroker || "Direct"}`,
        });
      }

      if (dest.url.startsWith("http")) {
        window.open(dest.url, "_blank", "noopener,noreferrer");
      }

      const tyParams = new URLSearchParams({
        name: name.trim(),
        plan: selectedPlan,
      });
      if (selectedBroker) {
        tyParams.set("broker", selectedBroker);
      }
      if (dest.url.startsWith("http")) {
        tyParams.set("dest", dest.url);
      }
      setModalOpen(false);
      router.push(`/thank-you?${tyParams.toString()}`);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="band" id="plans" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div data-reveal="">
            <h2>Choose your plan</h2>
            <p className="lead">
              Start free for 15 days. Upgrade to Silver Monthly Plan or Gold
              Quarterly Plan only if the style suits you.
            </p>
          </div>
          <div className="plans">
            {plans.map((p, idx) => (
              <div
                key={p.name}
                className={`plan card-glow${p.hot ? " hot" : ""}`}
                data-reveal=""
                style={delayStyle(idx * 90)}
              >
                {p.hot ? <span className="tag">{p.hot}</span> : null}
                {p.image ? (
                  <div
                    className={`plan-media ${
                      p.imageKind === "silver" ? "silver-bg" : "gold-bg"
                    }`}
                  >
                    <Image
                      src={p.image}
                      alt={p.imageAlt ?? p.name}
                      width={600}
                      height={360}
                      style={{
                        objectFit:
                          p.imageKind === "silver" ? "contain" : "cover",
                      }}
                    />
                  </div>
                ) : (
                  <div className="plan-media trial-bg">
                    <span className="trial-pill">VIP Access</span>
                    <strong>15-Day Free Trial</strong>
                    <span>Gold, BTC &amp; Forex on Telegram</span>
                  </div>
                )}
                <h3>{p.name}</h3>
                {p.price ? (
                  <div className="price">
                    {p.price} <small>{p.per}</small>
                  </div>
                ) : null}
                {p.was ? (
                  <div className="discount-row">
                    <span className="was">{p.was}</span>
                    <span className="save-badge">Save $14 · 22% OFF</span>
                  </div>
                ) : null}
                {p.cond ? (
                  <ol className="feat cond">
                    {p.feat.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ol>
                ) : (
                  <ul className="feat">
                    {p.feat.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                <button
                  type="button"
                  className={`btn ${p.hot || p.cond ? "cta" : "ghost"}`}
                  onClick={() => openFormForPlan(p)}
                  data-cta={`plan-${p.name.toLowerCase()}`}
                >
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="note" data-reveal="">
            All prices are in USD. Plans are one-time payments and do not
            auto-renew.
          </p>
        </div>
      </section>

      <section className="band brokers" id="brokers">
        <div className="wrap">
          <div data-reveal="">
            <h2>Our partner brokers</h2>
            <p className="lead">
              Open your account through these official links to unlock the free
              15-day trial and the broker offers below.
            </p>
            {!registered ? (
              <div className="broker-gate-note">
                <span>
                  Quick 1-step registration required before opening your broker
                  account.
                </span>
                <button
                  type="button"
                  className="btn ghost broker-gate-btn"
                  onClick={() => {
                    setError(null);
                    setSubmitted(false);
                    setSelectedPlan("Trial");
                    setSelectedBroker(brokers[0]?.name ?? "");
                    setModalOpen(true);
                  }}
                >
                  Complete Form First →
                </button>
              </div>
            ) : (
              <div className="broker-gate-note is-unlocked">
                <span>
                  ✓ Registration complete — click any partner broker below to
                  open your account.
                </span>
              </div>
            )}
          </div>
          <div className="bk">
            {brokers.map((b, idx) => (
              <div
                key={b.name}
                className="bk-item"
                data-reveal=""
                style={delayStyle(idx * 90)}
              >
                <div className="bk-offer-pill" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z" />
                  </svg>
                  <span>{b.badge ?? b.offer}</span>
                </div>
                {registered ? (
                  <a
                    href={b.url}
                    rel="noopener noreferrer sponsored"
                    target="_blank"
                    className="bk-card card-glow"
                    data-cta={`broker-${idx + 1}`}
                  >
                    {renderBrokerMedia(b, idx)}
                    <div className="bk-head">
                      <small className="off">Official link</small>
                      <span className="bk-ico" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </span>
                    </div>
                    <b>{b.name}</b>
                    <span>{b.offer}</span>
                    <em>Open account →</em>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="bk-card card-glow"
                    onClick={() => {
                      setError(null);
                      setSubmitted(false);
                      setSelectedPlan("Trial");
                      setSelectedBroker(b.name);
                      setModalOpen(true);
                    }}
                    data-cta={`broker-${idx + 1}`}
                  >
                    {renderBrokerMedia(b, idx)}
                    <div className="bk-head">
                      <small className="off">Official link</small>
                      <span className="bk-ico" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                    </div>
                    <b>{b.name}</b>
                    <span>{b.offer}</span>
                    <em>Fill form &amp; open account →</em>
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="section-cta" data-reveal="">
            <div className="section-cta-copy">
              <b>Opened your broker account or prefer direct VIP?</b>
              <span>
                Compare Free Trial, Silver Monthly Plan, and Gold Quarterly Plan.
              </span>
            </div>
            <div className="section-cta-acts">
              <a className="btn cta" href="#plans" data-cta="brokers-plans">
                Choose Your Plan →
              </a>
            </div>
          </div>
        </div>
      </section>

      {modalOpen ? (
        <div
          className="lead-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="lead-modal">
            <button
              type="button"
              className="lead-modal-close"
              aria-label="Close registration form"
              onClick={() => setModalOpen(false)}
            >
              ×
            </button>

            {submitted ? (
              <div className="lead-modal-success">
                <span className="lead-success-badge">✓ Saved</span>
                <h3 id="lead-modal-title">You&apos;re all set!</h3>
                <p>
                  Your details for <strong>{selectedPlan}</strong>
                  {selectedBroker ? (
                    <>
                      {" "}
                      with <strong>{selectedBroker}</strong>
                    </>
                  ) : null}{" "}
                  have been saved. Click below to continue to the next step.
                </p>
                <div className="lead-modal-actions">
                  {destinationUrl?.startsWith("http") ? (
                    <a
                      href={destinationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn cta"
                      onClick={() => setModalOpen(false)}
                    >
                      {destinationLabel}
                    </a>
                  ) : (
                    <a
                      href={destinationUrl ?? "#brokers"}
                      className="btn cta"
                      onClick={() => setModalOpen(false)}
                    >
                      {destinationLabel}
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn ghost"
                    onClick={() => setModalOpen(false)}
                  >
                    Back to page
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="lead-modal-head">
                  <span className="lead-pill">1-Step Registration</span>
                  <h3 id="lead-modal-title">
                    Complete your details to continue
                  </h3>
                  <p>
                    Fill out this quick form once to unlock your selected plan
                    and official partner broker link.
                  </p>
                </div>

                <form className="lead-form" onSubmit={handleSubmit}>
                  <div className="lead-field">
                    <label htmlFor="lead-name">Full Name *</label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="lead-row">
                    <div className="lead-field">
                      <label htmlFor="lead-email">Email Address *</label>
                      <input
                        id="lead-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="lead-field">
                      <label htmlFor="lead-phone">Phone / WhatsApp *</label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        placeholder="+66 93 019 2187"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="lead-row">
                    <div className="lead-field">
                      <label htmlFor="lead-plan">Select Plan *</label>
                      <select
                        id="lead-plan"
                        value={selectedPlan}
                        onChange={(e) => setSelectedPlan(e.target.value)}
                      >
                        {plans.map((p) => (
                          <option key={p.name} value={p.name}>
                            {p.price ? `${p.name} — ${p.price} ${p.per}` : p.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="lead-field">
                      <label htmlFor="lead-broker">
                        Partner Broker {selectedPlan === "Trial" ? "*" : "(Optional)"}
                      </label>
                      <select
                        id="lead-broker"
                        value={selectedBroker}
                        required={selectedPlan === "Trial"}
                        onChange={(e) => setSelectedBroker(e.target.value)}
                      >
                        {selectedPlan !== "Trial" ? (
                          <option value="">No broker (Direct paid plan)</option>
                        ) : null}
                        {brokers.map((b) => (
                          <option key={b.name} value={b.name}>
                            {b.name} — {b.badge ?? b.offer}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {selectedBroker ? (
                    <div className="lead-broker-offer">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6L12 2z" />
                      </svg>
                      <span>
                        <strong>{selectedBroker} Offer:</strong>{" "}
                        {brokers.find((b) => b.name === selectedBroker)?.offer}
                      </span>
                    </div>
                  ) : null}

                  <div className="lead-field">
                    <label htmlFor="lead-telegram">
                      Telegram Username (for VIP channel access)
                    </label>
                    <input
                      id="lead-telegram"
                      type="text"
                      placeholder="@yourusername"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                    />
                  </div>

                  {selectedPlan === "Trial" ? (
                    <p className="lead-hint">
                      Free Trial: Deposit a minimum of $100 (recommended
                      $500–$1,000 USD) in your chosen broker &amp; place 1 trade
                      to unlock 15 days of VIP.
                    </p>
                  ) : null}

                  {error ? <p className="lead-error">{error}</p> : null}

                  <button
                    type="submit"
                    className="btn cta lead-submit"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Saving & Unlocking..."
                      : selectedBroker
                        ? `Save & Continue to ${selectedBroker} →`
                        : `Save & Continue to ${selectedPlan} →`}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
