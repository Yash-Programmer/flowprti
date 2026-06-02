import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface Envelope {
  id: number
  delay: number
  endX: number
  endY: number
  rotation: number
  ctrlX: number
  ctrlY: number
}

export const EnvelopeFlight: React.FC<{ count?: number; durationMs?: number }> = ({
  count = 85,
  durationMs = 4000,
}) => {
  const reduce = useReducedMotion()
  const envelopes = React.useMemo<Envelope[]>(() => {
    const out: Envelope[] = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.6
      const dist = 320 + Math.random() * 280
      out.push({
        id: i,
        delay: i * 0.028,
        endX: Math.cos(angle) * dist,
        endY: Math.sin(angle) * dist * 0.7,
        rotation: (angle * 180) / Math.PI + 90,
        ctrlX: Math.cos(angle) * (dist * 0.5) + (Math.random() - 0.5) * 100,
        ctrlY: Math.sin(angle) * (dist * 0.3) - Math.random() * 60,
      })
    }
    return out
  }, [count])

  if (reduce) {
    return (
      <div className="relative h-72 w-full flex items-center justify-center">
        {envelopes.slice(0, 20).map((e) => (
          <span
            key={e.id}
            className="absolute h-1.5 w-1.5 rounded-full bg-jade-500 opacity-70"
            style={{ transform: `translate(${e.endX}px, ${e.endY}px)` }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="relative h-72 w-full">
      {/* Pulsing origin */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="h-3 w-3 rounded-full bg-jade-500 shadow-[0_0_32px_rgba(184,52,104,0.55)]"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      {envelopes.map((e) => (
        <motion.div
          key={e.id}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
          animate={{
            x: [0, e.ctrlX, e.endX],
            y: [0, e.ctrlY, e.endY],
            opacity: [0, 1, 0],
            rotate: e.rotation,
          }}
          transition={{
            duration: durationMs / 1000,
            delay: e.delay,
            ease: [0.32, 0.72, 0, 1],
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-mist-100"
          style={{ willChange: 'transform, opacity' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="0.5" y="2.5" width="13" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
            <path d="M1 3.5L7 7.5L13 3.5" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}
