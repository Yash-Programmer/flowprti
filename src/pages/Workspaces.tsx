import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ArrowRight } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { StatusPill } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { WORKSPACES } from '@/lib/mock/data/workspaces'
import { useDemoStore } from '@/store/demoStore'
import toast from 'react-hot-toast'
import { cn } from '@/lib/cn'

export const Workspaces: React.FC = () => {
  const navigate = useNavigate()
  const setActive = useDemoStore((s) => s.setActiveWorkspace)
  const [switchTarget, setSwitchTarget] = React.useState<string | null>(null)

  const portfolio = WORKSPACES.filter((w) => w.id !== 'ws-studio31')

  const onSwitch = () => {
    if (switchTarget) {
      setActive(switchTarget)
      const ws = WORKSPACES.find((w) => w.id === switchTarget)
      toast.success(`Switched to ${ws?.name}`)
      setSwitchTarget(null)
      navigate('/app')
    }
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
          Studio 31 · Agency portfolio
        </div>
        <h1 className="mt-2 font-display text-3xl lg:text-4xl font-semibold text-forest-500">
          18 clients. One operating layer.
        </h1>

        {/* KPI strip */}
        <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Active clients', value: 18 },
            { label: 'Campaigns · this month', value: 34 },
            { label: 'Replies · 30 d', value: 286 },
            { label: 'Hot leads', value: 22 },
          ].map((s) => (
            <Card key={s.label}>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">{s.label}</div>
              <div className="mt-2 font-display tabular-nums text-4xl font-semibold text-forest-500">
                <AnimatedCounter to={s.value} duration={0.9} />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {portfolio.map((ws, i) => (
            <motion.button
              key={ws.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.3), duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              type="button"
              onClick={() => setSwitchTarget(ws.id)}
              className="text-left w-full"
            >
              <Card className="h-full hover:-translate-y-0.5 hover:shadow-lg transition-all duration-fast ease-standard">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={ws.client} size={40} />
                    <div>
                      <div className="font-medium text-forest-500">{ws.client}</div>
                      <div className="text-xs text-mist-400 mt-0.5">{ws.industry}</div>
                    </div>
                  </div>
                  <StatusPill status={ws.status === 'active' ? 'active' : 'setup'} />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  {[
                    ['Campaigns', ws.kpis30d.campaigns],
                    ['Replies', ws.kpis30d.replies],
                    ['Hot leads', ws.kpis30d.hotLeads],
                  ].map(([k, v]) => (
                    <div key={k as string}>
                      <div className="text-mist-400">{k}</div>
                      <div className="font-mono tabular-nums text-forest-500 text-sm">{v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 h-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={ws.replyTrend.map((y, x) => ({ x, y }))}>
                      <Line
                        type="monotone"
                        dataKey="y"
                        stroke="#2FA084"
                        strokeWidth={1.6}
                        dot={false}
                        isAnimationActive
                        animationDuration={1400}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.button>
          ))}

          {/* Add workspace card */}
          <Card className="border-2 border-dashed border-mist-300 bg-transparent flex items-center justify-center min-h-[180px] cursor-pointer hover:border-jade-500 hover:bg-mist-50/30 transition">
            <div className="text-center">
              <Plus className="h-6 w-6 text-mist-500 mx-auto" />
              <div className="mt-2 text-sm text-mist-400">Add client workspace</div>
              <div className="text-[0.6875rem] text-mist-400 mt-0.5">$300 / mo additional</div>
            </div>
          </Card>
        </div>
      </div>

      {/* Switch modal */}
      <AnimatePresence>
        {switchTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSwitchTarget(null)}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full"
            >
              <Card surface="modal" padding="lg">
                <h3 className="font-display text-xl font-semibold text-forest-500">
                  Switch workspace?
                </h3>
                <p className="mt-2 text-sm text-mist-500">
                  Switching to{' '}
                  <span className="font-medium">
                    {WORKSPACES.find((w) => w.id === switchTarget)?.client}
                  </span>
                  . All views, campaigns, and source-reliability scores are workspace-scoped.
                </p>
                <div className={cn('mt-6 flex gap-2 justify-end')}>
                  <Button variant="ghost" onClick={() => setSwitchTarget(null)}>
                    Cancel
                  </Button>
                  <Button onClick={onSwitch} rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Switch
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
