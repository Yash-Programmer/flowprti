# Agentic Relationship OS — Frontend Pitch Prototype  (v2.0 "Feels Real")

A polished, production-feel clickable demo for **Agentic Relationship OS**, the autonomous outbound platform that replaces a $220K–$350K outreach team with one prompt.

This is a **frontend-only** prototype: everything backend is simulated with believable latency. State lives entirely in memory — no localStorage, no real APIs.

**v2.0** layers a Realism Engine on top of v1.0's polished click-through: named agents that visibly coordinate, multi-stage compile/loading screens, a persistent dispatch tray, streaming reply arrivals, a notification bell with badge, presence avatars, a command palette, persona picker, sheet view of all targets, and ten more pages (Compose, Audit, Sources, Templates, Team, Integrations, Search, Settings, Notifications, Help drawer).

---

## Run

```bash
npm install
npm run dev
```

Open **http://localhost:5173/**.

To build a production bundle:

```bash
npm run build
```

---

## Demo click-path (the canonical 7-minute pitch, v2)

| Time | Route | Click |
| --- | --- | --- |
| T+0:00 | `/` | "Launch the demo" |
| T+0:30 | `/onboard` | Continue × 4 (defaults pre-filled, 4-stage compile on finish) |
| T+0:45 | `/app` | **Bell badge shows unread.** "+ New campaign" |
| T+1:00 | `/app/new` | Live "Planner reading" facets stream under the textarea. "Plan campaign" → 4-stage compile strip fills. |
| T+1:15 | `/app/campaign/c1/plan` | Expand "How the Planner thought about this" reasoning trace. "Approve plan ($14.20)" |
| T+1:40 | `/app/campaign/c1/discovery` | **Agent rail (right edge)** lights up. **At ~10s the "Compiling research sheet" banner overlays** — 3 named stages tick green. Click "Open sheet" |
| T+2:30 | `/app/campaign/c1/targets/sheet` | **Sheet fills column-by-column.** Sort by Confidence. Click a row → dossier modal. Toggle "Cards" → cards |
| T+2:50 | `/app/campaign/c1/targets` | Hover a citation chip · "Continue to rewrite" |
| T+3:00 | `/app/campaign/c1/rewrite` | **HERO** — cycle 3 target chips. Click **Compose tab** |
| T+3:30 | `/app/campaign/c1/compose` | **3 email variants generate over 3.2s.** Deliverability 87/100. Tone slider. Preview modal. "Apply variant A to all 511" |
| T+4:00 | `/app/campaign/c1/review` | **"Run pre-flight checks" — 7 stages tick green over 2.3s.** Throttle slider. "Approve all 511" → "Dispatch" |
| T+4:30 | `/app/campaign/c1/dispatch` | Envelope flight · **persistent bottom-right tray docks** ("142 of 511, ETA 3m 14s"). **First reply arrives as a toast during dispatch.** |
| T+5:00 | `/app/campaign/c1/inbox` | **5 more reply toasts stream in over 30s.** "Agent suggestion" callout. Hot leads. "Open graph" |
| T+5:45 | `/app/knowledge-graph` | Pan / click a node. End demo. |

### Branching routes (used in Q&A)

| If asked … | Open … |
| --- | --- |
| "How is it priced?" | `/pricing` (drag slider to 20 clients) |
| "Why now?" | `/manifesto` (LLM cost-deflation chart) |
| "What about agencies?" | `/app/workspaces` |
| "How do you prevent hallucinations?" | `/app/campaign/c1/targets/t-aranyam-001` |
| "Does it actually work?" | `/app/campaign/c1/analytics` |
| **"How do you decide which sources to trust?"** | **`/app/sources`** (NEW) |
| **"What's the audit trail?"** | **`/app/campaign/c1/audit`** (NEW) |
| **"Can I save this as a template?"** | **`/app/templates`** (NEW) |
| **"What does the email actually say?"** | **`/app/campaign/c1/compose`** (NEW) |
| **"How does the team feature work?"** | **`/app/team`** (NEW) |
| **"Which CRMs integrate?"** | **`/app/integrations`** (NEW) |
| **"What's your status page?"** | **Help drawer · Status tab** (NEW) |

### Keyboard shortcuts (v2)

| Shortcut | Action |
| --- | --- |
| `⌘ K` / `Ctrl K` | Command palette (jump to any page or action) |
| `⌘ P` / `Ctrl P` | Persona picker (Maya / Aarav / Diya) |
| `⌘ .` / `Ctrl .` | Reset the demo |
| `?` | Open Help & shortcuts drawer |

---

## What's new in v2.0 (vs v1.0)

### The Realism Engine
Every page has at least one visibly progressing element. The app heartbeat ticks every 4s when agents are working. Last-synced indicators in the top bar increment every 10s. Presence avatars show teammates' current sections via colored rings. Mutations have tuned 200–600ms friction floors instead of being instant.

### Multi-Agent Simulation
Ten named agents (`PLANNER · CRAWLER-1 · CRAWLER-2 · CRAWLER-3 · EXTRACTOR · PROFILER · SCORER · VALIDATOR · COMPOSER · DISPATCHER`) with telemetry (avg confidence, latency, uptime). Discovery shows them in a right-edge rail, status pips animating as they pick up work. Activity log shows handoffs (`→ EXTRACT`).

### Multi-Stage Loading Screens (no "Loading…" anywhere)
- **End of Discovery**: "Cross-referencing 11 sources → Resolving duplicates → Computing confidence → Sheet ready"
- **Onboarding finish**: "Indexing slides → Detecting locks → Building source map → Ready"
- **New campaign CTA**: "Parsing intent → Mapping sources → Estimating cost → Compiling plan"
- **Approval pre-flight**: 7 stages (DNS / SPF/DKIM/DMARC / SMTP warm-up / Content scan / Recipient scrub / Throttle / Idempotency)
- **Integration connect**: "Pinging → Authenticating → Fetching workspace → Connected"
- **Sheet export**: "Compiling sheet → Materialising columns → Compressing → Done"

### Sheet View (`/app/campaign/c1/targets/sheet`) — NEW
The "here's your output sheet" moment. Virtualised data table with column-fill arrival animation, sortable columns, density toggle (Comfortable/Compact/Dense), bulk selection + actions, export modal with simulated 2.4s job progress, row → dossier modal.

### Compose Page (`/app/campaign/c1/compose`) — NEW
Three email variants per target (Cluster-led / Credential-led / Case-study-led) typewrite in sequence over 3.2s. Deliverability meter (87/100 default) with sub-segments. Tone slider re-generates. Full email preview modal with attachment chip.

### Persistent Dispatch Tray
After dispatch, a bottom-right tray docks with live progress ("142 of 511 · ETA 3m 14s · 0 errors") and remains visible during inbox/knowledge-graph navigation. Updates over time. First reply arrives DURING dispatch as a toast.

### Notification System
Bell icon in top bar with unread badge. Click → flyout with 8 recent notifications. "View all →" → `/app/notifications` full-page activity feed with filtering by type (Agent / System / Reply / Team / Billing) and read state. Inbox streams 5 reply-arrival toasts over 30s.

### Command Palette + Persona Picker + Help Drawer
`⌘K` opens command palette with searchable jumps, actions, campaign-scoped routes, and persona switching. `⌘P` opens persona picker (Maya/Aarav/Diya cross-fade). `?` opens Help drawer with Shortcuts / Docs / Status tabs.

### New Pages
- `/app/notifications` — full activity feed
- `/app/templates` — 8 saved campaign templates
- `/app/sources` — Source library with reliability scores + trend arrows + excluded sources
- `/app/team` — 5 members with roles, permissions, current section
- `/app/integrations` — HubSpot, Salesforce, Cal.com, Gmail, etc. with 4-stage connect wizard
- `/app/search` — global fuzzy search across campaigns / targets / replies / sources
- `/app/settings` — Workspace · Account · Billing · Compliance · API & Webhooks · Notifications · Security
- `/app/campaign/c1/audit` — per-campaign audit log with filter by actor + event type

---

## What is simulated

Every visible control does something believable. Nothing is a dead no-op. But everything is in-memory:

- **Auth** — `/onboard` accepts any credentials
- **Brand scrape** — Canned 4-line typewriter, then brand-graph reveal
- **Plan generation** — `mockService.planCampaign` returns a pre-built `PlannerOutput` after 1.2s
- **Live discovery** — Streams ~80 mock agent log lines over 12s. India-map dots appear in lockstep. Counter ticks 0 → 511. **Agent rail badges toggle status in real time.** Compile stage banner at end.
- **Sheet view** — Virtualised, sortable, exportable. Export modal runs a simulated 2.4s job (visible in the long-running tray).
- **Rewrite hero** — Right pane re-types section content for each target switch using 48-cps typewriter with blinking cursor
- **Compose variants** — 3 hand-written variants per target, typewrite in sequence over 3.2s
- **Pre-flight** — 7 named stages run sequentially over ~2.3s
- **Approval** — Optimistic UI flips rows to green with stagger
- **Dispatch** — 4-second envelope-flight animation + persistent tray + reply toast at +5s
- **Inbox** — Streams 5 reply-arrival toasts over 30s after page mount
- **Knowledge graph** — `react-force-graph-2d` with 600 visible nodes (narrative 5,127)
- **CRM hand-off / scheduling** — Fire toasts only

## What is NOT included

- No founders/advisors content anywhere
- No real backend, no real auth, no analytics SDKs, no payments
- No `localStorage` / `sessionStorage` — refresh = hard reset

---

## Tech stack

- **Vite 5** + **React 18** + **TypeScript 5**
- **Tailwind 3** with custom palette + motion theme (see `tailwind.config.ts`)
- **Framer Motion 11** for page transitions, counters, typewriters, sheet arrival, agent handoffs, dispatch envelopes
- **Recharts 2** for charts (cost deflation, funnel, throttle, source-perf)
- **react-force-graph-2d** for knowledge graph
- **Zustand 4** — five in-memory stores: demoStore · campaignStore · notificationStore · trayStore · uiStore
- **lucide-react** icons
- **react-hot-toast** for toast queue
- **@headlessui/react** for accessible primitives

### Fonts (self-hosted via @fontsource)
- **Fraunces** — display + headings + tabular numerals
- **Inter Tight** — body + UI
- **JetBrains Mono** — agent activity log, URLs, IDs

---

## Folder layout

```
src/
  pages/               29 routes total
  layouts/             PublicShell · AppShell · CampaignShell
  components/
    primitives/        Button · Card · Input · Badge · Avatar · Skeleton · StatusPip · ProgressStrip
    motion/            AnimatedCounter · RevealOnScroll · PageTransition · TypewriterText · EnvelopeFlight
    nav/               Wordmark · Stepper · BellFlyout
    campaign/          IndiaMap · SlideThumbnail
    agents/            AgentBadge · AgentRail
    sheet/             SheetTable
    presence/          PresenceStack
    palette/           CommandPalette · PersonaPicker
    help/              HelpDrawer
    tray/              LongRunningTray
  store/               demoStore · campaignStore · notificationStore · trayStore · uiStore
  lib/
    mock/
      data/            campaigns · targets · plans · replies · workspaces · analytics · knowledgeGraph
                       agents · notifications · team · audit · templates · integrations
                       sources-library · variants · reasoning-traces · discovery-log
      service.ts       Fake-async backend (planCampaign · approve · dispatch · etc.)
      timings.ts       Single knob for all fake delays
      eventBus.ts      Tiny typed pub/sub
      scheduler.ts     Periodic + delayed + key-framed background tasks
    cn.ts · format.ts
  types/               All shared TS interfaces (v1 + v2)
  styles/              globals.css
```
