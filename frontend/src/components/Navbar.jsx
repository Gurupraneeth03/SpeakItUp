import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Features', sectionId: 'features' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Sample Ad', sectionId: 'sample-ad' },
];

export default function Navbar({ currentView = 'landing', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSectionClick = (event, sectionId) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate('landing', sectionId);
    }
    setMenuOpen(false);
  };

  const handleViewClick = (view) => {
    if (onNavigate) {
      onNavigate(view);
    }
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
          onClick={(event) => handleSectionClick(event, 'top')}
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
        <div className="hidden items-center gap-5 sm:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <a
                  href={`#${link.sectionId}`}
                  onClick={(event) => handleSectionClick(event, link.sectionId)}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleViewClick('dashboard')}
              aria-current={currentView === 'dashboard' ? 'page' : undefined}
              className={`btn btn-secondary ${
                currentView === 'dashboard' ? 'border-brand-600 bg-brand-50 text-brand-800' : ''
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('login')}
              aria-current={currentView === 'login' ? 'page' : undefined}
              className={`btn btn-secondary ${
                currentView === 'login' ? 'border-brand-600 bg-brand-50 text-brand-800' : ''
              }`}
            >
              Seller Login
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('register')}
              aria-current={currentView === 'register' ? 'page' : undefined}
              className="btn btn-primary"
            >
              Get Started
            </button>
          </div>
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
              <li key={link.sectionId}>
                <a
                  href={`#${link.sectionId}`}
                  onClick={(event) => handleSectionClick(event, link.sectionId)}
                  className="flex min-h-touch items-center rounded-button px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleViewClick('dashboard')}
              aria-current={currentView === 'dashboard' ? 'page' : undefined}
              className={`btn btn-secondary col-span-2 w-full ${
                currentView === 'dashboard' ? 'border-brand-600 bg-brand-50 text-brand-800' : ''
              }`}
            >
              Seller Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('login')}
              aria-current={currentView === 'login' ? 'page' : undefined}
              className={`btn btn-secondary w-full ${
                currentView === 'login' ? 'border-brand-600 bg-brand-50 text-brand-800' : ''
              }`}
            >
              Seller Login
            </button>
            <button
              type="button"
              onClick={() => handleViewClick('register')}
              aria-current={currentView === 'register' ? 'page' : undefined}
              className="btn btn-primary w-full"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
