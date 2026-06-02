import type { AnalyticsSnapshot } from '@/types'

export const ANALYTICS_C1: AnalyticsSnapshot = {
  sent: 511,
  delivered: 507,
  opened: 286,
  replied: 42,
  meetingsBooked: 12,
  pipelineUsd: 1_920_000,
  costPerMeetingUsd: 5.14,
  sourcePerf: [
    { sourceUrl: 'apeda.gov.in', contributedTargets: 148, highConfShare: 0.94 },
    { sourceUrl: 'fssai.gov.in', contributedTargets: 119, highConfShare: 0.92 },
    { sourceUrl: 'organic.kerala.gov.in', contributedTargets: 92, highConfShare: 0.89 },
    { sourceUrl: 'indianspices.com', contributedTargets: 78, highConfShare: 0.91 },
    { sourceUrl: 'startup.india.gov.in', contributedTargets: 74, highConfShare: 0.86 },
  ],
  funnel: [
    { step: 'Sent', count: 511, pct: 1.0 },
    { step: 'Delivered', count: 507, pct: 0.992 },
    { step: 'Opened', count: 286, pct: 0.564 },
    { step: 'Replied', count: 42, pct: 0.083 },
    { step: 'Meeting booked', count: 12, pct: 0.024 },
  ],
}

export const COST_DEFLATION = [
  { month: '2023-03', cost: 30.0, label: 'GPT-4 launch $30' },
  { month: '2023-06', cost: 24.0 },
  { month: '2023-09', cost: 15.0 },
  { month: '2023-12', cost: 10.0 },
  { month: '2024-03', cost: 6.0 },
  { month: '2024-06', cost: 3.0, label: 'Claude Sonnet $3.00' },
  { month: '2024-09', cost: 1.5 },
  { month: '2024-12', cost: 0.85 },
  { month: '2025-03', cost: 0.55 },
  { month: '2025-06', cost: 0.38, label: 'Gemini Flash $0.38' },
  { month: '2025-09', cost: 0.32 },
  { month: '2025-12', cost: 0.28, label: 'DeepSeek V3.2 $0.28' },
  { month: '2026-03', cost: 0.22 },
]
