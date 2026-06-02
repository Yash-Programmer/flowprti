import type { Workspace } from '@/types'

const SAMPLE_TREND = (seed: number): number[] => {
  const arr: number[] = []
  for (let i = 0; i < 14; i++) {
    arr.push(8 + Math.sin(seed + i * 0.6) * 4 + (i / 14) * 8 + (seed % 3))
  }
  return arr
}

export const WORKSPACES: Workspace[] = [
  {
    id: 'ws-studio31',
    name: 'Studio 31 — Maya Iyer',
    client: 'Studio 31',
    industry: 'B2B BD-as-a-service',
    plan: 'enterprise',
    region: 'india',
    brand: {
      voice: 'precise, evidence-led',
      capabilities: ['B2B BD-as-a-service', 'Partnership recruitment', 'Niche-market BD'],
      colors: ['#1F6F5F', '#2FA084', '#6FCF97'],
    },
    asset: { filename: 'Studio31_Partnership_Deck.pptx', slides: 14, sizeBytes: 4_200_000 },
    kpis30d: { campaigns: 34, replies: 286, hotLeads: 22 },
    status: 'active',
    replyTrend: SAMPLE_TREND(0),
  },
  ...[
    { id: 'ws-c1', client: 'Anvaya Foods', industry: 'Packaged foods · distributor' },
    { id: 'ws-c2', client: 'Sahara Mills', industry: 'FMCG · co-packing' },
    { id: 'ws-c3', client: 'NorthStar Capital', industry: 'Climate-tech investment' },
    { id: 'ws-c4', client: 'Aithilya Ventures', industry: 'Hardware seed VC' },
    { id: 'ws-c5', client: 'Tata Trusts CSR', industry: 'Philanthropy' },
    { id: 'ws-c6', client: 'Genesis Edu Foundation', industry: 'Education NGO scout' },
    { id: 'ws-c7', client: 'Bharat Forge Logistics', industry: 'Industrial sourcing' },
    { id: 'ws-c8', client: 'Karuvarakundu Co-op', industry: 'Agri exports' },
    { id: 'ws-c9', client: 'KEN Holdings', industry: 'D2C investment fund' },
    { id: 'ws-c10', client: 'Suvarna Healthcare', industry: 'Medical-device exports' },
    { id: 'ws-c11', client: 'GreenLine Materials', industry: 'Sustainable materials' },
    { id: 'ws-c12', client: 'Akar EdTech', industry: 'B2B SaaS' },
    { id: 'ws-c13', client: 'Citadel Manufacturing', industry: 'Industrial OEM' },
    { id: 'ws-c14', client: 'Adani Wilmar Specialty', industry: 'Specialty foods' },
    { id: 'ws-c15', client: 'Kerala Spices United', industry: 'Spice exports' },
    { id: 'ws-c16', client: 'Reverie Hospitality', industry: 'Boutique hotels' },
    { id: 'ws-c17', client: 'CleanCharge Networks', industry: 'EV infrastructure' },
  ].map((stub, idx): Workspace => ({
    id: stub.id,
    name: stub.client,
    client: stub.client,
    industry: stub.industry,
    plan: 'enterprise',
    region: idx % 5 === 0 ? 'us' : idx % 7 === 0 ? 'eu' : 'india',
    brand: { voice: 'on-brand', capabilities: [stub.industry], colors: [] },
    asset: { filename: `${stub.client.replace(/\s+/g, '_')}_Deck.pptx`, slides: 10 + (idx % 5), sizeBytes: 3_400_000 + idx * 1000 },
    kpis30d: {
      campaigns: 1 + (idx % 4),
      replies: 8 + (idx * 3) % 38,
      hotLeads: (idx % 4) + 1,
    },
    status: idx >= 15 ? 'setup' : 'active',
    replyTrend: SAMPLE_TREND(idx + 1),
  })),
]
