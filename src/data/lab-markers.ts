export type MarkerCategory = 'cortisol' | 'thyroid' | 'blood-sugar' | 'inflammation' | 'metabolic'

export interface LabMarker {
  id: string
  name: string
  emoji: string
  category: MarkerCategory
  whatItMeasures: string
  optimalContext: string
  stressMetabolismRelevance: string
  notes: string
  color: string
}

export const labMarkers: LabMarker[] = [
  {
    id: 'morning-cortisol',
    name: 'Morning Cortisol (Serum)',
    emoji: '📈',
    category: 'cortisol',
    whatItMeasures: 'Cortisol level drawn between 7–9am, when it should be at its daily peak. Tests the amplitude of the morning cortisol awakening response — the most important part of the daily cortisol rhythm.',
    optimalContext: 'Morning cortisol should be toward the higher end of the reference range. Low morning cortisol may indicate HPA blunting; elevated cortisol with symptoms may suggest ongoing HPA activation.',
    stressMetabolismRelevance: 'The most direct measurement of HPA axis output. Tells you whether cortisol is following its healthy diurnal rhythm — and whether the axis is overactivated or exhausted.',
    notes: 'Discuss with your doctor whether morning serum cortisol or 4-point salivary cortisol is more appropriate for your situation. Serum captures one moment; salivary testing maps the full daily curve. Context and symptoms matter as much as numbers.',
    color: 'rose',
  },
  {
    id: 'dhea-s',
    name: 'DHEA-S',
    emoji: '🛡️',
    category: 'cortisol',
    whatItMeasures: "The sulfated, stable form of DHEA — an adrenal hormone that counterbalances cortisol. Supports metabolism, immune function, and cognitive performance. Produced from the same precursor as cortisol.",
    optimalContext: 'DHEA-S naturally declines with age. Low-for-age levels alongside symptoms suggest HPA dysregulation. The cortisol-to-DHEA-S ratio is often more informative than either marker alone.',
    stressMetabolismRelevance: 'One of the best indirect markers of chronic stress burden. When the adrenals are prioritizing cortisol, DHEA-S production suffers first.',
    notes: 'DHEA supplementation can affect multiple hormonal pathways — it should only be considered under medical supervision. Always discuss results in the context of age, sex, and symptom picture.',
    color: 'teal',
  },
  {
    id: 'fasting-insulin',
    name: 'Fasting Insulin',
    emoji: '💉',
    category: 'blood-sugar',
    whatItMeasures: 'Insulin level after 8–12 hours of fasting. Elevated fasting insulin signals the pancreas is working harder than normal to manage blood sugar — often the earliest sign of insulin resistance.',
    optimalContext: 'Lower fasting insulin (within the reference range) generally reflects better insulin sensitivity. Elevated fasting insulin — even with normal fasting glucose — is a meaningful early signal.',
    stressMetabolismRelevance: 'Often rises years before fasting glucose becomes abnormal. The earliest and most sensitive marker of cortisol-driven blood sugar dysregulation.',
    notes: 'Many standard labs omit fasting insulin unless specifically requested. Ask your doctor to add it. Always interpret alongside fasting glucose and HbA1c for the complete picture.',
    color: 'yellow',
  },
  {
    id: 'hba1c',
    name: 'HbA1c (Glycated Hemoglobin)',
    emoji: '🩸',
    category: 'blood-sugar',
    whatItMeasures: 'Average blood sugar over the past 2–3 months, measured by how much glucose has attached to hemoglobin in red blood cells. A longer-term snapshot than fasting glucose.',
    optimalContext: 'Lower HbA1c within the reference range reflects stable blood sugar control over time. Elevated HbA1c suggests sustained blood sugar elevation.',
    stressMetabolismRelevance: 'Provides context that fasting glucose alone misses. Cortisol-driven blood sugar elevation — which may be intermittent throughout the day — shows up cumulatively in HbA1c.',
    notes: 'HbA1c can be affected by conditions that alter red blood cell lifespan (certain anemias, hemolytic conditions). Your doctor will interpret this in your full clinical context.',
    color: 'orange',
  },
  {
    id: 'fasting-glucose',
    name: 'Fasting Glucose',
    emoji: '📊',
    category: 'blood-sugar',
    whatItMeasures: 'Blood sugar level after fasting (typically 8–12 hours). A snapshot of baseline glucose management.',
    optimalContext: 'Fasting glucose should return to baseline after an overnight fast. Elevated fasting glucose reflects impaired glucose clearance.',
    stressMetabolismRelevance: 'Can be elevated by acute cortisol (even from poor sleep the night before). Tends to rise later in the progression of blood sugar dysregulation — fasting insulin rises first.',
    notes: 'Fasting glucose alone can miss early dysregulation. Best interpreted alongside fasting insulin and HbA1c for a comprehensive picture.',
    color: 'amber',
  },
  {
    id: 'tsh',
    name: 'TSH (Thyroid Stimulating Hormone)',
    emoji: '🔬',
    category: 'thyroid',
    whatItMeasures: 'The pituitary hormone that signals the thyroid to produce T4. High TSH = the pituitary is working harder to push a sluggish thyroid. Low TSH = the thyroid is producing too much on its own.',
    optimalContext: 'TSH is the standard screening marker, but its relationship to symptoms is more complex than a single number suggests.',
    stressMetabolismRelevance: "TSH can appear 'normal' even when functional thyroid output (Free T3) is low — particularly with cortisol-driven T4→T3 conversion impairment. A normal TSH does not rule out functional thyroid issues.",
    notes: "Always request Free T3 and Free T4 alongside TSH — especially if you have symptoms of low metabolism with a 'normal' TSH. Discuss with your doctor what a full thyroid panel involves.",
    color: 'blue',
  },
  {
    id: 'free-t3',
    name: 'Free T3 (Triiodothyronine)',
    emoji: '⚡',
    category: 'thyroid',
    whatItMeasures: 'The active, usable form of thyroid hormone. T3 directly regulates metabolic rate, body temperature, mood, cognition, heart rate, and energy at the cellular level.',
    optimalContext: 'Free T3 is the most functionally relevant thyroid marker for symptoms. Being in the lower portion of the reference range with symptoms is worth discussing with your doctor.',
    stressMetabolismRelevance: 'The most important thyroid marker in the stress-metabolism context. Cortisol specifically suppresses T4→T3 conversion — Free T3 captures this even when TSH remains normal.',
    notes: 'Free T3 is often excluded from standard thyroid panels. Ask your doctor specifically for it. Low-normal T3 alongside metabolic symptoms is a clinically meaningful finding worth investigating.',
    color: 'teal',
  },
  {
    id: 'free-t4',
    name: 'Free T4 (Thyroxine)',
    emoji: '🔄',
    category: 'thyroid',
    whatItMeasures: 'The storage and precursor form of thyroid hormone. T4 is produced by the thyroid and converted to active T3 primarily in the liver and gut.',
    optimalContext: 'Free T4 shows how much raw thyroid hormone is available for conversion. Normal T4 with low Free T3 points to a conversion problem rather than thyroid production issue.',
    stressMetabolismRelevance: 'Helps identify where the problem sits — is the thyroid not making enough T4, or is the conversion to T3 impaired (which cortisol specifically disrupts)?',
    notes: 'Always interpret Free T4 alongside Free T3. The ratio between them — and how it relates to your symptoms — is the key clinical question.',
    color: 'indigo',
  },
  {
    id: 'hs-crp',
    name: 'hs-CRP (High-Sensitivity C-Reactive Protein)',
    emoji: '🔥',
    category: 'inflammation',
    whatItMeasures: 'An acute-phase protein produced by the liver in response to inflammation. The high-sensitivity version detects low levels of chronic systemic inflammation not visible on standard CRP.',
    optimalContext: 'Lower hs-CRP reflects less systemic inflammatory burden. Persistently elevated hs-CRP in the absence of acute illness suggests chronic low-grade inflammation.',
    stressMetabolismRelevance: 'Chronic stress drives inflammatory cytokine production and glucocorticoid resistance. Elevated hs-CRP often signals that the cortisol-inflammation axis has become self-sustaining.',
    notes: 'hs-CRP spikes temporarily with exercise, infection, or acute illness. Test during a stable, healthy period for the most informative reading. Discuss any elevation with your doctor in the context of your full picture.',
    color: 'rose',
  },
  {
    id: 'vitamin-d',
    name: 'Vitamin D (25-OH)',
    emoji: '☀️',
    category: 'metabolic',
    whatItMeasures: '25-hydroxyvitamin D — the storage form used to assess status. Vitamin D functions as a hormone precursor involved in immune regulation, mood, calcium metabolism, and stress response modulation.',
    optimalContext: 'Many functional medicine practitioners consider levels above the standard minimum to be more optimal for overall health — discuss your specific level and context with your doctor.',
    stressMetabolismRelevance: 'Vitamin D receptors are present in the adrenal glands and regulate cortisol production. Deficiency is associated with HPA hyperactivity and metabolic dysfunction. Extremely common in the general population.',
    notes: 'Vitamin D supplementation dosing should be individualized based on baseline levels, body weight, and other factors. Discuss with your doctor before supplementing, especially at higher doses.',
    color: 'yellow',
  },
  {
    id: 'homocysteine',
    name: 'Homocysteine',
    emoji: '🧬',
    category: 'inflammation',
    whatItMeasures: 'An amino acid produced during methionine metabolism. Elevated levels indicate impaired methylation — often due to B-vitamin deficiency — and are associated with inflammation, cardiovascular risk, and neurological dysfunction.',
    optimalContext: 'Lower homocysteine (within reference range) reflects efficient methylation. Elevated homocysteine is a modifiable cardiovascular and cognitive risk factor.',
    stressMetabolismRelevance: 'Chronic stress depletes B vitamins (B12, folate, B6) — which are consumed rapidly in the stress response and methylation cycle. Stress-driven B-vitamin depletion elevates homocysteine.',
    notes: 'Elevated homocysteine is often addressable with targeted B-vitamin support — but the cause should be confirmed first. Discuss with your doctor before supplementing, as some conditions affect B12 absorption differently.',
    color: 'purple',
  },
]
