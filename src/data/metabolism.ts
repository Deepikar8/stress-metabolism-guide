export interface MetabolicSign {
  id: string
  name: string
  emoji: string
  tagline: string
  plainExplanation: string
  underlyingMechanism: string
  commonSigns: string[]
  stressLink: string
  labMarker?: string
  color: string
}

export const metabolismLowSigns: MetabolicSign[] = [
  {
    id: 'fatigue',
    name: 'Persistent Fatigue',
    emoji: '😴',
    tagline: 'Energy production failure at the cellular level',
    plainExplanation: 'Fatigue that sleep does not fix — a hallmark of metabolic dysfunction, not just tiredness.',
    underlyingMechanism: 'Mitochondria produce ATP (cellular energy). Chronic stress, thyroid dysfunction, and blood sugar instability all impair mitochondrial efficiency. The cells are not generating enough energy to run the body adequately.',
    commonSigns: ['Exhaustion after normal activities', 'Needing to nap daily', 'Not feeling rested after sleep', 'Fatigue worsening through the day', 'Feeling "heavy" rather than energized'],
    stressLink: 'Cortisol initially boosts energy by mobilizing glucose. Chronically, it impairs thyroid function (reducing T3) and mitochondrial activity — the opposite of what the short-term surge implied.',
    labMarker: 'TSH, Free T3, fasting insulin',
    color: 'stone',
  },
  {
    id: 'cold-intolerance',
    name: 'Cold Intolerance',
    emoji: '🥶',
    tagline: "Thyroid is the body's thermostat",
    plainExplanation: 'Feeling cold all the time — especially hands and feet — is a classic low-metabolism sign. Metabolism generates body heat.',
    underlyingMechanism: 'Thyroid hormone T3 directly regulates basal metabolic rate and thermogenesis (heat generation). Low T3 = lower internal temperature and increased cold sensitivity.',
    commonSigns: ['Always feel cold when others are comfortable', 'Cold hands and feet year-round', 'Low basal body temperature (below 97.8°F/36.6°C)', 'Needing extra layers', 'Poor circulation in extremities'],
    stressLink: 'Cortisol suppresses the conversion of T4 (inactive storage form) to T3 (active form). High cortisol effectively produces functional hypothyroidism — reduced metabolic rate — even when TSH appears normal.',
    labMarker: 'Free T3, basal body temperature tracking',
    color: 'blue',
  },
  {
    id: 'hair-loss',
    name: 'Hair Loss & Thinning',
    emoji: '💇',
    tagline: 'The body deprioritizes non-essential functions under metabolic stress',
    plainExplanation: 'Diffuse hair thinning — especially across the scalp and outer eyebrows — is a visible sign of thyroid dysfunction or chronic physiological stress.',
    underlyingMechanism: 'Hair growth is metabolically expensive. Under thyroid suppression or chronic cortisol elevation, follicles enter a resting phase (telogen effluvium), shedding more than usual.',
    commonSigns: ['Diffuse thinning across scalp (not patchy)', 'More hair on shower drain', 'Outer third of eyebrows thinning (classic thyroid sign)', 'Brittle nails', 'Hair that grows more slowly'],
    stressLink: 'Both cortisol excess (directly toxic to follicles) and thyroid suppression (reduces follicle activity) drive hair loss. Often one of the most visible, persistent signs of chronic physiological stress.',
    labMarker: 'Free T3, Free T4, ferritin, morning cortisol',
    color: 'purple',
  },
  {
    id: 'weight-changes',
    name: 'Weight Changes & Difficulty Losing Fat',
    emoji: '⚖️',
    tagline: 'Metabolism determines what your body does with calories',
    plainExplanation: 'Weight gain — especially abdominal fat — that occurs without eating more, or fat that resists loss despite effort, signals metabolic dysregulation.',
    underlyingMechanism: 'Low metabolic rate (from thyroid suppression) reduces resting calorie burn. Insulin resistance promotes fat storage. Cortisol specifically promotes visceral fat. This triad makes fat loss nearly impossible without addressing the underlying hormonal environment.',
    commonSigns: ['Weight gain without eating more', 'Inability to lose weight despite effort', 'Bloating and fluid retention', 'Body composition shifting — more fat, less muscle', 'Abdominal fat disproportionate to overall weight'],
    stressLink: 'The cortisol-insulin-thyroid triad all point toward fat storage in chronic stress. This is the physiological mechanism behind the stress-weight connection.',
    labMarker: 'Fasting insulin, HOMA-IR, Free T3',
    color: 'orange',
  },
  {
    id: 'slow-digestion',
    name: 'Slow or Disrupted Digestion',
    emoji: '🐌',
    tagline: 'The gut shuts down under sympathetic dominance',
    plainExplanation: 'The digestive system requires parasympathetic (rest-and-digest) activation to function. Chronic sympathetic (fight-or-flight) dominance slows the entire digestive process.',
    underlyingMechanism: 'Cortisol and adrenaline divert blood flow from the gut to muscles. Gastric motility slows. Digestive enzyme production drops. The gut lining becomes more permeable over time (leaky gut).',
    commonSigns: ['Constipation', 'Bloating after meals', 'Feeling full quickly', 'Acid reflux', 'New food sensitivities', 'Nausea without obvious cause', 'Alternating constipation and diarrhea'],
    stressLink: 'Chronic stress → sympathetic dominance → reduced gut blood flow → impaired motility and enzyme production. Also: cortisol directly damages intestinal tight junctions over time.',
    color: 'green',
  },
  {
    id: 'low-mood',
    name: 'Low Mood & Motivation',
    emoji: '🌧️',
    tagline: 'Metabolism and mood are deeply connected',
    plainExplanation: 'Persistent low mood, loss of motivation, and anhedonia (inability to feel pleasure) are metabolic symptoms as much as psychological ones.',
    underlyingMechanism: 'Low T3 is directly associated with depression. Mitochondrial dysfunction reduces the cellular energy needed for neurotransmitter synthesis. Cortisol chronically degrades hippocampal neurons involved in mood regulation.',
    commonSigns: ['Persistent low mood without obvious cause', 'Low motivation or drive', 'Anhedonia — loss of interest in previously enjoyable things', 'Morning depression or difficulty getting going', 'Flat affect', 'Anxiety mixed with low energy'],
    stressLink: 'HPA axis dysregulation directly disrupts the serotonin system. Cortisol suppresses BDNF (brain-derived neurotrophic factor), reducing neuroplasticity. Low T3 directly reduces serotonin availability.',
    labMarker: 'Free T3, morning cortisol, DHEA-S',
    color: 'indigo',
  },
  {
    id: 'brain-fog-metabolic',
    name: 'Metabolic Brain Fog',
    emoji: '🌫️',
    tagline: 'The brain is the most metabolically expensive organ',
    plainExplanation: "The brain uses ~20% of the body's total energy. Any disruption to glucose regulation, thyroid function, or cellular energy production hits the brain first and hardest.",
    underlyingMechanism: 'Blood sugar instability creates energy supply fluctuations to neurons. Low T3 slows the brain\'s metabolic rate. Cortisol degrades hippocampal tissue. All three impair cognitive function in overlapping ways.',
    commonSigns: ['Inability to think clearly', 'Poor word retrieval', "Feeling 'dulled' or 'underwater'", 'Low motivation to engage mentally', 'Taking longer to process information', 'Difficulty with previously easy tasks'],
    stressLink: 'Cortisol → blood sugar spikes and crashes → glucose instability → neuronal energy fluctuations. Also: cortisol directly suppresses hippocampal function, reducing memory consolidation.',
    labMarker: 'Fasting glucose, fasting insulin, Free T3',
    color: 'stone',
  },
  {
    id: 'dry-skin',
    name: 'Dry Skin & Brittle Nails',
    emoji: '🏜️',
    tagline: 'Thyroid regulates skin cell turnover and hydration',
    plainExplanation: 'Chronically dry skin that resists moisturizing, and nails that break easily, often signal reduced thyroid activity.',
    underlyingMechanism: 'Thyroid hormone regulates keratinocyte (skin cell) turnover rate and sebaceous gland oil production. Low T3 = slower cell turnover, reduced oil production, drier skin.',
    commonSigns: ['Dry skin despite regular moisturizing', 'Cracked heels', 'Rough skin texture', 'Reduced sweating', 'Brittle, slow-growing nails'],
    stressLink: 'Cortisol suppresses T3 → reduced skin cell activity → dryness and roughness. Often one of the first visible signs people notice when thyroid function is functionally reduced.',
    labMarker: 'Free T3, Free T4',
    color: 'amber',
  },
  {
    id: 'low-libido',
    name: 'Low Libido & Reduced Vitality',
    emoji: '💤',
    tagline: 'Cortisol competes with sex hormones for the same raw material',
    plainExplanation: 'Low or absent sexual desire alongside general low energy is a common but under-discussed sign of adrenal-metabolic stress.',
    underlyingMechanism: "Cortisol and sex hormones (DHEA → testosterone, estrogen) are made from the same precursor: pregnenolone. Under chronic stress, the adrenal glands divert pregnenolone to cortisol production — reducing sex hormone output. This is sometimes called 'pregnenolone steal'.",
    commonSigns: ['Low or absent sexual desire', 'General fatigue after minor activity', 'Low motivation and drive (beyond libido)', 'In men: reduced morning erections', 'In women: irregular cycles or worsened PMS'],
    stressLink: "Direct: cortisol production competes with sex hormone synthesis. Indirect: high cortisol suppresses LH and FSH (pituitary hormones that signal the gonads), reducing testosterone and estrogen at the source.",
    labMarker: 'DHEA-S, free testosterone, morning cortisol',
    color: 'rose',
  },
]
