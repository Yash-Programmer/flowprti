import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { useCampaignStore } from '@/store/campaignStore'
import { cn } from '@/lib/cn'

interface Command {
  id: string
  category: 'Jump' | 'Campaign' | 'Action' | 'Persona' | 'Library'
  label: string
  hint?: string
  to?: string
  do?: () => void
  keywords?: string[]
}

export const CommandPalette: React.FC = () => {
  const open = useUiStore((s) => s.commandPaletteOpen)
  const setOpen = useUiStore((s) => s.setCommandPalette)
  const setPersonaPicker = useUiStore((s) => s.setPersonaPicker)
  const setHelpDrawer = useUiStore((s) => s.setHelpDrawer)
  const navigate = useNavigate()
  const campaigns = useCampaignStore((s) => s.campaigns)
  const order = useCampaignStore((s) => s.order)
  const [query, setQuery] = React.useState('')
  const [activeIdx, setActiveIdx] = React.useState(0)
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIdx(0)
      window.setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [open])

  const commands: Command[] = React.useMemo(() => {
    const base: Command[] = [
      { id: 'jump-home', category: 'Jump', label: 'Go to Campaigns', hint: '/app', to: '/app' },
      { id: 'jump-new', category: 'Jump', label: 'New campaign', hint: '/app/new', to: '/app/new' },
      { id: 'jump-kg', category: 'Jump', label: 'Knowledge Graph', to: '/app/knowledge-graph' },
      { id: 'jump-ws', category: 'Jump', label: 'Workspaces', to: '/app/workspaces' },
      { id: 'jump-templates', category: 'Library', label: 'Templates', to: '/app/templates' },
      { id: 'jump-sources', category: 'Library', label: 'Sources', to: '/app/sources' },
      { id: 'jump-team', category: 'Library', label: 'Team', to: '/app/team' },
      { id: 'jump-integrations', category: 'Library', label: 'Integrations', to: '/app/integrations' },
      { id: 'jump-notifications', category: 'Library', label: 'Notification centre', to: '/app/notifications' },
      { id: 'jump-settings', category: 'Library', label: 'Settings', to: '/app/settings' },
      { id: 'jump-search', category: 'Library', label: 'Global search', to: '/app/search' },
      { id: 'action-persona', category: 'Action', label: 'Switch persona', hint: '⌘P', do: () => { setOpen(false); setPersonaPicker(true) } },
      { id: 'action-help', category: 'Action', label: 'Help & shortcuts', hint: '?', do: () => { setOpen(false); setHelpDrawer(true) } },
    ]
    order.forEach((id) => {
      const c = campaigns[id]
      if (!c) return
      base.push({
        id: `camp-${c.id}-targets`,
        category: 'Campaign',
        label: `${c.name} · targets`,
        to: `/app/campaign/${c.id}/targets`,
      })
      base.push({
        id: `camp-${c.id}-sheet`,
        category: 'Campaign',
        label: `${c.name} · sheet view`,
        to: `/app/campaign/${c.id}/targets/sheet`,
      })
      base.push({
        id: `camp-${c.id}-rewrite`,
        category: 'Campaign',
        label: `${c.name} · rewrite`,
        to: `/app/campaign/${c.id}/rewrite`,
      })
      base.push({
        id: `camp-${c.id}-compose`,
        category: 'Campaign',
        label: `${c.name} · compose`,
        to: `/app/campaign/${c.id}/compose`,
      })
      base.push({
        id: `camp-${c.id}-inbox`,
        category: 'Campaign',
        label: `${c.name} · inbox`,
        to: `/app/campaign/${c.id}/inbox`,
      })
      base.push({
        id: `camp-${c.id}-audit`,
        category: 'Campaign',
        label: `${c.name} · audit log`,
        to: `/app/campaign/${c.id}/audit`,
      })
    })
    return base
  }, [campaigns, order, setOpen, setPersonaPicker, setHelpDrawer])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands.slice(0, 12)
    return commands
      .filter((c) =>
        c.label.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false),
      )
      .slice(0, 14)
  }, [query, commands])

  React.useEffect(() => {
    setActiveIdx(0)
  }, [query])

  const execute = (cmd: Command) => {
    if (cmd.to) navigate(cmd.to)
    else cmd.do?.()
    if (cmd.to) setOpen(false)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => Math.max(0, i - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filtered[activeIdx]) execute(filtered[activeIdx])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[60] bg-forest-900/45 backdrop-blur-sm flex items-start justify-center p-6 pt-[18vh]"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] rounded-xl bg-white shadow-xl border border-mist-300 overflow-hidden"
          >
            <div className="flex items-center gap-2.5 border-b border-mist-200 px-4 py-3">
              <Search className="h-4 w-4 text-mist-400 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKey}
                placeholder="Type a command, jump to a page, or search…"
                className="flex-1 bg-transparent outline-none text-[0.9375rem] text-forest-500 placeholder:text-mist-300"
              />
              <span className="text-[0.6875rem] text-mist-300 font-mono">ESC</span>
            </div>
            <div className="max-h-[420px] overflow-y-auto py-1">
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-mist-400">No matches.</div>
              )}
              {filtered.map((cmd, i) => {
                const showCategory =
                  i === 0 || filtered[i - 1]!.category !== cmd.category
                return (
                  <React.Fragment key={cmd.id}>
                    {showCategory && (
                      <div className="px-4 pt-3 pb-1.5 text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold">
                        {cmd.category}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => execute(cmd)}
                      onMouseEnter={() => setActiveIdx(i)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors text-left',
                        i === activeIdx ? 'bg-jade-50 text-jade-500' : 'text-forest-500 hover:bg-mist-50',
                      )}
                    >
                      <ArrowRight className={cn('h-3.5 w-3.5 flex-shrink-0', i === activeIdx ? 'text-jade-500' : 'text-mist-300')} />
                      <span className="flex-1 truncate">{cmd.label}</span>
                      {cmd.hint && (
                        <span className="text-[0.6875rem] font-mono text-mist-400">{cmd.hint}</span>
                      )}
                    </button>
                  </React.Fragment>
                )
              })}
            </div>
            <div className="border-t border-mist-200 px-4 py-2 text-[0.6875rem] text-mist-400 flex justify-between font-mono">
              <span>↑↓ navigate · ⏎ select · ESC close</span>
              <span>{filtered.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
