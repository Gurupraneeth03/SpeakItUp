const WORKFLOW_STEPS = [
  {
    step: '1',
    title: 'Record Voice',
    description: 'Describe your product in Telugu or Tenglish from your phone.',
  },
  {
    step: '2',
    title: 'Transcribe & Extract',
    description: 'Convert speech to text and extract only facts you stated.',
  },
  {
    step: '3',
    title: 'Follow-Up Questions',
    description: 'Fill in missing essentials like price, quantity, or delivery.',
  },
  {
    step: '4',
    title: 'WhatsApp Ads',
    description: 'Get clean Telugu and English ad copy ready to share.',
  },
];

function App() {
  return (
    <div className="app-shell">
      <header className="border-b border-border bg-surface-elevated">
        <div className="mx-auto flex max-w-xl items-center justify-between px-page-x py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-button bg-brand-600 text-sm font-bold text-white shadow-card">
              SI
            </span>
            <div>
              <h1 className="text-lg font-semibold leading-tight text-ink">
                SpeakItUp
              </h1>
              <p className="text-xs text-ink-subtle">
                Voice to WhatsApp Ads
              </p>
            </div>
          </div>
          <span className="badge badge-brand">
            Design System Ready
          </span>
        </div>
      </header>

      <main className="page-container">
        <section className="card">
          <span className="badge badge-whatsapp">
            Telugu &amp; English Ready
          </span>
          <h2 className="mt-3 text-xl font-semibold leading-snug text-ink">
            Turn Telugu &amp; Tenglish voice notes into WhatsApp ads
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Built for home businesses. Speak naturally about your product,
            answer quick follow-up questions if anything is missing, and copy
            ready-to-share Telugu and English ads.
          </p>
          <p className="telugu-text mt-3 rounded-button bg-surface-muted px-3.5 py-2.5 text-sm text-ink">
            ఇంటి వద్ద తయారు చేసిన స్వచ్ఛమైన ఉత్పత్తులను సులభంగా WhatsApp లో షేర్ చేయండి.
          </p>
        </section>

        <section className="mt-6" aria-labelledby="workflow-heading">
          <h3 id="workflow-heading" className="section-label">
            Core Workflow
          </h3>
          <ol className="mt-3 space-y-3">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="card flex items-start gap-3 p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-ink text-xs font-semibold text-white">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}

export default App;
