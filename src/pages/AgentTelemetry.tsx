import React from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/primitives/Card'
import { Badge } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { AgentBadge } from '@/components/agents/AgentBadge'
import { AGENTS } from '@/lib/mock/data/agents'
import { formatRelative } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { AgentStatus } from '@/types/v2'

const STATUS_LABEL: Record<AgentStatus, string> = {
  idle: 'Idle',
  working: 'Working',
  'backing-off': 'Backing off',
  blocked: 'Blocked',
  error: 'Error',
}

const STATUS_TONE: Record<AgentStatus, 'success' | 'warn' | 'error' | 'neutral'> = {
  idle: 'neutral',
  working: 'success',
  'backing-off': 'warn',
  blocked: 'warn',
  error: 'error',
}

// Deterministic 30-day uptime sparkline data per agent
function sparklineFor(agentId: string): { x: number; y: number }[] {
  let hash = 0
  for (let i = 0; i < agentId.length; i++) hash = (hash * 31 + agentId.charCodeAt(i)) >>> 0
  const points: { x: number; y: number }[] = []
  for (let i = 0; i < 30; i++) {
    const noise = ((hash * (i + 1)) % 100) / 100
    const dip = i === 22 ? -0.4 : 0 // single visible incident
    points.push({ x: i, y: 99 + noise * 0.95 + dip })
  }
  return points
}

export const AgentTelemetry: React.FC = () => {
  const workingCount = AGENTS.filter((a) => a.status === 'working').length

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Agents</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          10 agents · {workingCount} working right now
        </h1>
        <p className="mt-2 text-sm text-mist-500 max-w-[64ch]">
          Behind every campaign is a coordinated swarm. Status, telemetry, and recent activity for
          each of the ten named agents.
        </p>

        {/* KPI strip */}
        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Tasks completed today', value: 14_302, format: (n: number) => Math.round(n).toLocaleString() },
            { label: 'Mean task duration', value: 420, format: (n: number) => `${Math.round(n)}ms` },
            { label: 'Failed task retries · auto-recovered', value: 12, format: (n: number) => Math.round(n).toString() },
            { label: 'Cross-campaign cache hit', value: 0.174, format: (n: number) => `${(n * 100).toFixed(1)}%` },
          ].map((s) => (
            <Card key={s.label}>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">{s.label}</div>
              <div className="mt-2 font-display tabular-nums text-3xl font-semibold text-forest-500">
                <AnimatedCounter to={s.value} duration={1.0} format={s.format} />
              </div>
            </Card>
          ))}
        </div>

        {/* Agent grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {AGENTS.map((agent, i) => {
            const spark = sparklineFor(agent.id)
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.32 }}
              >
                <Card padding="lg" className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-forest-900 rounded-md p-2 flex-shrink-0">
                      <AgentBadge agent={agent} size="md" showName={false} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-lg font-semibold text-forest-500 leading-snug">
                        {agent.label}
                      </div>
                      <div className="text-xs text-mist-400 mt-0.5">{agent.description}</div>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant={STATUS_TONE[agent.status]} size="sm">
                          {STATUS_LABEL[agent.status]}
                        </Badge>
                        <span className="text-[0.6875rem] text-mist-400 font-mono">
                          {formatRelative(agent.lastActionAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-mist-100">
                    <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 mb-1.5">
                      Last action
                    </div>
                    <div className="text-xs font-mono text-forest-500 truncate" title={agent.lastAction}>
                      {agent.lastAction}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="text-mist-400">Confidence</div>
                      <div className="font-mono tabular-nums text-forest-500">
                        {agent.avgConfidence.toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <div className="text-mist-400">Latency</div>
                      <div className="font-mono tabular-nums text-forest-500">
                        {agent.avgLatencyMs < 1000
                          ? `${agent.avgLatencyMs}ms`
                          : `${(agent.avgLatencyMs / 1000).toFixed(1)}s`}
                      </div>
                    </div>
                    <div>
                      <div className="text-mist-400">Uptime · 30d</div>
                      <div
                        className={cn(
                          'font-mono tabular-nums',
                          agent.uptime30d >= 0.999 ? 'text-success-600' : 'text-warn-600',
                        )}
                      >
                        {(agent.uptime30d * 100).toFixed(2)}%
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 h-10">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={spark}>
                        <Line
                          type="monotone"
                          dataKey="y"
                          stroke="#4F6F4E"
                          strokeWidth={1.4}
                          dot={false}
                          isAnimationActive
                          animationDuration={1100}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </PageTransition>
  )
}
