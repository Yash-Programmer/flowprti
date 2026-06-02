import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Pause, Table2, Check } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { IndiaMap } from '@/components/campaign/IndiaMap'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { DISCOVERY_LOG, LogTag } from '@/lib/mock/data/discovery-log'
import { useCampaignStore } from '@/store/campaignStore'
import { AGENTS } from '@/lib/mock/data/agents'
import { AgentRail } from '@/components/agents/AgentRail'
import { ProgressStrip } from '@/components/primitives/ProgressStrip'
import { TIMINGS } from '@/lib/mock/timings'
import { cn } from '@/lib/cn'

const COMPILE_STAGES = [
  { label: 'Cross-referencing 11 sources', durationMs: 600 },
  { label: 'Resolving duplicates', durationMs: 600 },
  { label: 'Computing per-target confidence', durationMs: 600 },
]

const TAG_COLOR: Record<LogTag, string> = {
  PLANNER: 'text-mint-300',
  'CRAWLER-1': 'text-mint-100',
  'CRAWLER-2': 'text-warn-100',
  EXTRACT: 'text-mist-200',
  PROFILE: 'text-mist-50',
}

const SOURCES_BREAKDOWN = [
  { label: 'apeda.gov.in', max: 148 },
  { label: 'fssai.gov.in', max: 119 },
  { label: 'organic.kerala.gov.in', max: 92 },
  { label: 'indianspices.com', max: 78 },
  { label: 'startup.india.gov.in', max: 74 },
]

export const Discovery: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const setStep = useCampaignStore((s) => s.setStep)
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const targets = campaign?.targets ?? []
  const [visibleLog, setVisibleLog] = React.useState<typeof DISCOVERY_LOG>([])
  const [visibleTargets, setVisibleTargets] = React.useState(0)
  const [targetCount, setTargetCount] = React.useState(0)
  const [progress, setProgress] = React.useState(0) // 0..1
  const [showContinue, setShowContinue] = React.useState(false)
  const [compileStage, setCompileStage] = React.useState(-1) // -1=not started, 0..2=running, 3=done
  const [showCompile, setShowCompile] = React.useState(false)
  const logRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    let cancelled = false
    let i = 0
    const tick = () => {
      if (cancelled || i >= DISCOVERY_LOG.length) return
      const line = DISCOVERY_LOG[i]!
      setVisibleLog((prev) => [...prev, line])
      i++
      if (i < DISCOVERY_LOG.length) {
        setTimeout(tick, DISCOVERY_LOG[i]!.delayMs ?? 240)
      }
    }
    setTimeout(tick, 200)

    const totalMs = TIMINGS.DISCOVERY_TOTAL_MS
    const startedAt = performance.now()
    let raf = 0
    const loop = () => {
      const t = (performance.now() - startedAt) / totalMs
      const p = Math.min(1, t)
      setProgress(p)
      setTargetCount(Math.floor(p * 511))
      setVisibleTargets(Math.min(targets.length, Math.floor(p * targets.length * 1.2)))
      if (p >= 0.7) setShowContinue(true)
      if (t < 1.05) raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Trigger compile stage at ~85% progress
    const compileTimer = window.setTimeout(() => {
      setShowCompile(true)
      setCompileStage(0)
      window.setTimeout(() => setCompileStage(1), 600)
      window.setTimeout(() => setCompileStage(2), 1200)
      window.setTimeout(() => setCompileStage(3), 1800)
    }, totalMs * 0.85)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.clearTimeout(compileTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  React.useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [visibleLog])

  // Auto-route after timeout
  React.useEffect(() => {
    if (progress >= 1) {
      const t = setTimeout(() => {
        setStep(id ?? 'c1', 'targets')
        navigate(`/app/campaign/${id ?? 'c1'}/targets`)
      }, 1800)
      return () => clearTimeout(t)
    }
  }, [progress, id, navigate, setStep])

  const onContinue = () => {
    setStep(id ?? 'c1', 'targets')
    navigate(`/app/campaign/${id ?? 'c1'}/targets`)
  }

  const computeUsed = (progress * 11.4).toFixed(2)
  const eta = Math.max(0, (1 - progress) * 12)

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-6 max-w-container-wide mx-auto relative">
        <div className="grid grid-cols-12 gap-5 h-[calc(100vh-220px)] min-h-[560px]">
          {/* LEFT — agent log */}
          <Card surface="graph" padding="none" className="col-span-12 lg:col-span-5 flex flex-col overflow-hidden rounded-md">
            <div className="px-5 py-3 border-b border-forest-700/50 flex items-center justify-between flex-shrink-0">
              <div className="text-micro uppercase tracking-[0.1em] text-mint-100/80">
                Agent activity
              </div>
              <div className="flex items-center gap-2 text-xs text-mint-100/80 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-mint-300 animate-pulse" />
                14 agents
              </div>
            </div>
            <div
              ref={logRef}
              className="flex-1 overflow-y-auto p-5 font-mono text-[0.8125rem] leading-relaxed space-y-1.5 [mask-image:linear-gradient(to_bottom,transparent,#000_64px,#000_calc(100%-12px))]"
            >
              {visibleLog.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-2.5"
                >
                  <span className={cn('flex-shrink-0 tabular-nums', TAG_COLOR[line.tag])}>
                    [{line.tag}]
                  </span>
                  <span className="text-mist-50/95">{line.text}</span>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* CENTER — India map */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
            <div className="flex-1 min-h-[300px]">
              <IndiaMap visibleTargets={targets.slice(0, visibleTargets)} totalFound={targetCount} />
            </div>
            <Card padding="sm" className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" />
                <span className="uppercase tracking-[0.1em] text-mist-500">Running</span>
                <span className="text-mist-400">· {visibleLog.length} events</span>
              </div>
              <Button variant="ghost" size="sm" leftIcon={<Pause className="h-3.5 w-3.5" />}>
                Pause
              </Button>
            </Card>
          </div>

          {/* RIGHT — live metrics */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-3 overflow-y-auto">
            <Card>
              <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">Targets discovered</div>
              <div className="mt-2 font-display tabular-nums text-3xl font-semibold text-jade-500">
                {targetCount.toLocaleString()}
              </div>
            </Card>
            <Card>
              <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">Sources hit</div>
              <div className="mt-2 font-display tabular-nums text-2xl font-semibold text-forest-500">
                {Math.min(12, Math.ceil(progress * 12))} / 12
              </div>
            </Card>
            <Card>
              <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">Avg confidence</div>
              <div className="mt-2 font-display tabular-nums text-2xl font-semibold text-forest-500">
                {(0.7 + progress * 0.16).toFixed(2)}
              </div>
            </Card>
            <Card>
              <div className="flex items-baseline justify-between">
                <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">Compute used</div>
                <div className="text-[0.6875rem] text-mist-400 font-mono">${computeUsed} / $14.20</div>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-mist-200 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-jade-500 to-forest-500"
                  style={{ width: `${progress * 80}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <div className="mt-3 text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">ETA</div>
              <div className="mt-1 tabular-nums font-mono text-sm text-forest-500">
                {Math.floor(eta)}m {String(Math.floor((eta * 60) % 60)).padStart(2, '0')}s
              </div>
            </Card>

            <Card padding="sm">
              <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold mb-3">By source</div>
              <ul className="space-y-2 text-xs">
                {SOURCES_BREAKDOWN.map((s) => {
                  const count = Math.floor(progress * s.max)
                  return (
                    <li key={s.label} className="flex items-center gap-2">
                      <div className="h-1.5 rounded-full bg-mist-200 flex-1 overflow-hidden">
                        <motion.div
                          className="h-full bg-jade-500"
                          style={{ width: `${(count / 148) * 100}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <span className="font-mono tabular-nums text-mist-500 w-10 text-right">
                        {count}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Card>
          </div>
        </div>

        {/* Agent rail — floating right edge */}
        <div className="hidden 2xl:block fixed right-4 top-[140px] bottom-[80px] w-[96px] z-20">
          <AgentRail agents={AGENTS} className="h-full shadow-lg" />
        </div>

        {/* Compile stage banner */}
        <AnimatePresence>
          {showCompile && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-1/2 -translate-x-1/2 bottom-[120px] z-30 w-full max-w-md px-6"
            >
              <Card surface="modal" padding="lg" className="shadow-xl">
                <div className="flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.12em] text-jade-500 font-semibold">
                  <Table2 className="h-3.5 w-3.5" />
                  Compiling research sheet
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  {COMPILE_STAGES.map((stage, i) => {
                    const done = compileStage > i
                    const active = compileStage === i
                    return (
                      <div key={stage.label}>
                        <div className="flex items-center gap-2 text-mist-500">
                          {done ? (
                            <Check className="h-3.5 w-3.5 text-success-600" />
                          ) : active ? (
                            <span className="h-3.5 w-3.5 flex items-center justify-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" />
                            </span>
                          ) : (
                            <span className="h-3.5 w-3.5 flex items-center justify-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-mist-300" />
                            </span>
                          )}
                          {stage.label}
                        </div>
                        <ProgressStrip value={done ? 1 : active ? 0.6 : 0} className="mt-1.5" />
                      </div>
                    )
                  })}
                </div>
                {compileStage >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 pt-4 border-t border-mist-200 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 text-sm font-medium text-success-600">
                      <Check className="h-4 w-4" />
                      Sheet ready · {targetCount} rows
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        setStep(id ?? 'c1', 'targets')
                        navigate(`/app/campaign/${id ?? 'c1'}/targets/sheet`)
                      }}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Open sheet
                    </Button>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CONTINUE button after 70% */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: showContinue ? 1 : 0, y: showContinue ? 0 : 8 }}
          transition={{ duration: 0.32 }}
          className="mt-5 flex justify-end gap-2"
        >
          <Button
            variant="ghost"
            onClick={() => {
              setStep(id ?? 'c1', 'targets')
              navigate(`/app/campaign/${id ?? 'c1'}/targets/sheet`)
            }}
            disabled={!showContinue}
            leftIcon={<Table2 className="h-3.5 w-3.5" />}
          >
            Open sheet view
          </Button>
          <Button
            onClick={onContinue}
            disabled={!showContinue}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Continue to <AnimatedCounter to={511} duration={1.1} /> targets
          </Button>
        </motion.div>
      </div>
    </PageTransition>
  )
}
