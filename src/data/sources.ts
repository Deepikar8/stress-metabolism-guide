export interface Source {
  id: string
  title: string
  authors?: string
  journal?: string
  year: number
  url?: string
  note: string
  category: 'physiology' | 'cortisol' | 'thyroid' | 'metabolism' | 'gut' | 'sleep' | 'treatment'
}

export const sources: Source[] = [
  {
    id: 'sapolsky-2004',
    title: 'Why Zebras Don\'t Get Ulcers (3rd ed.)',
    authors: 'Sapolsky, R. M.',
    year: 2004,
    note: 'The definitive lay-science account of the physiology of stress. Covers glucocorticoid biology, HPA axis regulation, and the long-term consequences of chronic stress on metabolism, immunity, cardiovascular health, and the brain.',
    category: 'physiology',
  },
  {
    id: 'mcewen-2002',
    title: 'The End of Stress as We Know It',
    authors: 'McEwen, B. S., Norton Lasley, E.',
    year: 2002,
    note: "McEwen's foundational work on allostatic load — the cumulative physiological cost of chronic stress. Introduces the concept of allostasis and explains how the brain both regulates and is damaged by the stress response over time.",
    category: 'physiology',
  },
  {
    id: 'benson-1975',
    title: 'The Relaxation Response',
    authors: 'Benson, H.',
    year: 1975,
    note: "Landmark work documenting the physiological counterpart to the stress response — the parasympathetic 'relaxation response' elicited by meditation, slow breathing, and related practices. Documented reduced cortisol, heart rate, and blood pressure.",
    category: 'treatment',
  },
  {
    id: 'hyman-2012',
    title: 'The Blood Sugar Solution',
    authors: 'Hyman, M.',
    year: 2012,
    note: 'Clinical overview of the insulin resistance epidemic and its connections to chronic stress, hormonal dysregulation, diet, and metabolic syndrome. Frames blood sugar dysregulation as a whole-body hormonal problem, not just a dietary one.',
    category: 'metabolism',
  },
  {
    id: 'chrousos-2009',
    title: 'Stress and disorders of the stress system',
    authors: 'Chrousos, G. P.',
    journal: 'Nature Reviews Endocrinology',
    year: 2009,
    note: 'Comprehensive review of the HPA axis and sympathetic nervous system — their normal physiology, feedback mechanisms, and how dysregulation leads to metabolic, psychiatric, and immune disorders.',
    category: 'cortisol',
  },
  {
    id: 'mcewen-1998',
    title: 'Stress, Adaptation, and Disease: Allostasis and Allostatic Load',
    authors: 'McEwen, B. S.',
    journal: 'Annals of the New York Academy of Sciences',
    year: 1998,
    note: "Seminal paper formally defining allostatic load and demonstrating how sustained cortisol elevation produces cumulative 'wear and tear' across metabolic, cardiovascular, immune, and neuroendocrine systems.",
    category: 'physiology',
  },
  {
    id: 'tsigos-2002',
    title: 'Hypothalamic-pituitary-adrenal axis, neuroendocrine factors and stress',
    authors: 'Tsigos, C., Chrousos, G. P.',
    journal: 'Journal of Psychosomatic Research',
    year: 2002,
    note: 'Technical review of HPA axis anatomy, regulation, and feedback. Explains CRH-ACTH-cortisol cascade, circadian cortisol rhythm, and the physiological consequences of HPA dysregulation.',
    category: 'cortisol',
  },
  {
    id: 'bianco-2013',
    title: 'Deiodinases: implications of the local control of thyroid hormone action',
    authors: 'Bianco, A. C., Kim, B. W.',
    journal: 'Journal of Clinical Investigation',
    year: 2006,
    note: 'Key paper on deiodinase enzymes — the molecular machinery that converts inactive T4 to active T3 (and can be suppressed by cortisol). Explains why TSH can appear normal while functional T3 is low.',
    category: 'thyroid',
  },
  {
    id: 'bjorntorp-2001',
    title: 'Do stress reactions cause abdominal obesity and comorbidities?',
    authors: 'Björntorp, P.',
    journal: 'Obesity Reviews',
    year: 2001,
    note: 'Documents the mechanism by which HPA axis activation preferentially promotes visceral (abdominal) fat deposition — due to the high density of glucocorticoid receptors in visceral adipose tissue.',
    category: 'metabolism',
  },
  {
    id: 'konturek-2011',
    title: 'Stress and the gut: pathophysiology, clinical consequences, diagnostic approach and treatment options',
    authors: 'Konturek, P. C., Brzozowski, T., Konturek, S. J.',
    journal: 'Journal of Physiology and Pharmacology',
    year: 2011,
    note: 'Reviews the mechanisms by which psychological and physiological stress impairs gut function — including mucosal permeability, motility, microbiome composition, and the gut-brain axis.',
    category: 'gut',
  },
  {
    id: 'leproult-2010',
    title: 'Effect of 1 week of sleep restriction on testosterone levels in young healthy men',
    authors: 'Leproult, R., Van Cauter, E.',
    journal: 'JAMA',
    year: 2011,
    note: 'Demonstrates that sleep deprivation substantially elevates cortisol and disrupts metabolic and hormonal function — providing mechanistic support for sleep as a primary lever in cortisol regulation.',
    category: 'sleep',
  },
  {
    id: 'van-cauter-2000',
    title: 'Roles of circadian rhythmicity and sleep in human hormonal regulation',
    authors: 'Van Cauter, E., Leproult, R., Plat, L.',
    journal: 'Endocrine Reviews',
    year: 1997,
    note: 'Foundational review of how circadian timing governs the pulsatile release of cortisol, insulin, growth hormone, and other metabolic hormones. Explains why sleep timing and duration affect metabolic health.',
    category: 'sleep',
  },
  {
    id: 'pascoe-2017',
    title: 'Mindfulness mediates the physiological markers of stress: Systematic review and meta-analysis',
    authors: 'Pascoe, M. C. et al.',
    journal: 'Journal of Psychiatric Research',
    year: 2017,
    note: 'Meta-analysis confirming that mindfulness-based practices produce consistent reductions in cortisol, blood pressure, and inflammatory markers across diverse populations.',
    category: 'treatment',
  },
  {
    id: 'yaribeygi-2017',
    title: 'The impact of stress on body function: A review',
    authors: 'Yaribeygi, H. et al.',
    journal: 'EXCLI Journal',
    year: 2017,
    note: 'Comprehensive narrative review covering the effects of chronic stress on every major body system — cardiovascular, metabolic, gastrointestinal, immune, reproductive, and neurological.',
    category: 'physiology',
  },
]
