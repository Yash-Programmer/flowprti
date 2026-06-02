import type { Variant } from '@/types/v2'
import { KERALA_TARGETS } from './targets-kerala'

// Three pre-written variants per target. Cluster-led, Credential-led, Case-study-led.

function buildVariants(targetId: string, name: string, city: string, hectares: string, crop: string): Variant[] {
  return [
    {
      targetId,
      variantKey: 'A',
      label: 'Cluster-led',
      subject: `${crop} sourcing — Studio 31 distribution for ${city} cluster`,
      body: `Hi — your ${city} cluster operations and the recent FSSAI Tier-3 export licence make ${name} a strong match for our US specialty-channel distribution programme. The ${hectares} estate and Spices-Board exporter tenure put you squarely in our 2026 sourcing roadmap. Would a 25-minute call next week make sense?\n\n— Maya`,
      deliverabilityScore: 87,
      readingTimeSec: 38,
      breakdown: { senderReputation: 94, subjectAnalysis: 82, bodyContentScan: 91, spamTriggers: 0, links: { count: 2, safe: 2 } },
    },
    {
      targetId,
      variantKey: 'B',
      label: 'Credential-led',
      subject: `Tier-3 export · 2026 partnership thesis · ${name}`,
      body: `Your Tier-3 export licence renewed Feb 2025 + Spices-Board tenure since 2019 are exactly the operator-profile our US specialty buyers ask for. We are designing a ${city} sourcing cohort for 2026 — 24-month forward, 4–6 buyers syndicated.\n\nHappy to share the cohort term sheet if useful.\n\n— Maya`,
      deliverabilityScore: 89,
      readingTimeSec: 42,
      breakdown: { senderReputation: 94, subjectAnalysis: 88, bodyContentScan: 93, spamTriggers: 0, links: { count: 1, safe: 1 } },
    },
    {
      targetId,
      variantKey: 'C',
      label: 'Case-study-led',
      subject: `How a ${city} operator we placed into Whole Foods sourced 14T cardamom`,
      body: `In 2024 we placed a ${city}-cluster operator's ${crop} into Whole Foods USA on a 14-tonne contract — the closest comparable to ${name}'s scale and provenance we have on file. The route compressed onboarding-to-shelf to 18 weeks because of FSSAI Tier-3 + Quality Mark.\n\nWorth a short call to walk through the playbook?\n\n— Maya`,
      deliverabilityScore: 84,
      readingTimeSec: 46,
      breakdown: { senderReputation: 94, subjectAnalysis: 76, bodyContentScan: 88, spamTriggers: 0, links: { count: 3, safe: 3 } },
    },
  ]
}

function defaultDetail(targetId: string) {
  const t = KERALA_TARGETS.find((x) => x.id === targetId)!
  const hectares = t.evidence.find((e) => /hectare|acre/.test(e.claim))?.claim.match(/\d+[\d.]*\s*(hectare|acre|ha)/i)?.[0] ?? '50-hectare'
  const crop = t.industry.split('·')[1]?.trim() ?? 'spice'
  return buildVariants(targetId, t.name, t.geography.city, hectares, crop)
}

export const VARIANTS_BY_TARGET: Record<string, Variant[]> = KERALA_TARGETS.reduce(
  (acc, t) => ({ ...acc, [t.id]: defaultDetail(t.id) }),
  {} as Record<string, Variant[]>,
)
