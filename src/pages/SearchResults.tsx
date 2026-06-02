import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search, Folder, Building2, Mail, Globe, Bell } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Input } from '@/components/primitives/Input'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { useNotificationStore } from '@/store/notificationStore'
import { SOURCES_LIBRARY } from '@/lib/mock/data/sources-library'
import { cn } from '@/lib/cn'

interface SearchHit {
  category: 'Campaign' | 'Target' | 'Reply' | 'Source' | 'Notification'
  id: string
  title: string
  excerpt: string
  deepLink: string
  icon: React.ComponentType<{ className?: string }>
}

export const SearchResults: React.FC = () => {
  const [params, setParams] = useSearchParams()
  const initialQ = params.get('q') ?? ''
  const [query, setQuery] = React.useState(initialQ)
  const [filter, setFilter] = React.useState<'all' | SearchHit['category']>('all')
  const navigate = useNavigate()
  const campaigns = useCampaignStore((s) => s.campaigns)
  const order = useCampaignStore((s) => s.order)
  const notifications = useNotificationStore((s) => s.notifications)

  React.useEffect(() => {
    setParams(query ? { q: query } : {}, { replace: true })
  }, [query, setParams])

  const hits: SearchHit[] = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const out: SearchHit[] = []

    order.forEach((id) => {
      const c = campaigns[id]
      if (!c) return
      if (c.name.toLowerCase().includes(q) || c.prompt.toLowerCase().includes(q) || c.icpSummary.toLowerCase().includes(q)) {
        out.push({
          category: 'Campaign',
          id: c.id,
          title: c.name,
          excerpt: c.icpSummary,
          deepLink: `/app/campaign/${c.id}/targets`,
          icon: Folder,
        })
      }
      c.targets.forEach((t) => {
        const txt = `${t.name} ${t.geography.city} ${t.industry} ${t.evidence.map((e) => e.claim).join(' ')}`.toLowerCase()
        if (txt.includes(q)) {
          out.push({
            category: 'Target',
            id: t.id,
            title: t.name,
            excerpt: `${t.geography.city}, ${t.geography.state} · ${t.industry}`,
            deepLink: `/app/campaign/${c.id}/targets/${t.id}`,
            icon: Building2,
          })
        }
      })
      c.inbox.forEach((r) => {
        if (`${r.subject} ${r.body}`.toLowerCase().includes(q)) {
          out.push({
            category: 'Reply',
            id: r.id,
            title: r.subject,
            excerpt: `${r.sender.name} · ${r.sender.org}`,
            deepLink: `/app/campaign/${c.id}/inbox`,
            icon: Mail,
          })
        }
      })
    })

    SOURCES_LIBRARY.forEach((s) => {
      if (s.url.toLowerCase().includes(q) || s.vertical.toLowerCase().includes(q)) {
        out.push({
          category: 'Source',
          id: s.id,
          title: s.url,
          excerpt: `${s.vertical} · ${s.geography} · reliability ${s.reliability.toFixed(2)}`,
          deepLink: '/app/sources',
          icon: Globe,
        })
      }
    })

    notifications.slice(0, 30).forEach((n) => {
      if (`${n.title} ${n.body}`.toLowerCase().includes(q)) {
        out.push({
          category: 'Notification',
          id: n.id,
          title: n.title,
          excerpt: n.body,
          deepLink: n.deepLink,
          icon: Bell,
        })
      }
    })

    return out
  }, [query, campaigns, order, notifications])

  const visible = filter === 'all' ? hits : hits.filter((h) => h.category === filter)

  const counts: Record<string, number> = { all: hits.length }
  hits.forEach((h) => {
    counts[h.category] = (counts[h.category] ?? 0) + 1
  })

  const TABS: { id: typeof filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'Campaign', label: 'Campaigns' },
    { id: 'Target', label: 'Targets' },
    { id: 'Reply', label: 'Replies' },
    { id: 'Source', label: 'Sources' },
    { id: 'Notification', label: 'Notifications' },
  ]

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-default mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Search</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Global search
        </h1>

        <div className="mt-6 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-mist-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search campaigns, targets, replies, sources…"
            className="pl-10 h-12 text-base"
            autoFocus
          />
        </div>

        {query && (
          <div className="mt-3 text-xs text-mist-400">
            {hits.length} result{hits.length === 1 ? '' : 's'} across {Object.keys(counts).length - 1} categor{Object.keys(counts).length - 1 === 1 ? 'y' : 'ies'}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-full font-medium transition-colors',
                filter === t.id
                  ? 'bg-forest-500 text-mist-100'
                  : 'bg-mist-50 text-mist-500 border border-mist-200 hover:border-mist-300',
              )}
            >
              {t.label}
              {counts[t.id === 'all' ? 'all' : t.id] !== undefined && (
                <span className="ml-1.5 opacity-70 font-mono tabular-nums">
                  ({counts[t.id === 'all' ? 'all' : t.id]})
                </span>
              )}
            </button>
          ))}
        </div>

        <Card padding="none" className="mt-5 overflow-hidden">
          {!query && (
            <div className="px-5 py-12 text-center text-sm text-mist-400">
              Type to search.
            </div>
          )}
          {query && visible.length === 0 && (
            <div className="px-5 py-12 text-center text-sm text-mist-400">
              No results for "{query}".
            </div>
          )}
          <ul className="divide-y divide-mist-100">
            {visible.map((h) => (
              <li key={`${h.category}-${h.id}`}>
                <button
                  type="button"
                  onClick={() => navigate(h.deepLink)}
                  className="w-full flex items-start gap-3 px-5 py-3.5 hover:bg-mist-50/40 text-left"
                >
                  <div className="h-9 w-9 rounded-md bg-mist-100 border border-mist-200 flex items-center justify-center flex-shrink-0">
                    <h.icon className="h-4 w-4 text-forest-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-forest-500 truncate">{h.title}</div>
                    <div className="text-xs text-mist-400 mt-0.5 truncate">{h.excerpt}</div>
                  </div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                    {h.category}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PageTransition>
  )
}
