import React from 'react'
import { Check, FileText, List, Search, Building2, Wand2, CheckCircle2, Send } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { cn } from '@/lib/cn'
import type { CampaignStep } from '@/types'

const STEPS: { id: CampaignStep; label: string; icon: LucideIcon }[] = [
  { id: 'brief', label: 'Brief', icon: FileText },
  { id: 'plan', label: 'Plan', icon: List },
  { id: 'discovery', label: 'Discovery', icon: Search },
  { id: 'targets', label: 'Targets', icon: Building2 },
  { id: 'rewrite', label: 'Rewrite', icon: Wand2 },
  { id: 'review', label: 'Review', icon: CheckCircle2 },
  { id: 'dispatch', label: 'Dispatch', icon: Send },
]

const STEP_TO_ROUTE: Record<CampaignStep, string> = {
  brief: '/app/new',
  plan: 'plan',
  discovery: 'discovery',
  targets: 'targets',
  rewrite: 'rewrite',
  review: 'review',
  dispatch: 'dispatch',
  inbox: 'inbox',
  analytics: 'analytics',
}

interface StepperProps {
  current: CampaignStep
}

export const Stepper: React.FC<StepperProps> = ({ current }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const idx = STEPS.findIndex((s) => s.id === current)

  return (
    <ol className="flex items-center gap-1.5">
      {STEPS.map((step, i) => {
        const done = i < idx
        const active = i === idx
        const click = () => {
          if (done) navigate(`/app/campaign/${id}/${STEP_TO_ROUTE[step.id]}`)
        }
        return (
          <li key={step.id} className="flex items-center gap-1.5">
            <button
              onClick={click}
              disabled={!done}
              className={cn(
                'group flex items-center gap-2 transition-all duration-fast ease-standard',
                done ? 'cursor-pointer' : active ? '' : 'cursor-default',
              )}
            >
              <span
                className={cn(
                  'inline-flex h-7 w-7 items-center justify-center rounded-full text-[0.6875rem] font-mono font-semibold transition-all duration-base',
                  done && 'bg-forest-500 text-mist-100',
                  active &&
                    'bg-jade-500 text-white ring-4 ring-jade-50',
                  !done && !active && 'border border-mist-300 text-mist-400',
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : <step.icon className="h-3.5 w-3.5" />}
              </span>
              <span
                className={cn(
                  'text-xs font-medium',
                  active && 'text-forest-500',
                  done && 'text-mist-500 group-hover:text-forest-500',
                  !done && !active && 'text-mist-400',
                )}
              >
                {step.label}
              </span>
            </button>
            {i < STEPS.length - 1 && (
              <span
                className={cn(
                  'h-px w-6 mx-1',
                  done ? 'bg-forest-500' : 'bg-mist-300',
                )}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
