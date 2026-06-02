import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Target } from '@/types'

// Simplified outline of India (svg path approximation, viewBox 0..400 / 0..420)
const INDIA_OUTLINE =
  'M180 28 L210 25 L235 32 L260 45 L275 60 L290 70 L305 80 L312 95 L308 112 L295 125 L300 138 L312 150 L322 165 L335 178 L342 195 L348 215 L352 240 L346 262 L335 285 L320 305 L300 325 L278 345 L255 360 L228 372 L200 380 L175 372 L160 360 L155 348 L150 335 L142 320 L128 310 L115 295 L102 280 L92 265 L82 248 L72 232 L65 215 L55 200 L45 185 L40 170 L48 152 L62 142 L78 130 L88 118 L98 102 L108 90 L120 75 L138 62 L155 50 L168 38 L180 28 Z'

// Lat/lng → SVG coords. India bounding box: lng 68..98, lat 6..38.
function project(lat: number, lng: number) {
  const x = ((lng - 68) / (98 - 68)) * 400
  const y = ((38 - lat) / (38 - 6)) * 420
  return { x, y }
}

// Kerala outline (very rough approximation)
const KERALA_PATH =
  'M125 320 L130 305 L138 290 L142 275 L138 260 L130 250 L125 260 L120 275 L118 290 L115 305 L120 318 Z'

interface IndiaMapProps {
  visibleTargets: Target[]
  totalFound: number
}

export const IndiaMap: React.FC<IndiaMapProps> = ({ visibleTargets, totalFound }) => {
  return (
    <div className="relative h-full w-full bg-mist-50 rounded-md border border-mist-200 overflow-hidden">
      <svg viewBox="0 0 400 420" className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id="dot-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2FA084" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2FA084" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* India outline */}
        <path d={INDIA_OUTLINE} fill="#C8EDD5" stroke="#9DDDB6" strokeWidth="1.2" opacity={0.55} />

        {/* Kerala highlight */}
        <path d={KERALA_PATH} fill="#9DDDB6" stroke="#6FCF97" strokeWidth="0.8" opacity={0.9} />

        {/* Target pins */}
        {visibleTargets.map((t, i) => {
          const { x, y } = project(t.geography.lat, t.geography.lng)
          return (
            <g key={t.id}>
              {/* ripple */}
              <motion.circle
                cx={x}
                cy={y}
                r={3}
                initial={{ r: 3, opacity: 0.7 }}
                animate={{ r: 14, opacity: 0 }}
                transition={{ duration: 0.8, delay: i * 0.02, ease: 'easeOut' }}
                fill="url(#dot-glow)"
              />
              <motion.circle
                cx={x}
                cy={y}
                r={2.4}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 600,
                  damping: 16,
                  delay: i * 0.02,
                }}
                fill="#2FA084"
              >
                <title>
                  {t.name} · {t.geography.city} · confidence {t.confidence.toFixed(2)}
                </title>
              </motion.circle>
            </g>
          )
        })}
      </svg>

      <div className="absolute top-3 right-3 rounded-md bg-forest-500 text-mist-100 px-3 py-2 shadow-md">
        <div className="text-micro uppercase tracking-[0.1em] text-mist-100/70">Found</div>
        <div className="tabular-nums font-mono text-lg leading-none mt-0.5">{totalFound}</div>
      </div>

      <div className="absolute bottom-3 left-3 text-[0.6875rem] text-mist-400 font-mono">
        India · Kerala focus
      </div>
    </div>
  )
}
