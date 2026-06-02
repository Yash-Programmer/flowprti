import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus, Globe, RefreshCw } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { PageTransition } from '@/components/motion/PageTransition'
import { SOURCES_LIBRARY } from '@/lib/mock/data/sources-library'
import { LEARNED_RULES } from '@/lib/mock/data/source-rules'
import { Brain } from 'lucide-react'
import { formatRelative } from '@/lib/format'
import { cn } from '@/lib/cn'
import { useTrayStore } from '@/store/trayStore'
import { scheduler } from '@/lib/mock/scheduler'
import { nanoid } from 'nanoid'
import toast from 'react-hot-toast'

const VERTICALS = ['All', 'Agri', 'NGOs', 'Hardware', 'Investment', 'Compliance']

export const SourceLibrary: React.FC = () => {
  const [filter, setFilter] = React.useState('All')
  const addTray = useTrayStore((s) => s.add)
  const updateTray = useTrayStore((s) => s.update)
  const completeTray = useTrayStore((s) => s.complete)

  const activeSources = SOURCES_LIBRARY.filter((s) => s.status === 'active')
  const excludedSources = SOURCES_LIBRARY.filter((s) => s.status === 'excluded')

  const visible = activeSources.filter((s) => filter === 'All' || s.vertical === filter)

  const onReindex = (sourceUrl: string) => {
    const id = `ri-${nanoid(6)}`
    addTray({
      id,
      kind: 're-index',
      title: `Re-indexing ${sourceUrl}`,
      subText: 'Stage 1 of 3 · Pinging source',
      progress: 0.1,
      createdAt: new Date().toISOString(),
      completed: false,
    })
    scheduler.scheduleOnce(900, () => {
      updateTray(id, { progress: 0.45, subText: 'Stage 2 of 3 · Parsing records' })
    })
    scheduler.scheduleOnce(1800, () => {
      updateTray(id, { progress: 0.85, subText: 'Stage 3 of 3 · Updating reliability' })
    })
    scheduler.scheduleOnce(2600, () => {
      completeTray(id)
      toast.success(`Re-indexed ${sourceUrl}`)
    })
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Library</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Source library
        </h1>
        <p className="mt-2 text-sm text-mist-500">
          147 reliability rules learned. {activeSources.length} active sources · {excludedSources.length} excluded.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {VERTICALS.map((v) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-full font-medium transition-colors',
                filter === v
                  ? 'bg-forest-500 text-mist-100'
                  : 'bg-mist-50 text-mist-500 border border-mist-200 hover:border-mist-300',
              )}
            >
              {v}
            </button>
          ))}
        </div>

        <Card padding="none" className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-mist-100 border-b border-mist-200">
              <tr className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                <th className="text-left px-5 py-3 font-semibold">Source</th>
                <th className="text-left px-3 py-3 font-semibold">Vertical</th>
                <th className="text-left px-3 py-3 font-semibold">Geo</th>
                <th className="text-right px-3 py-3 font-semibold">Reliability</th>
                <th className="text-right px-3 py-3 font-semibold">Coverage</th>
                <th className="text-left px-3 py-3 font-semibold">Last crawl</th>
                <th className="text-right px-5 py-3 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mist-100">
              {visible.map((s, i) => {
                const TrendIcon = s.reliabilityTrend > 0 ? TrendingUp : s.reliabilityTrend < 0 ? TrendingDown : Minus
                const trendColor = s.reliabilityTrend > 0 ? 'text-success-600' : s.reliabilityTrend < 0 ? 'text-error-600' : 'text-mist-400'
                return (
                  <motion.tr
                    key={s.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i, 12) * 0.02, duration: 0.22 }}
                    className="hover:bg-mist-50/40"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-mist-400" />
                        <span className="font-mono text-[0.8125rem] text-forest-500">{s.url}</span>
                      </div>
                      {s.learnedRules.length > 0 && (
                        <div className="text-[0.6875rem] text-mist-400 mt-1">
                          {s.learnedRules[0]}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <Badge variant="neutral" size="sm">{s.vertical}</Badge>
                    </td>
                    <td className="px-3 py-3 text-xs text-mist-500">{s.geography}</td>
                    <td className="px-3 py-3 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span className="font-mono tabular-nums text-forest-500 text-sm">{s.reliability.toFixed(2)}</span>
                        {s.reliabilityTrend !== 0 && (
                          <TrendIcon className={cn('h-3 w-3', trendColor)} />
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right text-sm font-mono tabular-nums text-forest-500">
                      {s.coverage}
                    </td>
                    <td className="px-3 py-3 text-xs text-mist-400">
                      {formatRelative(s.lastCrawlAt)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onReindex(s.url)}
                        leftIcon={<RefreshCw className="h-3 w-3" />}
                      >
                        Re-index
                      </Button>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </Card>

        {/* Rules learned this week */}
        <div className="mt-10">
          <div className="flex items-center gap-2 text-micro uppercase tracking-[0.08em] text-jade-500 mb-2">
            <Brain className="h-3.5 w-3.5" />
            Rules learned · this week
          </div>
          <h2 className="font-display text-xl font-semibold text-forest-500">
            The Scoring Agent learned {LEARNED_RULES.filter((r) => r.daysAgo <= 7).length} new rules in the last 7 days.
          </h2>
          <p className="text-sm text-mist-400 mt-1 max-w-[64ch]">
            Each rule is a learned correlation between two source signals — automatically applied across every future campaign in the matching vertical.
          </p>
          <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {LEARNED_RULES.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.32 }}
              >
                <Card padding="md" className="h-full">
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 flex items-center justify-between">
                    <span>{r.agent}</span>
                    <span className="font-mono">{r.daysAgo}d ago</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-forest-500 leading-snug">
                    {r.headline}
                  </h3>
                  <p className="mt-2 text-xs text-mist-500 leading-relaxed">{r.body}</p>
                  <div className="mt-3 pt-3 border-t border-mist-100 flex items-center justify-between text-[0.6875rem]">
                    <Badge variant="neutral" size="sm">{r.appliesTo}</Badge>
                    <span className="text-mist-400 font-mono tabular-nums">
                      n={r.validationsCount} · {r.confidence.toFixed(2)}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Excluded section */}
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold text-forest-500">
            Excluded sources · {excludedSources.length}
          </h2>
          <p className="text-sm text-mist-400 mt-1">
            Sources below our 0.50 reliability floor or otherwise policy-excluded.
          </p>
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            {excludedSources.map((s) => (
              <Card key={s.id} padding="md">
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-3.5 w-3.5 text-error-600" />
                  <span className="font-mono text-forest-500">{s.url}</span>
                  <Badge variant="error" size="sm" className="ml-auto">
                    {s.reliability.toFixed(2)}
                  </Badge>
                </div>
                {s.learnedRules.length > 0 && (
                  <p className="text-xs text-mist-400 mt-2">{s.learnedRules[0]}</p>
                )}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
