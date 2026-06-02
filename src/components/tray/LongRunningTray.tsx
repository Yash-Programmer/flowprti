import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, ChevronUp, Check } from 'lucide-react'
import { useTrayStore } from '@/store/trayStore'
import { ProgressStrip } from '@/components/primitives/ProgressStrip'
import { StatusPip } from '@/components/primitives/StatusPip'
import { formatRelative } from '@/lib/format'

export const LongRunningTray: React.FC = () => {
  const items = useTrayStore((s) => s.items)
  const dismiss = useTrayStore((s) => s.dismiss)
  const [collapsed, setCollapsed] = React.useState(false)

  if (items.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[360px] max-w-[calc(100vw-32px)]">
      <AnimatePresence>
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="rounded-lg bg-white shadow-xl border-t-2 border-jade-50 border-x border-b border-mist-300 overflow-hidden"
        >
          <div className="px-4 py-2.5 bg-mist-50/80 border-b border-mist-200 flex items-center justify-between">
            <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-medium">
              Background tasks · {items.length}
            </div>
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="text-mist-400 hover:text-forest-500"
            >
              {collapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
          {!collapsed && (
            <div className="max-h-[400px] overflow-y-auto divide-y divide-mist-100">
              {items.map((item) => (
                <div key={item.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      {item.completed ? (
                        <span className="h-4 w-4 rounded-full bg-success-600 text-mist-100 inline-flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      ) : (
                        <StatusPip tone="live" pulse size="md" className="mt-1 flex-shrink-0" />
                      )}
                      <div className="text-sm font-medium text-forest-500 truncate">{item.title}</div>
                    </div>
                    <button
                      onClick={() => dismiss(item.id)}
                      className="text-mist-300 hover:text-mist-500 p-0.5"
                      title="Dismiss"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2.5">
                    <ProgressStrip value={item.progress} tone={item.completed ? 'success' : 'berry'} />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[0.6875rem] text-mist-400 font-mono">
                    <span className="truncate">{item.subText}</span>
                    <span className="tabular-nums">{formatRelative(item.createdAt)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
