import React from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Wallet, TrendingUp } from 'lucide-react'
import { useCampaignStore } from '@/store/campaignStore'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/cn'

export const BudgetMeter: React.FC = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const [hover, setHover] = React.useState(false)

  // Only show inside a campaign route
  if (!location.pathname.startsWith('/app/campaign/')) return null
  if (!campaign) return null

  // Compute spend based on which step we're at
  const step = campaign.currentStep
  const research = step === 'brief' || step === 'plan' ? 0 : 14.2
  const rewrites = ['rewrite', 'review', 'dispatch', 'inbox', 'analytics', 'audit'].includes(step) ? 153.3 : 0
  const sending = ['dispatch', 'inbox', 'analytics', 'audit'].includes(step) ? 1.02 : 0
  const spend = research + rewrites + sending
  const budget = campaign.plan.estimatedCostUsd + 153.3 + 1.02 // total budget
  const ratio = budget > 0 ? Math.min(1, spend / budget) : 0

  return (
    <div
      className="relative hidden md:block"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <button
        type="button"
        onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/analytics`)}
        className="flex items-center gap-2 rounded-full bg-jade-50 hover:bg-mint-100 border border-mint-300 px-2.5 h-8 text-xs transition-colors"
        aria-label={`Campaign budget meter · ${formatCurrency(spend)} of ${formatCurrency(budget)} spent`}
      >
        <Wallet className="h-3.5 w-3.5 text-jade-500" aria-hidden />
        <span className="font-mono tabular-nums text-forest-500 font-medium">
          {formatCurrency(spend, 2)}
        </span>
        <span className="text-mist-400">/</span>
        <span className="font-mono tabular-nums text-mist-400">
          {formatCurrency(budget, 0)}
        </span>
        <span className="h-1.5 w-12 rounded-full bg-mist-200 overflow-hidden">
          <motion.span
            className="block h-full bg-jade-500"
            initial={{ width: 0 }}
            animate={{ width: `${ratio * 100}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </span>
      </button>

      {hover && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-0 top-full mt-2 z-50 w-72 rounded-md bg-white border border-mist-300 shadow-xl p-4"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
            Campaign budget
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-between">
              <span className="text-mist-500">Research</span>
              <span className={cn('font-mono tabular-nums', research > 0 ? 'text-forest-500' : 'text-mist-300')}>
                {formatCurrency(research)}
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-mist-500">Rewrites · 511 × $0.30</span>
              <span className={cn('font-mono tabular-nums', rewrites > 0 ? 'text-forest-500' : 'text-mist-300')}>
                {formatCurrency(rewrites)}
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-mist-500">Sending · 511 × $0.002</span>
              <span className={cn('font-mono tabular-nums', sending > 0 ? 'text-forest-500' : 'text-mist-300')}>
                {formatCurrency(sending)}
              </span>
            </li>
          </ul>
          <div className="mt-3 pt-3 border-t border-mist-200 flex items-baseline justify-between">
            <span className="text-sm font-medium text-forest-500">Total</span>
            <span className="font-display tabular-nums text-lg font-semibold text-forest-500">
              {formatCurrency(spend)}
            </span>
          </div>
          <div className="mt-2 text-[0.6875rem] text-mist-400 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            Click for full cost breakdown
          </div>
        </motion.div>
      )}
    </div>
  )
}
