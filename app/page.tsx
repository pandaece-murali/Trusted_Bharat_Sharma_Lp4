import Image from "next/image";
import type { CSSProperties } from "react";
import { InteractiveChart } from "./components/InteractiveChart";
import { MotionEffects } from "./components/MotionEffects";
import { StickyConversionBar } from "./components/StickyConversionBar";

interface Plan {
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

/* ===== EDIT THESE: your brand, links, plans and brokers ===== */
const CONFIG = {
  brand: "PHD FX Traders",
  links: {
    telegram: "https://t.me/your_channel", // free public channel
    whatsapp: "https://wa.me/918574716196", // +91 85747 16196
    trial: "#plans",
  },
  plans: [
    {
      name: "Trial",
      price: "Free",
      per: "/ 15 days",
      was: "",
      pay: "#brokers",
      cond: true,
      feat: [
        "Open your trading account using our official links.",
        "Deposit a minimum of $100 and place 1 trade.",
        "Once all the steps are completed, simply message us to confirm your participation.",
      ],
      cta: "Open account via our links",
    },
    {
      name: "Silver",
      price: "$21",
      per: "/ month",
      was: "",
      pay: "https://your-payment-link/silver",
      cond: false,
      image: "/images/silver-plan.png",
      imageAlt: "Silver bullion bars representing the Silver plan",
      imageKind: "silver" as const,
      feat: [
        "Gold, BTC and major forex signals",
        "Entry, SL and targets",
        "Live trade updates",
        "Weekly market outlook",
      ],
      cta: "Choose Silver",
    },
    {
      name: "Gold",
      price: "$49",
      per: "/ quarterly",
      was: "$63",
      hot: "Most popular",
      pay: "https://your-payment-link/gold",
      cond: false,
      image: "/images/gold-plan.jpg",
      imageAlt: "Fine gold bullion bars and coins representing the Gold plan",
      imageKind: "gold" as const,
      feat: [
        "Everything in Silver",
        "Priority calls and updates",
        "1-on-1 WhatsApp support",
        "Risk-management guide",
      ],
      cta: "Choose Gold",
    },
  ] as Plan[],
  brokers: [
    {
      name: "Partner Broker 1",
      offer: "Open Account & Chance to earn $50k USD this month.",
      url: "https://my.fisg.com/register/trader?link_id=qduy4q1d&referrer_id=s7IuTP0rO",
    },
    {
      name: "Partner Broker 2",
      offer: "Open Account & Earn $200 per signup / Thailand, Dubai Trips.",
      url: "https://secure.m4marketscrm.com/links/go/14741",
    },
  ],
};
/* ============================================================ */

const COMPARISON_ROWS = [
  { feature: "Gold signals", trial: "✓", paid: "✓" },
  { feature: "BTC signals", trial: "✓", paid: "✓" },
  { feature: "Major forex pairs", trial: "✓", paid: "✓" },
  { feature: "Entry, SL and targets", trial: "✓", paid: "✓" },
  { feature: "Live trade updates", trial: "✓", paid: "✓" },
  { feature: "Weekly market outlook", trial: "–", paid: "✓" },
  { feature: "1-on-1 support on WhatsApp", trial: "–", paid: "✓" },
  { feature: "How to join", trial: "Open account via our links", paid: "Pay for plan" },
  { feature: "Duration", trial: "15 days", paid: "As per plan" },
];

const FAQS = [
  {
    q: "How do I get the free trial?",
    a: "Open your trading account using our official links, deposit a minimum of $100 and place 1 trade. Then message us to confirm and we add you to the VIP channel for 15 days.",
  },
  {
    q: "How many signals per day?",
    a: "Usually 2–5, depending on market conditions. We skip days when there is no clean setup instead of forcing trades.",
  },
  {
    q: "How much capital do I need?",
    a: "You can start with a small account and micro lots. Whatever you use, risk only 1–2% of the account on a single trade.",
  },
  {
    q: "Which broker should I use?",
    a: "For the free trial, one of our partner brokers listed above. Make sure the broker and the instruments are permitted where you live.",
  },
  {
    q: "Can I join premium directly without the trial?",
    a: "Yes. Choose any plan and you will be added to the VIP channel right after payment.",
  },
  {
    q: "Will my plan renew automatically?",
    a: "No. Every plan is a one-time payment. We remind you on Telegram before it ends.",
  },
  {
    q: "Do you guarantee profits?",
    a: "No. Nobody can. Signals are educational trade ideas; some trades will hit stop-loss. Trade only with money you can afford to lose.",
  },
  {
    q: "Is the trial really free?",
    a: "Yes, we charge nothing for it. The $100 is your own trading deposit in your broker account, not a fee paid to us.",
  },
];

function delayStyle(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <MotionEffects />

      <nav className="site-nav">
        <div className="wrap">
          <a className="logo" href="#top">
            <i />
            <span className="brand">{CONFIG.brand}</span>
          </a>
          <div className="links">
            <a className="hide" href="#how">
              How it works
            </a>
            <a className="hide" href="#plans">
              Plans
            </a>
            <a className="hide" href="#brokers">
              Brokers
            </a>
            <a className="hide" href="#faq">
              FAQ
            </a>
            <a className="btn cta" href={CONFIG.links.trial} data-cta="nav-trial">
              15-day free trial
            </a>
          </div>
        </div>
      </nav>

      <header className="hero band" id="top">
        <div className="wrap">
          <div data-reveal="" className="is-visible">
            <div className="pill">
              Trial: <b>Free for 15 days</b> · via our official broker links
            </div>
            <h1>
              <span>Gold</span>, BTC and Forex signals, straight to your Telegram
            </h1>
            <p className="lead">
              Clear trade setups on Gold, BTC and major forex pairs with entry,
              stop-loss and targets in every call. Follow along live, manage risk
              your way, and try the VIP channel free for 15 days. Just open your
              trading account using our official links.
            </p>
            <div className="acts">
              <a
                className="btn cta"
                href={CONFIG.links.trial}
                data-cta="hero-trial"
              >
                Get 15 days free
              </a>
              <a
                className="btn tg"
                href={CONFIG.links.telegram}
                data-cta="hero-telegram"
              >
                <TelegramIcon className="ico" />
                Join free Telegram channel
              </a>
            </div>
            <div className="micro-trust">
              <span>No membership fee for trial</span>
              <span>2-minute broker setup</span>
              <span>Instant VIP Telegram access</span>
            </div>
            <div className="facts">
              <div className="card-glow">
                <b>Free</b>
                <span>15-day trial</span>
              </div>
              <div className="card-glow">
                <b>SL + TP</b>
                <span>in every signal</span>
              </div>
              <div className="card-glow">
                <b>Telegram</b>
                <span>instant alerts</span>
              </div>
            </div>
          </div>

          <InteractiveChart brand={CONFIG.brand} />
        </div>
      </header>

      <section className="band" id="markets">
        <div className="wrap">
          <div data-reveal="">
            <h2>What we cover</h2>
            <p className="lead">
              Three markets, one Telegram feed. Every call comes with entry,
              stop-loss and targets.
            </p>
          </div>
          <div className="mk">
            <div className="g card-glow" data-reveal="" style={delayStyle(0)}>
              <b>Gold</b>
              <span>Our main focus, with daily setups</span>
            </div>
            <div className="card-glow" data-reveal="" style={delayStyle(80)}>
              <b>BTC</b>
              <span>Bitcoin calls on clear trend moves</span>
            </div>
            <div className="card-glow" data-reveal="" style={delayStyle(160)}>
              <b>Major Forex Pairs</b>
              <span>Liquid pairs with tight spreads</span>
            </div>
          </div>
          <div className="section-cta" data-reveal="">
            <div className="section-cta-copy">
              <b>See today&apos;s Gold &amp; BTC setups live</b>
              <span>
                Preview our style in the free channel or unlock 15 days of VIP
                calls.
              </span>
            </div>
            <div className="section-cta-acts">
              <a
                className="btn tg"
                href={CONFIG.links.telegram}
                data-cta="markets-telegram"
              >
                Join free Telegram
              </a>
              <a className="btn cta" href="#plans" data-cta="markets-trial">
                Claim 15-day trial →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="how" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 data-reveal="">How it works</h2>
          <div className="grid4">
            <div className="step card-glow" data-reveal="" style={delayStyle(0)}>
              <div className="n">1</div>
              <h3>Open your account</h3>
              <p>
                Open your trading account using our official partner broker
                links.
              </p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(80)}>
              <div className="n">2</div>
              <h3>Deposit and trade</h3>
              <p>Deposit a minimum of $100 and place 1 trade.</p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(160)}>
              <div className="n">3</div>
              <h3>Message us</h3>
              <p>
                Send us a message to confirm. We verify and add you to the VIP
                channel.
              </p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(240)}>
              <div className="n">4</div>
              <h3>15 days of calls</h3>
              <p>
                Follow Gold, BTC and forex signals free for 15 days, with live
                updates.
              </p>
            </div>
          </div>
          <div className="section-cta" data-reveal="">
            <div className="section-cta-copy">
              <b>Ready to unlock your 15-day free VIP access?</b>
              <span>
                Pick a partner broker below, fund $100+, and message us to get
                added.
              </span>
            </div>
            <div className="section-cta-acts">
              <a className="btn cta" href="#plans" data-cta="how-plans">
                Choose Your Plan →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="plans" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div data-reveal="">
            <h2>Choose your plan</h2>
            <p className="lead">
              Start free for 15 days. Upgrade to Silver or Gold only if the style
              suits you.
            </p>
          </div>
          <div className="plans">
            {CONFIG.plans.map((p, idx) => (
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
                <div className="price">
                  {p.price} <small>{p.per}</small>
                </div>
                <div className="was">{p.was}</div>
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
                <a
                  className={`btn ${p.hot || p.cond ? "cta" : "ghost"}`}
                  href={p.pay}
                  data-cta={`plan-${p.name.toLowerCase()}`}
                >
                  {p.cta}
                </a>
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
          </div>
          <div className="bk">
            {CONFIG.brokers.map((b, idx) => (
              <a
                key={b.name}
                href={b.url}
                rel="noopener noreferrer sponsored"
                target="_blank"
                className="card-glow"
                data-reveal=""
                style={delayStyle(idx * 90)}
              >
                <small className="off">Official link</small>
                <b>{b.name}</b>
                <span>{b.offer}</span>
                <em>Open account →</em>
              </a>
            ))}
          </div>
          <div className="section-cta" data-reveal="">
            <div className="section-cta-copy">
              <b>Opened your broker account or prefer direct VIP?</b>
              <span>
                Compare Free Trial, Silver ($21/mo), and Gold ($49/quarterly)
                plans.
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

      <section className="band">
        <div className="wrap">
          <h2 data-reveal="">Is this for you?</h2>
          <div className="two">
            <div className="box yes card-glow" data-reveal="" style={delayStyle(0)}>
              <h3>Good fit if you</h3>
              <ul>
                <li>Want ready setups instead of spending hours on charts</li>
                <li>Can follow Telegram alerts during market hours</li>
                <li>Always use a stop-loss and risk 1–2% per trade</li>
                <li>Understand that losing trades are part of trading</li>
              </ul>
            </div>
            <div className="box no card-glow" data-reveal="" style={delayStyle(90)}>
              <h3>Not a fit if you</h3>
              <ul>
                <li>Expect guaranteed or fixed monthly profits</li>
                <li>Plan to trade with borrowed or emergency money</li>
                <li>Ignore stop-losses or over-leverage small accounts</li>
                <li>Cannot check your phone when a signal comes in</li>
              </ul>
            </div>
          </div>

          <h2 style={{ marginTop: 64 }} data-reveal="">
            Trial vs Premium
          </h2>
          <table className="cmp stack" data-reveal="">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Free trial</th>
                <th>Silver / Gold</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  <td data-label="Free trial">{row.trial}</td>
                  <td data-label="Silver / Gold">{row.paid}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="section-cta" data-reveal="">
            <div className="section-cta-copy">
              <b>Start with the 15-day free trial or go straight to VIP</b>
              <span>
                One-time USD plans — no auto-renewal, cancel anytime by simply
                not renewing.
              </span>
            </div>
            <div className="section-cta-acts">
              <a className="btn cta" href="#plans" data-cta="compare-plans">
                Choose Your Plan →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band faq-section" id="faq">
        <div className="wrap">
          <div data-reveal="">
            <h2>Questions</h2>
            <p className="lead">
              Everything you need to know before starting your 15-day free trial
              or choosing a plan.
            </p>
          </div>
          <div className="faq">
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                className="card-glow"
                data-reveal=""
                style={delayStyle(idx * 45)}
              >
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <div className="section-cta centered" data-reveal="">
            <div className="section-cta-copy">
              <b>Ready to get started?</b>
              <span>
                Pick the 15-day free trial or choose Silver / Gold to join the
                VIP channel.
              </span>
            </div>
            <div className="section-cta-acts">
              <a className="btn cta" href="#plans" data-cta="faq-plans">
                Choose Your Plan →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band close">
        <div className="wrap" data-reveal="">
          <h2>Try 15 days of Gold, BTC and Forex calls free</h2>
          <p className="lead">
            Join the free channel to see our style first, or open your account
            through our official links and get the full VIP feed free for 15
            days.
          </p>
          <div className="acts">
            <a className="btn cta" href="#plans" data-cta="closing-plans">
              Choose Your Plan &amp; Start
            </a>
            <a
              className="btn tg"
              href={CONFIG.links.telegram}
              data-cta="closing-telegram"
            >
              Free Telegram channel
            </a>
          </div>
        </div>
      </section>

      <footer className="band site-footer">
        <div className="wrap">
          <p>
            <b className="brand">{CONFIG.brand}</b> · Gold, BTC and forex trade
            ideas on Telegram
          </p>
          <p>
            <b>Risk disclaimer:</b> Trading forex, gold, crypto (CFDs) and other
            leveraged products carries a high level of risk and may not be
            suitable for everyone. You can lose some or all of your capital.
            Signals shared here are for educational and informational purposes
            only and are not investment advice. Past performance does not
            guarantee future results. We are not a SEBI-registered investment
            adviser or research analyst. Check the laws that apply to you before
            trading with any broker.
          </p>
          <div className="fl">
            <a href="#plans">Terms</a>
            <a href="#faq">Privacy</a>
            <a href="#faq">Refund policy</a>
            <a href={CONFIG.links.whatsapp}>WhatsApp</a>
            <a href={CONFIG.links.telegram}>Telegram</a>
          </div>
          <p>
            © 2026 <span className="brand">{CONFIG.brand}</span>
          </p>
        </div>
      </footer>

      <StickyConversionBar telegramHref={CONFIG.links.telegram} />
    </>
  );
}
