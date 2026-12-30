import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Sample Ad', href: '#sample-ad' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface-elevated/95 backdrop-blur-sm">
      <nav
        className="mx-auto flex max-w-4xl items-center justify-between px-page-x py-3"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-button bg-brand-600 text-sm font-bold text-white shadow-card">
            SI
          </span>
          <div>
            <span className="block text-base font-bold leading-tight text-ink">
              SpeakItUp
            </span>
            <span className="block text-xs text-ink-subtle">
              Voice to WhatsApp Ads
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 sm:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#get-started" className="btn btn-primary">
            Get Started
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="btn btn-secondary px-3 sm:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border bg-surface-elevated px-page-x py-4 sm:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-touch items-center rounded-button px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#get-started"
            onClick={handleLinkClick}
            className="btn btn-primary mt-3 w-full"
          >
            Get Started
          </a>
        </div>
      )}
    </header>
  );
}
