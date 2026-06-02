import React from 'react'
import { motion } from 'framer-motion'
import type { Agent, AgentStatus } from '@/types/v2'
import { cn } from '@/lib/cn'

const STATUS_DOT: Record<AgentStatus, string> = {
  idle: 'bg-mist-500',
  working: 'bg-success-600',
  'backing-off': 'bg-warn-600',
  blocked: 'bg-warn-600',
  error: 'bg-error-600',
}

interface Props {
  agent: Agent
  size?: 'sm' | 'md'
  showName?: boolean
  className?: string
}

export const AgentBadge: React.FC<Props> = ({ agent, size = 'md', showName = true, className }) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-1 group cursor-default rounded-md transition-colors',
        size === 'md' && 'px-1.5 py-2 w-[80px]',
        size === 'sm' && 'px-1 py-1 w-[60px]',
        'hover:bg-forest-500/40',
        className,
      )}
      title={`${agent.label} · ${agent.lastAction}`}
    >
      <div className="relative">
        <div
          className={cn(
            'rounded-full bg-forest-500/70 border border-forest-700/70 flex items-center justify-center font-mono font-semibold text-mist-100/90',
            size === 'md' && 'h-8 w-8 text-[0.625rem]',
            size === 'sm' && 'h-7 w-7 text-[0.5625rem]',
          )}
        >
          {agent.tag}
        </div>
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-forest-900',
            STATUS_DOT[agent.status],
          )}
        >
          {agent.status === 'working' && (
            <motion.span
              className={cn('absolute inset-0 rounded-full', STATUS_DOT[agent.status])}
              animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
            />
          )}
        </span>
      </div>
      {showName && (
        <span
          className={cn(
            'text-mist-100/70 text-[0.625rem] leading-tight text-center group-hover:text-mist-100 transition-colors',
            size === 'sm' && 'text-[0.5625rem]',
          )}
        >
          {agent.label.replace(' Agent', '')}
        </span>
      )}
    </div>
  )
}
