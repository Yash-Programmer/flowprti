import { create } from 'zustand'
import type { Campaign, CampaignStep, ApprovalState, Target } from '@/types'
import { SEED_CAMPAIGNS, CAMPAIGN_KERALA } from '@/lib/mock/data/campaigns'

interface CampaignState {
  campaigns: Record<string, Campaign>
  order: string[]
  setStep: (id: string, step: CampaignStep) => void
  setStatus: (id: string, status: Campaign['status']) => void
  setApproval: (id: string, targetId: string, state: ApprovalState) => void
  approveAll: (id: string) => void
  setTargets: (id: string, targets: Target[]) => void
  addCampaign: (c: Campaign) => void
  resetCampaign: (id: string) => void
  reset: () => void
}

function buildSeed() {
  const map: Record<string, Campaign> = {}
  SEED_CAMPAIGNS.forEach((c) => (map[c.id] = { ...c, approvals: { ...c.approvals } }))
  return map
}

export const useCampaignStore = create<CampaignState>((set, get) => ({
  campaigns: buildSeed(),
  order: SEED_CAMPAIGNS.map((c) => c.id),
  setStep: (id, step) =>
    set((s) => ({
      campaigns: { ...s.campaigns, [id]: { ...s.campaigns[id], currentStep: step } },
    })),
  setStatus: (id, status) =>
    set((s) => ({ campaigns: { ...s.campaigns, [id]: { ...s.campaigns[id], status } } })),
  setApproval: (id, targetId, state) =>
    set((s) => ({
      campaigns: {
        ...s.campaigns,
        [id]: { ...s.campaigns[id], approvals: { ...s.campaigns[id].approvals, [targetId]: state } },
      },
    })),
  approveAll: (id) => {
    const c = get().campaigns[id]
    const approvals: Record<string, ApprovalState> = {}
    const now = new Date().toISOString()
    c.targets.forEach((t) => (approvals[t.id] = { status: 'approved', approvedAt: now }))
    set((s) => ({
      campaigns: { ...s.campaigns, [id]: { ...s.campaigns[id], approvals } },
    }))
  },
  setTargets: (id, targets) =>
    set((s) => ({ campaigns: { ...s.campaigns, [id]: { ...s.campaigns[id], targets } } })),
  addCampaign: (c) =>
    set((s) => ({
      campaigns: { ...s.campaigns, [c.id]: c },
      order: s.order.includes(c.id) ? s.order : [c.id, ...s.order],
    })),
  resetCampaign: (id) =>
    set((s) => ({
      campaigns: { ...s.campaigns, [id]: { ...CAMPAIGN_KERALA, id } },
    })),
  reset: () =>
    set({
      campaigns: buildSeed(),
      order: SEED_CAMPAIGNS.map((c) => c.id),
    }),
}))
