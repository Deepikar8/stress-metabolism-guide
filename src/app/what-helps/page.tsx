import { stressStrategies, type StrategyCategory } from '@/data/strategies'
import { FadeIn } from '@/components/FadeIn'

const categories: { id: StrategyCategory; label: string; emoji: string; description: string }[] = [
  { id: 'nervous-system', label: 'Nervous System Regulation', emoji: '🧘', description: 'Directly targeting the HPA axis and autonomic balance' },
  { id: 'sleep', label: 'Sleep & Circadian Rhythm', emoji: '🌙', description: 'Restoring the cortisol-melatonin cycle' },
  { id: 'nutrition', label: 'Nutrition & Blood Sugar', emoji: '🥚', description: 'Stabilising glucose to reduce cortisol load' },
  { id: 'movement', label: 'Movement', emoji: '🏃', description: 'Exercise that builds metabolism without raising cortisol' },
]

const evidenceColors = {
  strong: 'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300',
  moderate: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300',
  limited: 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400',
}

const categoryColors: Record<StrategyCategory, string> = {
  'nervous-system': 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40',
  sleep: 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/40',
  nutrition: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/40',
  movement: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800/40',
}

export const metadata = {
  title: 'What Helps | Stress & Metabolism Guide',
  description: 'Evidence-based strategies for nervous system regulation, sleep, nutrition, and movement — with the physiological mechanism for each.',
}

export default function WhatHelpsPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                What helps
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Evidence-based strategies — with the physiological mechanism explaining <em>why</em>
                each one works. Knowing the mechanism helps you prioritise and stick with it.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Evidence legend */}
      <FadeIn delay={0.05}>
        <section className="bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-stone-500 dark:text-stone-400 font-medium">Evidence tiers:</span>
              <span className={`px-2.5 py-1 rounded-full font-medium ${evidenceColors.strong}`}>Strong evidence</span>
              <span className={`px-2.5 py-1 rounded-full font-medium ${evidenceColors.moderate}`}>Moderate evidence</span>
              <span className={`px-2.5 py-1 rounded-full font-medium ${evidenceColors.limited}`}>Limited evidence</span>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {categories.map((cat, catIdx) => {
          const catStrategies = stressStrategies.filter((s) => s.category === cat.id)
          return (
            <FadeIn key={cat.id} delay={catIdx * 0.05}>
              <div>
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{cat.emoji}</span>
                    <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">{cat.label}</h2>
                  </div>
                  <p className="text-stone-500 dark:text-stone-400 text-sm">{cat.description}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  {catStrategies.map((strategy, i) => (
                    <FadeIn key={strategy.id} delay={i * 0.03}>
                      <div className={`border rounded-2xl p-6 h-full ${categoryColors[cat.id]}`}>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{strategy.emoji}</span>
                            <h3 className="font-bold text-stone-900 dark:text-stone-100">{strategy.name}</h3>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${evidenceColors[strategy.evidenceTier]}`}>
                            {strategy.evidenceTier === 'strong' ? 'Strong' : strategy.evidenceTier === 'moderate' ? 'Moderate' : 'Limited'}
                          </span>
                        </div>

                        <p className="text-xs text-stone-500 dark:text-stone-400 italic mb-3">{strategy.tagline}</p>
                        <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-4">{strategy.description}</p>

                        {/* Physiological mechanism — distinctive section */}
                        <div className="bg-white/70 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-700 rounded-xl p-4 mb-4">
                          <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Why it works (mechanism)</span>
                          <p className="text-xs text-stone-700 dark:text-stone-300 mt-1.5 leading-relaxed">{strategy.physiologicalMechanism}</p>
                        </div>

                        {/* Best for */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {strategy.bestFor.map((item) => (
                            <span key={item} className="bg-white/70 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-700 rounded-full px-2 py-0.5 text-xs text-stone-600 dark:text-stone-400">
                              {item}
                            </span>
                          ))}
                        </div>

                        {/* Notes */}
                        {strategy.notes && (
                          <p className="text-xs text-stone-400 dark:text-stone-500 italic leading-relaxed border-t border-stone-200 dark:border-stone-700 pt-3">
                            {strategy.notes}
                          </p>
                        )}
                      </div>
                    </FadeIn>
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
            <strong>Educational purposes only.</strong> These strategies are evidence-informed
            general wellness approaches. They are not medical treatment. If you have a health
            condition, discuss any changes to exercise, diet, or lifestyle with your doctor first.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
