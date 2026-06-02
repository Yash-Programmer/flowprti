export interface LearnedRule {
  id: string
  agent: 'Scoring Agent' | 'Validator Agent' | 'Profiling Agent'
  daysAgo: number
  headline: string
  body: string
  validationsCount: number
  confidence: number
  appliesTo: string
}

export const LEARNED_RULES: LearnedRule[] = [
  {
    id: 'r-1',
    agent: 'Scoring Agent',
    daysAgo: 2,
    headline: 'FSSAI Tier-3 implies export-grade',
    body: 'Cross-validated against 47 entities with both FSSAI Tier-3 licences and confirmed export activity. Now adopted as a reliability rule across all Agri vertical scans.',
    validationsCount: 47,
    confidence: 0.94,
    appliesTo: 'Agri · India',
  },
  {
    id: 'r-2',
    agent: 'Scoring Agent',
    daysAgo: 4,
    headline: 'Quality Mark on cinnamon implies BRCGS-AA pass',
    body: 'Validated against 11 entities with Spices Board Quality Mark + subsequent BRCGS-AA audit certification. Adopted for Spice Board · Quality Mark sub-query.',
    validationsCount: 11,
    confidence: 0.87,
    appliesTo: 'Agri · Spice exports',
  },
  {
    id: 'r-3',
    agent: 'Validator Agent',
    daysAgo: 6,
    headline: 'Wayanad geography implies USDA equivalence',
    body: 'Cross-validated against 7 entities in the Wayanad cluster with both GI tags and confirmed USDA-equivalent organic certification. Adopted for Agri · cardamom + pepper sub-queries.',
    validationsCount: 7,
    confidence: 0.84,
    appliesTo: 'Agri · Wayanad',
  },
  {
    id: 'r-4',
    agent: 'Profiling Agent',
    daysAgo: 8,
    headline: 'FCRA + 12A active = donor-eligible',
    body: 'NGOs with both FCRA registration and Section-12A active status are 96% likely to be tax-exempt-eligible for foreign donors. Adopted for CSR outreach sub-queries.',
    validationsCount: 134,
    confidence: 0.96,
    appliesTo: 'NGOs · India',
  },
  {
    id: 'r-5',
    agent: 'Scoring Agent',
    daysAgo: 11,
    headline: 'YC batch tag implies founder-stage validation',
    body: 'YC-batched companies pass our founder-validation floor in 91% of cases. Used to skip a separate verification step for VC outreach.',
    validationsCount: 42,
    confidence: 0.91,
    appliesTo: 'Investment · Global',
  },
  {
    id: 'r-6',
    agent: 'Validator Agent',
    daysAgo: 14,
    headline: 'Coir Board affiliation implies coconut-cleanliness chain',
    body: 'Coir Board-affiliated FPCs have an 89% match rate with coconut-products provenance audits. Adopted for FPC sub-queries with coconut categories.',
    validationsCount: 18,
    confidence: 0.89,
    appliesTo: 'Agri · Coconut',
  },
]
