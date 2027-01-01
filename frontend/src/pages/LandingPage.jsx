const FEATURES = [
  {
    id: 'voice-input',
    badge: 'Telugu & Tenglish',
    title: 'Speak Naturally in Your Language',
    description:
      'Record product details in pure Telugu or everyday Telugu-English mix straight from your mobile browser — no typing needed.',
  },
  {
    id: 'no-fabrication',
    badge: 'Accurate Extraction',
    title: 'Zero Made-Up Product Details',
    description:
      'SpeakItUp extracts only the facts you actually said. Prices, weights, and delivery terms are never guessed or invented.',
  },
  {
    id: 'follow-ups',
    badge: 'Smart Prompts',
    title: 'Quick Follow-Up Questions',
    description:
      'If an essential detail like price, pack size, or delivery area is missing, SpeakItUp asks you a simple follow-up before creating your ad.',
  },
  {
    id: 'whatsapp-ads',
    badge: 'Ready to Share',
    title: 'Bilingual WhatsApp Ads',
    description:
      'Generate clean, customer-ready Telugu and English WhatsApp ad copy formatted for groups, broadcasts, and status updates.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Record Voice',
    description:
      'Describe your homemade snacks, pickles, sarees, or crafts in Telugu or Tenglish.',
  },
  {
    step: '2',
    title: 'Transcribe & Extract',
    description:
      'Speech-to-text converts your audio and structures only the product facts you stated.',
  },
  {
    step: '3',
    title: 'Answer Follow-Ups',
    description:
      'Fill in any missing essentials like price, quantity, or local delivery details.',
  },
  {
    step: '4',
    title: 'Share on WhatsApp',
    description:
      'Copy or share polished Telugu and English ads directly with your customers.',
  },
];

export default function LandingPage({ onNavigate }) {
  return (
    <main id="top" className="mx-auto w-full max-w-4xl px-page-x py-8 sm:py-12">
      {/* Hero Section */}
      <section className="card p-6 sm:p-8" aria-labelledby="hero-heading">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-brand">Built for Home Businesses</span>
          <span className="badge badge-whatsapp">Telugu &amp; English Ads</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-4xl sm:leading-tight"
        >
          Turn Telugu &amp; Tenglish Voice Notes into Ready-to-Share WhatsApp Ads
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          SpeakItUp helps Telugu-speaking home sellers create clear, trustworthy
          product ads without struggling with typing or formatting. Just speak
          about your product, answer any quick follow-up questions, and get
          clean Telugu and English WhatsApp copy in seconds.
        </p>

        <p className="telugu-text mt-4 rounded-button border border-border bg-surface-muted px-4 py-3 text-sm text-ink">
          ఇంటి వద్ద తయారు చేసిన స్వచ్ఛమైన ఉత్పత్తులను మీ మాటల్లో చెప్పండి —
          తెలుగు మరియు ఇంగ్లీష్‌లో WhatsApp ప్రకటనలు సిద్ధంగా పొందండి.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onNavigate?.('register')}
            className="btn btn-primary"
          >
            Register as Seller
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('login')}
            className="btn btn-secondary"
          >
            Seller Login
          </button>
          <a href="#sample-ad" className="btn btn-secondary">
            View Sample Ad
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mt-10 scroll-mt-20" aria-labelledby="features-heading">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">Why SpeakItUp</p>
            <h2
              id="features-heading"
              className="mt-1 text-xl font-bold text-ink sm:text-2xl"
            >
              Designed for real-world home sellers
            </h2>
          </div>
          <p className="text-sm text-ink-subtle">
            Simple, honest, and mobile-first.
          </p>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <article key={feature.id} className="card flex flex-col justify-between">
              <div>
                <span className="badge badge-brand">{feature.badge}</span>
                <h3 className="mt-3 text-base font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="mt-10 scroll-mt-20"
        aria-labelledby="workflow-heading"
      >
        <p className="section-label">Core Workflow</p>
        <h2
          id="workflow-heading"
          className="mt-1 text-xl font-bold text-ink sm:text-2xl"
        >
          From voice recording to WhatsApp in 4 steps
        </h2>

        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className="card flex items-start gap-3.5 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-ink text-xs font-bold text-white">
                {item.step}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Sample Output Preview */}
      <section
        id="sample-ad"
        className="mt-10 scroll-mt-20"
        aria-labelledby="sample-heading"
      >
        <p className="section-label">Sample Output</p>
        <h2
          id="sample-heading"
          className="mt-1 text-xl font-bold text-ink sm:text-2xl"
        >
          One voice note, two ready-to-share ads
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="card-muted">
            <span className="badge badge-warning">Spoken Input (Tenglish)</span>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              &ldquo;Intlo chesina avakaya pachadi undi, half kg ₹250, pure
              groundnut oil tho chesamu. Vijayawada lo same-day delivery
              untundi.&rdquo;
            </p>
          </div>

          <div className="card border-whatsapp-100 bg-whatsapp-50/40">
            <span className="badge badge-whatsapp">WhatsApp Ad Preview</span>
            <div className="mt-3 space-y-2 text-sm text-ink">
              <p className="telugu-text font-medium">
                మా ఇంట్లో స్వచ్ఛమైన వేరుశెనగ నూనెతో చేసిన ఆవకాయ పచ్చడి — 500గ్రా
                ₹250. విజయవాడలో అదే రోజు డెలివరీ అందుబాటులో ఉంది.
              </p>
              <p className="border-t border-border pt-2 text-ink-muted">
                Homemade Avakaya Pickle made with pure groundnut oil — 500g
                ₹250. Same-day delivery available in Vijayawada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA & Footer */}
      <section
        id="get-started"
        className="card mt-10 scroll-mt-20 bg-brand-50/60 p-6 text-center sm:p-8"
        aria-labelledby="cta-heading"
      >
        <h2 id="cta-heading" className="text-xl font-bold text-ink sm:text-2xl">
          Ready to turn your voice into customer-ready ads?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted">
          SpeakItUp is being built step-by-step for Telugu home businesses.
          Voice recording, AI extraction, and one-tap WhatsApp sharing are
          coming up next.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate?.('register')}
            className="btn btn-whatsapp"
          >
            Create Seller Account
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('login')}
            className="btn btn-secondary"
          >
            Seller Sign In
          </button>
        </div>
      </section>

      <footer className="mt-10 border-t border-border pt-6 text-center text-xs text-ink-subtle">
        <p>SpeakItUp — AI-powered Voice to WhatsApp Ads for Telugu Home Businesses</p>
      </footer>
    </main>
  );
}
