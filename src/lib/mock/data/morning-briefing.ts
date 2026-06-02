export interface BriefingEvent {
  id: string
  time: string
  icon: 'mail' | 'globe' | 'brain' | 'shield'
  headline: string
  detail: string
}

export interface BriefingSuggestion {
  id: string
  title: string
  body: string
  cta: string
  deepLink: string
}

export const MORNING_BRIEFING = {
  stats: {
    newReplies: 47,
    hotLeads: 6,
    newEntities: 11,
    overnightRuntimeMs: 7 * 60_000 + 14_000, // 7m 14s
    overnightRuntimeLabel: '7m 14s',
  },
  events: [
    {
      id: 'e-1',
      time: '09:24',
      icon: 'mail',
      headline: 'Reply from Aranyam Organic Farms · positive intent · 0.97',
      detail:
        "Naveen Pillai (MD) wrote back: 'Open to a 6-week pilot on cardamom export to US specialty channels. Can you share certificate of analysis docs?' The Profiling Agent classified this as a hot lead.",
    },
    {
      id: 'e-2',
      time: '04:11',
      icon: 'globe',
      headline: 'Crawler-2 indexed 89 new entities from APEDA TraceNet',
      detail:
        'A scheduled re-index of apeda.gov.in/tracenet caught 89 new organic-certification entries since last week — 14 of these match your Kerala FSSAI ICP and have been added to your watch list.',
    },
    {
      id: 'e-3',
      time: '02:38',
      icon: 'brain',
      headline: 'Scoring Agent learned a new reliability rule',
      detail:
        "After cross-validating 7 corroborated entities, the Scoring Agent now treats 'Wayanad GI tag' as a strong predictor of USDA-equivalent certification. This rule will improve confidence scores on all future Wayanad-cluster targets.",
    },
  ] as BriefingEvent[],
  suggestions: [
    {
      id: 's-1',
      title: 'Reply to Aranyam?',
      body: 'They asked for a sample contract. A draft is ready in your outbox.',
      cta: 'Draft response',
      deepLink: '/app/campaign/c1/inbox',
    },
    {
      id: 's-2',
      title: 'Re-engage Western Ghats?',
      body: 'They softly objected in Q2 with a Q3 watch-list note. We are now in Q3.',
      cta: 'Add to Q3 cohort',
      deepLink: '/app/templates',
    },
  ] as BriefingSuggestion[],
}
