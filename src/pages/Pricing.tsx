import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ArrowRight, Sparkles } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { PageTransition } from '@/components/motion/PageTransition'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/cn'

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

// ═══════════════════════════════════════════════════════════════════════════
// PLAN DEFINITIONS
// ═══════════════════════════════════════════════════════════════════════════

const ENTHUSIAST = {
  name: 'Enthusiast',
  price: 249,
  cadence: 'per month',
  for: 'Solo founders. BD leads. Teams of 1–5.',
  includes: ['1 workspace', 'Up to 5 users', 'CRM integration · 1', 'CAN-SPAM compliance', '24-hour support SLA'],
  usage: [
    ['Fast research', '$0.05 / target'],
    ['Deep research', '$0.25 / target'],
    ['DOCX · PPTX rewrite', '$0.50 / doc'],
    ['PDF rewrite', '$0.75 / doc'],
    ['Email send', '$0.003 / email'],
  ] as [string, string][],
  cta: 'Start Enthusiast',
}

const ENTERPRISE = {
  name: 'Enterprise',
  price: 2500,
  cadence: 'per month',
  for: 'Agencies. Consulting firms. RevOps teams.',
  includes: ['3 client workspaces', 'Up to 25 users / workspace', 'All CRM integrations', 'GDPR + DPDP + CAN-SPAM', 'Named CSM · 4-hour SLA'],
  usage: [
    ['Fast research', '$0.035 / target'],
    ['Deep research', '$0.150 / target'],
    ['DOCX · PPTX rewrite', '$0.30 / doc'],
    ['PDF rewrite', '$0.45 / doc'],
    ['Email send', '$0.002 / email'],
  ] as [string, string][],
  cta: 'Talk to us',
}

const COST_STACK = [
  { label: 'Manual team', research: 6000, drafting: 5500, ops: 3050, total: 14550 },
  { label: 'Outsourced agency', research: 1400, drafting: 1600, ops: 600, total: 3600 },
  { label: 'Agentic OS', research: 14, drafting: 153, ops: 1, total: 168 },
]

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export const Pricing: React.FC = () => {
  const [clients, setClients] = React.useState(10)
  const navigate = useNavigate()

  const arrFor = (n: number) => (2500 + Math.max(0, n - 3) * 300) * 12
  const projectionData = Array.from({ length: 28 }, (_, i) => ({
    n: i + 3,
    arr: arrFor(i + 3),
  }))
  const currentArr = arrFor(clients)
  const margin = currentArr - clients * 880 // mock marginal cost

  return (
    <PageTransition>
      <div className="bg-mist-100 text-mist-600 min-h-screen">
        {/* ═════════ HERO ═════════ */}
        <section className="relative overflow-hidden border-b border-mist-200 bg-gradient-to-br from-mist-50 via-white to-mint-50">
          <div
            aria-hidden
            className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(111,207,151,0.2) 0%, transparent 65%)' }}
          />
          <div className="relative border-b border-mist-200/80 bg-white/40 backdrop-blur-sm">
            <div className="mx-auto max-w-[1280px] px-6 py-2.5 flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
              <span>Pricing</span>
              <span className="hidden md:inline">Priced against a salary, not a seat</span>
              <span>2 plans · usage-based</span>
            </div>
          </div>

          <div className="relative mx-auto max-w-[1280px] px-6 pt-16 lg:pt-24 pb-16 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono bg-mint-50 border border-mint-100 rounded-full px-3 py-1"
              >
                <Sparkles className="h-3 w-3" />
                $30K – $60K replaces $220K – $350K
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1 }}
                className="mt-7 font-display font-semibold text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] tracking-[-0.025em] text-forest-500"
              >
                Priced against a <span className="italic text-jade-500">salary</span>,<br />
                not a seat.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.2 }}
                className="mt-8 text-xl text-mist-500 leading-relaxed max-w-[60ch]"
              >
                The platform replaces a $220K–$350K per year outreach team. Customers spend
                $30K to $60K per year. <span className="text-forest-500 font-medium">86× cheaper. 14× faster. 9× higher reply rate.</span>
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-4 lg:pt-12"
            >
              <div className="rounded-2xl bg-white border border-mist-200 p-6 shadow-[0_20px_40px_-12px_rgba(31,111,95,0.15)]">
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono mb-3">
                  Per-campaign cost
                </div>
                <div className="space-y-3">
                  {[
                    ['Manual team', '$14,550', 'text-mist-500'],
                    ['Outsourced agency', '$3,600', 'text-mist-500'],
                    ['Agentic OS', '$168', 'text-jade-700'],
                  ].map(([k, v, c]) => (
                    <div key={k} className="flex items-baseline justify-between border-b border-mist-200 pb-2 last:border-b-0">
                      <span className="text-sm text-mist-500">{k}</span>
                      <span className={cn('font-display font-semibold tabular-nums', c)}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═════════ PLANS ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Two plans · pick your scale
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Solo founder, or 18-client agency. <span className="text-mist-400">Same engine.</span>
                  </h2>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid lg:grid-cols-2 gap-5">
              {[ENTHUSIAST, ENTERPRISE].map((p, i) => {
                const featured = i === 1
                return (
                  <RevealOnScroll key={p.name} delay={i * 0.08}>
                    <div
                      className={cn(
                        'rounded-2xl p-8 lg:p-10 h-full border relative overflow-hidden',
                        featured
                          ? 'bg-gradient-to-br from-jade-500 to-forest-500 border-forest-500 text-white shadow-[0_30px_60px_-20px_rgba(31,111,95,0.3)]'
                          : 'bg-mist-50 border-mist-200',
                      )}
                    >
                      {featured && (
                        <div className="absolute top-6 right-6 inline-flex items-center gap-1.5 rounded-full bg-mint-300 text-forest-900 px-2.5 py-1 text-[0.6875rem] uppercase tracking-[0.1em] font-medium">
                          Most chosen
                        </div>
                      )}
                      <div className={cn('text-[0.6875rem] uppercase tracking-[0.14em] font-mono', featured ? 'text-mint-300' : 'text-jade-700')}>
                        {p.for}
                      </div>
                      <h3 className={cn('mt-2 font-display text-3xl lg:text-4xl font-semibold', featured ? 'text-white' : 'text-forest-500')}>
                        {p.name}
                      </h3>
                      <div className="mt-7 flex items-baseline gap-2">
                        <span className={cn('font-display tabular-nums text-6xl font-semibold', featured ? 'text-white' : 'text-forest-500')}>
                          ${p.price.toLocaleString()}
                        </span>
                        <span className={cn('text-sm', featured ? 'text-mint-50/80' : 'text-mist-400')}>{p.cadence}</span>
                      </div>

                      <div className={cn('mt-8 pt-6 border-t', featured ? 'border-mint-300/30' : 'border-mist-200')}>
                        <div className={cn('text-[0.6875rem] uppercase tracking-[0.14em] font-mono mb-3', featured ? 'text-mint-300' : 'text-mist-400')}>
                          Included
                        </div>
                        <ul className="space-y-2 text-sm">
                          {p.includes.map((line) => (
                            <li key={line} className={cn('flex items-center gap-2', featured ? 'text-mint-50/90' : 'text-mist-500')}>
                              <Check className={cn('h-3.5 w-3.5 flex-shrink-0', featured ? 'text-mint-300' : 'text-jade-500')} />
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={cn('mt-7 pt-6 border-t', featured ? 'border-mint-300/30' : 'border-mist-200')}>
                        <div className={cn('text-[0.6875rem] uppercase tracking-[0.14em] font-mono mb-3', featured ? 'text-mint-300' : 'text-mist-400')}>
                          Usage · pay for what you actually run
                        </div>
                        <ul className="space-y-1.5 text-sm">
                          {p.usage.map(([k, v]) => (
                            <li
                              key={k}
                              className={cn('flex justify-between border-b last:border-b-0 pb-1.5 last:pb-0', featured ? 'border-mint-300/20' : 'border-mist-200')}
                            >
                              <span className={cn(featured ? 'text-mint-50/80' : 'text-mist-500')}>{k}</span>
                              <span className={cn('font-mono tabular-nums text-xs', featured ? 'text-white' : 'text-forest-500')}>{v}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate('/onboard')}
                        className={cn(
                          'mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full h-12 text-sm font-medium transition-colors',
                          featured
                            ? 'bg-mint-300 hover:bg-white text-forest-900'
                            : 'bg-forest-500 hover:bg-jade-500 text-white',
                        )}
                      >
                        {p.cta}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </RevealOnScroll>
                )
              })}
            </div>
          </div>
        </section>

        {/* ═════════ WORKSPACE CALCULATOR ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Workspace add-on · enterprise
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    $300/mo per additional client workspace.
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[42ch]">
                    Each Enterprise plan includes 3 client workspaces. Add as many as your agency
                    operates. Drag the slider to see ARR.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid lg:grid-cols-12 gap-5">
              <RevealOnScroll className="lg:col-span-5">
                <div className="rounded-2xl bg-white border border-mist-200 p-8 h-full">
                  <label
                    htmlFor="clients"
                    className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono"
                  >
                    Agency client count
                  </label>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="font-display tabular-nums text-7xl font-semibold text-forest-500">
                      {clients}
                    </span>
                    <span className="text-mist-400">clients</span>
                  </div>
                  <input
                    id="clients"
                    type="range"
                    min={3}
                    max={30}
                    value={clients}
                    onChange={(e) => setClients(Number(e.target.value))}
                    className="mt-6 w-full accent-jade-500"
                  />
                  <div className="mt-2 flex justify-between text-[0.6875rem] text-mist-400 font-mono">
                    <span>3</span>
                    <span>16</span>
                    <span>30</span>
                  </div>

                  <div className="mt-8 pt-6 border-t border-mist-200 space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-mist-500">Base subscription</span>
                      <span className="font-mono tabular-nums text-mist-600">$30,000 / yr</span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-mist-500">
                        Workspace add-ons · {Math.max(0, clients - 3)} × $300 × 12mo
                      </span>
                      <span className="font-mono tabular-nums text-mist-600">
                        ${(Math.max(0, clients - 3) * 300 * 12).toLocaleString()} / yr
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between pt-3 border-t border-mist-200">
                      <span className="text-sm font-medium text-forest-500">Annualised</span>
                      <span className="font-display tabular-nums text-3xl font-semibold text-jade-700">
                        <AnimatedCounter to={currentArr} duration={0.4} format={(n) => formatCurrency(n, 0)} />
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 rounded-md bg-mint-50 border border-mint-100 p-3 text-xs text-jade-700">
                    Marginal economics:{' '}
                    <span className="font-mono tabular-nums">${margin.toLocaleString()}/yr margin</span>{' '}
                    at {clients} clients (75.6% gross).
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll className="lg:col-span-7" delay={0.1}>
                <div className="rounded-2xl bg-white border border-mist-200 p-6 lg:p-8 h-full">
                  <div className="flex items-baseline justify-between mb-6">
                    <div>
                      <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                        Annualised customer revenue · USD
                      </div>
                      <div className="font-display text-xl text-forest-500 font-semibold mt-1">
                        Slide → ARR
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display tabular-nums text-2xl font-semibold text-jade-700">
                        {formatCurrency(currentArr, 0)}
                      </div>
                      <div className="text-[0.6875rem] text-mist-400 font-mono">at {clients} clients</div>
                    </div>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={projectionData} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                        <defs>
                          <linearGradient id="arr-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2FA084" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="#2FA084" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="n" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                        <YAxis
                          axisLine={CHART_AXIS_LINE}
                          tick={CHART_AXIS_TICK}
                          tickLine={false}
                          tickFormatter={(v) => (v >= 1000 ? `$${Math.round(v / 1000)}K` : `$${v}`)}
                        />
                        <Tooltip
                          contentStyle={CHART_TOOLTIP_STYLE}
                          formatter={(v: number) => [formatCurrency(v, 0), 'ARR']}
                          labelFormatter={(l) => `${l} clients`}
                          cursor={{ stroke: '#2FA084' }}
                        />
                        <Area
                          type="monotone"
                          dataKey="arr"
                          stroke="#2FA084"
                          strokeWidth={2.4}
                          fill="url(#arr-fill)"
                          isAnimationActive
                          animationDuration={900}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 pt-4 border-t border-mist-200 grid grid-cols-3 gap-4 text-xs">
                    {[
                      ['3 clients', '$30,000'],
                      ['10 clients', '$55,200'],
                      ['20 clients', '$91,200'],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                          {k}
                        </div>
                        <div className="mt-1 font-mono tabular-nums text-forest-500 font-medium">
                          {v}/yr
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* ═════════ COST STACK COMPARISON ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Cost stack · per campaign
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Where the dollars actually go.
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Manual outreach spends 79% on labour. We spend 91% on per-target compute and
                    1% on sending. The compute layer replaces the labour layer.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={COST_STACK} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                      <XAxis
                        dataKey="label"
                        axisLine={CHART_AXIS_LINE}
                        tick={{ fontSize: 12, fill: '#1F6F5F', fontFamily: 'serif' }}
                        tickLine={false}
                      />
                      <YAxis
                        axisLine={CHART_AXIS_LINE}
                        tick={CHART_AXIS_TICK}
                        tickLine={false}
                        tickFormatter={(v) => `$${v.toLocaleString()}`}
                      />
                      <Tooltip
                        contentStyle={CHART_TOOLTIP_STYLE}
                        formatter={(v: number) => [`$${v.toLocaleString()}`, '']}
                        cursor={{ fill: '#C8EDD5', opacity: 0.4 }}
                      />
                      <Bar dataKey="research" stackId="cost" fill="#1F6F5F" />
                      <Bar dataKey="drafting" stackId="cost" fill="#2FA084" />
                      <Bar dataKey="ops" stackId="cost" fill="#6FCF97" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-6 pt-5 border-t border-mist-200 flex flex-wrap items-center gap-6 text-xs">
                  <div className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-forest-500" />
                    <span className="text-mist-500">Research labour / compute</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-jade-500" />
                    <span className="text-mist-500">Drafting / rewrites</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded-sm bg-mint-500" />
                    <span className="text-mist-500">Ops · sending</span>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ FAQ ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <RevealOnScroll>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                  Common questions
                </div>
                <h2 className="mt-3 font-display text-4xl lg:text-5xl font-semibold text-forest-500 leading-tight tracking-tight">
                  Answered for diligence.
                </h2>
              </RevealOnScroll>
            </div>
            <div className="lg:col-span-8 divide-y divide-mist-200">
              {[
                ['Are research credits prepaid?', 'No. Usage charges accrue against a monthly invoice with a configurable per-campaign cap. The cost-estimation gate prevents runaway spend.'],
                ['What happens if my volume spikes?', "We absorb burst volume within a 3× monthly average. Above that, you'll see usage-rate alerts at 70% / 90% / 100% thresholds."],
                ['Can I bring my own LLM provider?', 'Enterprise customers can BYO Anthropic, OpenAI, Google, or DeepSeek keys. We route per-task to the lowest-cost provider that meets the confidence floor.'],
                ['Do agency workspaces share data?', "No. Each client workspace is data-isolated. Source-reliability rules are workspace-scoped unless you opt-in to cross-workspace learning."],
                ["What's the minimum contract?", 'Month-to-month for Enthusiast. Annual for Enterprise with a 30-day evaluation period.'],
                ['Can I see real usage from a similar customer?', 'Yes. We share anonymised usage profiles under NDA during diligence. Email investors@agentic-relationship-os.com.'],
              ].map(([q, a], i) => (
                <RevealOnScroll key={q} delay={i * 0.04}>
                  <div className="py-6">
                    <h3 className="font-display text-xl text-forest-500 font-semibold leading-snug">
                      {q}
                    </h3>
                    <p className="mt-2 text-mist-500 leading-relaxed">{a}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ CLOSING CTA ═════════ */}
        <section className="py-32 relative overflow-hidden bg-gradient-to-tr from-forest-700 via-forest-500 to-jade-500">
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
            <RevealOnScroll className="lg:col-span-8">
              <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-mint-300 font-mono">
                Try it live
              </div>
              <h2 className="mt-5 font-display text-5xl lg:text-7xl text-white font-semibold leading-[0.95] tracking-[-0.025em]">
                Run a campaign in <span className="text-mint-300/85">six minutes</span> before you pay a cent.
              </h2>
            </RevealOnScroll>
            <RevealOnScroll className="lg:col-span-4 pb-2" delay={0.1}>
              <p className="text-mint-50/85 leading-relaxed mb-7">
                The demo runs end-to-end against simulated infrastructure. No credit card. No
                signup. Reset with <span className="font-mono text-white">⌘.</span>
              </p>
              <button
                type="button"
                onClick={() => navigate('/onboard')}
                className="group inline-flex items-center gap-2 rounded-full bg-mint-500 text-forest-900 px-6 h-12 text-sm font-medium hover:bg-mint-300 transition-colors"
              >
                Launch the demo
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </RevealOnScroll>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
