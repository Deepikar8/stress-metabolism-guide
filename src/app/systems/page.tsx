import { bodySystems } from '@/data/body-systems'
import { FadeIn } from '@/components/FadeIn'

const colorMap: Record<string, { card: string; impact: string }> = {
  blue: { card: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40', impact: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800/40 text-blue-800 dark:text-blue-300' },
  orange: { card: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800/40', impact: 'bg-orange-100 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800/40 text-orange-800 dark:text-orange-300' },
  green: { card: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/40', impact: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800/40 text-green-800 dark:text-green-300' },
  indigo: { card: 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/40', impact: 'bg-indigo-100 dark:bg-indigo-900/30 border-indigo-200 dark:border-indigo-800/40 text-indigo-800 dark:text-indigo-300' },
  yellow: { card: 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800/40', impact: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800/40 text-yellow-800 dark:text-yellow-300' },
  rose: { card: 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40', impact: 'bg-rose-100 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300' },
  purple: { card: 'bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800/40', impact: 'bg-purple-100 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/40 text-purple-800 dark:text-purple-300' },
}

export const metadata = {
  title: 'Body Systems | Stress & Metabolism Guide',
  description: 'How chronic stress affects the thyroid, adrenals, gut, circadian rhythm, blood sugar, inflammation, and autonomic nervous system.',
}

export default function SystemsPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                Related body systems
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Chronic stress doesn't affect just one system — it disrupts the entire network.
                These seven systems are all downstream of the HPA axis and cortisol, and all
                influence each other.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Systems */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        {bodySystems.map((system, i) => {
          const c = colorMap[system.color] ?? colorMap.rose
          return (
            <FadeIn key={system.id} delay={i * 0.05}>
              <div className={`border rounded-2xl p-6 sm:p-8 ${c.card}`}>
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Name + role */}
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{system.emoji}</span>
                      <h2 className={`text-xl font-bold ${system.textColor} dark:opacity-90`}>{system.name}</h2>
                    </div>
                    <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">{system.role}</p>
                  </div>

                  {/* Stress impact */}
                  <div>
                    <div className={`border rounded-xl p-4 h-full ${c.impact}`}>
                      <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Under chronic stress</span>
                      <p className="text-sm mt-2 leading-relaxed">{system.stressImpact}</p>
                    </div>
                  </div>

                  {/* Signs + labs */}
                  <div>
                    <div className="mb-4">
                      <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Signs of dysregulation</span>
                      <ul className="mt-2 space-y-1">
                        {system.signsOfDysregulation.map((sign, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                            <span className="text-rose-400 shrink-0">•</span>
                            <span>{sign}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {system.labMarkers && system.labMarkers.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Lab markers (discuss with doctor)</span>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {system.labMarkers.map((lab) => (
                            <span key={lab} className="bg-white/70 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-700 rounded-full px-2 py-0.5 text-xs text-stone-600 dark:text-stone-400">
                              {lab}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </FadeIn>
          )
        })}
      </section>

      {/* Disclaimer */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>Educational purposes only.</strong> Lab markers listed are for general context.
            Any testing, interpretation, and treatment decisions must be made with a licensed
            healthcare provider.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
