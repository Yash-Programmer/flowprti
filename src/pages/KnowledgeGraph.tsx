import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight, Globe } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { PageTransition } from '@/components/motion/PageTransition'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { generateKnowledgeGraph } from '@/lib/mock/data/knowledgeGraph'
import type { KgNode } from '@/types'
import { cn } from '@/lib/cn'

// Lazy load to avoid SSR / canvas issues
const ForceGraph2D: any = React.lazy(() =>
  import('react-force-graph-2d').then((m) => ({ default: m.default as any })),
)

const FILTERS = ['All', 'Agri', 'NGOs', 'Hardware', 'Manufacturing', 'Healthcare', 'FinTech', 'Education', 'Logistics']

// Session-scoped flag for once-per-session intro
let kgIntroPlayed = false

export const KnowledgeGraph: React.FC = () => {
  const navigate = useNavigate()
  const [filter, setFilter] = React.useState('All')
  const [selected, setSelected] = React.useState<KgNode | null>(null)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [dim, setDim] = React.useState({ w: 800, h: 540 })

  // Time-slider state: 0 = "Today", 12 = "12 months ago"
  const [monthsAgo, setMonthsAgo] = React.useState(0)
  const [introPlaying, setIntroPlaying] = React.useState(!kgIntroPlayed)

  const graph = React.useMemo(() => generateKnowledgeGraph(), [])

  // Filter visible nodes by both vertical AND time-slider
  const visibleGraph = React.useMemo(() => {
    const allowed = new Set(['source', 'vertical'])
    const nodes = graph.nodes.filter((n) => {
      if (n.kind !== 'org') return allowed.has(n.kind)
      // Vertical filter
      if (filter !== 'All' && !n.vertical?.toLowerCase().includes(filter.toLowerCase())) return false
      // Time filter: hide entities first-crawled MORE recently than the slider
      const m = n.firstCrawledMonthsAgo ?? 0
      // monthsAgo=0 means "Today" → show everything (m >= 0)
      // monthsAgo=12 means "12 months ago" → only show entities older than 12mo (m >= 12)
      return m >= monthsAgo
    })
    const ids = new Set(nodes.map((n) => n.id))
    const edges = graph.edges.filter((e) => ids.has(e.source as string) && ids.has(e.target as string))
    return { nodes, edges, metrics: graph.metrics }
  }, [graph, filter, monthsAgo])

  // Total org count at the current time
  const visibleOrgCount = React.useMemo(
    () => visibleGraph.nodes.filter((n) => n.kind === 'org').length,
    [visibleGraph],
  )

  // Auto-play intro on first visit: sweep from 12 → 0
  React.useEffect(() => {
    if (!introPlaying) return
    setMonthsAgo(12)
    const startedAt = performance.now()
    const duration = 2400
    let raf = 0
    const tick = () => {
      const t = (performance.now() - startedAt) / duration
      if (t >= 1) {
        setMonthsAgo(0)
        setIntroPlaying(false)
        kgIntroPlayed = true
        return
      }
      // Ease-out
      const eased = 1 - Math.pow(1 - t, 3)
      setMonthsAgo(Math.round(12 * (1 - eased)))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [introPlaying])

  const timeLabel =
    monthsAgo === 0
      ? 'Today'
      : monthsAgo === 1
      ? '1 month ago'
      : `${monthsAgo} months ago`

  React.useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return
      const r = containerRef.current.getBoundingClientRect()
      setDim({ w: r.width, h: r.height })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-64px)] bg-forest-900 -mx-0">
        <div className="px-6 lg:px-10 py-10 max-w-container-wide mx-auto text-mist-100">
          <div className="text-micro uppercase tracking-[0.12em] text-mist-100/70">
            The proprietary entity graph
          </div>
          <h1 className="mt-3 font-display text-display-lg lg:text-display-xl font-semibold leading-tight max-w-[28ch]">
            Every campaign you run feeds a database no competitor can build.
          </h1>
          <p className="mt-4 max-w-[64ch] text-mist-100/70 text-base">
            <AnimatedCounter to={graph.metrics.totalEntities} duration={1.2} /> organisations indexed
            across {graph.metrics.countriesIndexed} countries. None of these exist in Apollo,
            ZoomInfo, or Clay.
          </p>

          {/* Time slider */}
          <div className="mt-7 rounded-lg bg-forest-500/40 border border-forest-700/40 p-4">
            <div className="flex items-baseline justify-between mb-3">
              <div className="text-micro uppercase tracking-[0.1em] text-mist-100/70">
                Time slider · watch the graph compound
              </div>
              <div className="text-xs text-mist-100/80 font-mono">
                Showing <span className="text-mist-100 font-semibold">
                  <AnimatedCounter
                    to={visibleOrgCount + (graph.metrics.totalEntities - 600)}
                    duration={0.32}
                  />
                </span> entities · indexed {timeLabel}
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={monthsAgo}
              onChange={(e) => setMonthsAgo(Number(e.target.value))}
              disabled={introPlaying}
              className="w-full accent-jade-500 disabled:opacity-50"
              aria-label="Time slider: months ago"
            />
            <div className="mt-1 flex justify-between text-[0.6875rem] text-mist-100/60 font-mono">
              <span>12 months ago</span>
              <span>6 months ago</span>
              <span>Today</span>
            </div>
            {introPlaying && (
              <div className="mt-2 text-[0.6875rem] text-mint-300 font-mono">
                ● Playing intro · 12 months → today
              </div>
            )}
          </div>

          {/* Filter chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  'text-xs px-3 py-1.5 rounded-full transition-all duration-fast',
                  filter === f
                    ? 'bg-jade-500 text-white'
                    : 'bg-forest-500/60 border border-forest-700/60 text-mist-100/80 hover:border-forest-700',
                )}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Graph */}
          <div className="relative mt-6 grid lg:grid-cols-[1fr_360px] gap-5">
            <div
              ref={containerRef}
              className="relative bg-forest-900 rounded-lg border border-forest-700/40 overflow-hidden"
              style={{ height: 560, cursor: 'grab' }}
            >
              <React.Suspense
                fallback={
                  <div className="absolute inset-0 flex items-center justify-center text-mist-100/50 text-sm">
                    Loading graph…
                  </div>
                }
              >
                <ForceGraph2D
                  graphData={{ nodes: visibleGraph.nodes, links: visibleGraph.edges } as any}
                  width={dim.w}
                  height={dim.h}
                  backgroundColor="#0A3F35"
                  nodeRelSize={4}
                  nodeColor={(n: any) =>
                    n.kind === 'org' ? '#6FCF97' : n.kind === 'source' ? '#9DDDB6' : '#C8EDD5'
                  }
                  nodeVal={(n: any) => n.weight}
                  nodeLabel={(n: any) =>
                    n.kind === 'org'
                      ? `${n.label} · ${n.geography ?? ''}`
                      : `${n.label} (${n.kind})`
                  }
                  linkColor={() => 'rgba(157, 221, 182, 0.22)'}
                  linkWidth={0.6}
                  cooldownTicks={200}
                  onNodeClick={(n: any) => setSelected(n)}
                  enableNodeDrag={false}
                />
              </React.Suspense>
              <div className="absolute bottom-3 left-4 text-[0.6875rem] text-mist-100/50 font-mono">
                drag to pan · scroll to zoom · click a node for details
              </div>
            </div>

            {/* Side panel */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <AnimatePresence mode="wait">
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-lg bg-forest-500/60 border border-forest-700/40 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-micro uppercase tracking-[0.08em] text-mist-100/60">
                          {selected.kind === 'org' ? 'Organisation' : selected.kind === 'source' ? 'Source' : 'Vertical'}
                        </div>
                        <div className="mt-1 font-display text-xl font-semibold text-mist-100">
                          {selected.label}
                        </div>
                        {selected.geography && (
                          <div className="text-sm text-mist-100/70 mt-1">
                            {selected.geography} · {selected.vertical}
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => setSelected(null)}
                        className="text-mist-100/50 hover:text-mist-100 p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    {selected.kind === 'org' && (
                      <>
                        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-mist-100/80">
                          <dt className="text-mist-100/50">First crawled</dt>
                          <dd className="text-right tabular-nums">2 weeks ago</dd>
                          <dt className="text-mist-100/50">Last refresh</dt>
                          <dd className="text-right tabular-nums">{selected.lastRefresh}</dd>
                          <dt className="text-mist-100/50">Times referenced</dt>
                          <dd className="text-right tabular-nums">{selected.refCount} campaigns</dd>
                          <dt className="text-mist-100/50">Sources contributing</dt>
                          <dd className="text-right tabular-nums">4</dd>
                          <dt className="text-mist-100/50">Confidence (current)</dt>
                          <dd className="text-right tabular-nums">
                            {selected.confidence?.toFixed(2)}
                          </dd>
                        </dl>
                        <div className="mt-5 pt-4 border-t border-forest-700/40 inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.08em] text-mint-300 rounded-full bg-jade-500/20 px-2.5 py-1">
                          <Globe className="h-3 w-3" /> Not in Apollo · Not in ZoomInfo · Not in Clay
                        </div>
                        <Button
                          fullWidth
                          className="mt-5"
                          onClick={() => navigate(`/app/campaign/c1/targets/t-aranyam-001`)}
                          rightIcon={<ArrowRight className="h-4 w-4" />}
                        >
                          View dossier
                        </Button>
                      </>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="rounded-lg bg-forest-500/40 border border-forest-700/30 p-5 text-mist-100/60 text-sm"
                  >
                    Click any node in the graph to see its dossier. Berry-coloured nodes are
                    organisations. Sand-coloured nodes are sources. Cream nodes are verticals.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom HUD */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="rounded-md bg-forest-500/60 border border-forest-700/40 p-4">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-100/60">Cache-hit rate</div>
              <div className="mt-1 font-display tabular-nums text-3xl text-mist-100">
                <AnimatedCounter to={17.4} duration={1.0} format={(v) => `${v.toFixed(1)}%`} />
              </div>
              <div className="text-xs text-mist-100/60 mt-1">
                projected 60%+ by Y3
              </div>
            </div>
            <div className="rounded-md bg-forest-500/60 border border-forest-700/40 p-4">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-100/60">
                Mean cost per target
              </div>
              <div className="mt-1 font-display tabular-nums text-3xl text-mist-100">
                $0.038
              </div>
              <div className="text-xs text-mist-100/60 mt-1">
                trends → $0.012 as graph compounds
              </div>
            </div>
            <div className="rounded-md bg-forest-500/60 border border-forest-700/40 p-4">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-100/60">
                Source-reliability rules
              </div>
              <div className="mt-1 font-display tabular-nums text-3xl text-mist-100">
                <AnimatedCounter to={147} duration={1.0} />
              </div>
              <div className="text-xs text-mist-100/60 mt-1">
                learned · target 1,200+ by Y3
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
