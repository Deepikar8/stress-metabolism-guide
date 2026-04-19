import Link from 'next/link'
import { stressSignals } from '@/data/stress-physiology'
import { stressHighSigns } from '@/data/stress-signs'
import { metabolismLowSigns } from '@/data/metabolism'
import { bodySystems } from '@/data/body-systems'
import { cortisolConnections } from '@/data/cortisol-connections'
import { FadeIn } from '@/components/FadeIn'

export default function HomePage() {
  const stressSignsPreview = stressHighSigns.filter((s) =>
    ['poor-sleep', 'frequent-illness', 'muscle-tension', 'brain-fog', 'anxiety', 'energy-crashes'].includes(s.id)
  )
  const metabolismSignsPreview = metabolismLowSigns.filter((s) =>
    ['fatigue', 'cold-intolerance', 'weight-changes', 'slow-digestion', 'low-mood', 'brain-fog-metabolic'].includes(s.id)
  )

  return (
    <div>
      {/* Hero */}
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-950 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-full px-4 py-1.5 text-sm text-stone-700 dark:text-stone-300 mb-6">
                <span>⚖️</span>
                <span>Evidence-based · Plain language · No judgment</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-100 leading-tight mb-6">
                Your stress is metabolic.<br />
                <span className="text-rose-700 dark:text-rose-400">Your metabolism is stressed.</span>
              </h1>
              <p className="text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed mb-8 max-w-2xl">
                Chronic stress does not just make you feel anxious. It reshapes your hormones, your metabolism,
                your thyroid, your gut, your blood sugar — and your brain. This guide explains the physiology
                behind symptoms like fatigue, brain fog, weight gain, and poor sleep.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/stress" className="bg-rose-700 dark:bg-rose-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-rose-800 dark:hover:bg-rose-500 transition-colors">
                  Understand stress physiology
                </Link>
                <Link href="/connection" className="bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 px-6 py-3 rounded-xl font-medium hover:bg-stone-50 dark:hover:bg-stone-700 transition-colors">
                  The cortisol-metabolism link
                </Link>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Two-column signs strip */}
      <FadeIn delay={0.1}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-2">Recognizing the pattern</h2>
            <p className="text-stone-500 dark:text-stone-400">These two clusters often appear together — because they share a common root.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Signs of High Stress */}
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📈</span>
                <h3 className="text-lg font-bold text-rose-800 dark:text-rose-300">Signs of High Stress</h3>
              </div>
              <ul className="space-y-2 mb-5">
                {stressSignsPreview.map((s) => (
                  <li key={s.id} className="flex items-start gap-2 text-sm text-rose-900 dark:text-rose-200">
                    <span className="text-rose-400 mt-0.5 shrink-0">{s.emoji}</span>
                    <span>{s.name} — <span className="text-rose-700 dark:text-rose-300 italic text-xs">{s.tagline}</span></span>
                  </li>
                ))}
              </ul>
              <Link href="/stress" className="text-sm font-medium text-rose-700 dark:text-rose-400 hover:underline">
                See all stress signs →
              </Link>
            </div>

            {/* Signs of Low Metabolism */}
            <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📉</span>
                <h3 className="text-lg font-bold text-amber-800 dark:text-amber-300">Signs of Low Metabolism</h3>
              </div>
              <ul className="space-y-2 mb-5">
                {metabolismSignsPreview.map((s) => (
                  <li key={s.id} className="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-200">
                    <span className="text-amber-400 mt-0.5 shrink-0">{s.emoji}</span>
                    <span>{s.name} — <span className="text-amber-700 dark:text-amber-300 italic text-xs">{s.tagline}</span></span>
                  </li>
                ))}
              </ul>
              <Link href="/metabolism" className="text-sm font-medium text-amber-700 dark:text-amber-400 hover:underline">
                See all metabolism signs →
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Stress signals preview */}
      <FadeIn delay={0.1}>
        <section className="bg-white dark:bg-stone-900 border-y border-stone-200 dark:border-stone-800 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">The stress chemistry</h2>
                <p className="text-stone-500 dark:text-stone-400 text-sm mt-1">Key hormones, axes, and systems in the stress response.</p>
              </div>
              <Link href="/stress" className="text-sm text-rose-700 dark:text-rose-400 hover:underline font-medium shrink-0 ml-4">
                Full breakdown →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stressSignals.slice(0, 4).map((signal) => (
                <Link key={signal.id} href="/stress" className="bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 rounded-xl p-4 hover:shadow-sm hover:border-stone-300 dark:hover:border-stone-500 transition-all hover:-translate-y-1">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{signal.emoji}</span>
                    <div>
                      <div className="font-semibold text-stone-900 dark:text-stone-100 text-sm mb-1">{signal.name}</div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed line-clamp-2">{signal.role.slice(0, 80)}…</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Connection teaser */}
      <FadeIn delay={0.15}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🔗</span>
              <h2 className="text-xl font-bold text-rose-900 dark:text-rose-200">How cortisol becomes a metabolic problem</h2>
            </div>
            <p className="text-stone-600 dark:text-stone-300 text-sm mb-6 max-w-2xl">
              Cortisol is not just a stress hormone. It is a metabolic regulator that touches blood sugar, thyroid, gut, and inflammation. Here are the four core connections:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {cortisolConnections.map((conn) => (
                <div key={conn.id} className="flex items-center gap-3 text-sm text-rose-900 dark:text-rose-200">
                  <span className="text-rose-400">→</span>
                  <span className="text-lg">{conn.emoji}</span>
                  <span className="font-medium">{conn.target}</span>
                </div>
              ))}
            </div>
            <Link href="/connection" className="inline-flex items-center gap-2 bg-rose-700 dark:bg-rose-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-rose-800 dark:hover:bg-rose-500 transition-colors">
              See the full connection →
            </Link>
          </div>
        </section>
      </FadeIn>

      {/* Body systems strip */}
      <FadeIn delay={0.1}>
        <section className="bg-stone-900 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
            <h2 className="text-2xl font-bold mb-2">Body systems affected by chronic stress</h2>
            <p className="text-stone-400 mb-8 max-w-xl">Stress touches every major system. Here is a quick map — click any to learn more.</p>
            <div className="flex flex-wrap gap-3">
              {bodySystems.map((system) => (
                <Link
                  key={system.id}
                  href="/systems"
                  className="inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-700 border border-stone-700 hover:border-stone-600 rounded-full px-4 py-2 text-sm font-medium text-stone-200 transition-all hover:scale-105"
                >
                  <span>{system.emoji}</span>
                  <span>{system.name}</span>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/systems" className="text-sm text-rose-400 hover:underline font-medium">
                Full body systems breakdown →
              </Link>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Quick links */}
      <FadeIn delay={0.1}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mb-8">Where do you want to start?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { href: '/stress', emoji: '📈', title: 'Stress physiology', desc: 'HPA axis, cortisol, adrenaline — how the stress response actually works', color: 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-900 dark:text-rose-100' },
              { href: '/metabolism', emoji: '⚡', title: 'Metabolism signs', desc: 'Fatigue, cold intolerance, hair loss, brain fog — what low metabolism actually feels like', color: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-900 dark:text-amber-100' },
              { href: '/connection', emoji: '🔗', title: 'The connection', desc: 'How cortisol drives insulin resistance, thyroid suppression, leaky gut, and inflammation', color: 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/50 hover:bg-orange-100 dark:hover:bg-orange-900/40 text-orange-900 dark:text-orange-100' },
              { href: '/systems', emoji: '🫀', title: 'Body systems', desc: 'Thyroid, adrenals, gut, circadian rhythm, blood sugar — the systems stress disrupts', color: 'bg-teal-50 dark:bg-teal-950/30 border-teal-200 dark:border-teal-800/50 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-teal-900 dark:text-teal-100' },
              { href: '/assess', emoji: '🔬', title: 'How to assess', desc: 'Symptom patterns and lab markers to discuss with your doctor', color: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/50 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-900 dark:text-blue-100' },
              { href: '/what-helps', emoji: '🌿', title: 'What helps', desc: 'Evidence-based strategies for the nervous system, sleep, nutrition, and movement', color: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-900 dark:text-emerald-100' },
            ].map((card) => (
              <Link key={card.href} href={card.href} className={`border rounded-xl p-5 transition-all hover:-translate-y-1 hover:shadow-md group ${card.color}`}>
                <div className="text-3xl mb-3">{card.emoji}</div>
                <h3 className="font-semibold mb-1.5 text-sm">{card.title}</h3>
                <p className="text-xs opacity-80 leading-relaxed">{card.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Disclaimer */}
      <FadeIn delay={0.2}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>This site provides educational information only.</strong> Lab marker context is for general awareness —
            always discuss testing and treatment decisions with a licensed healthcare provider. Nothing here constitutes medical advice.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
