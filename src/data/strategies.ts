export type StrategyCategory = 'nervous-system' | 'sleep' | 'nutrition' | 'movement'
export type EvidenceTier = 'strong' | 'moderate' | 'limited'

export interface StressStrategy {
  id: string
  name: string
  emoji: string
  category: StrategyCategory
  evidenceTier: EvidenceTier
  tagline: string
  description: string
  bestFor: string[]
  physiologicalMechanism: string
  notes: string
  color: string
}

export const stressStrategies: StressStrategy[] = [
  {
    id: 'diaphragmatic-breathing',
    name: 'Diaphragmatic Breathing',
    emoji: '🫁',
    category: 'nervous-system',
    evidenceTier: 'strong',
    tagline: 'The only voluntary on-ramp to the autonomic nervous system',
    description: 'Slow, deep breathing from the diaphragm is the most evidence-backed, immediately accessible way to activate the parasympathetic nervous system on demand.',
    bestFor: ['Acute stress response', 'Pre-sleep wind-down', 'Anxiety management', 'Post-conflict recovery'],
    physiologicalMechanism: 'Slow exhalation stimulates the vagus nerve via the baroreceptors in the chest wall. This vagal signal tells the parasympathetic system to activate — directly lowering heart rate and cortisol within minutes. Coherent breathing at 5 breaths per minute maximizes heart rate variability (HRV).',
    notes: 'Protocols with the strongest evidence: box breathing (4-4-4-4), 4-7-8 breathing, and coherent breathing (~5.5 second inhale, ~5.5 second exhale). The exhale must be at least as long as the inhale.',
    color: 'blue',
  },
  {
    id: 'morning-light',
    name: 'Morning Light Exposure',
    emoji: '☀️',
    category: 'sleep',
    evidenceTier: 'strong',
    tagline: 'Set the cortisol clock within the first hour of waking',
    description: 'Viewing bright outdoor light within 30–60 minutes of waking anchors the circadian rhythm, produces a healthy cortisol awakening response, and sets the melatonin release timer for the evening.',
    bestFor: ['Circadian rhythm disruption', 'Low morning energy', 'Poor sleep quality', 'Mood issues'],
    physiologicalMechanism: "Light hits intrinsically photosensitive retinal ganglion cells (ipRGCs), which send signals to the suprachiasmatic nucleus (SCN) — the master circadian clock. This triggers the cortisol awakening response (a healthy morning spike) and starts a 12–14 hour timer for melatonin release. It's the most powerful zeitgeber (time-giver) available.",
    notes: '10–20 minutes outside (even on overcast days) is far more effective than indoor light — cloud-filtered outdoor light is still 10–50x brighter than indoor lighting. Avoid sunglasses for the first few minutes.',
    color: 'yellow',
  },
  {
    id: 'consistent-sleep',
    name: 'Consistent Sleep Schedule',
    emoji: '🕙',
    category: 'sleep',
    evidenceTier: 'strong',
    tagline: 'Regularity of sleep timing matters more than duration',
    description: 'Going to sleep and waking at consistent times — even on weekends — is the most powerful tool for normalizing the cortisol-melatonin rhythm and restoring HPA axis function.',
    bestFor: ['HPA axis dysregulation', 'Cortisol rhythm disruption', 'Metabolic health', 'Mood stability', 'All metabolic outcomes'],
    physiologicalMechanism: "A consistent wake time anchors the entire 24-hour cortisol-melatonin cycle. The body anticipates wake time and prepares the cortisol awakening response accordingly. Irregular sleep timing desynchronizes cortisol, insulin, and growth hormone release — all of which are circadian.",
    notes: "Weekend sleep-ins of more than 1 hour can cause 'social jet lag' — a mismatch between biological and social clocks that dysregulates the entire cortisol rhythm for several days.",
    color: 'indigo',
  },
  {
    id: 'regular-meal-timing',
    name: 'Regular Meal Timing',
    emoji: '🕐',
    category: 'nutrition',
    evidenceTier: 'strong',
    tagline: 'Eating on a schedule reduces blood sugar volatility and cortisol spikes',
    description: 'Eating at consistent times anchors circadian metabolism and prevents the cortisol release triggered by blood sugar drops (reactive hypoglycemia).',
    bestFor: ['Blood sugar dysregulation', 'Energy crashes', 'Cortisol elevation', 'Cravings control'],
    physiologicalMechanism: 'Meal timing is a circadian zeitgeber — like light, it synchronizes metabolic clocks in the liver, pancreas, and gut. Irregular eating creates blood sugar volatility, which cortisol tries to correct by mobilizing glucose — adding to the cortisol load. Regular meals eliminate this unnecessary cortisol signal.',
    notes: 'Consistency matters more than perfect timing. Eating within a 2-hour window of the same time daily is sufficient to establish circadian metabolic anchoring.',
    color: 'green',
  },
  {
    id: 'protein-breakfast',
    name: 'Protein-Forward Breakfast',
    emoji: '🥚',
    category: 'nutrition',
    evidenceTier: 'strong',
    tagline: 'Protein stabilizes blood sugar for hours after the first meal',
    description: 'Starting the day with a protein-dominant meal stabilizes blood sugar, supports neurotransmitter production, and reduces the cortisol response to mid-morning blood sugar drops.',
    bestFor: ['Morning energy crashes', 'Cravings control', 'Blood sugar regulation', 'Fasting insulin reduction'],
    physiologicalMechanism: "Protein has minimal blood sugar impact and stimulates glucagon (not insulin), providing steady energy without a spike-crash cycle. Protein also supplies amino acid cofactors for neurotransmitter synthesis (tryptophan → serotonin, tyrosine → dopamine/norepinephrine). Starting with protein before carbohydrates reduces the post-meal glucose spike by 20–30%.",
    notes: 'Aim for 25–40g of protein within the first hour of waking. Options: eggs, Greek yogurt, cottage cheese, smoked salmon, protein shakes. Avoid high-carbohydrate breakfasts on their own (toast, cereal, fruit juice) — they accelerate the morning glucose-insulin cycle.',
    color: 'amber',
  },
  {
    id: 'zone2-cardio',
    name: 'Zone 2 Cardio',
    emoji: '🚶',
    category: 'movement',
    evidenceTier: 'strong',
    tagline: 'The metabolic sweet spot — builds mitochondria without raising cortisol',
    description: 'Zone 2 exercise (conversational pace, ~60–70% max heart rate) improves mitochondrial density, insulin sensitivity, and metabolic flexibility — without triggering the cortisol spike associated with high-intensity exercise.',
    bestFor: ['Low metabolism', 'Insulin resistance', 'Cortisol-sensitive individuals', 'Burnout recovery', 'Metabolic syndrome'],
    physiologicalMechanism: 'Zone 2 relies on fat oxidation (aerobic metabolism), which directly trains mitochondrial efficiency. It increases mitochondrial biogenesis (via PGC-1α), improves insulin-stimulated glucose uptake, and enhances metabolic flexibility (the ability to switch between fat and glucose as fuel). Unlike high-intensity exercise, it does not significantly activate the HPA axis.',
    notes: '30–60 minutes, 3–5 times per week is the evidence-based target. "Conversational pace" means you can speak in full sentences. Walking briskly, cycling, or easy swimming all qualify. If recovering from burnout, start with walking.',
    color: 'teal',
  },
  {
    id: 'resistance-training',
    name: 'Resistance Training',
    emoji: '🏋️',
    category: 'movement',
    evidenceTier: 'strong',
    tagline: 'Muscle is the largest insulin sink in the body',
    description: 'Resistance training builds muscle mass, which provides a large insulin-independent glucose uptake system — directly countering cortisol-driven insulin resistance.',
    bestFor: ['Insulin resistance', 'Metabolic syndrome', 'Visceral fat accumulation', 'Low metabolic rate', 'Body composition'],
    physiologicalMechanism: "Muscle contraction activates GLUT4 translocation — a cortisol-independent pathway for glucose uptake that bypasses insulin resistance. More muscle mass equals more metabolically active tissue. Resistance training also increases resting metabolic rate and supports growth hormone production, which counters cortisol's catabolic effects.",
    notes: '2–3 sessions per week is sufficient for metabolic benefits. Excessive volume with insufficient recovery can elevate cortisol — beginners should start with lower intensity and gradually increase. Compound movements (squats, deadlifts, rows) produce the greatest hormonal response.',
    color: 'orange',
  },
  {
    id: 'cold-exposure',
    name: 'Cold Exposure',
    emoji: '🧊',
    category: 'nervous-system',
    evidenceTier: 'moderate',
    tagline: 'Brief cold trains the stress response without the psychological cost',
    description: "Brief cold exposure (cold showers or immersion) produces a large norepinephrine spike and trains the nervous system's stress response — improving resilience over time.",
    bestFor: ['Nervous system resilience', 'Low mood', 'Inflammation reduction', 'Energy', 'Stress adaptation'],
    physiologicalMechanism: 'Cold exposure increases norepinephrine by 200–300% — improving mood, focus, and energy — without activating the full psychological stress profile of cortisol. Over repeated exposures, this hormetic stress trains the HPA axis to respond more proportionally to stressors. Cold also activates brown adipose tissue (thermogenesis) and reduces inflammatory markers.',
    notes: "30–90 second cold showers at the end of a warm shower are the most accessible entry point. Full cold water immersion (10–15°C) produces stronger effects. Avoid if you have cardiovascular conditions or Raynaud's without discussing with your doctor first.",
    color: 'blue',
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness Meditation',
    emoji: '🧘',
    category: 'nervous-system',
    evidenceTier: 'strong',
    tagline: 'Trains the brain to reduce amygdala reactivity over months',
    description: 'Regular mindfulness practice produces measurable structural changes in the brain — reducing amygdala reactivity, increasing PFC regulation, and lowering baseline cortisol.',
    bestFor: ['Chronic anxiety', 'HPA axis dysregulation', 'Brain fog', 'Sleep issues', 'All stress-related conditions'],
    physiologicalMechanism: 'An 8-week MBSR (Mindfulness-Based Stress Reduction) program produces measurable reductions in amygdala grey matter density, increases in PFC thickness, and 15–20% reductions in morning cortisol. The mechanism involves strengthening the PFC-amygdala inhibitory pathway — the same pathway that is underdeveloped in children and atrophied in chronic stress.',
    notes: '10–20 minutes daily produces measurable cortisol changes. MBSR is the most studied protocol — developed by Jon Kabat-Zinn at UMass. Apps like Insight Timer and Waking Up offer guided sessions. Body scan and mindful breathing both show cortisol benefits.',
    color: 'purple',
  },
  {
    id: 'social-connection',
    name: 'Social Connection',
    emoji: '👥',
    category: 'nervous-system',
    evidenceTier: 'strong',
    tagline: 'Oxytocin directly inhibits the HPA axis',
    description: 'Genuine social connection — physical presence, eye contact, reciprocal conversation — releases oxytocin, which directly suppresses the HPA axis and reduces cortisol.',
    bestFor: ['Chronic stress', 'HPA axis dysregulation', 'Inflammation', 'All metabolic outcomes', 'Longevity'],
    physiologicalMechanism: "Oxytocin released during genuine social connection directly inhibits CRH release in the hypothalamus — shutting off the HPA cascade at its source. Social isolation is as potent a cortisol driver as acute psychological stress. The effect requires real, embodied interaction — social media does not produce the same oxytocin response.",
    notes: 'Quality over quantity. Even brief, genuine interactions with trusted people activate oxytocin. Physical touch (hugging, hand-holding) produces the largest oxytocin response. Chronic loneliness has the same cortisol and inflammation profile as chronic stress.',
    color: 'rose',
  },
]
