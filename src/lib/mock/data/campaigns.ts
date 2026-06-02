import type { Campaign } from '@/types'
import { PLAN_KERALA_FSSAI } from './plans'
import { KERALA_TARGETS } from './targets-kerala'
import { REPLIES } from './replies'
import { ANALYTICS_C1 } from './analytics'

export const CAMPAIGN_KERALA: Campaign = {
  id: 'c1',
  workspaceId: 'ws-studio31',
  name: 'Kerala FSSAI organic farms — distribution partnership',
  prompt:
    'Find organic farms in Kerala with FSSAI export certifications and personalize our distribution partnership proposal for each of them.',
  icpSummary: 'Kerala · FSSAI Tier-2/3 export · APEDA / Spices Board listed · 40+ ha or 100+ member FPO',
  depth: 'deep',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
  currentStep: 'brief',
  status: 'draft',
  plan: PLAN_KERALA_FSSAI,
  targetCountDisplay: 511,
  targets: KERALA_TARGETS,
  approvals: {},
  inbox: REPLIES,
  analytics: ANALYTICS_C1,
  attachedDeck: 'Studio31_Partnership_Deck.pptx',
}

export const CAMPAIGN_HISTORICAL_1: Campaign = {
  id: 'c-prev-1',
  workspaceId: 'ws-studio31',
  name: 'DPIIT hardware incubators — co-investment outreach',
  prompt: 'DPIIT-recognized hardware incubators in tier-2 Indian cities',
  icpSummary: 'DPIIT-recognised · hardware focus · tier-2 city · ≥ 18 months operational',
  depth: 'deep',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  currentStep: 'inbox',
  status: 'live',
  plan: PLAN_KERALA_FSSAI,
  targetCountDisplay: 218,
  targets: [],
  approvals: {},
  inbox: [],
  analytics: { ...ANALYTICS_C1, sent: 218, delivered: 216, opened: 124, replied: 31, meetingsBooked: 8 },
  attachedDeck: 'Studio31_Investment_Memo.pptx',
}

export const CAMPAIGN_HISTORICAL_2: Campaign = {
  id: 'c-prev-2',
  workspaceId: 'ws-studio31',
  name: 'UP NGOs · water sanitation · FCRA-cleared',
  prompt: 'NGOs in Uttar Pradesh focused on water sanitation registered under FCRA',
  icpSummary: 'Uttar Pradesh · FCRA-registered · Water + sanitation focus · Active Section-12A',
  depth: 'deep',
  createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21).toISOString(),
  currentStep: 'analytics',
  status: 'complete',
  plan: PLAN_KERALA_FSSAI,
  targetCountDisplay: 234,
  targets: [],
  approvals: {},
  inbox: [],
  analytics: { ...ANALYTICS_C1, sent: 234, delivered: 232, opened: 143, replied: 38, meetingsBooked: 11 },
  attachedDeck: 'Tata_Trust_CSR_Brief.pdf',
}

export const SEED_CAMPAIGNS: Campaign[] = [
  CAMPAIGN_KERALA,
  CAMPAIGN_HISTORICAL_1,
  CAMPAIGN_HISTORICAL_2,
]
