import type { ReasoningTrace } from '@/types/v2'

export const REASONING_TRACES: Record<ReasoningTrace['forCategory'], ReasoningTrace> = {
  'kerala-fssai': {
    forCategory: 'kerala-fssai',
    agent: 'planner',
    considerations: [
      "I'm prioritising apeda.gov.in and fssai.gov.in because Kerala organic exporters are required to register on both — these are the highest-confidence sources for the ICP.",
      "I'm skipping ZoomInfo and Apollo because their coverage of state-board-registered agricultural cooperatives is below 4% per our last 6-month source-reliability audit.",
      "I'm budgeting 6–8 pages per target because FSSAI license certificates are PDF-formatted and require additional crawl depth to extract licence-tier metadata.",
      "I'm allocating 19% of the budget to Crawler-3 as a back-up in case indianspices.com rate-limits us — we saw 3 timeouts in last campaign.",
    ],
  },
  'vc-climate': {
    forCategory: 'vc-climate',
    agent: 'planner',
    considerations: [
      "I'm prioritising tracxn.com and ycombinator.com because Indian climate-tech VCs have the most up-to-date thesis-pages on these two sources.",
      "I'm de-emphasising Crunchbase — its India coverage for sub-$5M cheques lags Tracxn by 8 weeks on average.",
      "I'm budgeting 4–5 pages per target since VC profile pages typically expose investment thesis, recent cheques, and partner contacts on the first 3 pages.",
      "I'm running a parallel scan on AngelList syndicates for solo-GP funds that don't yet appear in Tracxn.",
    ],
  },
  'ngo-water': {
    forCategory: 'ngo-water',
    agent: 'planner',
    considerations: [
      "I'm prioritising ngodarpan.gov.in and fcraonline.nic.in because FCRA-cleared status is your hard ICP filter and the FCRA portal is the only authoritative source.",
      "I'm cross-referencing both for the same entity to catch the 14% of NGOs where Darpan listing exists but FCRA has expired.",
      "I'm budgeting 5–6 pages per target because we also need the 12A and 80G status pages to validate tax-exempt and donor-eligibility claims.",
      "I'm allocating extra compute to entity-resolution — water-sanitation NGOs often have similar names across districts.",
    ],
  },
}
