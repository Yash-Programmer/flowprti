import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

interface Props {
  value: number // 0..1
  className?: string
  tone?: 'berry' | 'success' | 'warn' | 'oxblood'
  height?: number
}

const FILL: Record<NonNullable<Props['tone']>, string> = {
  berry: 'bg-jade-500',
  success: 'bg-success-600',
  warn: 'bg-warn-600',
  oxblood: 'bg-forest-500',
}

export const ProgressStrip: React.FC<Props> = ({ value, className, tone = 'berry', height = 4 }) => (
  <div
    className={cn('w-full rounded-full bg-mist-200 overflow-hidden', className)}
    style={{ height }}
  >
    <motion.div
      className={cn('h-full', FILL[tone])}
      initial={{ width: 0 }}
      animate={{ width: `${Math.min(1, Math.max(0, value)) * 100}%` }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    />
  </div>
)

interface StagedProps {
  stages: { label: string; durationMs: number }[]
  onComplete?: () => void
  className?: string
  tone?: Props['tone']
}

export const StagedProgressStrip: React.FC<StagedProps> = ({ stages, onComplete, className, tone }) => {
  const [stageIndex, setStageIndex] = React.useState(0)
  const [progress, setProgress] = React.useState(0)

  React.useEffect(() => {
    if (stageIndex >= stages.length) {
      onComplete?.()
      return
    }
    const stage = stages[stageIndex]!
    const start = performance.now()
    let raf = 0
    const loop = () => {
      const t = (performance.now() - start) / stage.durationMs
      const p = Math.min(1, t)
      setProgress(p)
      if (t < 1) raf = requestAnimationFrame(loop)
      else {
        const next = window.setTimeout(() => setStageIndex(stageIndex + 1), 60)
        return () => window.clearTimeout(next)
      }
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [stageIndex, stages, onComplete])

  const totalProgress = (stageIndex + progress) / stages.length
  const currentLabel = stages[Math.min(stageIndex, stages.length - 1)]?.label
  const done = stageIndex >= stages.length

  return (
    <div className={cn('w-full', className)}>
      <ProgressStrip value={totalProgress} tone={tone} />
      <div className="mt-2 text-xs text-mist-400 font-mono flex items-center gap-1.5">
        {!done ? (
          <>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" />
            {currentLabel}
          </>
        ) : (
          <>
            <span className="text-success-600">✓</span>
            Ready
          </>
        )}
      </div>
    </div>
  )
}
