export interface StressSignal {
  id: string
  name: string
  emoji: string
  category: 'hormone' | 'axis' | 'neurotransmitter' | 'system'
  role: string
  chronicallyElevated: string
  color: string
  textColor: string
}

export const stressSignals: StressSignal[] = [
  {
    id: 'cortisol',
    name: 'Cortisol',
    emoji: '📈',
    category: 'hormone',
    role: 'The primary stress hormone. Released by the adrenal glands in response to HPA axis activation. Under normal conditions, it peaks at 7–9am and falls through the day, regulating blood sugar, immune function, metabolism, and the sleep-wake cycle.',
    chronicallyElevated: 'Sustained elevation raises blood sugar 24/7, promotes visceral fat storage, breaks down muscle, suppresses thyroid conversion (T4→T3), disrupts sleep, impairs immunity, and degrades hippocampal memory function.',
    color: 'rose',
    textColor: 'text-rose-900',
  },
  {
    id: 'adrenaline',
    name: 'Adrenaline (Epinephrine)',
    emoji: '⚡',
    category: 'neurotransmitter',
    role: 'Fast-acting stress chemical from the adrenal medulla. Increases heart rate, blood pressure, and blood glucose within seconds. Prepares the body for immediate physical action.',
    chronicallyElevated: 'Sustained elevated heart rate and blood pressure, persistent anxiety, poor sleep, increased cardiovascular strain, and heightened startle response.',
    color: 'orange',
    textColor: 'text-orange-900',
  },
  {
    id: 'norepinephrine',
    name: 'Norepinephrine',
    emoji: '🔔',
    category: 'neurotransmitter',
    role: 'Works alongside adrenaline to sharpen focus and increase alertness and blood pressure. Also functions as a brain neurotransmitter affecting mood, attention, and emotional memory.',
    chronicallyElevated: 'Persistent anxiety and hypervigilance, poor sleep, elevated blood pressure, and eventual depletion (which paradoxically leads to depression and fatigue after chronic overactivation).',
    color: 'amber',
    textColor: 'text-amber-900',
  },
  {
    id: 'crh',
    name: 'CRH (Corticotropin-Releasing Hormone)',
    emoji: '🔑',
    category: 'hormone',
    role: 'The initiating signal at the top of the HPA axis. Released from the hypothalamus under stress, CRH tells the pituitary to release ACTH, which signals the adrenal glands to produce cortisol.',
    chronicallyElevated: 'Suppresses appetite, disrupts digestion, promotes anxiety and depression, and drives ongoing HPA axis dysregulation — keeping the entire stress cascade chronically activated.',
    color: 'purple',
    textColor: 'text-purple-900',
  },
  {
    id: 'hpa-axis',
    name: 'HPA Axis',
    emoji: '🔄',
    category: 'axis',
    role: "The Hypothalamic-Pituitary-Adrenal axis — the body's central stress response system. A three-gland cascade (brain → pituitary → adrenals) that regulates cortisol. Should activate under real threats and shut off cleanly when the threat passes.",
    chronicallyElevated: 'Fails to deactivate. Cortisol remains elevated, or — in late-stage burnout — the axis becomes blunted and morning cortisol drops abnormally low (HPA exhaustion/dysfunction).',
    color: 'blue',
    textColor: 'text-blue-900',
  },
  {
    id: 'sympathetic-nervous-system',
    name: 'Sympathetic Nervous System',
    emoji: '🚀',
    category: 'system',
    role: "The 'fight or flight' branch of the autonomic nervous system. When activated, it accelerates heart rate, dilates pupils, diverts blood to muscles, and shunts resources away from digestion and reproduction.",
    chronicallyElevated: 'Chronic sympathetic dominance means the body stays in perpetual emergency mode: impaired digestion, poor sleep, elevated blood pressure, suppressed immunity, and inability to access the parasympathetic rest-and-repair state.',
    color: 'red',
    textColor: 'text-red-900',
  },
  {
    id: 'dhea-s',
    name: 'DHEA-S',
    emoji: '🛡️',
    category: 'hormone',
    role: "A protective adrenal hormone that counterbalances cortisol's catabolic effects. Supports immune function, metabolism, cognitive function, and lean body mass. Produced from the same precursor as cortisol.",
    chronicallyElevated: 'DHEA-S is rarely chronically elevated — chronic stress depletes it. Low DHEA-S alongside high cortisol signals HPA dysregulation and is associated with accelerated metabolic aging.',
    color: 'teal',
    textColor: 'text-teal-900',
  },
]
