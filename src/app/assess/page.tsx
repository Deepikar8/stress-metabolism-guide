import { stressHighSigns } from '@/data/stress-signs'
import { metabolismLowSigns } from '@/data/metabolism'
import { labMarkers, type MarkerCategory } from '@/data/lab-markers'
import { FadeIn } from '@/components/FadeIn'

const categoryConfig: Record<MarkerCategory, { label: string; emoji: string; color: string }> = {
  cortisol: { label: 'Cortisol & HPA Axis', emoji: '📈', color: 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300' },
  thyroid: { label: 'Thyroid', emoji: '🦋', color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300' },
  'blood-sugar': { label: 'Blood Sugar & Insulin', emoji: '📊', color: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300' },
  inflammation: { label: 'Inflammation', emoji: '🔥', color: 'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300' },
  metabolic: { label: 'Metabolic', emoji: '⚡', color: 'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300' },
}

const categoryOrder: MarkerCategory[] = ['cortisol', 'thyroid', 'blood-sugar', 'inflammation', 'metabolic']

const domainConfig = {
  physical: { label: 'Physical', emoji: '💪', color: 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40' },
  cognitive: { label: 'Cognitive', emoji: '🧠', color: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40' },
  behavioral: { label: 'Behavioral', emoji: '🔄', color: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800/40' },
  metabolic: { label: 'Metabolic', emoji: '⚖️', color: 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40' },
}

export const metadata = {
  title: 'How to Assess | Stress & Metabolism Guide',
  description: 'Recognizing symptom patterns and understanding lab markers to discuss with your doctor.',
}

export default function AssessPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                How to assess
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Recognising symptom patterns and understanding which lab markers to discuss with
                your doctor. This page is educational context — not a diagnostic tool.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Top disclaimer */}
      <FadeIn delay={0.05}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>Important:</strong> The information on this page is for educational purposes only.
            Symptom patterns and lab markers provide general context for understanding these systems —
            they are not diagnostic criteria. Always work with a licensed healthcare provider before
            ordering tests or making any treatment decisions. Do not self-diagnose.
          </div>
        </section>
      </FadeIn>

      {/* Symptom patterns */}
      <FadeIn delay={0.05}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">Recognising symptom patterns</h2>
          <p className="text-stone-500 dark:text-stone-400 mb-8">Signs that often cluster together when stress and metabolism are dysregulated.</p>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-4">Signs stress may be high</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {(['physical', 'cognitive', 'behavioral', 'metabolic'] as const).map((domain) => {
                const domainSigns = stressHighSigns.filter((s) => s.domain === domain)
                const cfg = domainConfig[domain]
                return (
                  <div key={domain} className={`border rounded-xl p-5 ${cfg.color}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span>{cfg.emoji}</span>
                      <h4 className="font-semibold text-stone-900 dark:text-stone-100 text-sm">{cfg.label}</h4>
                    </div>
                    <ul className="space-y-2">
                      {domainSigns.map((sign) => (
                        <li key={sign.id}>
                          <div className="flex items-center gap-2 text-sm text-stone-700 dark:text-stone-300">
                            <span>{sign.emoji}</span>
                            <span className="font-medium">{sign.name}</span>
                          </div>
                          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 pl-6">{sign.tagline}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-4">Signs metabolism may be low</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {metabolismLowSigns.map((sign) => (
                <div key={sign.id} className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span>{sign.emoji}</span>
                    <span className="font-medium text-stone-900 dark:text-stone-100 text-sm">{sign.name}</span>
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">{sign.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Lab markers */}
      <FadeIn delay={0.1}>
        <section className="bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Lab markers to discuss with your doctor</h2>
            </div>
            <p className="text-stone-500 dark:text-stone-400 mb-4 text-sm">
              What each marker measures and why it's relevant to stress-metabolism overlap.
              Context and symptoms always matter alongside numbers.
            </p>
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-4 mb-8 text-sm text-rose-800 dark:text-rose-300">
              <strong>Reminder:</strong> Every marker below should be interpreted by a qualified clinician
              in the context of your full health history. Do not order or interpret labs without professional guidance.
            </div>

            <div className="space-y-10">
              {categoryOrder.map((catId) => {
                const cfg = categoryConfig[catId]
                const catMarkers = labMarkers.filter((m) => m.category === catId)
                if (catMarkers.length === 0) return null
                return (
                  <div key={catId}>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl">{cfg.emoji}</span>
                      <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{cfg.label}</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cfg.color}`}>
                        {catMarkers.length} markers
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {catMarkers.map((marker) => (
                        <div key={marker.id} className="bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-xl p-5">
                          <div className="flex items-center gap-2 mb-3">
                            <span>{marker.emoji}</span>
                            <h4 className="font-bold text-stone-900 dark:text-stone-100 text-sm">{marker.name}</h4>
                          </div>
                          <div className="space-y-3">
                            <div>
                              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">What it measures</span>
                              <p className="text-xs text-stone-700 dark:text-stone-300 mt-1 leading-relaxed">{marker.whatItMeasures}</p>
                            </div>
                            <div>
                              <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Why it matters here</span>
                              <p className="text-xs text-stone-700 dark:text-stone-300 mt-1 leading-relaxed">{marker.stressMetabolismRelevance}</p>
                            </div>
                            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 rounded-lg p-3">
                              <span className="text-xs font-semibold text-rose-700 dark:text-rose-400 uppercase tracking-wider">⚕ Important note</span>
                              <p className="text-xs text-rose-800 dark:text-rose-300 mt-1 leading-relaxed">{marker.notes}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Bottom disclaimer */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 pt-6">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>This page is for education only.</strong> Symptom patterns and lab markers
            are provided for general awareness. They are not diagnostic criteria. Treatment should
            only be initiated in collaboration with a licensed healthcare provider who has reviewed
            your full clinical picture.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
