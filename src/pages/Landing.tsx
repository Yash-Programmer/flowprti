import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  FileText,
  Wand2,
  Mail,
  Check,
  X,
  Minus,
  Sparkles,
  Building2,
  Quote,
  PlayCircle,
  TrendingUp,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts'
import { TypewriterText } from '@/components/motion/TypewriterText'
import { PageTransition } from '@/components/motion/PageTransition'
import { cn } from '@/lib/cn'

// ═══════════════════════════════════════════════════════════════════════════
// CHART THEMING — light palette · grey/green/teal
// ═══════════════════════════════════════════════════════════════════════════

const CHART_AXIS_TICK = { fontSize: 10, fill: '#6B7572', fontFamily: 'monospace' }
const CHART_AXIS_LINE = { stroke: '#DDDDDD' }
const CHART_TOOLTIP_STYLE = {
  background: '#FFFFFF',
  border: '1px solid #DDDDDD',
  borderRadius: '8px',
  fontSize: '12px',
  color: '#1F6F5F',
  boxShadow: '0 8px 24px -4px rgba(31, 111, 95, 0.18)',
} as React.CSSProperties

// Green palette for series
const SERIES = {
  mint: '#6FCF97',
  jade: '#2FA084',
  forest: '#1F6F5F',
  forestDeep: '#0A3F35',
  mistDark: '#6B7572',
}

const PIE_PALETTE = ['#1F6F5F', '#2FA084', '#6FCF97', '#9DDDB6', '#C8EDD5']

// ═══════════════════════════════════════════════════════════════════════════
// 1. HERO — live demo + animated discovery area chart
// ═══════════════════════════════════════════════════════════════════════════

const PROMPT = `Find organic farms in Kerala with FSSAI export certifications and personalise our distribution partnership proposal for each of them.`

const PLANNER_FACETS = [
  { label: 'organic farms', tone: 'industry' },
  { label: 'Kerala', tone: 'geo' },
  { label: 'FSSAI Tier ≥ 2', tone: 'compliance' },
  { label: 'APEDA RCMC', tone: 'compliance' },
  { label: 'partnership outreach', tone: 'intent' },
]

const FACET_TONE: Record<string, string> = {
  industry: 'border-jade-500/40 text-jade-700 bg-jade-50',
  geo: 'border-forest-500/40 text-forest-500 bg-forest-50',
  compliance: 'border-mint-500/50 text-jade-700 bg-mint-50',
  intent: 'border-mist-300 text-mist-500 bg-mist-50',
}

const DISCOVERY_CURVE = Array.from({ length: 48 }, (_, i) => {
  const t = i / 47
  const sigmoid = 1 / (1 + Math.exp(-12 * (t - 0.5)))
  const wobble = Math.sin(i * 0.6) * 4
  return { t: i, entities: Math.max(0, Math.round(511 * sigmoid + wobble)) }
})

function HeroLiveDemo() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = React.useState<'typing' | 'interpreting' | 'discovering' | 'done'>(
    'typing',
  )
  const [shownFacets, setShownFacets] = React.useState(0)
  const [chartProgress, setChartProgress] = React.useState(0)
  const [counter, setCounter] = React.useState(0)

  React.useEffect(() => {
    if (reduce) {
      setPhase('done')
      setShownFacets(PLANNER_FACETS.length)
      setChartProgress(47)
      setCounter(511)
      return
    }
    const timers: number[] = []
    const promptDuration = (PROMPT.length / 38) * 1000
    timers.push(window.setTimeout(() => setPhase('interpreting'), promptDuration))
    PLANNER_FACETS.forEach((_, i) => {
      timers.push(
        window.setTimeout(() => setShownFacets(i + 1), promptDuration + 200 + i * 150),
      )
    })
    const interpEnd = promptDuration + 200 + PLANNER_FACETS.length * 150 + 300
    timers.push(window.setTimeout(() => setPhase('discovering'), interpEnd))
    let raf = 0
    timers.push(
      window.setTimeout(() => {
        const start = performance.now()
        const duration = 4200
        const animateChart = () => {
          const t = (performance.now() - start) / duration
          if (t >= 1) {
            setChartProgress(47)
            setCounter(511)
            setPhase('done')
            return
          }
          const eased = 1 - Math.pow(1 - t, 2)
          setChartProgress(Math.floor(47 * eased))
          setCounter(Math.floor(511 * eased))
          raf = requestAnimationFrame(animateChart)
        }
        raf = requestAnimationFrame(animateChart)
      }, interpEnd),
    )

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  const visibleCurve = DISCOVERY_CURVE.slice(0, chartProgress + 1)

  return (
    <div className="rounded-2xl bg-white border border-mist-200 shadow-[0_30px_60px_-20px_rgba(31,111,95,0.18)] overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-mist-200 bg-mist-50">
        <span className="h-2.5 w-2.5 rounded-full bg-mist-300" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-mist-300" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-mist-300" aria-hidden />
        <span className="ml-3 font-mono text-[0.6875rem] text-mist-400">
          agentic-os · new campaign · c1
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[0.6875rem] font-mono text-forest-500 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" aria-hidden />
          LIVE
        </span>
      </div>

      {/* Prompt */}
      <div className="px-5 pt-5 pb-3">
        <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 mb-2 font-medium">
          Prompt · natural language
        </div>
        <div className="rounded-lg bg-mist-50 border border-mist-200 px-4 py-3.5 font-display text-[0.95rem] leading-relaxed text-forest-500 min-h-[88px]">
          <TypewriterText text={PROMPT} charsPerSecond={38} cursor />
        </div>
      </div>

      {/* Planner facets */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'typing' ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="px-5 py-3 border-t border-mist-200"
      >
        <div className="flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 mb-2.5 font-medium">
          <Sparkles className="h-3 w-3 text-jade-500" aria-hidden />
          Planner Agent · 5 sub-queries · 11 sources
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PLANNER_FACETS.map((f, i) => (
            <motion.span
              key={f.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: i < shownFacets ? 1 : 0, y: i < shownFacets ? 0 : 4 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium tracking-tight',
                FACET_TONE[f.tone],
              )}
            >
              {f.label}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Live discovery chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'discovering' || phase === 'done' ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="px-5 py-4 border-t border-mist-200"
      >
        <div className="flex items-baseline justify-between mb-2">
          <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-medium">
            Discovery · entities found
          </div>
          <div className="font-display tabular-nums text-2xl text-forest-500 font-semibold">
            {counter.toLocaleString()}
          </div>
        </div>
        <div className="h-24 -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={visibleCurve} margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
              <defs>
                <linearGradient id="hero-discovery-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={SERIES.jade} stopOpacity={0.55} />
                  <stop offset="100%" stopColor={SERIES.jade} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="entities"
                stroke={SERIES.jade}
                strokeWidth={1.8}
                fill="url(#hero-discovery-fill)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex items-center justify-between text-[0.6875rem] font-mono text-mist-400">
          <span>T+0s</span>
          <span>{phase === 'done' ? '· complete' : '· crawling 11 registries in parallel'}</span>
          <span>T+12s</span>
        </div>
      </motion.div>

      {/* Result */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: phase === 'done' ? 1 : 0, y: phase === 'done' ? 0 : 6 }}
        transition={{ duration: 0.42 }}
        className="px-5 py-4 border-t border-mist-200 bg-mint-50"
      >
        <div className="flex items-center justify-between">
          <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-forest-500 font-medium">
            ✓ Ready · 11 sources cited · DPDP-compliant
          </div>
          <span className="font-mono text-[0.6875rem] text-jade-700">
            $11.40 of $14.20 budget
          </span>
        </div>
      </motion.div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO SECTION
// ═══════════════════════════════════════════════════════════════════════════

function Hero() {
  const navigate = useNavigate()
  const { scrollY } = useScroll()
  const decorY = useTransform(scrollY, [0, 600], [0, -80])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-mist-50 via-mist-100 to-mint-50">
      {/* Soft radial glow */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full bg-gradient-radial pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(111,207,151,0.22) 0%, transparent 65%)',
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(47,160,132,0.14) 0%, transparent 65%)',
        }}
      />

      {/* Vertical grid lines */}
      <motion.div
        aria-hidden
        style={{ y: decorY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-y-0 left-[8%] w-px bg-mist-200" />
        <div className="absolute inset-y-0 left-[50%] w-px bg-mist-200/60" />
        <div className="absolute inset-y-0 right-[8%] w-px bg-mist-200" />
      </motion.div>

      {/* Top marker rail */}
      <div className="relative border-b border-mist-200/80 bg-white/40 backdrop-blur-sm">
        <div className="mx-auto max-w-[1280px] px-6 py-2.5 flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
          <span>Issue 003 · 2026</span>
          <span className="hidden md:inline">A System of Execution for relationship-driven B2B</span>
          <span>Live · Bengaluru / 03:14</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 pt-16 lg:pt-24 pb-12 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* LEFT — copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono bg-mint-50 border border-mint-100 rounded-full px-3 py-1"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" aria-hidden />
              Live demo · no signup · ⌘. resets
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 font-display font-semibold text-[3.5rem] sm:text-[4.5rem] lg:text-[6rem] xl:text-[7rem] leading-[0.95] tracking-[-0.025em] text-forest-500"
            >
              Reach the{' '}
              <span className="italic text-jade-500">80%</span>{' '}
              of B2B that Apollo <span className="text-mist-400">can't see.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-lg lg:text-xl text-mist-500 leading-relaxed max-w-[58ch]"
            >
              Autonomous discovery of unindexed organisations across government registries.
              Per-target proposal rewrites with layout preserved. Safe dispatch from your
              authenticated domain.
              <span className="text-forest-500"> The four-person outreach team — compressed into one prompt.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => navigate('/onboard')}
                className="group inline-flex items-center gap-2 rounded-full bg-jade-500 hover:bg-forest-500 text-white px-6 h-12 text-sm font-medium transition-all shadow-[0_8px_24px_-8px_rgba(47,160,132,0.5)]"
              >
                Launch the live demo
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/manifesto')}
                className="inline-flex items-center gap-2 rounded-full border border-mist-300 hover:border-forest-500 text-forest-500 px-5 h-12 text-sm transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                Watch 2-min walkthrough
              </button>
            </motion.div>

            {/* Inline runtime stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.72, delay: 0.42 }}
              className="mt-14 grid grid-cols-3 max-w-md"
            >
              {[
                ['511', 'organisations · 1 campaign'],
                ['6 m', 'end-to-end runtime'],
                ['85%', 'per-target margin'],
              ].map(([k, v], i) => (
                <div
                  key={v}
                  className={cn(
                    'pl-4',
                    i > 0 && 'border-l border-mist-300',
                  )}
                >
                  <div className="font-display tabular-nums text-3xl font-semibold text-forest-500">
                    {k}
                  </div>
                  <div className="text-[0.6875rem] text-mist-400 leading-tight mt-1 max-w-[14ch]">
                    {v}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — live demo panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.72, delay: 0.32 }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <HeroLiveDemo />
            <p className="mt-3 text-[0.6875rem] font-mono text-mist-400 px-1">
              Real prompt · real planner trace · sampled from campaign{' '}
              <span className="text-forest-500">c1-kerala-fssai · 2026-05</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 2. STATS BAND
// ═══════════════════════════════════════════════════════════════════════════

const SPARK_REPLY_RATE = Array.from({ length: 14 }, (_, i) => ({ d: i, v: 12 + Math.sin(i * 0.6) * 2 + i * 0.4 }))
const SPARK_RUNTIME = Array.from({ length: 14 }, (_, i) => ({ d: i, v: 240 - i * 8 - Math.random() * 6 }))
const SPARK_ENTITIES = Array.from({ length: 14 }, (_, i) => ({ d: i, v: 420 + i * 12 + Math.sin(i * 0.8) * 18 }))

function StatsBand() {
  const stats = [
    { value: '511', label: 'organisations per campaign', delta: '+12% vs last month', data: SPARK_ENTITIES },
    { value: '0', label: 'of these exist in Apollo', delta: 'absolute', data: null },
    { value: '3h 12m', label: 'median campaign runtime', delta: '−18% vs Q1', data: SPARK_RUNTIME },
    { value: '18.5%', label: 'reply rate', delta: '9× industry median', data: SPARK_REPLY_RATE },
  ]
  return (
    <section className="bg-white border-y border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className={cn(
              'py-6 px-6',
              i > 0 && 'lg:border-l border-mist-200',
              'md:[&:nth-child(2)]:border-l md:[&:nth-child(2)]:border-mist-200',
            )}
          >
            <div className="font-display tabular-nums text-5xl lg:text-6xl font-semibold text-forest-500 leading-none">
              {s.value}
            </div>
            <div className="mt-3 text-sm text-mist-500 max-w-[24ch] leading-snug">
              {s.label}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[0.6875rem] font-mono text-jade-700 uppercase tracking-wider">
                {s.delta}
              </span>
              {s.data && (
                <div className="h-7 w-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={s.data}>
                      <Line
                        type="monotone"
                        dataKey="v"
                        stroke={SERIES.jade}
                        strokeWidth={1.4}
                        dot={false}
                        isAnimationActive
                        animationDuration={900}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 3. APOLLO vs US
// ═══════════════════════════════════════════════════════════════════════════

function ApolloVsUs() {
  const SAMPLE_TARGETS = [
    { name: 'Aranyam Organic Farms Pvt Ltd', city: 'Wayanad, KE', conf: 0.94 },
    { name: 'Kuttanad Agri Collective', city: 'Alappuzha, KE', conf: 0.91 },
    { name: 'Western Ghats Spice Collective', city: 'Idukki, KE', conf: 0.89 },
    { name: 'Malabar Coast Cashew Co-op', city: 'Kollam, KE', conf: 0.92 },
    { name: 'Wayanad Coffee & Cardamom Estate', city: 'Wayanad, KE', conf: 0.93 },
    { name: 'Palakkad Heritage Rice FPO', city: 'Palakkad, KE', conf: 0.88 },
    { name: 'Vaikom Coconut Producer Co.', city: 'Kottayam, KE', conf: 0.86 },
  ]

  return (
    <section className="bg-mist-100 py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-8 mb-16 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
              Same prompt · two platforms
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
              <span className="text-mist-400">Apollo:</span> 0.<br />
              <span className="text-jade-500">Us: 511.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
              The 80% of B2B that lives in government registries, FPO portals, and certified
              cooperatives — invisible to incumbents, queryable by us, cited per claim.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Apollo */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden min-h-[480px] flex flex-col"
          >
            <div className="px-5 py-3 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <span className="inline-block h-5 w-5 rounded-sm bg-blue-600" aria-hidden />
                <span className="font-sans text-slate-900 font-semibold text-sm tracking-tight">
                  Apollo.io
                </span>
              </div>
              <span className="text-xs font-mono text-rose-600">● 0 results</span>
            </div>
            <div className="flex-1 flex items-center justify-center px-8 py-16">
              <div className="text-center max-w-xs">
                <div className="h-14 w-14 mx-auto rounded-full bg-slate-200 text-slate-500 flex items-center justify-center">
                  <Search className="h-6 w-6" aria-hidden />
                </div>
                <div className="mt-4 font-sans text-lg font-semibold text-slate-900">
                  0 results
                </div>
                <p className="mt-1.5 text-sm text-slate-600 font-sans">
                  No matches for your filters. Try expanding your search.
                </p>
                <div className="mt-5 text-left bg-blue-50 border border-blue-200 rounded-md p-3 text-xs text-slate-700 font-sans">
                  <div className="font-medium text-blue-700 mb-1">Suggestions</div>
                  <ul className="space-y-0.5 list-disc list-inside text-slate-700">
                    <li>Remove "Kerala" filter</li>
                    <li>Remove "FSSAI" filter</li>
                    <li>Try a broader industry</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Us */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="rounded-2xl bg-white border border-mist-200 shadow-[0_30px_60px_-20px_rgba(31,111,95,0.15)] overflow-hidden min-h-[480px] flex flex-col"
          >
            <div className="px-5 py-3 bg-mist-50 border-b border-mist-200 flex items-center justify-between">
              <div className="inline-flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-[1px] rotate-45 bg-jade-500"
                  aria-hidden
                />
                <span className="font-display text-forest-500 font-semibold text-sm">
                  Agentic Relationship OS
                </span>
              </div>
              <span className="text-xs font-mono text-jade-700 tabular-nums font-medium">
                ● 511 entities
              </span>
            </div>
            <div className="flex-1 divide-y divide-mist-200">
              {SAMPLE_TARGETS.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: -4 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.32 }}
                  className="px-5 py-3.5 flex items-center gap-3 hover:bg-mint-50/60 group transition-colors"
                >
                  <div className="h-8 w-8 rounded-md bg-mist-50 border border-mist-200 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-3.5 w-3.5 text-jade-500" aria-hidden />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-forest-500 font-medium truncate">{t.name}</div>
                    <div className="text-[0.6875rem] text-mist-400 font-mono">{t.city}</div>
                  </div>
                  <span className="text-[0.6875rem] font-mono text-jade-700 tabular-nums">
                    {t.conf.toFixed(2)} · 11 cited
                  </span>
                </motion.div>
              ))}
              <div className="px-5 py-4 text-center text-xs text-mist-400 italic bg-mist-50">
                … and 504 more · sourced from{' '}
                <span className="font-mono text-mist-500">apeda.gov.in</span>,{' '}
                <span className="font-mono text-mist-500">fssai.gov.in</span>,{' '}
                <span className="font-mono text-mist-500">indianspices.com</span> + 8 more
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 4. ECONOMICS
// ═══════════════════════════════════════════════════════════════════════════

const ECONOMICS_DATA = [
  { name: 'Manual outreach team', value: 14550, detail: '290 hrs · 4-person ops' },
  { name: 'Outsourced agency', value: 3600, detail: '500–1,000 emails · generic deck' },
  { name: 'Agentic Relationship OS', value: 168, detail: '511 personalised proposals · 1 hr review' },
]

function EconomicsSection() {
  return (
    <section className="bg-white py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-8 mb-14 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
              The economics
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
              $14,550 <span className="text-mist-400">the old way.</span><br />
              $168 <span className="text-mist-400">the new way.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-mist-500 leading-relaxed max-w-[42ch]">
              Same campaign · same recipient list · same proposal deck. The compute layer replaces
              the labour layer. The labour layer is what was expensive.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="lg:col-span-8 rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8"
          >
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
                  Cost per campaign · USD
                </div>
                <div className="font-display tabular-nums text-2xl text-forest-500 font-semibold">
                  3 options compared
                </div>
              </div>
              <div className="text-[0.6875rem] font-mono text-mist-400">
                Source: 14 mid-market quotes Q1 2026
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ECONOMICS_DATA}
                  layout="vertical"
                  margin={{ top: 8, right: 80, bottom: 0, left: 0 }}
                >
                  <defs>
                    <linearGradient id="bar-grad-us" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={SERIES.mint} />
                      <stop offset="100%" stopColor={SERIES.jade} />
                    </linearGradient>
                  </defs>
                  <XAxis type="number" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 13, fill: '#1F6F5F', fontFamily: 'serif' }}
                    width={220}
                  />
                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLE}
                    cursor={{ fill: '#C8EDD5', opacity: 0.4 }}
                    formatter={(v: number) => [`$${v.toLocaleString()}`, 'cost']}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                    {ECONOMICS_DATA.map((_, i) => (
                      <Cell key={i} fill={i === 2 ? 'url(#bar-grad-us)' : i === 1 ? '#9CA3A0' : '#6B7572'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-4 grid grid-rows-3 gap-4"
          >
            {[
              ['86×', 'cheaper than in-house team', '14,550 / 168'],
              ['14×', 'faster end-to-end', '7 days / 6 minutes'],
              ['9×', 'higher reply rate', '0.2–2% / 18.5%'],
            ].map(([big, mid, sub]) => (
              <div
                key={big}
                className="rounded-2xl bg-mist-50 border border-mist-200 p-6 flex items-center justify-between"
              >
                <div>
                  <div className="font-display tabular-nums text-5xl font-semibold text-jade-500 leading-none">
                    {big}
                  </div>
                  <div className="mt-2 text-sm text-mist-500">{mid}</div>
                </div>
                <div className="font-mono text-[0.6875rem] text-mist-400 text-right tracking-wide max-w-[8ch]">
                  {sub}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 5. REWRITE SHOWCASE
// ═══════════════════════════════════════════════════════════════════════════

function RewriteShowcase() {
  const ORIGINAL =
    'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.'
  const REWRITTEN =
    "Distribution-grade partnerships for FSSAI-certified exporters scaling cardamom and black-pepper sourcing into US specialty channels — calibrated to operators of Aranyam's scale and provenance."

  return (
    <section className="py-28 border-b border-mist-200 bg-gradient-to-b from-mist-100 to-mist-50">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-8 mb-16 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
              The hero capability
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
              Per-target proposal rewrites.<br />
              <span className="text-mist-400">Layout, fonts · preserved.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
              Every outreach tool personalises the email body and attaches the same generic PDF.
              We rewrite the deck — section by section, per recipient — and keep your pricing
              slide locked exactly as you authored it.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="grid lg:grid-cols-2 gap-5"
        >
          {/* Original */}
          <div className="space-y-3">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] font-mono text-mist-400">
              Original deck · slide 4 of 14
            </div>
            <div className="rounded-xl p-8 aspect-[16/10] flex flex-col bg-white border border-mist-200 shadow-[0_20px_40px_-12px_rgba(31,111,95,0.12)] relative">
              <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 font-medium mb-2">
                Studio 31
              </div>
              <h3 className="font-display text-3xl text-forest-500 font-semibold leading-snug">
                Our value proposition
              </h3>
              <p className="mt-4 text-base text-mist-500 leading-relaxed flex-1">{ORIGINAL}</p>
              <div className="mt-auto pt-3 border-t border-mist-200 flex items-center justify-between text-[0.6875rem] font-mono text-mist-400">
                <span>studio31.in</span>
                <span>04 / 14</span>
              </div>
            </div>
          </div>

          {/* Rewritten */}
          <div className="space-y-3">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] font-mono text-jade-700">
              ✦ Rewritten for Aranyam Organic Farms Pvt Ltd
            </div>
            <div className="rounded-xl p-8 aspect-[16/10] flex flex-col bg-white border border-mist-200 shadow-[0_30px_60px_-20px_rgba(31,111,95,0.25)] relative overflow-hidden">
              <span
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-mint-500 via-jade-500 to-forest-500"
                aria-hidden
              />
              <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 font-medium mb-2">
                Studio 31
              </div>
              <h3 className="font-display text-3xl text-forest-500 font-semibold leading-snug">
                Our value proposition
              </h3>
              <p className="mt-4 text-base text-mist-500 leading-relaxed flex-1">
                <TypewriterText text={REWRITTEN} charsPerSecond={48} cursor />
              </p>
              <div className="mt-auto pt-3 border-t border-mist-200 flex items-center justify-between text-[0.6875rem] font-mono">
                <span className="text-jade-700">✓ Rewritten · 3 evidence claims cited</span>
                <span className="text-mist-400">04 / 14</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 grid sm:grid-cols-3 gap-px bg-mist-200 rounded-2xl overflow-hidden border border-mist-200">
          {[
            ['Layout intact', 'PPTX, DOCX, PDF — every font, image, page structure preserved exactly.'],
            ['Locked sections respected', 'Pricing, legal, compliance slides flagged and never touched.'],
            ['Evidence cited', 'Every rewritten sentence traces to a source URL with timestamp.'],
          ].map(([title, body]) => (
            <div key={title} className="bg-white p-8">
              <div className="font-display text-xl text-forest-500 font-semibold">{title}</div>
              <p className="mt-3 text-sm text-mist-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 6. CUSTOMER OUTCOME
// ═══════════════════════════════════════════════════════════════════════════

const PIPELINE_TRAJECTORY = [
  { day: 'Day 1', sent: 511, replies: 0, pipeline: 0 },
  { day: 'Day 2', sent: 511, replies: 14, pipeline: 80_000 },
  { day: 'Day 3', sent: 511, replies: 28, pipeline: 220_000 },
  { day: 'Day 5', sent: 511, replies: 42, pipeline: 380_000 },
  { day: 'Day 7', sent: 511, replies: 42, pipeline: 480_000 },
  { day: 'Day 14', sent: 511, replies: 42, pipeline: 720_000 },
  { day: 'Day 30', sent: 511, replies: 42, pipeline: 1_240_000 },
]

function CustomerOutcome() {
  const navigate = useNavigate()
  return (
    <section className="bg-white py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 mb-12 items-start"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
              Customer outcome · Studio 31 · campaign c1
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold leading-[0.98] tracking-tight text-forest-500">
              $168 in.<br />
              <span className="text-jade-500">$480K projected out.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <div className="flex items-start gap-3">
              <Quote className="h-6 w-6 text-jade-500/60 flex-shrink-0 mt-1" aria-hidden />
              <blockquote className="font-display text-xl text-forest-500 leading-snug">
                One prompt at 9am. Two hot leads by 5pm. A projected $480K pipeline from a
                single Kerala FSSAI campaign that we couldn't run on Apollo if we tried.
              </blockquote>
            </div>
            <div className="mt-5 flex items-center gap-3 pl-9">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-mint-500 to-jade-500 flex items-center justify-center font-display text-sm font-semibold text-forest-900">
                MI
              </div>
              <div className="text-sm">
                <div className="text-forest-500 font-medium">Maya Iyer</div>
                <div className="text-mist-400">Founder · Studio 31 · Bengaluru</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-8 rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8"
          >
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
                  Pipeline projection · USD
                </div>
                <div className="font-display text-2xl text-forest-500 font-semibold">
                  Campaign c1 → 30-day pipeline trajectory
                </div>
              </div>
              <div className="flex items-center gap-4 text-[0.6875rem] font-mono text-mist-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-jade-500" /> Pipeline
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-mint-500" /> Replies
                </span>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PIPELINE_TRAJECTORY} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
                  <defs>
                    <linearGradient id="pipeline-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={SERIES.jade} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={SERIES.jade} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                  <YAxis
                    axisLine={CHART_AXIS_LINE}
                    tick={CHART_AXIS_TICK}
                    tickLine={false}
                    tickFormatter={(v) => (v >= 1000 ? `${v / 1000}K` : `${v}`)}
                  />
                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLE}
                    cursor={{ stroke: SERIES.jade }}
                    formatter={(v: number, name) =>
                      name === 'pipeline' ? [`$${v.toLocaleString()}`, 'Pipeline'] : [v, name]
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="pipeline"
                    stroke={SERIES.jade}
                    strokeWidth={2.2}
                    fill="url(#pipeline-fill)"
                    isAnimationActive
                    animationDuration={1500}
                  />
                  <Line
                    type="monotone"
                    dataKey="replies"
                    stroke={SERIES.mint}
                    strokeWidth={1.4}
                    dot={false}
                    isAnimationActive
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-5 pt-5 border-t border-mist-200 space-y-1.5">
              {[
                ['14:32', 'Outreach sent · variant A · cluster-led'],
                ['16:48', 'Aranyam reply · positive intent · 0.97 confidence'],
                ['17:14', 'Lead written to HubSpot · stage: Qualified'],
                ['Thursday', 'Discovery meeting · 30 min · Cal.com'],
              ].map(([t, e]) => (
                <div key={t} className="flex items-baseline gap-4 text-sm">
                  <span className="font-mono text-[0.6875rem] text-mist-400 tabular-nums w-20 flex-shrink-0">
                    {t}
                  </span>
                  <span className="text-mist-600">{e}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-4 grid grid-rows-3 gap-4"
          >
            <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6">
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                Campaign investment
              </div>
              <div className="mt-2 font-display tabular-nums text-4xl text-forest-500 font-semibold">
                $168.52
              </div>
              <div className="mt-1 text-xs text-mist-400">research · rewrites · sending</div>
            </div>
            <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6">
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                Expected revenue
              </div>
              <div className="mt-2 font-display tabular-nums text-4xl text-jade-700 font-semibold">
                $38,400
              </div>
              <div className="mt-1 text-xs text-mist-400">
                $480K LTV × 60% close × 8% commission
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-jade-500 to-forest-500 p-6 flex items-center justify-between text-white">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-100 font-mono">
                  Return multiple
                </div>
                <div className="mt-2 font-display tabular-nums text-4xl text-white font-semibold">
                  228×
                </div>
              </div>
              <TrendingUp className="h-10 w-10 text-mint-100" />
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex justify-start">
          <button
            type="button"
            onClick={() => navigate('/onboard')}
            className="group inline-flex items-center gap-2 text-sm text-jade-700 hover:text-forest-500 underline-offset-4 hover:underline"
          >
            See this outcome in the live demo
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 7. THE MOAT — gradient teal background
// ═══════════════════════════════════════════════════════════════════════════

const GRAPH_GROWTH = Array.from({ length: 13 }, (_, i) => ({
  month: ['M-12', 'M-11', 'M-10', 'M-9', 'M-8', 'M-7', 'M-6', 'M-5', 'M-4', 'M-3', 'M-2', 'M-1', 'Now'][i],
  entities: Math.floor(420 * Math.pow(1.22, i)),
}))

function MoatSection() {
  const dots = React.useMemo(() => {
    const out: { x: number; y: number; r: number }[] = []
    let seed = 1337
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 0xffffffff
      return seed / 0xffffffff
    }
    for (let i = 0; i < 96; i++) {
      out.push({ x: rand() * 100, y: rand() * 100, r: 0.6 + rand() * 1.4 })
    }
    return out
  }, [])

  return (
    <section className="py-28 border-b border-mist-200 relative overflow-hidden bg-gradient-to-br from-forest-700 via-forest-500 to-jade-500 text-white">
      <div className="mx-auto max-w-[1280px] px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 mb-14 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-mint-300 font-mono">
              The compounding moat
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold leading-[0.98] tracking-tight">
              Every campaign feeds a graph<br />
              <span className="text-mint-300/80">no one else can build.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-mint-50/85 leading-relaxed max-w-[44ch]">
              5,127 organisations indexed across 23 countries. 147 reliability rules learned.
              Customers pay us to extend it. It cannot be bought — only earned.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 rounded-2xl bg-forest-900/40 backdrop-blur-sm border border-mint-300/15 relative overflow-hidden aspect-square"
          >
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full"
              aria-hidden
              preserveAspectRatio="xMidYMid meet"
            >
              {dots.slice(0, 32).map((d, i) => {
                const next = dots[(i + 5) % dots.length]
                return (
                  <line
                    key={`l-${i}`}
                    x1={d.x}
                    y1={d.y}
                    x2={next.x}
                    y2={next.y}
                    stroke="#6FCF97"
                    strokeWidth="0.12"
                    opacity="0.35"
                  />
                )
              })}
              {dots.map((d, i) => (
                <motion.circle
                  key={i}
                  cx={d.x}
                  cy={d.y}
                  r={d.r * 0.55}
                  fill={i % 8 === 0 ? '#FFFFFF' : i % 5 === 0 ? '#6FCF97' : '#9DDDB6'}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: i % 8 === 0 ? 1 : i % 5 === 0 ? 0.7 : 0.45 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.01, duration: 0.6 }}
                />
              ))}
            </svg>
            <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono">
                  Knowledge graph
                </div>
                <div className="text-xs text-mint-50/70 mt-1">23 countries · 43 sources</div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <div className="font-display tabular-nums text-5xl text-white font-semibold leading-none">
                  5,127
                </div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono mt-1">
                  indexed entities
                </div>
              </div>
              <div className="text-right">
                <div className="font-display tabular-nums text-2xl text-mint-300 font-semibold">
                  +412
                </div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300/80 font-mono mt-1">
                  this month
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="lg:col-span-7 rounded-2xl bg-forest-900/40 backdrop-blur-sm border border-mint-300/15 p-6 lg:p-8"
          >
            <div className="flex items-baseline justify-between mb-6">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono mb-1">
                  Indexed entities · 12 months
                </div>
                <div className="font-display text-2xl text-white font-semibold">
                  Compounding 22% MoM
                </div>
              </div>
              <div className="text-[0.6875rem] font-mono text-mint-50/70">
                start 420 → today 5,127
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={GRAPH_GROWTH} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
                  <defs>
                    <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6FCF97" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#6FCF97" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={{ stroke: '#155A4D' }} tick={{ fontSize: 10, fill: '#A6C7BC', fontFamily: 'monospace' }} tickLine={false} />
                  <YAxis axisLine={{ stroke: '#155A4D' }} tick={{ fontSize: 10, fill: '#A6C7BC', fontFamily: 'monospace' }} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#0A3F35', border: '1px solid #155A4D', borderRadius: '8px', fontSize: '12px', color: '#E8F7EE' }}
                    cursor={{ stroke: '#6FCF97' }}
                    formatter={(v: number) => [v.toLocaleString(), 'entities']}
                  />
                  <Area
                    type="monotone"
                    dataKey="entities"
                    stroke="#6FCF97"
                    strokeWidth={2.4}
                    fill="url(#growth-fill)"
                    isAnimationActive
                    animationDuration={1600}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 pt-5 border-t border-mint-300/15 grid grid-cols-3 gap-4">
              {[
                ['Cache-hit rate', '17.4%'],
                ['Mean cost / target', '$0.038'],
                ['Reliability rules', '147'],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono">
                    {k}
                  </div>
                  <div className="mt-1 font-display tabular-nums text-2xl text-white font-semibold">
                    {v}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 8. DATA STORY — donut + LLM cost curve
// ═══════════════════════════════════════════════════════════════════════════

const SOURCE_BREAKDOWN = [
  { name: 'apeda.gov.in', value: 148 },
  { name: 'fssai.gov.in', value: 119 },
  { name: 'organic.kerala.gov.in', value: 92 },
  { name: 'indianspices.com', value: 78 },
  { name: 'startup.india.gov.in', value: 74 },
]

const LLM_COST = [
  { m: '2023-Q1', cost: 30.0, label: 'GPT-4 launch' },
  { m: '2023-Q3', cost: 15.0 },
  { m: '2024-Q1', cost: 6.0 },
  { m: '2024-Q3', cost: 1.5 },
  { m: '2025-Q1', cost: 0.55 },
  { m: '2025-Q3', cost: 0.32 },
  { m: '2026-Q1', cost: 0.22, label: 'Today' },
]

function DataStorySection() {
  return (
    <section className="bg-mist-100 py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-[44ch]"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
            The data underneath
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
            Cited per claim. Sourced from registries that incumbents{' '}
            <span className="text-mist-400">don't crawl.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-5">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-2xl bg-white border border-mist-200 p-6 lg:p-8"
          >
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
              Targets · source contribution
            </div>
            <div className="font-display text-xl text-forest-500 font-semibold mb-5">
              Where the 511 came from
            </div>
            <div className="grid grid-cols-[180px_1fr] gap-6 items-center">
              <div className="aspect-square">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={SOURCE_BREAKDOWN}
                      dataKey="value"
                      innerRadius="62%"
                      outerRadius="100%"
                      paddingAngle={2}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      isAnimationActive
                      animationDuration={900}
                    >
                      {SOURCE_BREAKDOWN.map((_, i) => (
                        <Cell key={i} fill={PIE_PALETTE[i % PIE_PALETTE.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={CHART_TOOLTIP_STYLE}
                      formatter={(v: number, n: string) => [`${v} targets`, n]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="space-y-2 text-sm">
                {SOURCE_BREAKDOWN.map((s, i) => (
                  <li key={s.name} className="flex items-center gap-2 text-mist-500">
                    <span
                      className="h-2 w-2 rounded-full flex-shrink-0"
                      style={{ background: PIE_PALETTE[i % PIE_PALETTE.length] }}
                    />
                    <span className="font-mono text-[0.75rem] flex-1 truncate">{s.name}</span>
                    <span className="font-mono tabular-nums text-forest-500 font-medium">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-mist-200 text-[0.6875rem] font-mono text-mist-400">
              + 6 more sources contributing the remaining 0 entities found in commercial DBs
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-white border border-mist-200 p-6 lg:p-8"
          >
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
              Why now · LLM inference cost / million tokens
            </div>
            <div className="font-display text-xl text-forest-500 font-semibold mb-5">
              From $30 → $0.22 in three years.{' '}
              <span className="text-mist-400">A 136× compression.</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={LLM_COST} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                  <XAxis dataKey="m" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                  <YAxis
                    scale="log"
                    domain={[0.1, 50]}
                    axisLine={CHART_AXIS_LINE}
                    tick={CHART_AXIS_TICK}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLE}
                    cursor={{ stroke: SERIES.jade }}
                    formatter={(v: number) => [`$${v.toFixed(2)}`, '/ Mtok']}
                  />
                  <Line
                    type="monotone"
                    dataKey="cost"
                    stroke={SERIES.jade}
                    strokeWidth={2.4}
                    dot={{ r: 3, fill: SERIES.jade, stroke: '#FFFFFF', strokeWidth: 1.5 }}
                    activeDot={{ r: 5 }}
                    isAnimationActive
                    animationDuration={1400}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-5 text-sm text-mist-500 leading-relaxed max-w-[60ch]">
              For the first time in software history, it is cheaper to synthesise a target's
              profile dynamically from the open web than to license a commercial database that's
              30% wrong.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 9. CAPABILITY MATRIX
// ═══════════════════════════════════════════════════════════════════════════

const CAPABILITIES: {
  name: string
  ours: 'yes' | 'partial' | 'no'
  others: Record<string, 'yes' | 'partial' | 'no'>
}[] = [
  { name: 'Agentic open-web discovery', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'partial', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
  { name: 'Per-target document rewriting', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'no', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
  { name: 'Source-cited claims', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'partial', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
  { name: 'Long-tail entity coverage', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'no', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
  { name: 'Cost-estimation gate', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'partial', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
  { name: 'DPDP / GDPR / CAN-SPAM auto-routing', ours: 'yes', others: { Apollo: 'partial', ZoomInfo: 'partial', Clay: 'partial', Outreach: 'yes', Lemlist: 'partial', Smartlead: 'partial' } },
  { name: 'Compounding entity graph', ours: 'yes', others: { Apollo: 'no', ZoomInfo: 'no', Clay: 'no', Outreach: 'no', Lemlist: 'no', Smartlead: 'no' } },
]

const COMPETITORS = ['Apollo', 'ZoomInfo', 'Clay', 'Outreach', 'Lemlist', 'Smartlead']

function Mark({ v }: { v: 'yes' | 'partial' | 'no' }) {
  if (v === 'yes') return <Check className="h-4 w-4 text-jade-500 mx-auto" aria-label="Yes" />
  if (v === 'partial') return <Minus className="h-4 w-4 text-mist-400 mx-auto" aria-label="Partial" />
  return <X className="h-4 w-4 text-mist-300/70 mx-auto" aria-label="No" />
}

function CapabilityMatrix() {
  return (
    <section className="bg-white py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-[48ch]"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
            Capability matrix
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
            What competitors{' '}
            <span className="text-white bg-forest-500 px-3 italic">cannot</span> do.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="overflow-x-auto rounded-2xl border border-mist-200 bg-mist-50"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-mist-200">
                <th className="text-left py-4 px-5 text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 min-w-[300px] bg-white font-medium">
                  Capability
                </th>
                <th className="py-4 px-3 text-[0.6875rem] uppercase tracking-[0.12em] text-white min-w-[120px] bg-gradient-to-b from-jade-500 to-forest-500 font-semibold">
                  Agentic OS
                </th>
                {COMPETITORS.map((c) => (
                  <th
                    key={c}
                    className="py-4 px-3 text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 min-w-[90px] font-medium bg-white"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CAPABILITIES.map((row, i) => (
                <tr
                  key={row.name}
                  className={cn(
                    'border-b border-mist-200 hover:bg-mint-50/40 transition-colors',
                    i === CAPABILITIES.length - 1 && 'border-b-0',
                  )}
                >
                  <td className="py-4 px-5 text-forest-500 font-medium">{row.name}</td>
                  <td className="py-4 px-3 text-center bg-mint-50/60">
                    <Mark v={row.ours} />
                  </td>
                  {COMPETITORS.map((c) => (
                    <td key={c} className="py-4 px-3 text-center">
                      <Mark v={row.others[c]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 10. HOW IT WORKS
// ═══════════════════════════════════════════════════════════════════════════

const PHASES = [
  {
    label: 'Discovery',
    icon: Search,
    headline: 'Crawler agents map every relevant registry.',
    body: 'Government registries, FSSAI, APEDA, Spices Board, NABARD FPO portal. Every claim cited back to its source page.',
  },
  {
    label: 'Enrichment',
    icon: FileText,
    headline: 'Evidence packets, scored per claim.',
    body: 'Cross-validated across sources, normalised by the Extractor Agent, ranked by per-source reliability the Scoring Agent learns from every campaign.',
  },
  {
    label: 'Personalisation',
    icon: Wand2,
    headline: 'Section-level deck rewrites.',
    body: 'PPTX, DOCX, PDF — layouts preserved exactly. Locked sections respected. Composer Agent generates 3 variants per target.',
  },
  {
    label: 'Execution',
    icon: Mail,
    headline: 'Safe-throttled dispatch from your domain.',
    body: 'SPF / DKIM / DMARC aligned. 7-stage pre-flight. Idempotent send. Replies classified automatically and routed to CRM.',
  },
]

function HowItWorks() {
  return (
    <section className="bg-mist-100 py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-[44ch]"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
            How it works
          </div>
          <h2 className="mt-4 font-display text-5xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
            Ten phases. One prompt. <span className="text-mist-400">Zero handoffs.</span>
          </h2>
        </motion.div>

        <div className="space-y-px bg-mist-200 border-y border-mist-200 rounded-2xl overflow-hidden">
          {PHASES.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="grid lg:grid-cols-12 gap-8 py-10 lg:py-14 bg-white px-6 lg:px-10 hover:bg-mint-50/50 transition-colors"
            >
              <div className="lg:col-span-3 flex items-start gap-5">
                <span className="font-display tabular-nums text-6xl lg:text-7xl bg-gradient-to-br from-jade-500 to-forest-500 bg-clip-text text-transparent font-semibold leading-none">
                  0{i + 1}
                </span>
                <div className="pt-1">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono font-medium">
                    {p.label}
                  </div>
                  <p.icon className="mt-4 h-6 w-6 stroke-[1.5] text-forest-500" aria-hidden />
                </div>
              </div>
              <div className="lg:col-span-9">
                <h3 className="font-display text-2xl lg:text-3xl font-semibold text-forest-500 leading-snug max-w-[28ch]">
                  {p.headline}
                </h3>
                <p className="mt-4 text-base text-mist-500 leading-relaxed max-w-[60ch]">
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 11. AGENT RADAR
// ═══════════════════════════════════════════════════════════════════════════

const AGENT_CONFIDENCE = [
  { agent: 'Planner', value: 94, fill: '#1F6F5F' },
  { agent: 'Crawler-1', value: 96, fill: '#1F6F5F' },
  { agent: 'Crawler-2', value: 93, fill: '#2FA084' },
  { agent: 'Crawler-3', value: 91, fill: '#2FA084' },
  { agent: 'Extractor', value: 89, fill: '#6FCF97' },
  { agent: 'Profiler', value: 86, fill: '#6FCF97' },
  { agent: 'Scorer', value: 92, fill: '#2FA084' },
  { agent: 'Validator', value: 91, fill: '#2FA084' },
  { agent: 'Composer', value: 88, fill: '#6FCF97' },
  { agent: 'Dispatcher', value: 99, fill: '#1F6F5F' },
]

function AgentSection() {
  return (
    <section className="bg-white py-28 border-b border-mist-200">
      <div className="mx-auto max-w-[1280px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 mb-12 items-end"
        >
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono">
              Behind every campaign · 10 named agents
            </div>
            <h2 className="mt-4 font-display text-5xl lg:text-6xl font-semibold leading-[0.98] tracking-tight text-forest-500">
              Not "AI."<br />
              <span className="text-mist-400">Ten coordinated agents, each with a job.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
              Each agent has a tag, a status, telemetry, and a 30-day uptime sparkline. The
              Discovery page renders them as a rail. The activity log attributes every action.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-10"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
                Avg confidence · last 30 days · per agent
              </div>
              <div className="font-display text-xl text-forest-500 font-semibold mb-5">
                Median 92 · range 86 – 99
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="22%"
                    outerRadius="100%"
                    barSize={10}
                    data={AGENT_CONFIDENCE}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar background={{ fill: '#DDDDDD' }} dataKey="value" cornerRadius={4} />
                    <Tooltip
                      contentStyle={CHART_TOOLTIP_STYLE}
                      formatter={(v: number, _name, p) => [`${v}% confidence`, p.payload.agent]}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {AGENT_CONFIDENCE.map((a, i) => (
                  <li
                    key={a.agent}
                    className="flex items-center justify-between border-b border-mist-200 pb-2 last:border-b-0"
                  >
                    <span className="flex items-center gap-2 text-forest-500 font-medium">
                      <span
                        className="h-2 w-2 rounded-full flex-shrink-0"
                        style={{ background: a.fill }}
                      />
                      <span className="font-mono text-[0.6875rem] text-mist-400 tabular-nums w-6">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{a.agent}</span>
                    </span>
                    <span className="font-mono tabular-nums text-mist-500">
                      {a.value}%
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-mist-200 text-sm text-mist-500">
                Each agent has its own page in the app:{' '}
                <span className="font-mono text-jade-700">/app/agents</span> · with full
                telemetry, status, and uptime history.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// 12. CLOSING CTA
// ═══════════════════════════════════════════════════════════════════════════

function ClosingCTA() {
  const navigate = useNavigate()
  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-tr from-forest-700 via-forest-500 to-jade-500">
      {/* Decorative dots */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(232,247,238,0.9) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>
      <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10 items-end relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-8"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-mint-300 font-mono">
            Start now
          </div>
          <h2 className="mt-5 font-display text-6xl lg:text-8xl text-white font-semibold leading-[0.95] tracking-[-0.025em]">
            Type a prompt at 10pm.<br />
            <span className="text-mint-300/85">Wake up to 500 personalised proposals.</span>
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-4 pb-2"
        >
          <p className="text-mint-50/85 leading-relaxed mb-7">
            Six minutes end-to-end. No backend connection required for the demo. No credit card.
            Reset whenever you want with{' '}
            <span className="font-mono text-white">⌘.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/onboard')}
              className="group inline-flex items-center gap-2 rounded-full bg-mint-500 text-forest-900 px-6 h-12 text-sm font-medium hover:bg-mint-300 transition-all"
            >
              Launch the demo
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="inline-flex items-center gap-2 rounded-full border border-mint-300/50 hover:border-white text-white px-5 h-12 text-sm transition-colors"
            >
              See pricing
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════════════════

export const Landing: React.FC = () => {
  return (
    <PageTransition>
      <Hero />
      <StatsBand />
      <ApolloVsUs />
      <EconomicsSection />
      <RewriteShowcase />
      <CustomerOutcome />
      <MoatSection />
      <DataStorySection />
      <AgentSection />
      <CapabilityMatrix />
      <HowItWorks />
      <ClosingCTA />
    </PageTransition>
  )
}
