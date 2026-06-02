import React from 'react'
import type { Agent } from '@/types/v2'
import { AgentBadge } from './AgentBadge'

interface Props {
  agents: Agent[]
  className?: string
}

export const AgentRail: React.FC<Props> = ({ agents, className }) => {
  const workingCount = agents.filter((a) => a.status === 'working').length
  return (
    <div className={`flex flex-col h-full bg-forest-900 rounded-md border border-forest-700/40 overflow-hidden ${className ?? ''}`}>
      <div className="px-2 py-3 border-b border-forest-700/50 text-center">
        <div className="text-[0.5625rem] uppercase tracking-[0.1em] text-mist-100/60">Agents</div>
        <div className="mt-1 text-[0.625rem] font-mono text-mist-100/80 tabular-nums">
          {workingCount}/{agents.length} working
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-2 px-1 space-y-1">
        {agents.map((agent) => (
          <AgentBadge key={agent.id} agent={agent} size="md" />
        ))}
      </div>
    </div>
  )
}
