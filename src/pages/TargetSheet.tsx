import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, LayoutGrid, Table2, ShieldCheck, Filter, ArrowRight, X } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge, ConfidenceBadge } from '@/components/primitives/Badge'
import { Input } from '@/components/primitives/Input'
import { PageTransition } from '@/components/motion/PageTransition'
import { SheetTable, type SheetColumn, type Density } from '@/components/sheet/SheetTable'
import { ApolloCompareModal } from '@/components/campaign/ApolloCompareModal'
import { useCampaignStore } from '@/store/campaignStore'
import { useTrayStore } from '@/store/trayStore'
import { scheduler } from '@/lib/mock/scheduler'
import { nanoid } from 'nanoid'
import type { Target } from '@/types'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'
import toast from 'react-hot-toast'

interface TargetRow extends Target {
  lastVerifiedAt: string
}

export const TargetSheet: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const [density, setDensity] = React.useState<Density>('compact')
  const [filter, setFilter] = React.useState('')
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [exportOpen, setExportOpen] = React.useState(false)
  const [openDetail, setOpenDetail] = React.useState<Target | null>(null)
  const [cellOverrides, setCellOverrides] = React.useState<Map<string, string>>(new Map())
  const [apolloOpen, setApolloOpen] = React.useState(false)

  const onCellEdit = React.useCallback((rowId: string, columnKey: string, newValue: string) => {
    setCellOverrides((prev) => {
      const next = new Map(prev)
      next.set(`${rowId}::${columnKey}`, newValue)
      return next
    })
  }, [])
  const addTray = useTrayStore((s) => s.add)
  const updateTray = useTrayStore((s) => s.update)
  const completeTray = useTrayStore((s) => s.complete)

  // Live-update simulation: add a 'last verified' field per target
  const rows: TargetRow[] = React.useMemo(
    () =>
      campaign.targets.map((t, i) => ({
        ...t,
        lastVerifiedAt: new Date(Date.now() - (i + 1) * 1000 * 60 * 60).toISOString(),
      })),
    [campaign.targets],
  )

  const filtered = filter
    ? rows.filter((r) =>
        `${r.name} ${r.geography.city} ${r.geography.state} ${r.industry} ${r.contact.email}`
          .toLowerCase()
          .includes(filter.toLowerCase()),
      )
    : rows

  const columns: SheetColumn<TargetRow>[] = [
    {
      key: 'name',
      label: 'Organisation',
      width: 240,
      align: 'left',
      sortable: true,
      editable: true,
      getEditValue: (r) => r.name,
      getValue: (r) => r.name,
      render: (r) => (
        <div className="font-medium text-forest-500 truncate">{r.name}</div>
      ),
    },
    {
      key: 'confidence',
      label: 'Confidence',
      width: 120,
      sortable: true,
      getValue: (r) => r.confidence,
      render: (r) => <ConfidenceBadge score={r.confidence} size="sm" />,
    },
    {
      key: 'geo',
      label: 'Geography',
      width: 180,
      sortable: true,
      getValue: (r) => `${r.geography.state}-${r.geography.city}`,
      render: (r) => (
        <span className="text-mist-500">
          {r.geography.city}, {r.geography.state}
        </span>
      ),
    },
    {
      key: 'industry',
      label: 'Industry',
      width: 200,
      sortable: true,
      editable: true,
      getEditValue: (r) => r.industry,
      getValue: (r) => r.industry,
      render: (r) => <span className="text-mist-500">{r.industry}</span>,
    },
    {
      key: 'contact',
      label: 'Contact',
      width: 200,
      render: (r) => (
        <div>
          <div className="text-forest-500">{r.contact.name}</div>
          <div className="text-[0.6875rem] text-mist-400 font-mono truncate">{r.contact.email}</div>
        </div>
      ),
    },
    {
      key: 'smtp',
      label: 'SMTP',
      width: 70,
      align: 'center',
      render: (r) =>
        r.contact.smtpVerified ? (
          <ShieldCheck className="h-3.5 w-3.5 text-success-600 mx-auto" />
        ) : (
          <span className="text-mist-300">—</span>
        ),
    },
    {
      key: 'rep',
      label: 'Domain rep',
      width: 110,
      sortable: true,
      align: 'right',
      getValue: (r) => r.riskCheck.domainRep,
      render: (r) => <span className="font-mono tabular-nums text-forest-500">{r.riskCheck.domainRep}</span>,
    },
    {
      key: 'regime',
      label: 'Compliance',
      width: 140,
      render: (r) => (
        <Badge variant="neutral" size="sm">
          {r.riskCheck.regime.split(' · ')[1]}
        </Badge>
      ),
    },
    {
      key: 'sources',
      label: 'Sources',
      width: 100,
      align: 'right',
      sortable: true,
      getValue: (r) => r.evidence.length,
      render: (r) => (
        <span className="text-xs text-jade-500 font-mono">{r.evidence.length} cited</span>
      ),
    },
    {
      key: 'verified',
      label: 'Last verified',
      width: 130,
      sortable: true,
      getValue: (r) => r.lastVerifiedAt,
      render: (r) => <span className="text-xs text-mist-400 font-mono">{formatRelative(r.lastVerifiedAt)}</span>,
    },
  ]

  const startExport = (format: string) => {
    setExportOpen(false)
    const id_ = `exp-${nanoid(6)}`
    addTray({
      id: id_,
      kind: 'export',
      title: `Generating ${format} export · ${campaign.targetCountDisplay} targets`,
      subText: 'Compiling sheet …',
      progress: 0.1,
      createdAt: new Date().toISOString(),
      completed: false,
    })
    scheduler.scheduleOnce(800, () => updateTray(id_, { progress: 0.4, subText: 'Materialising 11 columns' }))
    scheduler.scheduleOnce(1600, () => updateTray(id_, { progress: 0.8, subText: 'Compressing' }))
    scheduler.scheduleOnce(2400, () => {
      completeTray(id_)
      toast.success(`Export ready · sheet-2026-05-23.${format.toLowerCase().replace(/\s+/g, '-')}`)
    })
  }

  const onReResearchBulk = () => {
    if (selected.size === 0) return
    const id_ = `rr-${nanoid(6)}`
    addTray({
      id: id_,
      kind: 're-research',
      title: `Re-researching ${selected.size} targets`,
      subText: 'Crawler Agents 1 & 2 resumed',
      progress: 0.1,
      createdAt: new Date().toISOString(),
      completed: false,
    })
    scheduler.scheduleOnce(1200, () => updateTray(id_, { progress: 0.5, subText: 'Re-verifying claims' }))
    scheduler.scheduleOnce(2400, () => updateTray(id_, { progress: 0.85, subText: 'Updating evidence packets' }))
    scheduler.scheduleOnce(3400, () => {
      completeTray(id_)
      toast.success(`Re-researched ${selected.size} targets · 3 evidence claims updated`)
      setSelected(new Set())
    })
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-5 max-w-container-wide mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-2">
          <div>
            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Sheet view</div>
            <h1 className="mt-1 font-display text-2xl font-semibold text-forest-500">
              {campaign.name}
            </h1>
            <p className="mt-1 text-xs text-mist-400">
              {campaign.targetCountDisplay} targets · 487 high-confidence · last refreshed 14s ago
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex p-0.5 rounded-md bg-mist-50 border border-mist-200">
              <button
                onClick={() => navigate(`/app/campaign/${id}/targets`)}
                className="px-3 py-1.5 text-xs font-medium rounded-sm text-mist-500 hover:text-forest-500 inline-flex items-center gap-1.5"
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Cards
              </button>
              <button className="px-3 py-1.5 text-xs font-medium rounded-sm bg-forest-500 text-mist-100 inline-flex items-center gap-1.5">
                <Table2 className="h-3.5 w-3.5" /> Sheet
              </button>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setApolloOpen(true)}
            >
              Compare to Apollo
            </Button>
            <Button
              size="sm"
              variant="ghost"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() => setExportOpen(true)}
            >
              Export
            </Button>
          </div>
        </div>
        <ApolloCompareModal open={apolloOpen} onClose={() => setApolloOpen(false)} campaignId={id} />

        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-3 my-4">
          <div className="relative flex-1 min-w-[280px] max-w-md">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-mist-400" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter rows…"
              className="pl-9 h-9"
            />
          </div>
          <div className="inline-flex p-0.5 rounded-md bg-mist-50 border border-mist-200">
            {(['comfortable', 'compact', 'dense'] as Density[]).map((d) => (
              <button
                key={d}
                onClick={() => setDensity(d)}
                className={cn(
                  'px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm transition-colors capitalize',
                  density === d ? 'bg-forest-500 text-mist-100' : 'text-mist-500 hover:text-forest-500',
                )}
              >
                {d}
              </button>
            ))}
          </div>
          <div className="text-xs text-mist-400 ml-auto">
            {filtered.length} / {rows.length} rows
          </div>
        </div>

        <SheetTable
          columns={columns}
          rows={filtered}
          rowKey={(r) => r.id}
          density={density}
          selected={selected}
          onSelectChange={setSelected}
          onRowClick={(r) => setOpenDetail(r)}
          onCellEdit={onCellEdit}
          cellOverrides={cellOverrides}
        />
        <div className="mt-3 text-xs text-mist-400 font-mono">
          Tip · double-click any Organisation or Industry cell to edit · Enter to save · Esc to cancel
        </div>

        {/* Bulk action bar */}
        {selected.size > 0 && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-[640px] w-[calc(100%-32px)] rounded-lg bg-white border border-mist-300 shadow-xl px-4 py-3 flex items-center gap-3"
          >
            <span className="text-sm font-medium text-forest-500">
              {selected.size} selected
            </span>
            <div className="flex-1 flex items-center gap-1.5">
              <Button size="sm" onClick={onReResearchBulk}>Re-research</Button>
              <Button size="sm" variant="secondary" onClick={() => toast.success(`${selected.size} targets approved.`)}>
                Approve
              </Button>
              <Button size="sm" variant="ghost" onClick={() => toast(`${selected.size} targets added to template`, { icon: '⌘' })}>
                Add to template
              </Button>
            </div>
            <button onClick={() => setSelected(new Set())} className="text-mist-400 hover:text-forest-500">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {/* Footer continue */}
        <div className="mt-6 flex justify-end">
          <Button
            onClick={() => navigate(`/app/campaign/${id}/rewrite`)}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Continue to rewrite
          </Button>
        </div>
      </div>

      {/* Export modal */}
      {exportOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[50] bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setExportOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl bg-white shadow-xl border border-mist-300 p-6"
          >
            <h3 className="font-display text-xl font-semibold text-forest-500">Export 511 targets</h3>
            <p className="text-sm text-mist-500 mt-2">
              Choose a format. Citations export as a separate sheet.
            </p>
            <div className="mt-5 space-y-2">
              {['CSV', 'Excel xlsx', 'Google Sheets'].map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => startExport(fmt)}
                  className="w-full text-left px-4 py-3 rounded-md border border-mist-200 hover:border-jade-500 hover:bg-mist-50 transition-all text-sm flex items-center justify-between"
                >
                  <span>{fmt}</span>
                  <Download className="h-3.5 w-3.5 text-mist-400" />
                </button>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <Button variant="ghost" onClick={() => setExportOpen(false)}>Cancel</Button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Detail modal */}
      {openDetail && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[50] bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setOpenDetail(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-xl bg-white shadow-xl border border-mist-300 p-6 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold text-forest-500">{openDetail.name}</h3>
                <p className="text-sm text-mist-500 mt-1">
                  {openDetail.geography.city}, {openDetail.geography.state} · {openDetail.industry}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <ConfidenceBadge score={openDetail.confidence} size="md" />
                  <span className="text-xs text-mist-400">· {openDetail.evidence.length} cited claims</span>
                </div>
              </div>
              <button onClick={() => setOpenDetail(null)} className="text-mist-400 hover:text-forest-500">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 pt-5 border-t border-mist-100 space-y-4">
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                  Contact
                </div>
                <div className="flex items-center gap-3">
                  <Avatar name={openDetail.contact.name} size={32} />
                  <div>
                    <div className="text-sm font-medium text-forest-500">{openDetail.contact.name}</div>
                    <div className="text-xs text-mist-400">{openDetail.contact.role} · <span className="font-mono">{openDetail.contact.email}</span></div>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                  Evidence ({openDetail.evidence.length})
                </div>
                <ul className="space-y-2 text-sm text-mist-500">
                  {openDetail.evidence.map((e) => (
                    <li key={e.id} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-jade-500 flex-shrink-0" />
                      <div className="flex-1">
                        <div>{e.claim}</div>
                        <div className="text-[0.6875rem] font-mono text-mist-400 mt-0.5 truncate">
                          {e.sources[0]?.url}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setOpenDetail(null)
                  navigate(`/app/campaign/${id}/targets/${openDetail.id}`)
                }}
              >
                Open dossier
              </Button>
              <Button
                onClick={() => {
                  setOpenDetail(null)
                  navigate(`/app/campaign/${id}/rewrite`)
                }}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Rewrite this
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </PageTransition>
  )
}
