import { cortisolConnections } from '@/data/cortisol-connections'
import { FadeIn } from '@/components/FadeIn'

const colorMap: Record<string, { card: string; outcome: string; text: string }> = {
  yellow: { card: 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800/40', outcome: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800/40 text-yellow-800 dark:text-yellow-300', text: 'text-yellow-900 dark:text-yellow-200' },
  blue: { card: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40', outcome: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800/40 text-blue-800 dark:text-blue-300', text: 'text-blue-900 dark:text-blue-200' },
  green: { card: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/40', outcome: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800/40 text-green-800 dark:text-green-300', text: 'text-green-900 dark:text-green-200' },
  rose: { card: 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40', outcome: 'bg-rose-100 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300', text: 'text-rose-900 dark:text-rose-200' },
}

export const metadata = {
  title: 'The Cortisol-Metabolism Connection | Stress & Metabolism Guide',
  description: 'How chronic cortisol drives blood sugar dysregulation, thyroid suppression, gut dysbiosis, and chronic inflammation.',
}

export default function ConnectionPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                How cortisol becomes a metabolic problem
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Cortisol is a survival hormone — perfectly designed for short-term threats.
                But chronically elevated cortisol disrupts metabolism through four distinct pathways.
                Each one compounds the others.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Intro */}
      <FadeIn delay={0.05}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="max-w-3xl">
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-4">
              Short-term cortisol elevation is entirely healthy — it mobilises energy, sharpens
              focus, and helps you respond to demands. The problem is when the stress signal
              never fully turns off. Chronic elevation rewires metabolism in ways that produce
              symptoms that often seem unrelated to stress.
            </p>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
              Below are the four main mechanisms. Read the cascades to understand why
              "I'm stressed" can manifest as weight gain, brain fog, hair loss, or digestive
              problems — because the same hormone is upstream of all of them.
            </p>
          </div>
        </section>
      </FadeIn>

      {/* Connections */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 space-y-8">
        {cortisolConnections.map((conn, i) => {
          const c = colorMap[conn.color] ?? colorMap.rose
          return (
            <FadeIn key={conn.id} delay={i * 0.06}>
              <div className={`border rounded-2xl p-6 sm:p-8 ${c.card}`}>
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl">{conn.emoji}</span>
                  <div>
                    <h2 className={`text-2xl font-bold ${c.text}`}>{conn.target}</h2>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Cortisol → {conn.target}</p>
                  </div>
                </div>

                {/* Mechanism */}
                <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-6">{conn.mechanism}</p>

                {/* Cascade */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-3">Step-by-step cascade</h3>
                  <div className="space-y-2">
                    {conn.cascade.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-xs font-bold text-stone-600 dark:text-stone-400 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clinical outcome */}
                <div className={`border rounded-xl p-4 ${c.outcome}`}>
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Long-term clinical outcome</span>
                  <p className="text-sm mt-1 leading-relaxed">{conn.clinicalOutcome}</p>
                </div>
              </div>
            </FadeIn>
          )
        })}
      </section>

      {/* Closing callout */}
      <FadeIn delay={0.1}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="bg-stone-900 text-white rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-3">Why these pathways compound each other</h2>
            <p className="text-stone-300 leading-relaxed mb-3">
              Each pathway feeds the others. Insulin resistance increases cortisol sensitivity.
              Gut dysbiosis increases cortisol production. Chronic inflammation creates cortisol
              resistance. Thyroid suppression slows every system, increasing stress load.
            </p>
            <p className="text-stone-300 leading-relaxed">
              This is why chronic stress can feel like it affects everything simultaneously —
              because it does. And why addressing the root (cortisol and HPA axis regulation)
              is often more effective than treating each symptom in isolation.
            </p>
          </div>
        </section>
      </FadeIn>

      {/* Disclaimer */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>Educational purposes only.</strong> This is a simplified account of complex
            physiology. Individual presentations vary. Always discuss symptoms and treatment
            options with a qualified healthcare provider.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
