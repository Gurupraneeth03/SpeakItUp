/**
 * Shared responsive layout shell for seller authentication pages.
 */
export default function AuthLayout({
  badge,
  title,
  subtitle,
  teluguSubtitle,
  onBackHome,
  children,
}) {
  return (
    <main className="mx-auto w-full max-w-lg px-page-x py-8 sm:py-12">
      <div className="mb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-touch items-center gap-1.5 rounded-button px-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back to SpeakItUp Home
        </button>
      </div>

      <section className="card p-6 sm:p-8" aria-labelledby="auth-heading">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-brand">{badge}</span>
          <span className="badge badge-whatsapp">Telugu &amp; Tenglish Sellers</span>
        </div>

        <h1
          id="auth-heading"
          className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {title}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {subtitle}
        </p>

        {teluguSubtitle && (
          <p className="telugu-text mt-3 rounded-button border border-border bg-surface-muted px-3.5 py-2.5 text-xs text-ink sm:text-sm">
            {teluguSubtitle}
          </p>
        )}

        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}
