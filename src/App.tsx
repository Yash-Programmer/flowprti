import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { PublicShell } from './layouts/PublicShell'
import { AppShell } from './layouts/AppShell'
import { CampaignShell } from './layouts/CampaignShell'

import { Landing } from './pages/Landing'
import { Manifesto } from './pages/Manifesto'
import { Pricing } from './pages/Pricing'
import { Onboarding } from './pages/Onboarding'
import { CampaignHome } from './pages/CampaignHome'
import { NewCampaign } from './pages/NewCampaign'
import { PlanReview } from './pages/PlanReview'
import { Discovery } from './pages/Discovery'
import { TargetList } from './pages/TargetList'
import { TargetDetail } from './pages/TargetDetail'
import { Rewrite } from './pages/Rewrite'
import { ApprovalReview } from './pages/ApprovalReview'
import { Dispatch } from './pages/Dispatch'
import { Inbox } from './pages/Inbox'
import { Analytics } from './pages/Analytics'
import { KnowledgeGraph } from './pages/KnowledgeGraph'
import { Workspaces } from './pages/Workspaces'
import { NotFound } from './pages/NotFound'

// v2 pages (some still stubs, will be replaced)
import { TargetSheet } from './pages/TargetSheet'
import { Compose } from './pages/Compose'
import { CampaignAudit } from './pages/CampaignAudit'
import { HotLeadDrilldown } from './pages/HotLeadDrilldown'
import { Trust } from './pages/Trust'
import { Investors } from './pages/Investors'
import { ErrorBoundary } from './components/error/ErrorBoundary'
import { AgentTelemetry } from './pages/AgentTelemetry'
import { Notifications } from './pages/Notifications'
import { Templates } from './pages/Templates'
import { SourceLibrary } from './pages/SourceLibrary'
import { Team } from './pages/Team'
import { Integrations } from './pages/Integrations'
import { SearchResults } from './pages/SearchResults'
import { Settings } from './pages/Settings'

// v2 overlays
import { CommandPalette } from './components/palette/CommandPalette'
import { PersonaPicker } from './components/palette/PersonaPicker'
import { HelpDrawer } from './components/help/HelpDrawer'
import { LongRunningTray } from './components/tray/LongRunningTray'

function ScrollToTop() {
  const { pathname } = useLocation()
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

const App: React.FC = () => {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#FFFFFF',
            color: '#1F6F5F',
            border: '1px solid #DDDDDD',
            borderRadius: '10px',
            fontFamily:
              '"Inter Tight Variable", "Inter Tight", ui-sans-serif, system-ui, sans-serif',
            fontSize: '0.875rem',
            boxShadow:
              '0 12px 32px -8px rgba(31, 111, 95, 0.14), 0 4px 8px -4px rgba(31, 111, 95, 0.08)',
          },
          success: { iconTheme: { primary: '#2FA084', secondary: '#FFFFFF' } },
          error: { iconTheme: { primary: '#9A1750', secondary: '#FFFFFF' } },
        }}
      />
      <AnimatePresence mode="wait">
       <ErrorBoundary>
        <Routes location={location} key={location.pathname}>
          <Route element={<PublicShell />}>
            <Route path="/" element={<Landing />} />
            <Route path="/manifesto" element={<Manifesto />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/onboard" element={<Onboarding />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/investors" element={<Investors />} />
          </Route>

          <Route element={<AppShell />}>
            <Route path="/app" element={<CampaignHome />} />
            <Route path="/app/new" element={<NewCampaign />} />
            <Route path="/app/knowledge-graph" element={<KnowledgeGraph />} />
            <Route path="/app/workspaces" element={<Workspaces />} />

            <Route path="/app/templates" element={<Templates />} />
            <Route path="/app/sources" element={<SourceLibrary />} />
            <Route path="/app/team" element={<Team />} />
            <Route path="/app/integrations" element={<Integrations />} />
            <Route path="/app/notifications" element={<Notifications />} />
            <Route path="/app/search" element={<SearchResults />} />
            <Route path="/app/settings" element={<Settings />} />
            <Route path="/app/agents" element={<AgentTelemetry />} />

            <Route element={<CampaignShell />}>
              <Route path="/app/campaign/:id/plan" element={<PlanReview />} />
              <Route path="/app/campaign/:id/discovery" element={<Discovery />} />
              <Route path="/app/campaign/:id/targets" element={<TargetList />} />
              <Route path="/app/campaign/:id/targets/sheet" element={<TargetSheet />} />
              <Route path="/app/campaign/:id/targets/:targetId" element={<TargetDetail />} />
              <Route path="/app/campaign/:id/rewrite" element={<Rewrite />} />
              <Route path="/app/campaign/:id/compose" element={<Compose />} />
              <Route path="/app/campaign/:id/review" element={<ApprovalReview />} />
              <Route path="/app/campaign/:id/dispatch" element={<Dispatch />} />
              <Route path="/app/campaign/:id/inbox" element={<Inbox />} />
              <Route path="/app/campaign/:id/inbox/lead/:leadId" element={<HotLeadDrilldown />} />
              <Route path="/app/campaign/:id/analytics" element={<Analytics />} />
              <Route path="/app/campaign/:id/audit" element={<CampaignAudit />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
       </ErrorBoundary>
      </AnimatePresence>

      {/* v2 overlays mounted at root */}
      <CommandPalette />
      <PersonaPicker />
      <HelpDrawer />
      <LongRunningTray />
    </MotionConfig>
  )
}

export default App
