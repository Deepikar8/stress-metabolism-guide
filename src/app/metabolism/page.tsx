import { metabolismLowSigns } from '@/data/metabolism'
import { FadeIn } from '@/components/FadeIn'

const colorMap: Record<string, { card: string; stress: string; text: string }> = {
  stone: { card: 'bg-stone-50 dark:bg-stone-800/50 border-stone-200 dark:border-stone-700', stress: 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300', text: 'text-stone-900 dark:text-stone-100' },
  blue: { card: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40', stress: 'bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800/40 text-blue-800 dark:text-blue-300', text: 'text-blue-900 dark:text-blue-200' },
  purple: { card: 'bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800/40', stress: 'bg-purple-100 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800/40 text-purple-800 dark:text-purple-300', text: 'text-purple-900 dark:text-purple-200' },
  orange: { card: 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800/40', stress: 'bg-orange-100 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800/40 text-orange-800 dark:text-orange-300', text: 'text-orange-900 dark:text-orange-200' },
  green: { card: 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/40', stress: 'bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800/40 text-green-800 dark:text-green-300', text: 'text-green-900 dark:text-green-200' },
  indigo: { card: 'bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/40', stress: 'bg-indigo-100 dark:bg-indigo-900/30 border-indigo-200 dark:border-indigo-800/40 text-indigo-800 dark:text-indigo-300', text: 'text-indigo-900 dark:text-indigo-200' },
  amber: { card: 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40', stress: 'bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800/40 text-amber-800 dark:text-amber-300', text: 'text-amber-900 dark:text-amber-200' },
  rose: { card: 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40', stress: 'bg-rose-100 dark:bg-rose-900/30 border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300', text: 'text-rose-900 dark:text-rose-200' },
}

export const metadata = {
  title: 'Metabolism Explained | Stress & Metabolism Guide',
  description: 'What metabolism actually is, signs it is running low, and how chronic stress is the hidden driver.',
}

export default function MetabolismPage() {
  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-amber-50/30 to-orange-50/20 dark:from-stone-900 dark:via-amber-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                What metabolism actually is
              </h1>
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                Metabolism is not just how fast you burn calories. It is how every cell in your body
                converts fuel into energy — and it is profoundly sensitive to cortisol, thyroid
                function, and chronic stress.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* What metabolism is */}
      <FadeIn delay={0.05}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-4">
              Beyond "calories burned"
            </h2>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-4">
              Most people understand metabolism as the rate at which the body burns calories. This is
              part of it — but metabolism is more accurately described as the sum of all chemical
              reactions that convert food into energy your cells can actually use.
            </p>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-4">
              Every function in your body — every heartbeat, every thought, every immune response —
              is powered by cellular energy production. The currency is <strong>ATP</strong>
              (adenosine triphosphate), produced inside mitochondria. When metabolic efficiency
              drops, every system in the body feels it.
            </p>
            <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
              Three systems regulate metabolic rate most powerfully: the <strong>thyroid</strong>
              (the master metabolic governor), <strong>blood sugar regulation</strong> (how efficiently
              glucose reaches cells), and <strong>mitochondrial health</strong> (how well cells convert
              fuel). All three are disrupted by chronic cortisol.
            </p>
          </div>
        </section>
      </FadeIn>

      {/* The triangle */}
      <FadeIn delay={0.05}>
        <section className="bg-white dark:bg-stone-900 border-y border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-5">The cortisol-thyroid-blood sugar triangle</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { emoji: '📈', title: 'Cortisol', body: 'Chronically elevated cortisol suppresses thyroid conversion (T4→T3), raises blood glucose, and signals the body to store fat. The root driver.', color: 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800/40' },
                { emoji: '🦋', title: 'Thyroid (T3)', body: 'Active thyroid hormone (T3) regulates metabolic rate, temperature, and energy. Cortisol blocks its production — causing functional hypothyroidism even with normal TSH.', color: 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/40' },
                { emoji: '📊', title: 'Blood Sugar', body: 'Cortisol repeatedly dumps glucose into the bloodstream. Without physical exertion, insulin must clear it — eventually causing insulin resistance and fat storage.', color: 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40' },
              ].map((item) => (
                <div key={item.title} className={`border rounded-xl p-5 ${item.color}`}>
                  <div className="text-2xl mb-3">{item.emoji}</div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 mb-2">{item.title}</h3>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Signs of low metabolism */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <FadeIn>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">Signs your metabolism may be running low</h2>
            <p className="text-stone-500 dark:text-stone-400">
              These signs often appear together — because they share the same upstream causes.
              Each one also has a direct connection to chronic stress.
            </p>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-5">
          {metabolismLowSigns.map((sign, i) => {
            const c = colorMap[sign.color] ?? colorMap.stone
            return (
              <FadeIn key={sign.id} delay={i * 0.04}>
                <div className={`border rounded-2xl p-6 h-full ${c.card}`}>
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-3xl">{sign.emoji}</span>
                    <div>
                      <h3 className={`text-lg font-bold ${c.text}`}>{sign.name}</h3>
                      <p className="text-stone-500 dark:text-stone-400 text-xs italic">{sign.tagline}</p>
                    </div>
                  </div>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-3">{sign.plainExplanation}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 italic mb-4 leading-relaxed">{sign.underlyingMechanism}</p>

                  <div className="mb-4">
                    <span className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Common signs</span>
                    <ul className="mt-2 space-y-1">
                      {sign.commonSigns.map((s, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                          <span className="text-amber-500 shrink-0">•</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`border rounded-xl p-3 ${c.stress}`}>
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Stress connection</span>
                    <p className="text-xs mt-1 leading-relaxed">{sign.stressLink}</p>
                  </div>

                  {sign.labMarker && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="text-xs text-stone-400 dark:text-stone-500">Lab context:</span>
                      <span className="text-xs bg-white/70 dark:bg-stone-900/50 border border-stone-200 dark:border-stone-700 rounded-full px-2 py-0.5 text-stone-600 dark:text-stone-400">{sign.labMarker}</span>
                    </div>
                  )}
                </div>
              </FadeIn>
            )
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <FadeIn>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>Educational purposes only.</strong> Lab markers mentioned are for general
            awareness. Always discuss symptoms, testing, and treatment with a licensed healthcare
            provider. Do not self-diagnose or self-treat based on this information.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
