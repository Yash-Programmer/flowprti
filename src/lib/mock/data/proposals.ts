import type { SectionType } from '@/types'

export interface BaseSlide {
  number: number
  title: string
  locked?: boolean
  bodyType:
    | 'title'
    | 'agenda'
    | 'about'
    | 'value-prop'
    | 'how'
    | 'case-study'
    | 'pricing'
    | 'why'
    | 'compliance'
    | 'next'
  body: string
  sectionType: SectionType
  willChange?: boolean
}

export const BASE_DECK: BaseSlide[] = [
  {
    number: 1,
    title: 'Studio 31 Distribution Partnership',
    bodyType: 'title',
    body: 'A distribution-partnership thesis for premium Indian producers entering Western retail.',
    sectionType: 'title',
  },
  {
    number: 2,
    title: 'Agenda',
    bodyType: 'agenda',
    body: '1. Who Studio 31 is\n2. The opportunity\n3. Our value proposition\n4. How we operate\n5. Case studies\n6. Why partner with us\n7. Pricing\n8. Compliance\n9. Next steps',
    sectionType: 'agenda',
  },
  {
    number: 3,
    title: 'About Studio 31',
    bodyType: 'about',
    body: 'Founded in 2018. 25-person B2B agency. 18 enterprise clients across packaged foods, hardware, NGO, and EV verticals.',
    sectionType: 'about',
  },
  {
    number: 4,
    title: 'Our Value Proposition',
    bodyType: 'value-prop',
    body: 'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
    sectionType: 'value-prop',
    willChange: true,
  },
  {
    number: 5,
    title: 'How We Operate',
    bodyType: 'how',
    body: 'Source diligence · regulatory bridge · co-pack negotiation · shelf placement.',
    sectionType: 'how-it-works',
  },
  {
    number: 6,
    title: 'Case Studies',
    bodyType: 'case-study',
    body: 'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
    sectionType: 'case-study',
    willChange: true,
  },
  {
    number: 7,
    title: 'Pricing',
    bodyType: 'pricing',
    body: 'Tier A · $4.20 / unit\nTier B · $3.80 / unit\nTier C · $3.20 / unit',
    sectionType: 'pricing',
    locked: true,
  },
  {
    number: 8,
    title: 'Why Partner With Us',
    bodyType: 'why',
    body: '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
    sectionType: 'why-partner',
    willChange: true,
  },
  {
    number: 9,
    title: 'Compliance & Legal',
    bodyType: 'compliance',
    body: 'DPDP Act 2023 · GDPR Article 32 · CAN-SPAM',
    sectionType: 'compliance',
    locked: true,
  },
  {
    number: 10,
    title: 'Next Steps',
    bodyType: 'next',
    body: '1. Discovery call\n2. Sample audit\n3. Commercial term sheet\n4. Pilot programme',
    sectionType: 'next-steps',
  },
]

// section → slide number mapping
export const SECTION_TO_SLIDE: Record<string, number> = {
  'value-prop': 4,
  'case-study': 6,
  'why-partner': 8,
}
