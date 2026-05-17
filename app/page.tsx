export default function Home() {
  const faqs = [
    {
      q: 'Which tools does FocusGuard integrate with?',
      a: 'FocusGuard connects to Google Calendar and Slack via OAuth. It reads calendar events and updates Slack statuses automatically to signal focus time.'
    },
    {
      q: 'How does automatic focus protection work?',
      a: 'Our engine detects gaps of 90+ minutes with no meetings, marks them as focus blocks, and sets a Slack DND status so teammates know not to interrupt.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel from your billing portal at any time. Your team keeps access until the end of the current billing period.'
    }
  ]

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16 gap-20">

      {/* Hero */}
      <section className="max-w-3xl w-full text-center flex flex-col items-center gap-6">
        <span className="text-xs font-semibold tracking-widest uppercase text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full">
          For Engineering Managers &amp; Team Leads
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          Protect your team&apos;s{' '}
          <span className="text-[#58a6ff]">deep work hours</span>
          {' '}automatically
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl">
          FocusGuard connects to Google Calendar and Slack to detect focus blocks, shield them from interruptions, and give you a live view of your team&apos;s concentration patterns.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="mt-2 inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start protecting focus — $16/mo
        </a>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#8b949e] mt-2">
          <span>✓ Google Calendar sync</span>
          <span>✓ Slack DND automation</span>
          <span>✓ Team focus dashboard</span>
          <span>✓ Cancel anytime</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full" id="pricing">
        <div className="border border-[#30363d] rounded-2xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-xl">Team Plan</span>
            <span className="text-xs bg-[#58a6ff]/10 text-[#58a6ff] font-semibold px-2 py-1 rounded-full">Most popular</span>
          </div>
          <div className="flex items-end gap-1">
            <span className="text-5xl font-extrabold text-white">$16</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <ul className="flex flex-col gap-3 text-sm text-[#c9d1d9]">
            {[
              'Unlimited team members',
              'Google Calendar integration',
              'Slack status automation',
              'Focus pattern analytics',
              'Webhook-based real-time sync',
              'Priority email support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="mt-2 block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
          <p className="text-xs text-center text-[#8b949e]">No credit card required to try. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full flex flex-col gap-4" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-2">Frequently asked questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q} className="border border-[#30363d] rounded-xl p-5 bg-[#161b22] flex flex-col gap-2">
            <p className="font-semibold text-white">{q}</p>
            <p className="text-sm text-[#8b949e]">{a}</p>
          </div>
        ))}
      </section>

      <footer className="text-xs text-[#8b949e] text-center">
        &copy; {new Date().getFullYear()} FocusGuard. All rights reserved.
      </footer>
    </main>
  )
}
