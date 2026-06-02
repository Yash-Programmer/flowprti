import React from 'react'
import { useParams } from 'react-router-dom'
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import { Card } from '@/components/primitives/Card'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { formatCurrency, formatPercent } from '@/lib/format'
import { cn } from '@/lib/cn'

export const Analytics: React.FC = () => {
  const { id } = useParams()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  if (!campaign) return null
  const a = campaign.analytics

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto space-y-8">
        <div>
          <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Analytics</div>
          <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
            Quantitative proof.
          </h1>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Reply rate', value: formatPercent(a.replied / a.sent) },
            { label: 'Meeting-booked rate', value: formatPercent(a.meetingsBooked / a.sent) },
            { label: 'Pipeline generated', value: '$1.92M' },
            { label: 'Cost per meeting', value: `$${a.costPerMeetingUsd.toFixed(2)}` },
          ].map((s) => (
            <Card key={s.label}>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">{s.label}</div>
              <div className="mt-2 font-display tabular-nums text-3xl font-semibold text-forest-500">
                {s.value}
              </div>
            </Card>
          ))}
        </div>

        {/* Funnel */}
        <RevealOnScroll>
          <Card padding="lg">
            <h2 className="font-display text-xl font-semibold text-forest-500">Conversion funnel</h2>
            <p className="text-sm text-mist-400 mt-1">Sent → Delivered → Opened → Replied → Meeting booked</p>
            <div className="mt-6 space-y-3">
              {a.funnel.map((row, i) => (
                <div key={row.step} className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-3 lg:col-span-2 text-sm text-mist-500">{row.step}</div>
                  <div className="col-span-6 lg:col-span-8">
                    <div className="h-7 rounded-md bg-mist-100 overflow-hidden">
                      <div
                        className={cn('h-full transition-all duration-cinematic ease-emphasized', i === 0 ? 'bg-forest-500' : i === a.funnel.length - 1 ? 'bg-jade-500' : 'bg-jade-500')}
                        style={{ width: `${row.pct * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 lg:col-span-2 text-right font-mono tabular-nums text-sm text-forest-500">
                    <AnimatedCounter to={row.count} duration={0.9} />
                    <span className="text-mist-400 ml-2 text-xs">({formatPercent(row.pct)})</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </RevealOnScroll>

        {/* Comparison */}
        <RevealOnScroll>
          <div className="grid lg:grid-cols-2 gap-5">
            <Card padding="lg">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Status quo · manual team</div>
              <ul className="mt-4 space-y-2 text-sm text-mist-500">
                <li className="flex justify-between"><span>Cost per campaign</span><span className="font-mono tabular-nums">$14,550</span></li>
                <li className="flex justify-between"><span>Labour hours</span><span className="font-mono tabular-nums">290 hrs</span></li>
                <li className="flex justify-between"><span>Reply rate</span><span className="font-mono tabular-nums">0.2 – 2%</span></li>
              </ul>
            </Card>
            <Card padding="lg" className="border-jade-500 ring-1 ring-jade-500">
              <div className="text-micro uppercase tracking-[0.08em] text-jade-500">Agentic OS</div>
              <ul className="mt-4 space-y-2 text-sm text-forest-500">
                <li className="flex justify-between"><span>Cost per campaign</span><span className="font-mono tabular-nums">{formatCurrency(1500, 0)}</span></li>
                <li className="flex justify-between"><span>Reviewer time</span><span className="font-mono tabular-nums">1 hr</span></li>
                <li className="flex justify-between"><span>Reply rate</span><span className="font-mono tabular-nums">{formatPercent(a.replied / a.sent)}</span></li>
              </ul>
            </Card>
          </div>
        </RevealOnScroll>

        {/* Source perf */}
        <RevealOnScroll>
          <Card padding="lg">
            <h2 className="font-display text-xl font-semibold text-forest-500">Source performance</h2>
            <p className="text-sm text-mist-400 mt-1">High-confidence targets contributed per source.</p>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={a.sourcePerf} layout="vertical" margin={{ top: 8, right: 24, left: 0, bottom: 4 }}>
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#9CA3A0' }} axisLine={false} tickLine={false} />
                  <YAxis
                    dataKey="sourceUrl"
                    type="category"
                    tick={{ fontSize: 11, fill: '#1F6F5F', fontFamily: 'monospace' }}
                    axisLine={false}
                    tickLine={false}
                    width={200}
                  />
                  <Tooltip
                    contentStyle={{ background: '#FFFFFF', border: '1px solid #DDDDDD', borderRadius: 8, fontSize: 12, color: '#1F6F5F' }}
                    formatter={(v: number) => [`${v}`, 'high-confidence targets']}
                  />
                  <Bar dataKey="contributedTargets" radius={[0, 4, 4, 0]} isAnimationActive animationDuration={1100}>
                    {a.sourcePerf.map((_, i) => (
                      <Cell key={i} fill={i === 0 ? '#1F6F5F' : '#2FA084'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </RevealOnScroll>

        {/* ROI formula */}
        <RevealOnScroll>
          <Card padding="lg" surface="deep">
            <div className="text-micro uppercase tracking-[0.1em] text-mist-100/70">ROI formula</div>
            <div className="mt-3 font-display text-xl font-semibold text-mist-100">
              ROI = ΔLabor + ΔPipeline velocity + ΔConversion yield
            </div>
            <div className="mt-5 grid lg:grid-cols-3 gap-3">
              {[
                ['ΔLabor', '$13,050 / campaign'],
                ['ΔPipeline velocity', '6.4× faster'],
                ['ΔConversion yield', '+1,200 bps'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-md bg-forest-900/40 border border-forest-700/50 px-4 py-3">
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-100/60">{k}</div>
                  <div className="mt-1 font-display tabular-nums text-2xl text-mist-100">{v}</div>
                </div>
              ))}
            </div>
          </Card>
        </RevealOnScroll>
      </div>
    </PageTransition>
  )
}
