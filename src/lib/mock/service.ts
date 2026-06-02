import { TIMINGS, fakeDelay } from './timings'
import type { PlannerOutput } from '@/types'
import { PLAN_BY_PROMPT, PLAN_KERALA_FSSAI } from './data/plans'

export function detectPromptCategory(prompt: string): 'kerala-fssai' | 'vc-climate' | 'ngo-water' {
  const p = prompt.toLowerCase()
  if (p.includes('vc') || p.includes('venture') || p.includes('seed')) return 'vc-climate'
  if (p.includes('ngo') || p.includes('water') || p.includes('fcra')) return 'ngo-water'
  return 'kerala-fssai'
}

export const mockService = {
  async completeOnboarding(): Promise<{ workspaceId: string }> {
    await fakeDelay(TIMINGS.ONBOARD_DELAY_MS)
    return { workspaceId: 'ws-studio31' }
  },

  async simulateScrape(_url: string): Promise<{
    voice: string
    capabilities: string[]
  }> {
    await fakeDelay(1400)
    return {
      voice: 'precise, evidence-led',
      capabilities: ['B2B BD-as-a-service', 'Partnership recruitment', 'Niche-market BD'],
    }
  },

  async planCampaign(
    prompt: string,
    _depth: 'fast' | 'deep',
  ): Promise<{ campaignId: string; plan: PlannerOutput }> {
    await fakeDelay(TIMINGS.PLAN_DELAY_MS)
    const cat = detectPromptCategory(prompt)
    return { campaignId: 'c1', plan: PLAN_BY_PROMPT[cat] ?? PLAN_KERALA_FSSAI }
  },

  async approvePlan(_id: string): Promise<void> {
    await fakeDelay(TIMINGS.APPROVE_PLAN_MS)
  },

  async approveAll(_id: string): Promise<void> {
    await fakeDelay(TIMINGS.APPROVE_ALL_MS)
  },

  async dispatch(_id: string): Promise<{ sent: number }> {
    await fakeDelay(TIMINGS.DISPATCH_TOTAL_MS)
    return { sent: 511 }
  },
}
