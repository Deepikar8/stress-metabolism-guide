import { sources } from '@/data/sources'
import { FadeIn } from '@/components/FadeIn'

const categoryConfig = {
  physiology: { label: 'Stress Physiology', emoji: '📈', color: 'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300' },
  cortisol: { label: 'Cortisol & HPA Axis', emoji: '🔄', color: 'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300' },
  thyroid: { label: 'Thyroid', emoji: '🦋', color: 'bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300' },
  metabolism: { label: 'Metabolism', emoji: '⚡', color: 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300' },
  gut: { label: 'Gut & Microbiome', emoji: '🦠', color: 'bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300' },
  sleep: { label: 'Sleep & Circadian', emoji: '🌙', color: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300' },
  treatment: { label: 'Interventions', emoji: '✅', color: 'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300' },
} as const

type Category = keyof typeof categoryConfig
const categoryOrder: Category[] = ['physiology', 'cortisol', 'thyroid', 'metabolism', 'gut', 'sleep', 'treatment']

export const metadata = {
  title: 'Sources | Stress & Metabolism Guide',
  description: 'Research and books behind the Stress & Metabolism Guide.',
}

export default function SourcesPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                Sources & references
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                The research, books, and clinical guidelines informing this site. A curated selection
                — not an exhaustive reference list.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Sources by category */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        {categoryOrder.map((catId, catIdx) => {
          const cfg = categoryConfig[catId]
          const catSources = sources.filter((s) => s.category === catId)
          if (catSources.length === 0) return null
          return (
            <FadeIn key={catId} delay={catIdx * 0.05}>
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{cfg.emoji}</span>
                  <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">{cfg.label}</h2>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${cfg.color}`}>
                    {catSources.length} {catSources.length === 1 ? 'source' : 'sources'}
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {catSources.map((source) => (
                    <div
                      key={source.id}
                      className="bg-white dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-xl p-5"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-stone-900 dark:text-stone-100 text-sm leading-snug flex-1">
                          {source.url ? (
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-rose-700 dark:hover:text-rose-400 hover:underline transition-colors"
                            >
                              {source.title}
                            </a>
                          ) : (
                            source.title
                          )}
                        </h3>
                        <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0">{source.year}</span>
                      </div>
                      {source.authors && (
                        <p className="text-xs text-stone-500 dark:text-stone-400 mb-1">{source.authors}</p>
                      )}
                      {source.journal && (
                        <p className="text-xs text-stone-400 dark:text-stone-500 italic mb-2">{source.journal}</p>
                      )}
                      <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">{source.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          )
        })}
      </div>

      {/* Disclaimer */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>For education only.</strong> This site synthesises research for general awareness.
            It does not replace professional medical consultation. All content should be evaluated
            alongside qualified expert guidance.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
