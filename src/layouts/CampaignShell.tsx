import React from 'react'
import { Outlet, useLocation, useParams, NavLink } from 'react-router-dom'
import { Stepper } from '@/components/nav/Stepper'
import { useCampaignStore } from '@/store/campaignStore'
import { ChevronRight } from 'lucide-react'
import type { CampaignStep } from '@/types'

function routeToStep(path: string): CampaignStep {
  if (path.includes('/plan')) return 'plan'
  if (path.includes('/discovery')) return 'discovery'
  if (path.includes('/targets')) return 'targets'
  if (path.includes('/rewrite')) return 'rewrite'
  if (path.includes('/review')) return 'review'
  if (path.includes('/dispatch')) return 'dispatch'
  if (path.includes('/inbox')) return 'inbox'
  if (path.includes('/analytics')) return 'analytics'
  return 'plan'
}

export const CampaignShell: React.FC = () => {
  const loc = useLocation()
  const { id } = useParams()
  const step = routeToStep(loc.pathname)
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])

  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-mist-200 bg-mist-50/70 backdrop-blur">
        <div className="px-6 lg:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-3 justify-between">
          <div className="flex items-center gap-2 text-xs text-mist-400">
            <NavLink to="/app" className="hover:text-forest-500">
              Campaigns
            </NavLink>
            <ChevronRight className="h-3 w-3" />
            <span className="text-mist-500 max-w-[480px] truncate">{campaign?.name}</span>
          </div>
          <div className="overflow-x-auto py-1">
            <Stepper current={step} />
          </div>
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-auto">
        <Outlet />
      </div>
    </div>
  )
}
