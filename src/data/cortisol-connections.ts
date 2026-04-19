export interface CortisolConnection {
  id: string
  target: string
  emoji: string
  mechanism: string
  cascade: string[]
  clinicalOutcome: string
  color: string
}

export const cortisolConnections: CortisolConnection[] = [
  {
    id: 'blood-sugar',
    target: 'Blood Sugar & Insulin Resistance',
    emoji: '📊',
    mechanism: "Cortisol mobilizes glucose from liver glycogen as emergency fuel for fight-or-flight. In chronic stress, this glucose release happens repeatedly — but without the physical exertion to burn it.",
    cascade: [
      'Cortisol signals the liver to release stored glucose (gluconeogenesis)',
      "Blood sugar rises — regardless of whether you've eaten",
      'Pancreas releases insulin to clear glucose from the bloodstream',
      'Cells gradually become less sensitive to insulin (insulin resistance)',
      'Pancreas compensates with even higher insulin output',
      'Chronically high insulin promotes fat storage, especially visceral (abdominal) fat',
      'Progression: insulin resistance → pre-diabetes → metabolic syndrome → Type 2 diabetes risk',
    ],
    clinicalOutcome: 'Insulin resistance, metabolic syndrome, visceral obesity, Type 2 diabetes risk, cardiovascular disease',
    color: 'yellow',
  },
  {
    id: 'thyroid-suppression',
    target: 'Thyroid Suppression',
    emoji: '🦋',
    mechanism: "The thyroid produces T4 (inactive), which is converted to active T3 primarily in the liver and gut. Cortisol blocks this conversion and increases reverse T3 (rT3) — an inactive form that occupies T3 receptors without activating them.",
    cascade: [
      'HPA axis activates under chronic stress',
      'Cortisol rises and remains elevated',
      'Cortisol inhibits deiodinase — the enzyme that converts T4 to active T3',
      'Free T3 levels drop; reverse T3 rises',
      'Cells receive less functional thyroid hormone despite adequate T4 production',
      'Metabolic rate drops: fatigue, cold intolerance, weight gain, depression follow',
      "TSH often remains 'normal' — masking the functional thyroid suppression",
    ],
    clinicalOutcome: 'Functional hypothyroidism (normal TSH, low Free T3), subclinical thyroid suppression, hair loss, weight gain, fatigue, depression',
    color: 'blue',
  },
  {
    id: 'gut-dysbiosis',
    target: 'Gut Dysbiosis & Leaky Gut',
    emoji: '🦠',
    mechanism: "The gut operates under parasympathetic (rest-and-digest) control. Chronic sympathetic dominance diverts blood away from the gut, impairs the mucosal lining, and shifts the microbiome toward inflammatory species.",
    cascade: [
      'Sympathetic activation diverts blood from gut to muscles (emergency fuel)',
      'Gut motility slows (constipation) or becomes erratic (IBS pattern)',
      'Digestive enzyme production drops — food is less well digested',
      'Cortisol damages tight junctions in the intestinal lining (leaky gut / intestinal permeability)',
      'Partially digested food particles and bacterial fragments enter the bloodstream',
      'Immune system mounts a response → systemic inflammation',
      'Dysbiotic gut microbiome produces its own cortisol and inflammatory signals — completing the loop',
    ],
    clinicalOutcome: 'IBS, leaky gut syndrome, food intolerances, systemic inflammation, autoimmune flares, mood disorders (gut produces 90% of serotonin)',
    color: 'green',
  },
  {
    id: 'chronic-inflammation',
    target: 'Chronic Inflammation',
    emoji: '🔥',
    mechanism: "Cortisol is normally a potent anti-inflammatory hormone. Under chronic stress, immune cells downregulate their cortisol receptors — they stop responding to its anti-inflammatory signals. This is called 'glucocorticoid resistance'.",
    cascade: [
      'Acute stress: cortisol appropriately suppresses inflammation (protective response)',
      'Chronic cortisol exposure: immune cells downregulate cortisol receptors',
      'Cortisol loses its anti-inflammatory effectiveness',
      'Pro-inflammatory cytokines (IL-6, TNF-α, IL-1β) rise unchecked',
      'Chronic low-grade inflammation throughout body and brain',
      'Inflammation drives: cardiovascular disease, metabolic syndrome, neurodegeneration, depression',
      'Inflammation itself elevates cortisol → the cycle perpetuates itself',
    ],
    clinicalOutcome: 'Elevated hs-CRP, accelerated cardiovascular risk, metabolic syndrome, inflammatory depression, autoimmune vulnerability, accelerated aging',
    color: 'rose',
  },
]
