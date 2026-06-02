import React from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { CUSTOMER_ACTIVITY } from '@/lib/mock/data/customer-activity'

export const LiveTicker: React.FC = () => {
  const reduce = useReducedMotion()
  const [idx, setIdx] = React.useState(0)

  React.useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => {
      setIdx((i) => (i + 1) % CUSTOMER_ACTIVITY.length)
    }, 4500)
    return () => window.clearInterval(t)
  }, [reduce])

  const shown = [
    CUSTOMER_ACTIVITY[idx % CUSTOMER_ACTIVITY.length],
    CUSTOMER_ACTIVITY[(idx + 1) % CUSTOMER_ACTIVITY.length],
    CUSTOMER_ACTIVITY[(idx + 2) % CUSTOMER_ACTIVITY.length],
  ]

  return (
    <div
      className="bg-forest-900 border-t border-forest-700/40 overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Live platform activity"
    >
      <div className="mx-auto max-w-container-default px-6 py-2.5 flex items-center gap-3 text-xs font-mono">
        <span className="inline-flex items-center gap-1.5 text-success-100 flex-shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-success-600 animate-pulse" aria-hidden />
          LIVE
        </span>
        <div className="flex-1 min-w-0 overflow-hidden relative h-5">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex items-center gap-4"
            >
              <span className="text-mist-100/90 truncate">{shown[0]}</span>
              <span className="text-mist-100/40 hidden md:inline">·</span>
              <span className="text-mist-100/50 truncate hidden md:inline">{shown[1]}</span>
              <span className="text-mist-100/40 hidden lg:inline">·</span>
              <span className="text-mist-100/30 truncate hidden lg:inline">{shown[2]}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
