import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Command, BookOpen, Activity } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { AGENTS } from '@/lib/mock/data/agents'
import { cn } from '@/lib/cn'

const SHORTCUTS = [
  { group: 'Navigation', rows: [
    { keys: '⌘ K', label: 'Open command palette' },
    { keys: '⌘ P', label: 'Switch persona' },
    { keys: '⌘ .', label: 'Reset demo' },
    { keys: '?',   label: 'Open help & shortcuts' },
  ]},
  { group: 'Campaign', rows: [
    { keys: 'A',   label: 'Approve current target' },
    { keys: 'R',   label: 'Re-research current target' },
    { keys: 'E',   label: 'Edit rewrite' },
    { keys: '⌘ S', label: 'Save as template' },
  ]},
  { group: 'Sheet view', rows: [
    { keys: '/',         label: 'Focus filter input' },
    { keys: 'Shift+J/K', label: 'Move up/down' },
    { keys: 'Space',     label: 'Open dossier modal' },
  ]},
]

const DOCS = [
  {
    title: 'How the Planner Agent decides which sources to crawl',
    body: 'The Planner Agent decomposes a natural-language prompt into sub-queries and selects sources based on a per-vertical, per-geography reliability score that the Scoring Agent updates after each campaign. Sources below the 0.82 reliability floor are excluded entirely. Sources between 0.82 and 0.90 are crawled but flagged for cross-validation by the Validator Agent.',
  },
  {
    title: 'Reading the agent activity log',
    body: 'The activity log streams in real time during Discovery. Each line is prefixed with a [TAG] indicating the responsible agent. Arrows (→ EXTRACT) indicate handoffs — visualised as bezier arcs in the agent rail. Result summaries follow the action in dimmer text.',
  },
  {
    title: 'Editing slide-level rewrites: what is locked and why',
    body: 'Pricing and Compliance slides are locked by default. The Planner Agent identifies these based on slide title heuristics and content patterns. You can lock or unlock any slide manually via the Rewrite controls panel.',
  },
  {
    title: 'Throttle and deliverability: what the dispatcher does',
    body: 'The Dispatcher Agent computes a safe send pace based on your domain warming history, recipient geography mix, and the previous 30 days of bounce/complaint rates. The default 80/hr throttle is conservative; warmed domains can burst to 320/hr.',
  },
  {
    title: 'Reading the Knowledge Graph',
    body: 'Berry-coloured nodes are organisations. Sand-coloured nodes are sources. Cream nodes are verticals. Edges show contribution — which source surfaced which organisation, and which vertical an organisation belongs to. The graph compounds across all customer campaigns.',
  },
]

type Tab = 'shortcuts' | 'docs' | 'status'

export const HelpDrawer: React.FC = () => {
  const open = useUiStore((s) => s.helpDrawerOpen)
  const setOpen = useUiStore((s) => s.setHelpDrawer)
  const [tab, setTab] = React.useState<Tab>('shortcuts')

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[55] bg-forest-900/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[56] w-full max-w-[420px] bg-white shadow-xl border-l border-mist-300 flex flex-col"
          >
            <div className="px-5 py-4 border-b border-mist-200 flex items-center justify-between">
              <div className="text-sm font-medium text-forest-500">Help & shortcuts</div>
              <button onClick={() => setOpen(false)} className="text-mist-400 hover:text-forest-500 p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="px-5 py-3 border-b border-mist-200 flex gap-1">
              {([
                { id: 'shortcuts', label: 'Shortcuts', icon: Command },
                { id: 'docs', label: 'Docs', icon: BookOpen },
                { id: 'status', label: 'Status', icon: Activity },
              ] as { id: Tab; label: string; icon: typeof Command }[]).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
                    tab === t.id
                      ? 'bg-jade-50 text-jade-500'
                      : 'text-mist-400 hover:text-forest-500 hover:bg-mist-50',
                  )}
                >
                  <t.icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {tab === 'shortcuts' && (
                <div className="space-y-7">
                  {SHORTCUTS.map((g) => (
                    <div key={g.group}>
                      <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                        {g.group}
                      </div>
                      <div className="space-y-1.5">
                        {g.rows.map((r) => (
                          <div key={r.label} className="flex items-center justify-between text-sm">
                            <span className="text-mist-500">{r.label}</span>
                            <span className="font-mono text-xs bg-mist-50 border border-mist-200 rounded px-2 py-0.5 text-forest-500">
                              {r.keys}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'docs' && (
                <div className="space-y-6">
                  {DOCS.map((d) => (
                    <article key={d.title}>
                      <h4 className="font-display text-base font-semibold text-forest-500 mb-1.5">
                        {d.title}
                      </h4>
                      <p className="text-sm text-mist-500 leading-relaxed">{d.body}</p>
                    </article>
                  ))}
                </div>
              )}
              {tab === 'status' && (
                <div>
                  <div className="rounded-md bg-success-100 border border-success-600/20 px-3 py-2.5 text-sm text-success-600 mb-5">
                    ● All systems operational.
                  </div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-3">
                    Per-subsystem (30d uptime)
                  </div>
                  <ul className="space-y-2">
                    {AGENTS.map((a) => (
                      <li key={a.id} className="flex items-center justify-between text-sm">
                        <span className="text-mist-500">{a.label}</span>
                        <span className="font-mono tabular-nums text-forest-500 text-xs">
                          ● {(a.uptime30d * 100).toFixed(2)}%
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-4 border-t border-mist-200 text-xs text-mist-400">
                    Recent incidents · None in 14 days.
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
