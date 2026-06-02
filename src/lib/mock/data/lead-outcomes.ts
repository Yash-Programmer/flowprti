export interface LeadOutcomeEvent {
  id: string
  time: string
  timeLabel: string
  type: 'sent' | 'replied' | 'meeting' | 'forecast' | 'crm'
  headline: string
  subline: string
}

export interface LeadOutcome {
  id: string
  targetId: string
  targetName: string
  contactName: string
  contactRole: string
  contactEmail: string
  classification: 'positive' | 'referral' | 'objection'
  confidence: number
  variantUsed: 'A' | 'B' | 'C'
  variantLabel: string
  deliverabilityScore: number
  status: 'meeting-booked' | 'qualified' | 'closed-won' | 'closed-lost'
  hubspotId: string
  hubspotStage: string
  meetingAt: string
  meetingDuration: string
  meetingChannel: string
  nextAction: string
  nextActionDue: string
  scenarios: {
    label: 'Best' | 'Expected' | 'Worst'
    ltvUsd: number
    closeRate: number
    contractMonths: number
    commissionRate: number
    note: string
  }[]
  defaultScenario: 'Best' | 'Expected' | 'Worst'
  events: LeadOutcomeEvent[]
  replyExcerpt: string
}

const LEAD_ARANYAM: LeadOutcome = {
  id: 'r-001',
  targetId: 't-aranyam-001',
  targetName: 'Aranyam Organic Farms Pvt Ltd',
  contactName: 'Naveen Pillai',
  contactRole: 'Managing Director',
  contactEmail: 'naveen@aranyam.in',
  classification: 'positive',
  confidence: 0.97,
  variantUsed: 'A',
  variantLabel: 'Cluster-led',
  deliverabilityScore: 87,
  status: 'meeting-booked',
  hubspotId: 'c1-aranyam-001',
  hubspotStage: 'Qualified · Discovery scheduled',
  meetingAt: '2026-05-29T10:30:00.000Z', // Thursday 4pm IST
  meetingDuration: '30 min',
  meetingChannel: 'Cal.com · video',
  nextAction: 'Send certificate-of-analysis docs',
  nextActionDue: 'Wednesday EOD',
  scenarios: [
    {
      label: 'Best',
      ltvUsd: 800_000,
      closeRate: 0.85,
      contractMonths: 36,
      commissionRate: 0.08,
      note: '36-month exclusive contract · 8% commission · multi-year renewal',
    },
    {
      label: 'Expected',
      ltvUsd: 480_000,
      closeRate: 0.6,
      contractMonths: 24,
      commissionRate: 0.08,
      note: '24-month standard contract · 8% commission · single-cluster supply',
    },
    {
      label: 'Worst',
      ltvUsd: 200_000,
      closeRate: 0.45,
      contractMonths: 12,
      commissionRate: 0.06,
      note: '12-month pilot · 6% commission · single-SKU placement',
    },
  ],
  defaultScenario: 'Expected',
  events: [
    {
      id: 'ev-1',
      time: '2026-05-23T09:02:00.000Z',
      timeLabel: 'Today · 14:32 IST',
      type: 'sent',
      headline: 'Outreach sent',
      subline: "Variant A · Cluster-led · 87/100 deliverability · subject: 'Cardamom & pepper sourcing — Studio 31 distribution partnership'",
    },
    {
      id: 'ev-2',
      time: '2026-05-23T11:18:00.000Z',
      timeLabel: 'Today · 16:48 IST',
      type: 'replied',
      headline: 'Reply received',
      subline: 'Positive intent · 0.97 confidence · classified by Profiling Agent in 220ms',
    },
    {
      id: 'ev-3',
      time: '2026-05-23T11:42:00.000Z',
      timeLabel: 'Today · 17:14 IST',
      type: 'crm',
      headline: 'Lead written to HubSpot',
      subline: 'Stage: Qualified · Discovery scheduled · Owner: Maya Iyer',
    },
    {
      id: 'ev-4',
      time: '2026-05-23T11:55:00.000Z',
      timeLabel: 'Today · 17:25 IST',
      type: 'meeting',
      headline: 'Meeting scheduled',
      subline: 'Thursday 16:00 IST · 30 min · via Cal.com video link',
    },
    {
      id: 'ev-5',
      time: '2026-05-23T12:00:00.000Z',
      timeLabel: 'Now',
      type: 'forecast',
      headline: 'Deal forecast',
      subline: 'Based on 4 prior Wayanad-cluster cardamom partnerships · 60% expected close rate',
    },
  ],
  replyExcerpt:
    "Thanks for the personalised outreach — the case study reference to a Wayanad-cluster cardamom placement into Whole Foods is precisely the route we have been looking for. Open to a 6-week pilot on cardamom export to US specialty channels. Can you share certificate of analysis docs and a sample sourcing contract?",
}

const LEAD_KUTTANAD: LeadOutcome = {
  id: 'r-002',
  targetId: 't-kuttanad-002',
  targetName: 'Kuttanad Agri Collective',
  contactName: 'Anita George',
  contactRole: 'CEO',
  contactEmail: 'anita@kuttanadagri.coop',
  classification: 'positive',
  confidence: 0.94,
  variantUsed: 'B',
  variantLabel: 'Credential-led',
  deliverabilityScore: 89,
  status: 'meeting-booked',
  hubspotId: 'c1-kuttanad-002',
  hubspotStage: 'Qualified · Discovery scheduled',
  meetingAt: '2026-05-29T11:30:00.000Z',
  meetingDuration: '30 min',
  meetingChannel: 'Cal.com · video',
  nextAction: 'Share Northeast specialty placement framework',
  nextActionDue: 'Friday EOD',
  scenarios: [
    {
      label: 'Best',
      ltvUsd: 420_000,
      closeRate: 0.75,
      contractMonths: 30,
      commissionRate: 0.08,
      note: '30-month Pokkali GI exclusive · 8% · multi-buyer syndicate',
    },
    {
      label: 'Expected',
      ltvUsd: 250_000,
      closeRate: 0.55,
      contractMonths: 18,
      commissionRate: 0.08,
      note: '18-month standard · 8% · 5-store rollout',
    },
    {
      label: 'Worst',
      ltvUsd: 80_000,
      closeRate: 0.4,
      contractMonths: 12,
      commissionRate: 0.05,
      note: '12-month pilot · 5% · 2-store trial',
    },
  ],
  defaultScenario: 'Expected',
  events: [
    {
      id: 'ev-1',
      time: '2026-05-23T09:02:00.000Z',
      timeLabel: 'Today · 14:32 IST',
      type: 'sent',
      headline: 'Outreach sent',
      subline: 'Variant B · Credential-led · 89/100 deliverability',
    },
    {
      id: 'ev-2',
      time: '2026-05-23T13:20:00.000Z',
      timeLabel: 'Today · 18:50 IST',
      type: 'replied',
      headline: 'Reply received',
      subline: 'Positive intent · 0.94 confidence · meeting request inside',
    },
    {
      id: 'ev-3',
      time: '2026-05-23T13:42:00.000Z',
      timeLabel: 'Today · 19:12 IST',
      type: 'crm',
      headline: 'Lead written to HubSpot',
      subline: 'Stage: Qualified · Discovery scheduled · Owner: Maya Iyer',
    },
    {
      id: 'ev-4',
      time: '2026-05-23T13:50:00.000Z',
      timeLabel: 'Today · 19:20 IST',
      type: 'meeting',
      headline: 'Meeting scheduled',
      subline: 'Thursday 17:00 IST · 30 min · via Cal.com video link',
    },
    {
      id: 'ev-5',
      time: '2026-05-23T14:00:00.000Z',
      timeLabel: 'Now',
      type: 'forecast',
      headline: 'Deal forecast',
      subline: 'Based on 2 prior Pokkali GI placements · 55% expected close rate',
    },
  ],
  replyExcerpt:
    "Maya — appreciate the precision of the email. The Pokkali GI angle and the 380-acre cluster figures are accurate, and the Northeast specialty positioning sounds right. Send a slot for a call this Thursday after 4pm IST.",
}

export const LEAD_OUTCOMES: Record<string, LeadOutcome> = {
  'r-001': LEAD_ARANYAM,
  'r-002': LEAD_KUTTANAD,
}

export const CAMPAIGN_TOTAL_COST_USD = 168.52
