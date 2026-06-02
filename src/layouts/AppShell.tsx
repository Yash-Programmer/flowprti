import React from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  Home,
  Sparkles,
  Network,
  Layers,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  Bookmark,
  Globe,
  Users,
  Plug,
  Settings,
  Search,
  Command,
  Bot,
} from 'lucide-react'
import { Wordmark } from '@/components/nav/Wordmark'
import { Avatar } from '@/components/primitives/Avatar'
import { useDemoStore } from '@/store/demoStore'
import { useCampaignStore } from '@/store/campaignStore'
import { useNotificationStore } from '@/store/notificationStore'
import { useTrayStore } from '@/store/trayStore'
import { useUiStore } from '@/store/uiStore'
import { BellFlyout } from '@/components/nav/BellFlyout'
import { PresenceStack } from '@/components/presence/PresenceStack'
import { BudgetMeter } from '@/components/campaign/BudgetMeter'
import { TEAM_OTHERS } from '@/lib/mock/data/team'
import { AGENTS } from '@/lib/mock/data/agents'
import { scheduler } from '@/lib/mock/scheduler'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

const NAV_PRIMARY = [
  { to: '/app', icon: Home, label: 'Campaigns', end: true },
  { to: '/app/new', icon: Sparkles, label: 'New campaign', accent: true },
  { to: '/app/knowledge-graph', icon: Network, label: 'Knowledge Graph' },
  { to: '/app/workspaces', icon: Layers, label: 'Workspaces' },
]

const NAV_LIBRARY = [
  { to: '/app/templates', icon: Bookmark, label: 'Templates' },
  { to: '/app/sources', icon: Globe, label: 'Sources' },
  { to: '/app/agents', icon: Bot, label: 'Agents' },
  { to: '/app/team', icon: Users, label: 'Team' },
  { to: '/app/integrations', icon: Plug, label: 'Integrations' },
]

function personaLabel(p: string) {
  if (p === 'maya') return { name: 'Maya Iyer', sub: 'Studio 31' }
  if (p === 'aarav') return { name: 'Aarav Mehta', sub: 'Solo founder' }
  return { name: 'Diya Krishnan', sub: 'CSR director' }
}

export const AppShell: React.FC = () => {
  const persona = useDemoStore((s) => s.persona)
  const resetDemo = useDemoStore((s) => s.reset)
  const resetCampaigns = useCampaignStore((s) => s.reset)
  const resetNotifications = useNotificationStore((s) => s.reset)
  const resetTray = useTrayStore((s) => s.reset)
  const navigate = useNavigate()
  const setCommandPalette = useUiStore((s) => s.setCommandPalette)
  const setPersonaPicker = useUiStore((s) => s.setPersonaPicker)
  const setHelpDrawer = useUiStore((s) => s.setHelpDrawer)

  const trayItems = useTrayStore((s) => s.items)
  const workingAgents = AGENTS.filter((a) => a.status === 'working').length

  const [lastSynced, setLastSynced] = React.useState(0)
  const [heartbeatActive, setHeartbeatActive] = React.useState(false)

  const onReset = React.useCallback(() => {
    resetDemo()
    resetCampaigns()
    resetNotifications()
    resetTray()
    scheduler.cancelAll()
    toast.success('Demo reset.')
    navigate('/')
  }, [resetDemo, resetCampaigns, resetNotifications, resetTray, navigate])

  // Keyboard shortcuts: ⌘. reset, ⌘K palette, ⌘P persona, ⌘/ help
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey
      if (meta && e.key === '.') {
        e.preventDefault()
        onReset()
      } else if (meta && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandPalette(true)
      } else if (meta && e.key.toLowerCase() === 'p' && !e.shiftKey) {
        e.preventDefault()
        setPersonaPicker(true)
      } else if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        // help only when no input focused
        const tag = (document.activeElement?.tagName ?? '').toLowerCase()
        if (tag !== 'input' && tag !== 'textarea') {
          e.preventDefault()
          setHelpDrawer(true)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onReset, setCommandPalette, setPersonaPicker, setHelpDrawer])

  // Periodic heartbeat (every 4s, brighten briefly)
  React.useEffect(() => {
    const cancel = scheduler.schedulePeriodic(4000, () => {
      setHeartbeatActive(true)
      window.setTimeout(() => setHeartbeatActive(false), 1200)
    })
    return cancel
  }, [])

  // Periodic last-synced increment (every 10s)
  React.useEffect(() => {
    const cancel = scheduler.schedulePeriodic(10000, () => {
      setLastSynced((s) => s + 10)
    })
    return cancel
  }, [])

  const persona_ = personaLabel(persona)

  return (
    <div className="min-h-screen bg-mist-100 text-mist-600 flex">
      <aside className="hidden lg:flex sticky top-0 h-screen w-[248px] flex-col border-r border-mist-200 bg-white">
        <div className="px-5 py-5 border-b border-mist-200">
          <NavLink to="/app" className="block">
            <Wordmark size="sm" />
          </NavLink>
          <button
            type="button"
            onClick={() => setPersonaPicker(true)}
            className="mt-4 w-full flex items-center justify-between rounded-md border border-mist-200 bg-mist-50 p-2.5 hover:border-mist-300 cursor-pointer transition-all duration-fast"
          >
            <div className="flex items-center gap-2.5">
              <Avatar name={persona_.name} size={32} />
              <div className="text-xs leading-tight text-left">
                <div className="font-medium text-forest-500">{persona_.name}</div>
                <div className="text-mist-400">{persona_.sub}</div>
              </div>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-mist-400" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
          {NAV_PRIMARY.map(({ to, icon: Icon, label, accent, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-sm px-3 py-2 text-sm transition-all duration-fast ease-standard',
                  isActive
                    ? 'bg-jade-50 text-forest-500 font-medium'
                    : 'text-mist-500 hover:bg-mist-50',
                )
              }
            >
              <Icon className={cn('h-4 w-4 stroke-[1.5]', accent && 'text-jade-500')} />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="pt-4 pb-1.5 px-3 text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold">
            Library
          </div>
          {NAV_LIBRARY.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-sm px-3 py-2 text-sm transition-all duration-fast ease-standard',
                  isActive
                    ? 'bg-jade-50 text-forest-500 font-medium'
                    : 'text-mist-500 hover:bg-mist-50',
                )
              }
            >
              <Icon className="h-4 w-4 stroke-[1.5]" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-mist-200 p-3 space-y-1">
          <button
            onClick={() => setCommandPalette(true)}
            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-xs text-mist-400 hover:bg-mist-50 transition"
          >
            <Command className="h-3.5 w-3.5" />
            Command palette
            <span className="ml-auto font-mono text-[0.6875rem] text-mist-300">⌘K</span>
          </button>
          <button
            onClick={() => setHelpDrawer(true)}
            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-xs text-mist-400 hover:bg-mist-50 transition"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Help & shortcuts
            <span className="ml-auto font-mono text-[0.6875rem] text-mist-300">?</span>
          </button>
          <NavLink
            to="/app/settings"
            className={({ isActive }) =>
              cn(
                'flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-xs transition',
                isActive ? 'bg-jade-50 text-jade-500' : 'text-mist-400 hover:bg-mist-50',
              )
            }
          >
            <Settings className="h-3.5 w-3.5" />
            Settings
          </NavLink>
          <button
            onClick={onReset}
            className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-xs text-mist-400 hover:bg-mist-50 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset demo
            <span className="ml-auto font-mono text-[0.6875rem] text-mist-300">⌘.</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-mist-200 bg-mist-100/85 backdrop-blur-md flex items-center px-6 lg:px-8 gap-4">
          {/* Top-bar slot can be used by inner shells */}
          <div className="flex-1 min-w-0" id="topbar-slot">
            <button
              type="button"
              onClick={() => setCommandPalette(true)}
              className="hidden md:flex items-center gap-2 text-xs text-mist-400 hover:text-mist-500 transition border border-mist-200 hover:border-mist-300 rounded-md px-3 h-9 max-w-md w-full bg-white"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search campaigns, targets, contacts…</span>
              <span className="ml-auto font-mono text-[0.6875rem] text-mist-300">⌘K</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {/* Heartbeat tick + working count */}
            {workingAgents > 0 && (
              <div
                className="hidden md:flex items-center gap-1.5 text-[0.6875rem] text-mist-400 font-mono"
                title={`${workingAgents} agent${workingAgents === 1 ? '' : 's'} working`}
              >
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-all duration-300',
                    heartbeatActive ? 'bg-jade-500 scale-125' : 'bg-jade-500/40',
                  )}
                />
                {workingAgents} working
              </div>
            )}

            {/* Tray running indicator */}
            {trayItems.length > 0 && (
              <div className="hidden md:flex items-center gap-1.5 text-[0.6875rem] text-mist-400 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-warn-600 animate-pulse" />
                {trayItems.length} task{trayItems.length === 1 ? '' : 's'}
              </div>
            )}

            {/* Last-synced */}
            <div className="hidden lg:block text-xs text-mist-400 font-mono">
              {lastSynced === 0
                ? 'Last synced 0s ago'
                : lastSynced < 60
                ? `Last synced ${lastSynced}s ago`
                : `Last synced ${Math.floor(lastSynced / 60)}m ago`}
            </div>

            {/* Budget meter (only visible inside a campaign) */}
            <BudgetMeter />

            {/* Presence stack */}
            <PresenceStack members={TEAM_OTHERS} max={3} size={32} />

            <BellFlyout />

            <Avatar name={persona_.name} size={32} />
          </div>
        </header>

        <main className="flex-1 min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
