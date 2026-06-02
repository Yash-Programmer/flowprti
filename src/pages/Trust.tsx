import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ShieldCheck,
  Lock,
  Globe,
  FileCheck,
  Download,
  X,
  Check,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { PageTransition } from '@/components/motion/PageTransition'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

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

// 30-day uptime (with one minor dip on day 18)
const UPTIME_30D = Array.from({ length: 30 }, (_, i) => ({
  d: i + 1,
  u: i === 18 ? 99.4 : 99.97 + (Math.sin(i * 0.4) * 0.02),
}))

const CERTS = [
  { label: 'SOC 2 Type II', status: 'Audit in progress', sub: 'Q3 2026', tone: 'progress' },
  { label: 'ISO 27001', status: 'Roadmap', sub: 'Q1 2027', tone: 'planned' },
  { label: 'GDPR (EU)', status: 'Compliant', sub: 'Article 32 verified', tone: 'live' },
  { label: 'DPDP Act 2023 (India)', status: 'Compliant', sub: 'Data localisation enforced', tone: 'live' },
  { label: 'CAN-SPAM (US)', status: 'Compliant', sub: 'One-click unsubscribe', tone: 'live' },
  { label: 'CASL (Canada)', status: 'Compliant', sub: 'Explicit consent enforced', tone: 'live' },
]

const RESIDENCY = [
  {
    region: 'India',
    flag: '🇮🇳',
    dataCentre: 'AWS ap-south-1 · Mumbai',
    compliance: 'DPDP Act 2023',
    customers: 142,
    customerLabel: 'workspaces',
  },
  {
    region: 'European Union',
    flag: '🇪🇺',
    dataCentre: 'AWS eu-west-1 · Dublin',
    compliance: 'GDPR · ePrivacy',
    customers: 38,
    customerLabel: 'workspaces',
  },
  {
    region: 'United States',
    flag: '🇺🇸',
    dataCentre: 'AWS us-east-2 · Ohio',
    compliance: 'CAN-SPAM · CCPA',
    customers: 67,
    customerLabel: 'workspaces',
  },
]

const SUB_PROCESSORS = [
  { name: 'Amazon Web Services', purpose: 'Compute · storage · ap-south-1 default', residency: 'Region per workspace', sla: '99.95%' },
  { name: 'Cloudflare', purpose: 'CDN · WAF · DDoS protection', residency: 'Global edge', sla: '100%' },
  { name: 'Anthropic', purpose: 'Per-target rewriting · LLM compute', residency: 'US · no-train sub-pool', sla: '99.9%' },
  { name: 'Postmark', purpose: 'Transactional email delivery', residency: 'US', sla: '99.97%' },
  { name: 'Datadog', purpose: 'Telemetry · anonymised', residency: 'EU', sla: '99.95%' },
]

const NEVER_DO = [
  'Sell or resell your campaign data to any third party.',
  "Train foundation models on your prompts, drafts, or replies.",
  'Share recipient lists across workspaces without explicit opt-in.',
  'Send outreach without your explicit per-campaign approval.',
  'Retain audit logs beyond the retention you configure.',
  'Crawl any source that has explicit robots.txt restrictions.',
]

const ALWAYS_DO = [
  'Cryptographically sign every audit-log entry for tamper-evidence.',
  'Encrypt data at rest with per-workspace AES-256 keys.',
  'Encrypt data in transit with TLS 1.3 and certificate pinning.',
  'Honour DSAR / right-to-erasure requests within 30 days.',
  'Cross-validate every research claim against ≥2 sources.',
  'Auto-redact PII from logs visible to engineering.',
]

const INCIDENTS = [
  { date: 'May 06 2025', dur: '14 m', status: 'resolved', desc: 'Postmark upstream rate-limit · dispatch delayed for 14m' },
  { date: 'Mar 22 2025', dur: '6 m', status: 'resolved', desc: 'AWS ap-south-1 transient EC2 throttle · failover engaged' },
  { date: 'Jan 11 2025', dur: '2 m', status: 'resolved', desc: 'Anthropic Sonnet rate-limit · auto-routed to Claude Opus' },
]

const DOCS = [
  ['SOC 2 readiness report', 'Q2 2026 · 24 pages · PDF', FileCheck],
  ['DPDP Act compliance brief', 'May 2026 · 14 pages · PDF', Lock],
  ['GDPR Article 32 summary', 'Mar 2026 · 8 pages · PDF', Globe],
  ['Penetration test report', 'Mar 2026 · 22 pages · PDF · external', ShieldCheck],
  ['Sub-processor list · live', 'YAML · auto-updated', FileCheck],
  ['Incident response runbook', 'Apr 2026 · 12 pages · PDF', ShieldCheck],
] as const

const STATUS_TONE: Record<string, string> = {
  live: 'text-jade-700 bg-mint-50 border-mint-100',
  progress: 'text-mist-500 bg-mist-50 border-mist-200',
  planned: 'text-mist-400 bg-mist-50 border-mist-200',
}

export const Trust: React.FC = () => {
  const navigate = useNavigate()
  const [revealKey, _] = React.useState(false)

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
              <span>Trust & compliance</span>
              <span className="hidden md:inline">SOC 2 in progress · GDPR · DPDP · CAN-SPAM · CASL</span>
              <span className="inline-flex items-center gap-1.5 text-jade-700">
                <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" />
                All systems operational
              </span>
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
                <ShieldCheck className="h-3 w-3" />
                We treat customer data like our customers do
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1 }}
                className="mt-7 font-display font-semibold text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] tracking-[-0.025em] text-forest-500"
              >
                Trust, in <span className="italic text-jade-500">numbers</span>.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.2 }}
                className="mt-8 text-xl text-mist-500 leading-relaxed max-w-[60ch]"
              >
                Every recipient profile is built from public registries, cited per claim, and
                stored in your data-residency region. We never resell. We never train on your
                campaigns. We sign every audit entry.
              </motion.p>
            </div>

            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-4 lg:pt-12"
            >
              <div className="rounded-2xl bg-white border border-mist-200 p-6 shadow-[0_20px_40px_-12px_rgba(31,111,95,0.12)]">
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono mb-3">
                  Live status
                </div>
                {[
                  ['Uptime · 30d', '99.97%'],
                  ['Median API latency', '142 ms'],
                  ['Audit entries · 24h', '14,302'],
                  ['Open security tickets', '0'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between border-b border-mist-200 py-2.5 last:border-b-0"
                  >
                    <span className="text-sm text-mist-500">{k}</span>
                    <span className="font-mono tabular-nums text-forest-500 font-medium text-sm">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </motion.aside>
          </div>
        </section>

        {/* ═════════ UPTIME CHART ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Live status · 30-day window
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    99.97% uptime. <span className="text-mist-400">3 minor incidents this year.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Every incident is post-mortem'd publicly. Every recovery is auto-failover.
                    Status page updated within 60 seconds of any anomaly.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid lg:grid-cols-12 gap-5">
              <RevealOnScroll className="lg:col-span-8">
                <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8">
                  <div className="flex items-baseline justify-between mb-6">
                    <div>
                      <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                        Uptime · last 30 days
                      </div>
                      <div className="font-display tabular-nums text-3xl text-forest-500 font-semibold">
                        99.97%
                      </div>
                    </div>
                    <div className="text-[0.6875rem] font-mono text-mist-400 text-right">
                      <div>1 incident · 14 minutes</div>
                      <div className="text-jade-700 mt-0.5">SLA threshold 99.5%</div>
                    </div>
                  </div>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={UPTIME_30D} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
                        <defs>
                          <linearGradient id="uptime-fill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2FA084" stopOpacity={0.4} />
                            <stop offset="100%" stopColor="#2FA084" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="d" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                        <YAxis
                          domain={[99, 100]}
                          axisLine={CHART_AXIS_LINE}
                          tick={CHART_AXIS_TICK}
                          tickLine={false}
                          tickFormatter={(v) => `${v}%`}
                        />
                        <Tooltip
                          contentStyle={CHART_TOOLTIP_STYLE}
                          cursor={{ stroke: '#2FA084' }}
                          formatter={(v: number) => [`${v.toFixed(2)}%`, 'uptime']}
                          labelFormatter={(l) => `Day ${l}`}
                        />
                        <Area
                          type="monotone"
                          dataKey="u"
                          stroke="#2FA084"
                          strokeWidth={2.2}
                          fill="url(#uptime-fill)"
                          isAnimationActive
                          animationDuration={1500}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll className="lg:col-span-4" delay={0.1}>
                <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6 h-full">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-3">
                    Recent incidents
                  </div>
                  <ol className="space-y-3">
                    {INCIDENTS.map((inc) => (
                      <li key={inc.date} className="border-l-2 border-mint-300 pl-3 py-1">
                        <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                          {inc.date} · {inc.dur} · {inc.status}
                        </div>
                        <div className="text-xs text-mist-600 mt-0.5">{inc.desc}</div>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 pt-4 border-t border-mist-200 text-xs text-mist-400">
                    Full status page · auto-updated every 60s
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* ═════════ CERTIFICATIONS ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Certifications · regulations
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Compliant by region.<br />
                    <span className="text-mist-400">Audited by external auditors.</span>
                  </h2>
                </div>
              </div>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CERTS.map((c, i) => (
                <RevealOnScroll key={c.label} delay={i * 0.04}>
                  <div
                    className={cn(
                      'rounded-2xl border p-6 h-full',
                      c.tone === 'live'
                        ? 'bg-white border-mint-100'
                        : 'bg-mist-50 border-mist-200',
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          'h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0',
                          c.tone === 'live'
                            ? 'bg-mint-50 text-jade-700'
                            : 'bg-mist-100 text-mist-400',
                        )}
                      >
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-display text-lg text-forest-500 font-semibold leading-snug">
                          {c.label}
                        </div>
                        <div
                          className={cn(
                            'mt-1.5 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.6875rem] uppercase tracking-[0.1em] font-medium',
                            STATUS_TONE[c.tone],
                          )}
                        >
                          {c.status}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-mist-200 text-xs text-mist-400">
                      {c.sub}
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ DATA RESIDENCY ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Data residency
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Pick a region per workspace.<br />
                    <span className="text-mist-400">Data never leaves.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Three primary regions. Per-workspace AES-256 encryption. Sub-processors
                    routed to the same residency as the workspace data.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-4">
              {RESIDENCY.map((r, i) => (
                <RevealOnScroll key={r.region} delay={i * 0.06}>
                  <div className="rounded-2xl bg-mist-50 border border-mist-200 p-8 h-full">
                    <div className="text-5xl" aria-hidden>{r.flag}</div>
                    <div className="mt-4 font-display text-2xl text-forest-500 font-semibold">
                      {r.region}
                    </div>
                    <div className="mt-1 text-xs text-mist-400 font-mono">{r.dataCentre}</div>
                    <div className="mt-5 pt-4 border-t border-mist-200">
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono mb-1">
                        Compliance
                      </div>
                      <div className="text-sm text-forest-500 font-medium">{r.compliance}</div>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between">
                      <div>
                        <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                          Active
                        </div>
                        <div className="mt-1 font-display tabular-nums text-3xl text-jade-700 font-semibold">
                          <AnimatedCounter to={r.customers} duration={1.0} />
                        </div>
                      </div>
                      <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-mono">
                        {r.customerLabel}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ NEVER / ALWAYS ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                Commitments
              </div>
              <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight mb-12">
                What we never do.<br />
                <span className="text-mist-400">What we always do.</span>
              </h2>
            </RevealOnScroll>

            <div className="grid lg:grid-cols-2 gap-5">
              <RevealOnScroll>
                <div className="rounded-2xl bg-white border border-mist-200 p-8 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-10 w-10 rounded-lg bg-mist-100 text-mist-500 flex items-center justify-center">
                      <X className="h-5 w-5" strokeWidth={2.5} />
                    </div>
                    <div className="font-display text-2xl text-forest-500 font-semibold">
                      Never
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {NEVER_DO.map((line) => (
                      <li key={line} className="flex items-start gap-3 text-sm">
                        <span className="h-1 w-1 rounded-full bg-mist-400 mt-2 flex-shrink-0" />
                        <span className="text-mist-600 leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
              <RevealOnScroll delay={0.08}>
                <div className="rounded-2xl bg-gradient-to-br from-jade-500 to-forest-500 text-white p-8 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-10 w-10 rounded-lg bg-mint-300/30 text-white flex items-center justify-center">
                      <Check className="h-5 w-5" strokeWidth={2.5} />
                    </div>
                    <div className="font-display text-2xl text-white font-semibold">
                      Always
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {ALWAYS_DO.map((line) => (
                      <li key={line} className="flex items-start gap-3 text-sm">
                        <span className="h-1 w-1 rounded-full bg-mint-300 mt-2 flex-shrink-0" />
                        <span className="text-mint-50/95 leading-relaxed">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* ═════════ SUB-PROCESSORS ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Sub-processors
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Five providers. <span className="text-mist-400">Each scoped to a single purpose.</span>
                  </h2>
                </div>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.08}>
              <div className="rounded-2xl border border-mist-200 overflow-hidden bg-mist-50">
                <table className="w-full text-sm">
                  <thead className="bg-white border-b border-mist-200">
                    <tr className="text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 font-medium">
                      <th className="text-left px-5 py-4">Provider</th>
                      <th className="text-left px-3 py-4">Purpose</th>
                      <th className="text-left px-3 py-4">Residency</th>
                      <th className="text-right px-5 py-4">SLA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-mist-200">
                    {SUB_PROCESSORS.map((s) => (
                      <tr key={s.name} className="hover:bg-mint-50/40 transition-colors">
                        <td className="px-5 py-4 font-medium text-forest-500">{s.name}</td>
                        <td className="px-3 py-4 text-mist-500 text-xs">{s.purpose}</td>
                        <td className="px-3 py-4 text-mist-400 text-xs font-mono">{s.residency}</td>
                        <td className="px-5 py-4 text-right font-mono tabular-nums text-jade-700">
                          {s.sla}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ DOCUMENTS ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                Documents · diligence
              </div>
              <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight mb-12">
                Read the auditors' reports yourself.
              </h2>
            </RevealOnScroll>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DOCS.map(([label, sub, Icon], i) => (
                <RevealOnScroll key={label} delay={i * 0.04}>
                  <button
                    type="button"
                    onClick={() => toast.success(`${label} downloaded.`)}
                    className="w-full text-left rounded-2xl bg-white border border-mist-200 p-6 hover:border-jade-500 hover:shadow-[0_20px_40px_-12px_rgba(31,111,95,0.15)] transition-all group h-full"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg bg-mint-50 text-jade-700 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-base text-forest-500 font-semibold leading-snug">
                          {label}
                        </div>
                        <div className="text-xs text-mist-400 mt-1">{sub}</div>
                      </div>
                      <Download className="h-4 w-4 text-mist-400 group-hover:text-jade-700 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </button>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ CONTACT ═════════ */}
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
                Security & diligence
              </div>
              <h2 className="mt-5 font-display text-5xl lg:text-7xl text-white font-semibold leading-[0.95] tracking-[-0.025em]">
                Vendor reviews answered in <span className="text-mint-300/85">&lt; 24 hours</span>.
              </h2>
            </RevealOnScroll>
            <RevealOnScroll className="lg:col-span-4 pb-2" delay={0.1}>
              <p className="text-mint-50/85 leading-relaxed mb-7">
                For DPAs, vendor reviews, custom data residency, or BAA requests — write to
                our security team. We respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => toast.success('Security team notified. Expect a response within 24h.')}
                className="group inline-flex items-center gap-2 rounded-full bg-mint-500 text-forest-900 px-6 h-12 text-sm font-medium hover:bg-mint-300 transition-colors"
              >
                Email security@agentic-relationship-os.com
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </RevealOnScroll>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
