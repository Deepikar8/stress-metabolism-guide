export interface BodySystem {
  id: string
  name: string
  emoji: string
  role: string
  stressImpact: string
  signsOfDysregulation: string[]
  labMarkers?: string[]
  color: string
  textColor: string
}

export const bodySystems: BodySystem[] = [
  {
    id: 'thyroid',
    name: 'Thyroid',
    emoji: '🦋',
    role: 'The master metabolic regulator. Produces T4 and converts it to active T3, which controls metabolic rate, body temperature, heart rate, digestion, mood, and cognitive function.',
    stressImpact: "Cortisol suppresses the enzyme (deiodinase) that converts T4 to active T3. It also increases reverse T3 — an inactive T3 blocker. The result: functional hypothyroidism even when TSH appears 'normal' on standard labs.",
    signsOfDysregulation: ['Fatigue', 'Cold intolerance', 'Hair loss', 'Weight gain', 'Depression', 'Brain fog', 'Constipation', 'Dry skin', 'Slow heart rate', 'Low mood'],
    labMarkers: ['TSH', 'Free T3', 'Free T4', 'Reverse T3', 'TPO antibodies'],
    color: 'blue',
    textColor: 'text-blue-900',
  },
  {
    id: 'adrenal-hpa',
    name: 'Adrenal Glands & HPA Axis',
    emoji: '⚡',
    role: 'The adrenal glands produce cortisol, adrenaline, DHEA, and aldosterone. The HPA axis is the brain-body stress communication system that regulates all of it.',
    stressImpact: 'Chronic activation leads to HPA axis dysregulation — initially producing too much cortisol, later producing too little (burnout pattern). DHEA-S depletes. The cortisol rhythm flattens. Recovery capacity diminishes.',
    signsOfDysregulation: ['Morning exhaustion despite sleep', 'Afternoon energy crash (2–4pm)', 'Salt cravings', 'Low blood pressure', 'Poor stress resilience', 'Frequent illness', 'Wired-but-tired feeling at night'],
    labMarkers: ['Morning cortisol (serum)', '4-point salivary cortisol', 'DHEA-S', 'Aldosterone'],
    color: 'orange',
    textColor: 'text-orange-900',
  },
  {
    id: 'gut-microbiome',
    name: 'Gut & Microbiome',
    emoji: '🦠',
    role: "The gut houses 70% of the immune system and produces 90% of the body's serotonin. The gut-brain axis communicates bidirectionally via the vagus nerve — gut signals brain, brain signals gut.",
    stressImpact: 'Cortisol and sympathetic dominance reduce gut blood flow, slow motility, impair digestive enzyme production, damage the gut lining (leaky gut), and shift the microbiome toward inflammatory species. A dysbiotic gut then drives further cortisol and inflammation — a vicious cycle.',
    signsOfDysregulation: ['Bloating', 'Constipation or diarrhea', 'Food intolerances that developed over time', 'Mood changes (gut-brain axis)', 'Brain fog', 'Skin conditions (eczema, acne)', 'Frequent illness'],
    labMarkers: ['Comprehensive stool analysis (GI-MAP)', 'Zonulin (intestinal permeability marker)'],
    color: 'green',
    textColor: 'text-green-900',
  },
  {
    id: 'circadian-sleep',
    name: 'Circadian Rhythm & Sleep',
    emoji: '🌙',
    role: 'The circadian clock governs the timed release of cortisol, melatonin, insulin, and growth hormone across a 24-hour cycle, synchronized to the light-dark environment.',
    stressImpact: 'Chronic stress flattens or inverts the cortisol curve — evening cortisol stays high, blocking melatonin. Sleep becomes non-restorative. Disrupted circadian rhythm then re-elevates cortisol — completing a self-sustaining loop.',
    signsOfDysregulation: ['Insomnia', 'Difficulty waking in the morning', 'Most alert late at night', 'Non-restorative sleep', 'Night eating', 'Metabolic issues (weight, blood sugar) worsening with poor sleep'],
    labMarkers: ['4-point salivary cortisol (morning, noon, afternoon, night)'],
    color: 'indigo',
    textColor: 'text-indigo-900',
  },
  {
    id: 'blood-sugar-insulin',
    name: 'Blood Sugar & Insulin',
    emoji: '📊',
    role: 'Blood glucose fuels every cell. Insulin is the key that allows glucose entry into cells. This system should be tightly regulated — rising after meals, returning to baseline within 1–2 hours.',
    stressImpact: 'Cortisol repeatedly raises blood glucose for fight-or-flight fuel. Without physical exertion, insulin must clear this glucose. Over time, cells become insulin-resistant → the pancreas produces more insulin → fat is stored → metabolic syndrome develops.',
    signsOfDysregulation: ['Energy crashes (mid-morning and mid-afternoon)', 'Cravings for sugar or carbs', 'Shakiness or irritability when hungry', 'Abdominal fat accumulation', 'Frequent urination', 'Skin tags', 'Brain fog after carbohydrate-heavy meals'],
    labMarkers: ['Fasting glucose', 'Fasting insulin', 'HbA1c', 'HOMA-IR', 'Triglycerides'],
    color: 'yellow',
    textColor: 'text-yellow-900',
  },
  {
    id: 'inflammation',
    name: 'Chronic Inflammation',
    emoji: '🔥',
    role: "Acute inflammation is the immune system's protective response. Chronic low-grade inflammation is a driver of metabolic disease, cardiovascular disease, neurodegeneration, and depression.",
    stressImpact: "Cortisol is normally anti-inflammatory. With chronic stress, cells develop 'cortisol resistance' — they stop responding to its anti-inflammatory signals even as levels remain high. Pro-inflammatory cytokines (IL-6, TNF-α) rise unchecked.",
    signsOfDysregulation: ['Chronic pain', 'Persistent fatigue', 'Frequent illness', 'Brain fog', 'Skin conditions', 'Joint pain or stiffness', 'Depression (inflammatory subtype)'],
    labMarkers: ['hs-CRP', 'Homocysteine', 'Ferritin (if elevated without iron deficiency)', 'ESR'],
    color: 'rose',
    textColor: 'text-rose-900',
  },
  {
    id: 'autonomic-nervous-system',
    name: 'Autonomic Nervous System',
    emoji: '⚖️',
    role: 'The autonomic nervous system has two branches: sympathetic (fight-or-flight, accelerates) and parasympathetic (rest-digest-repair, decelerates). Health requires the ability to shift fluidly between states.',
    stressImpact: 'Chronic stress creates sympathetic dominance — the body cannot access its parasympathetic rest-and-repair state. The vagus nerve (the parasympathetic highway) loses tone. Sleep, digestion, immunity, and emotional regulation all suffer.',
    signsOfDysregulation: ['Low heart rate variability (HRV)', 'Digestive issues', 'Poor sleep', 'Anxiety', 'Difficulty relaxing even in safe situations', 'Cold hands and feet', 'Palpitations'],
    labMarkers: ['Heart Rate Variability (HRV) — measurable via wearable devices'],
    color: 'purple',
    textColor: 'text-purple-900',
  },
]
