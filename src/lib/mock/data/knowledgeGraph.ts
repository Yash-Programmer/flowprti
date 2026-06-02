import type { KnowledgeGraph, KgNode, KgEdge } from '@/types'

const VERTICALS = [
  'Agri-cooperatives',
  'NGOs',
  'Hardware startups',
  'Manufacturing',
  'Healthcare',
  'FinTech',
  'Education',
  'Logistics',
]

const SOURCES = [
  'fssai.gov.in', 'apeda.gov.in', 'indianspices.com', 'organic.kerala.gov.in',
  'startup.india.gov.in', 'nabard.org', 'ngodarpan.gov.in', 'fcraonline.nic.in',
  'tracxn.com', 'crunchbase.com', 'ycombinator.com', 'coconutboard.gov.in',
  'cashew.org', 'teaboard.gov.in', 'indiacoffee.org', 'msme.gov.in',
  'wto.org', 'apexri.gov.in', 'rbi.org.in', 'pmegp.in',
]

// Seeded deterministic RNG so the graph is identical between runs
function seedRng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 0xffffffff
    return s / 0xffffffff
  }
}

export function generateKnowledgeGraph(): KnowledgeGraph {
  const rng = seedRng(42)
  const nodes: KgNode[] = []
  const edges: KgEdge[] = []

  VERTICALS.forEach((v, i) =>
    nodes.push({ id: `v-${i}`, kind: 'vertical', label: v, weight: 24 }),
  )
  SOURCES.forEach((s, i) =>
    nodes.push({ id: `s-${i}`, kind: 'source', label: s, weight: 14 }),
  )

  // 600 visible organisations (perf cap); the real count is 5127 narratively
  const orgCount = 600
  for (let i = 0; i < orgCount; i++) {
    const verticalIdx = Math.floor(rng() * VERTICALS.length)
    const sourceIdx = Math.floor(rng() * SOURCES.length)
    const sourceIdx2 = (sourceIdx + 1 + Math.floor(rng() * 3)) % SOURCES.length
    const id = `o-${i}`
    // Distribute crawl-age across last 12 months, with bias toward recent
    const recencyBias = Math.pow(rng(), 0.6) // skewed toward 0 (recent)
    const firstCrawledMonthsAgo = Math.floor(recencyBias * 12)
    nodes.push({
      id,
      kind: 'org',
      label: `Entity ${i + 1}`,
      weight: 4 + rng() * 7,
      vertical: VERTICALS[verticalIdx],
      geography: ['Kerala', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Uttar Pradesh', 'Gujarat'][
        Math.floor(rng() * 6)
      ],
      lastRefresh: ['1 day ago', '2 days ago', '5 days ago', '2 weeks ago'][Math.floor(rng() * 4)],
      refCount: 1 + Math.floor(rng() * 12),
      confidence: 0.7 + rng() * 0.3,
      firstCrawledMonthsAgo,
    })
    edges.push({ source: `v-${verticalIdx}`, target: id, weight: 1 })
    edges.push({ source: `s-${sourceIdx}`, target: id, weight: 1 })
    if (rng() > 0.5) edges.push({ source: `s-${sourceIdx2}`, target: id, weight: 1 })
  }

  return {
    nodes,
    edges,
    metrics: {
      cacheHitRate: 0.174,
      meanCostPerTargetUsd: 0.038,
      sourceReliabilityRules: 147,
      totalEntities: 5127,
      countriesIndexed: 23,
    },
  }
}
