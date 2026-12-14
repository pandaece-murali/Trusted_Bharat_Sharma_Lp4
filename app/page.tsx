import type { CSSProperties } from "react";
import { InteractiveChart } from "./components/InteractiveChart";
import { MotionEffects } from "./components/MotionEffects";
import { PlansAndBrokersFunnel } from "./components/PlansAndBrokersFunnel";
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
  brand: "Phd Fx & Gold Trader",
  links: {
    telegram: "https://t.me/your_channel", // free public channel
    whatsapp: "https://wa.me/66930192187", // +66 93 019 2187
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
        "Deposit a minimum of $100 (recommended $500–$1,000 USD) and place 1 trade.",
        "Once all the steps are completed, simply message us to confirm your participation.",
      ],
      cta: "Open account via our links",
    },
    {
      name: "Silver Monthly Plan",
      price: "$21",
      per: "/ month",
      was: "",
      pay: "https://your-payment-link/silver",
      cond: false,
      image: "/images/silver-plan.png",
      imageAlt: "Silver bullion bars representing the Silver Monthly Plan",
      imageKind: "silver" as const,
      feat: [
        "Gold, BTC and major forex signals",
        "Entry, SL and targets",
        "Live trade updates",
        "Weekly market outlook",
      ],
      cta: "Choose Silver Monthly Plan",
    },
    {
      name: "Gold Quarterly Plan",
      price: "$49",
      per: "/ quarterly",
      was: "$63",
      hot: "Most popular",
      pay: "https://your-payment-link/gold",
      cond: false,
      image: "/images/gold-plan.jpg",
      imageAlt: "Fine gold bullion bars and coins representing the Gold Quarterly Plan",
      imageKind: "gold" as const,
      feat: [
        "Everything in Silver Monthly Plan",
        "Priority calls and updates",
        "1-on-1 WhatsApp support",
        "Risk-management guide",
      ],
      cta: "Choose Gold Quarterly Plan",
    },
  ] as Plan[],
  brokers: [
    {
      name: "Partner Broker 1",
      badge: "Chance to earn $50k USD this month",
      offer: "Open Account & Chance to earn $50k USD this month.",
      url: "https://my.fisg.com/register/trader?link_id=qduy4q1d&referrer_id=s7IuTP0rO",
    },
    {
      name: "Partner Broker 2",
      badge: "$200 / signup · Thailand & Dubai Trips",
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
    a: "Open your trading account using our official links, deposit a minimum of $100 (recommended $500–$1,000 USD) and place 1 trade. Then message us to confirm and we add you to the VIP channel for 15 days.",
  },
  {
    q: "How many signals per day?",
    a: "Usually 2–5, depending on market conditions. We skip days when there is no clean setup instead of forcing trades.",
  },
  {
    q: "How much capital do I need?",
    a: "Minimum deposit is $100, though we recommend $500–$1,000 USD for comfortable position sizing. Whatever you use, risk only 1–2% of the account on a single trade.",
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
    a: "Yes, we charge nothing for it. Your deposit (minimum $100, recommended $500–$1,000 USD) is your own trading capital in your broker account, not a fee paid to us.",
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
        <svg
          className="hero-bg-svg"
          viewBox="0 0 1200 520"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroCurveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#34D399" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <g stroke="#334155" strokeWidth="1" strokeDasharray="4 6" opacity="0.5">
            <line x1="0" y1="130" x2="1200" y2="130" />
            <line x1="0" y1="260" x2="1200" y2="260" />
            <line x1="0" y1="390" x2="1200" y2="390" />
          </g>
          <g className="hero-float" opacity="0.75">
            <line x1="70" y1="354" x2="70" y2="432" stroke="#10B981" strokeWidth="2" />
            <rect x="61" y="370" width="18" height="46" rx="4" fill="#10B981" />
            <line x1="150" y1="334" x2="150" y2="404" stroke="#334155" strokeWidth="2" />
            <rect x="141" y="350" width="18" height="38" rx="4" fill="#334155" />
            <line x1="230" y1="300" x2="230" y2="388" stroke="#10B981" strokeWidth="2" />
            <rect x="221" y="316" width="18" height="52" rx="4" fill="#10B981" />
            <line x1="310" y1="274" x2="310" y2="358" stroke="#FBBF24" strokeWidth="2" />
            <rect x="301" y="290" width="18" height="48" rx="4" fill="#FBBF24" />
            <line x1="920" y1="220" x2="920" y2="310" stroke="#10B981" strokeWidth="2" />
            <rect x="911" y="236" width="18" height="54" rx="4" fill="#10B981" />
            <line x1="1010" y1="180" x2="1010" y2="270" stroke="#34D399" strokeWidth="2" />
            <rect x="1001" y="196" width="18" height="52" rx="4" fill="#34D399" />
            <line x1="1100" y1="140" x2="1100" y2="230" stroke="#FBBF24" strokeWidth="2" />
            <rect x="1091" y="156" width="18" height="52" rx="4" fill="#FBBF24" />
            <path
              d="M40 410 Q 320 340, 580 285 T 1150 155"
              fill="none"
              stroke="url(#heroCurveGrad)"
              strokeWidth="3"
            />
          </g>
        </svg>
        <div className="wrap">
          <div data-reveal="" className="is-visible">
            <div className="pill">
              <span className="pill-dot" aria-hidden="true" />
              <span>
                Trial: <b>Free for 15 days</b> · via our official broker links
              </span>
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
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Free
                </b>
                <span>15-day trial</span>
              </div>
              <div className="card-glow">
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 3v3m0 12v3M3 12h3m12 0h3" />
                  </svg>
                  SL + TP
                </b>
                <span>in every signal</span>
              </div>
              <div className="card-glow">
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                  Telegram
                </b>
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
              <span className="mk-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 19h12l-2-6H8l-2 6Z" />
                  <path d="M9 13h6l-1.5-5h-3L9 13Z" />
                  <path d="M12 3v2" />
                </svg>
              </span>
              <b>Gold (XAU/USD)</b>
              <span>Our main focus, with daily setups</span>
            </div>
            <div className="card-glow" data-reveal="" style={delayStyle(80)}>
              <span className="mk-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.5 8h4a2 2 0 0 1 0 4h-4Zm0 4h4.5a2 2 0 0 1 0 4H9.5Z" />
                  <path d="M11 6v2m2-2v2m-2 8v2m2-2v2" />
                </svg>
              </span>
              <b>BTC</b>
              <span>Bitcoin calls on clear trend moves</span>
            </div>
            <div className="card-glow" data-reveal="" style={delayStyle(160)}>
              <span className="mk-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8M3.6 15h16.8" />
                  <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
                </svg>
              </span>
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
              <div className="step-top">
                <div className="n">1</div>
                <span className="step-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M19 8v6m3-3h-6" />
                  </svg>
                </span>
              </div>
              <h3>Open your account</h3>
              <p>
                Open your trading account using our official partner broker
                links.
              </p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(80)}>
              <div className="step-top">
                <div className="n">2</div>
                <span className="step-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <path d="M2 10h20" />
                    <circle cx="16" cy="15" r="1" />
                  </svg>
                </span>
              </div>
              <h3>Deposit and trade</h3>
              <p>
                Deposit a minimum of $100 (recommended $500–$1,000 USD) and
                place 1 trade.
              </p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(160)}>
              <div className="step-top">
                <div className="n">3</div>
                <span className="step-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
              </div>
              <h3>Message us</h3>
              <p>
                Send us a message to confirm. We verify and add you to the VIP
                channel.
              </p>
            </div>
            <div className="step card-glow" data-reveal="" style={delayStyle(240)}>
              <div className="step-top">
                <div className="n">4</div>
                <span className="step-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                    <path d="M16 7h6v6" />
                  </svg>
                </span>
              </div>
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
                Pick a partner broker below, fund $100+ (recommended $500–$1,000
                USD), and message us to get added.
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

      <PlansAndBrokersFunnel plans={CONFIG.plans} brokers={CONFIG.brokers} />

      <section className="band">
        <div className="wrap">
          <h2 data-reveal="">Is this for you?</h2>
          <div className="two">
            <div className="box yes card-glow" data-reveal="" style={delayStyle(0)}>
              <div className="box-head">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <h3>Good fit if you</h3>
              </div>
              <ul>
                <li>Want ready setups instead of spending hours on charts</li>
                <li>Can follow Telegram alerts during market hours</li>
                <li>Always use a stop-loss and risk 1–2% per trade</li>
                <li>Understand that losing trades are part of trading</li>
              </ul>
            </div>
            <div className="box no card-glow" data-reveal="" style={delayStyle(90)}>
              <div className="box-head">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m15 9-6 6m0-6 6 6" />
                </svg>
                <h3>Not a fit if you</h3>
              </div>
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
                <th>Silver Monthly / Gold Quarterly</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  <td data-label="Free trial">{row.trial}</td>
                  <td data-label="Silver Monthly / Gold Quarterly">{row.paid}</td>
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
                Pick the 15-day free trial or choose the Silver Monthly Plan or
                Gold Quarterly Plan to join the VIP channel.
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
          <span className="close-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 3v18h18" />
              <path d="m7 14 4-4 4 3 5-6" />
            </svg>
            Daily Gold, BTC &amp; Forex Setups
          </span>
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
