import React from 'react'
import { motion } from 'framer-motion'
import { Check, Plug, RefreshCw, ArrowRight } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { Badge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { INTEGRATIONS } from '@/lib/mock/data/integrations'
import { formatRelative } from '@/lib/format'
import type { Integration, IntegrationCategory } from '@/types/v2'
import { useTrayStore } from '@/store/trayStore'
import { scheduler } from '@/lib/mock/scheduler'
import { nanoid } from 'nanoid'
import toast from 'react-hot-toast'

const CATEGORY_TITLE: Record<IntegrationCategory, string> = {
  crm: 'CRM',
  calendar: 'Calendar & scheduling',
  email: 'Email delivery',
}

export const Integrations: React.FC = () => {
  const addTray = useTrayStore((s) => s.add)
  const updateTray = useTrayStore((s) => s.update)
  const completeTray = useTrayStore((s) => s.complete)

  const grouped = (cat: IntegrationCategory) => INTEGRATIONS.filter((i) => i.category === cat)

  const connect = (i: Integration) => {
    const id = `conn-${nanoid(6)}`
    addTray({
      id,
      kind: 'integration-sync',
      title: `Connecting ${i.label}`,
      subText: 'Stage 1 of 4 · Pinging provider',
      progress: 0.1,
      createdAt: new Date().toISOString(),
      completed: false,
    })
    scheduler.scheduleOnce(420, () => updateTray(id, { progress: 0.35, subText: 'Stage 2 of 4 · Authenticating' }))
    scheduler.scheduleOnce(900, () => updateTray(id, { progress: 0.65, subText: 'Stage 3 of 4 · Fetching workspace' }))
    scheduler.scheduleOnce(1400, () => updateTray(id, { progress: 0.95, subText: 'Stage 4 of 4 · Importing contacts' }))
    scheduler.scheduleOnce(1800, () => {
      completeTray(id)
      toast.success(`${i.label} connected · 124 contacts imported`)
    })
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Library</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Integrations
        </h1>
        <p className="mt-2 text-sm text-mist-500">
          The platform terminates at meeting-booked and hands off to your CRM. Connect your stack here.
        </p>

        {(['crm', 'calendar', 'email'] as IntegrationCategory[]).map((cat) => (
          <section key={cat} className="mt-10">
            <h2 className="font-display text-xl font-semibold text-forest-500 mb-4">
              {CATEGORY_TITLE[cat]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {grouped(cat).map((i, idx) => (
                <motion.div
                  key={i.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.32 }}
                >
                  <Card padding="md" className="h-full">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-md bg-mist-100 border border-mist-200 flex items-center justify-center">
                          <Plug className="h-5 w-5 text-forest-500" />
                        </div>
                        <div>
                          <div className="font-medium text-forest-500">{i.label}</div>
                          {i.connected ? (
                            <Badge variant="success" size="sm" className="mt-1">connected</Badge>
                          ) : (
                            <Badge variant="neutral" size="sm" className="mt-1">not connected</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    {i.connected && i.lastSyncAt && (
                      <div className="mt-3 text-xs text-mist-400">
                        Last sync · {formatRelative(i.lastSyncAt)}
                      </div>
                    )}
                    {i.connected && i.metricsLine && (
                      <div className="text-xs text-mist-500 mt-1">{i.metricsLine}</div>
                    )}
                    <div className="mt-4 flex gap-2">
                      {i.connected ? (
                        <Button
                          size="sm"
                          variant="ghost"
                          fullWidth
                          leftIcon={<RefreshCw className="h-3 w-3" />}
                          onClick={() => {
                            toast.success(`Re-syncing ${i.label} · 18 new contacts`)
                          }}
                        >
                          Sync now
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          fullWidth
                          onClick={() => connect(i)}
                          rightIcon={<ArrowRight className="h-3 w-3" />}
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageTransition>
  )
}
