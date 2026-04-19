import { stressSignals } from '@/data/stress-physiology'
import { stressHighSigns, type SignDomain } from '@/data/stress-signs'
import { FadeIn } from '@/components/FadeIn'

const colorMap: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  indigo:  { bg: 'bg-indigo-50 dark:bg-indigo-950/20',  border: 'border-indigo-200 dark:border-indigo-800/40',  text: 'text-indigo-800 dark:text-indigo-300',  badge: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-200' },
  rose:    { bg: 'bg-rose-50 dark:bg-rose-950/20',      border: 'border-rose-200 dark:border-rose-800/40',      text: 'text-rose-800 dark:text-rose-300',      badge: 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-200' },
  green:   { bg: 'bg-green-50 dark:bg-green-950/20',    border: 'border-green-200 dark:border-green-800/40',    text: 'text-green-800 dark:text-green-300',    badge: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-200' },
  red:     { bg: 'bg-red-50 dark:bg-red-950/20',        border: 'border-red-200 dark:border-red-800/40',        text: 'text-red-800 dark:text-red-300',        badge: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-200' },
  stone:   { bg: 'bg-stone-50 dark:bg-stone-800/40',    border: 'border-stone-200 dark:border-stone-700',       text: 'text-stone-800 dark:text-stone-200',    badge: 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300' },
  purple:  { bg: 'bg-purple-50 dark:bg-purple-950/20',  border: 'border-purple-200 dark:border-purple-800/40',  text: 'text-purple-800 dark:text-purple-300',  badge: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-200' },
  blue:    { bg: 'bg-blue-50 dark:bg-blue-950/20',      border: 'border-blue-200 dark:border-blue-800/40',      text: 'text-blue-800 dark:text-blue-300',      badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-200' },
  orange:  { bg: 'bg-orange-50 dark:bg-orange-950/20',  border: 'border-orange-200 dark:border-orange-800/40',  text: 'text-orange-800 dark:text-orange-300',  badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-200' },
  amber:   { bg: 'bg-amber-50 dark:bg-amber-950/20',    border: 'border-amber-200 dark:border-amber-800/40',    text: 'text-amber-800 dark:text-amber-300',    badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-200' },
  yellow:  { bg: 'bg-yellow-50 dark:bg-yellow-950/20',  border: 'border-yellow-200 dark:border-yellow-800/40',  text: 'text-yellow-800 dark:text-yellow-300',  badge: 'bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-200' },
}

const signalColorMap: Record<string, { bg: string; border: string; text: string }> = {
  rose:    { bg: 'bg-rose-50 dark:bg-rose-950/20',     border: 'border-rose-200 dark:border-rose-800/40',     text: 'text-rose-800 dark:text-rose-300' },
  orange:  { bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-200 dark:border-orange-800/40', text: 'text-orange-800 dark:text-orange-300' },
  amber:   { bg: 'bg-amber-50 dark:bg-amber-950/20',   border: 'border-amber-200 dark:border-amber-800/40',   text: 'text-amber-800 dark:text-amber-300' },
  purple:  { bg: 'bg-purple-50 dark:bg-purple-950/20', border: 'border-purple-200 dark:border-purple-800/40', text: 'text-purple-800 dark:text-purple-300' },
  blue:    { bg: 'bg-blue-50 dark:bg-blue-950/20',     border: 'border-blue-200 dark:border-blue-800/40',     text: 'text-blue-800 dark:text-blue-300' },
  red:     { bg: 'bg-red-50 dark:bg-red-950/20',       border: 'border-red-200 dark:border-red-800/40',       text: 'text-red-800 dark:text-red-300' },
  teal:    { bg: 'bg-teal-50 dark:bg-teal-950/20',     border: 'border-teal-200 dark:border-teal-800/40',     text: 'text-teal-800 dark:text-teal-300' },
}

const domainLabels: Record<SignDomain, { label: string; emoji: string }> = {
  physical:   { label: 'Physical', emoji: '🫀' },
  cognitive:  { label: 'Cognitive', emoji: '🧠' },
  behavioral: { label: 'Behavioral', emoji: '🔄' },
  metabolic:  { label: 'Metabolic', emoji: '⚡' },
}

const domainOrder: SignDomain[] = ['physical', 'cognitive', 'behavioral', 'metabolic']

const cascadeSteps = [
  { step: 1, organ: 'Hypothalamus', detail: 'Perceives a stressor (real or psychological) and releases CRH (Corticotropin-Releasing Hormone)' },
  { step: 2, organ: 'Pituitary', detail: 'Receives CRH and responds by releasing ACTH (Adrenocorticotropic Hormone) into the bloodstream' },
  { step: 3, organ: 'Adrenal Glands', detail: 'Receive ACTH and produce cortisol (from the cortex) and adrenaline (from the medulla)' },
  { step: 4, organ: 'Whole Body', detail: 'Cortisol and adrenaline activate the fight-or-flight response across every organ system' },
  { step: 5, organ: 'Feedback Loop', detail: 'Under normal conditions, rising cortisol feeds back to the hypothalamus and pituitary to shut off the cascade. In chronic stress — this feedback fails.' },
]

export default function StressPage() {
  return (
    <div>
      <FadeIn>
        <section className="bg-gradient-to-br from-stone-50 via-rose-50/30 to-orange-50/20 dark:from-stone-900 dark:via-rose-950/20 dark:to-orange-950/10 border-b border-stone-200 dark:border-stone-800 transition-colors duration-300">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <div className="max-w-2xl">
              <div className="text-sm text-rose-700 dark:text-rose-400 font-medium mb-3">Stress Physiology</div>
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">
                What stress actually does to the body
              </h1>
              <p className="text-lg text-stone-700 dark:text-stone-300 leading-relaxed">
                The stress response was designed for acute, physical threats. Chronic activation of the same
                system — by work pressure, relationship conflict, financial worry, or health anxiety — produces
                a fundamentally different physiological picture.
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* HPA Axis cascade */}
      <FadeIn delay={0.1}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2">The HPA Axis — Your Stress Response System</h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm mb-6 max-w-2xl">
            The Hypothalamic-Pituitary-Adrenal axis is a three-gland cascade that governs how your body responds
            to stress. It evolved for tigers, not traffic. When activated chronically, it rewires your physiology.
          </p>
          <div className="space-y-2 max-w-2xl">
            {cascadeSteps.map((step, idx) => (
              <div key={step.step} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300 text-sm font-bold flex items-center justify-center shrink-0">
                    {step.step}
                  </div>
                  {idx < cascadeSteps.length - 1 && (
                    <div className="w-0.5 h-6 bg-rose-200 dark:bg-rose-800/50 my-1" />
                  )}
                </div>
                <div className={`pb-4 ${idx === cascadeSteps.length - 1 ? '' : ''}`}>
                  <div className="font-semibold text-stone-900 dark:text-stone-100 text-sm">{step.organ}</div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed mt-0.5">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Stress signals */}
      <FadeIn delay={0.1}>
        <section className="bg-stone-50 dark:bg-stone-900/50 border-y border-stone-200 dark:border-stone-700">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2">Key stress hormones &amp; signals</h2>
            <p className="text-stone-600 dark:text-stone-400 text-sm mb-6">What each player does — and what happens when they stay chronically elevated.</p>
            <div className="space-y-4">
              {stressSignals.map((signal) => {
                const c = signalColorMap[signal.color] ?? signalColorMap.rose
                return (
                  <div key={signal.id} className={`border rounded-2xl p-5 ${c.bg} ${c.border}`}>
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{signal.emoji}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <h3 className={`font-bold text-sm ${c.text}`}>{signal.name}</h3>
                          <span className="text-xs text-stone-500 dark:text-stone-400 bg-white/70 dark:bg-stone-800/50 px-2 py-0.5 rounded-full border border-stone-200 dark:border-stone-700 capitalize">{signal.category}</span>
                        </div>
                        <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed mb-3">{signal.role}</p>
                        <div className="bg-white/60 dark:bg-stone-900/50 rounded-xl p-3 border border-stone-200 dark:border-stone-700">
                          <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-1">When chronically elevated or depleted</div>
                          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">{signal.chronicallyElevated}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Signs by domain */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <FadeIn>
          <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2">Signs your stress is high</h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm mb-8">Grouped by domain — these are physiological responses, not personality traits.</p>
        </FadeIn>

        {domainOrder.map((domain) => {
          const signs = stressHighSigns.filter((s) => s.domain === domain)
          const meta = domainLabels[domain]
          return (
            <div key={domain} className="mb-10">
              <FadeIn>
                <h3 className="text-base font-bold text-stone-800 dark:text-stone-200 mb-4 flex items-center gap-2 border-b border-stone-200 dark:border-stone-700 pb-2">
                  <span>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </h3>
              </FadeIn>
              <div className="space-y-4">
                {signs.map((sign) => {
                  const c = colorMap[sign.color] ?? colorMap.rose
                  return (
                    <FadeIn key={sign.id} delay={0.05}>
                      <div className={`border rounded-2xl overflow-hidden ${c.border}`}>
                        <div className={`px-6 py-4 ${c.bg} flex items-start gap-4`}>
                          <span className="text-3xl">{sign.emoji}</span>
                          <div className="flex-1">
                            <h4 className={`font-bold text-base mb-1 ${c.text}`}>{sign.name}</h4>
                            <p className="text-sm text-stone-500 dark:text-stone-400 italic">{sign.tagline}</p>
                          </div>
                        </div>
                        <div className="bg-white dark:bg-stone-900/50 px-6 py-5">
                          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed mb-4">{sign.plainExplanation}</p>
                          <div className="grid sm:grid-cols-2 gap-4 mb-4">
                            <div>
                              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">Mechanism</div>
                              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">{sign.mechanism}</p>
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wide mb-2">Common signs</div>
                              <ul className="space-y-1">
                                {sign.commonSigns.map((s) => (
                                  <li key={s} className="flex items-start gap-2 text-xs text-stone-600 dark:text-stone-400">
                                    <span className="text-stone-300 dark:text-stone-600 mt-1 shrink-0">•</span>
                                    <span>{s}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className={`rounded-lg px-3 py-2 text-xs ${c.badge}`}>
                            <strong>Acute vs chronic:</strong> {sign.chronicity}
                          </div>
                        </div>
                      </div>
                    </FadeIn>
                  )
                })}
              </div>
            </div>
          )
        })}
      </section>

      <FadeIn delay={0.1}>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-xl p-5 text-sm text-rose-800 dark:text-rose-300">
            <strong>This site is for education only.</strong> Signs described here are for understanding and context, not for self-diagnosis or self-treatment.
            Always discuss symptoms and any concerns with a licensed healthcare provider.
          </div>
        </section>
      </FadeIn>
    </div>
  )
}
