import type { PlannerOutput } from '@/types'

export const PLAN_KERALA_FSSAI: PlannerOutput = {
  estimatedTargets: 511,
  estimatedCostUsd: 14.2,
  estimatedRuntimeMin: 12,
  confidenceFloor: 0.82,
  locks: [
    { slide: 7, reason: 'Pricing (locked)' },
    { slide: 9, reason: 'Compliance & Legal (locked)' },
  ],
  compliance: ['DPDP', 'CAN-SPAM'],
  subQueries: [
    {
      id: 'sq-fssai',
      label: 'FSSAI-licensed food processors with export licence (Kerala)',
      sources: [
        {
          id: 's-fssai-1',
          url: 'fssai.gov.in/license-search?act=KE&category=export',
          expectedCount: 119,
          lastSuccessfulCrawl: '2 days ago',
          extractionSuccessRate: 0.96,
        },
        {
          id: 's-fssai-2',
          url: 'fssai.gov.in/notifications/export-tier-3-2025',
          expectedCount: 34,
          lastSuccessfulCrawl: '6 days ago',
          extractionSuccessRate: 0.92,
        },
      ],
    },
    {
      id: 'sq-apeda',
      label: 'APEDA-registered organic farms in Kerala',
      sources: [
        {
          id: 's-apeda-1',
          url: 'apeda.gov.in/exporters?state=KE&category=organic',
          expectedCount: 148,
          lastSuccessfulCrawl: '1 day ago',
          extractionSuccessRate: 0.98,
        },
        {
          id: 's-apeda-2',
          url: 'apeda.gov.in/tracenet/farm-certifications',
          expectedCount: 62,
          lastSuccessfulCrawl: '3 days ago',
          extractionSuccessRate: 0.94,
        },
      ],
    },
    {
      id: 'sq-kerala-org',
      label: 'Kerala State Organic Mission certified producers',
      sources: [
        {
          id: 's-organic-1',
          url: 'organic.kerala.gov.in/certified-list',
          expectedCount: 92,
          lastSuccessfulCrawl: '2 days ago',
          extractionSuccessRate: 0.91,
        },
      ],
    },
    {
      id: 'sq-fpc',
      label: 'FPC (Farmer Producer Companies) with export activity',
      sources: [
        {
          id: 's-startup-1',
          url: 'startup.india.gov.in/dpiit/state-kerala?vertical=agri',
          expectedCount: 74,
          lastSuccessfulCrawl: '4 days ago',
          extractionSuccessRate: 0.89,
        },
        {
          id: 's-fpc-1',
          url: 'nabard.org/fpo-portal/state-kerala',
          expectedCount: 48,
          lastSuccessfulCrawl: '5 days ago',
          extractionSuccessRate: 0.87,
        },
      ],
    },
    {
      id: 'sq-spices',
      label: 'Spices Board India — exporter directory (Kerala)',
      sources: [
        {
          id: 's-spices-1',
          url: 'indianspices.com/export/registered-exporters?state=kerala',
          expectedCount: 78,
          lastSuccessfulCrawl: '1 day ago',
          extractionSuccessRate: 0.95,
        },
        {
          id: 's-spices-2',
          url: 'indianspices.com/quality-mark-listed?state=kerala',
          expectedCount: 26,
          lastSuccessfulCrawl: '7 days ago',
          extractionSuccessRate: 0.83,
        },
      ],
    },
  ],
}

export const PLAN_VC_CLIMATE: PlannerOutput = {
  estimatedTargets: 142,
  estimatedCostUsd: 7.4,
  estimatedRuntimeMin: 5,
  confidenceFloor: 0.84,
  locks: [{ slide: 7, reason: 'Pricing (locked)' }],
  compliance: ['DPDP', 'CAN-SPAM'],
  subQueries: [
    {
      id: 'sq-vc-1',
      label: 'Climate-tech focused seed VCs (Mumbai)',
      sources: [
        {
          id: 's-tracxn',
          url: 'tracxn.com/explore/Climate-Tech-VCs-India',
          expectedCount: 62,
          lastSuccessfulCrawl: '1 day ago',
          extractionSuccessRate: 0.93,
        },
        {
          id: 's-crunchbase',
          url: 'crunchbase.com/hub/india-climate-vc',
          expectedCount: 38,
          lastSuccessfulCrawl: '2 days ago',
          extractionSuccessRate: 0.91,
        },
      ],
    },
    {
      id: 'sq-vc-2',
      label: 'Bangalore-based seed funds with climate thesis',
      sources: [
        {
          id: 's-yc',
          url: 'ycombinator.com/companies?location=bangalore&topic=climate',
          expectedCount: 42,
          lastSuccessfulCrawl: '3 days ago',
          extractionSuccessRate: 0.95,
        },
      ],
    },
  ],
}

export const PLAN_NGO_WATER: PlannerOutput = {
  estimatedTargets: 234,
  estimatedCostUsd: 9.8,
  estimatedRuntimeMin: 7,
  confidenceFloor: 0.81,
  locks: [
    { slide: 7, reason: 'Pricing (locked)' },
    { slide: 9, reason: 'Compliance & Legal (locked)' },
  ],
  compliance: ['DPDP'],
  subQueries: [
    {
      id: 'sq-ngo-1',
      label: 'FCRA-registered NGOs (Uttar Pradesh, water sanitation)',
      sources: [
        {
          id: 's-fcra',
          url: 'fcraonline.nic.in/fc3_amend.aspx?state=UP&sector=water',
          expectedCount: 134,
          lastSuccessfulCrawl: '1 day ago',
          extractionSuccessRate: 0.94,
        },
      ],
    },
    {
      id: 'sq-ngo-2',
      label: 'NITI Aayog Darpan-registered water NGOs (UP)',
      sources: [
        {
          id: 's-darpan',
          url: 'ngodarpan.gov.in/state=UP&theme=water',
          expectedCount: 100,
          lastSuccessfulCrawl: '2 days ago',
          extractionSuccessRate: 0.92,
        },
      ],
    },
  ],
}

export const PLAN_BY_PROMPT: Record<string, PlannerOutput> = {
  'kerala-fssai': PLAN_KERALA_FSSAI,
  'vc-climate': PLAN_VC_CLIMATE,
  'ngo-water': PLAN_NGO_WATER,
}
