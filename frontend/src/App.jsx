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
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 text-sm font-bold text-white shadow-sm">
              SI
            </span>
            <div>
              <h1 className="text-lg font-semibold leading-tight text-stone-900">
                SpeakItUp
              </h1>
              <p className="text-xs text-stone-500">
                Voice to WhatsApp Ads
              </p>
            </div>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
            Frontend Ready
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 py-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-semibold text-stone-900">
            Turn Telugu &amp; Tenglish voice notes into WhatsApp ads
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Built for home businesses. Speak naturally about your product,
            answer quick follow-up questions if anything is missing, and copy
            ready-to-share Telugu and English ads.
          </p>
        </section>

        <section className="mt-6" aria-labelledby="workflow-heading">
          <h3
            id="workflow-heading"
            className="text-xs font-semibold uppercase tracking-wider text-stone-500"
          >
            Core Workflow
          </h3>
          <ol className="mt-3 space-y-3">
            {WORKFLOW_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-semibold text-white">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-stone-900">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm text-stone-600">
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
