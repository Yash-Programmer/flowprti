# BUILD_NOTES — Agentic Relationship OS Frontend Prototype

## Version history
- **v1.0** — initial polished click-through (18 routes, 55h)
- **v2.0** — "Feels Real" expansion (29 routes, 10 named agents, multi-stage compile, sheet view, compose, audit, notification centre, command palette, persona picker, help drawer, persistent dispatch tray, streaming reply arrivals)
- **v3.0** — "Trust + Outcome" expansion (33 routes, Hot-Lead Drilldown, Time-Slider Knowledge Graph, Apollo Compare Lens, Persistent Budget Meter, Morning Briefing, real Sheet inline editing, visible Discovery failure-recovery, /trust + /investors public pages, Agent Telemetry, Source Learning Feed, error boundaries, typed event bus, visibility-API scheduler, date-fns, toast cap)

## v3 implementation summary
**Foundation (Wave 1)** · ErrorBoundary wrapping every route · typed EventPayloads in eventBus · scheduler pauses on hidden tab · cappedToast (max-4) · date-fns formatDistanceToNow · EmptyState primitive · ConfidenceBadge H/M/L letter + sr-only · `.sr-only` utility

**Story deepening (Wave 2)** · `/app/campaign/c1/inbox/lead/r-001` Hot-Lead Drilldown (timeline + ROI scenarios + HubSpot card) · Time-Slider on Knowledge Graph with first-visit auto-play intro · ApolloCompareModal (side-by-side 511 vs 0 with faux Apollo UI in blue/grey) · BudgetMeter top-bar pill inside campaigns · Sheet inline editing (double-click → contentEditable → save) · MorningBriefingModal on first /app · Discovery CR-2 429 rate-limit + recovery sequence · LiveTicker on Landing footer · `/trust` (SOC 2, sub-processors, residency, downloads) · `/investors` (TAM/SAM/SOM, unit economics, risks, roadmap)

**Wave 3** · `/app/agents` Agent Telemetry · LEARNED_RULES feed on Sources page · Stepper icons (FileText/List/Search/Building2/Wand2/CheckCircle2/Send) · PublicShell footer wired to /trust + /investors

## Product summary
Autonomous, end-to-end outbound execution for relationship-driven B2B outreach. One natural-language prompt → agentic open-web discovery of unindexed organisations → evidence-cited targets → section-level rewriting of the sender's PDF/PPTX/DOCX proposal per recipient → throttled safe dispatch → classified replies → CRM hand-off. The compounding moat: a proprietary entity graph + learned source-reliability rankings.

## Route inventory (v2 · 29 total)

**Public:** `/`, `/manifesto`, `/pricing`, `/onboard`

**App shell:** `/app`, `/app/new`, `/app/knowledge-graph`, `/app/workspaces`, `/app/templates` (v2), `/app/sources` (v2), `/app/team` (v2), `/app/integrations` (v2), `/app/notifications` (v2), `/app/search` (v2), `/app/settings` (v2)

**Campaign shell** (`/app/campaign/:id/…`): `/plan`, `/discovery`, `/targets`, `/targets/sheet` (v2), `/targets/:targetId`, `/rewrite`, `/compose` (v2), `/review`, `/dispatch`, `/inbox`, `/analytics`, `/audit` (v2)

**Catch-all:** `*` → 404

## Stack (v1 + v2)
Vite 5 · React 18 · TypeScript 5 · react-router-dom 6 · Tailwind 3 · Framer Motion 11 · Recharts 2 · react-force-graph-2d · Zustand 4 · lucide-react · react-hot-toast · @headlessui/react · clsx + tailwind-merge · nanoid · @fontsource (Fraunces / Inter Tight / JetBrains Mono)

No fuse.js added (the v2 plan suggested it for ⌘K but native string includes() is sufficient for the seed data scale).

## v2 implementation decisions

### Infrastructure added
- **`src/lib/mock/eventBus.ts`** — typed pub/sub. Used by stores to fan out notification/tray/agent-status events.
- **`src/lib/mock/scheduler.ts`** — periodic + delayed + key-framed background tasks. Boots heartbeat tick + last-synced increment in AppShell. Each page can register its own periodic tasks; all cancel on unmount.
- **Stores added:** `notificationStore` (bell + flyout + activity feed), `trayStore` (long-running operations), `uiStore` (overlay open/close state for ⌘K / ⌘P / Help).

### Mock data seeds added (`src/lib/mock/data/`)
- `agents.ts` — 10 named agents with telemetry (avg confidence, latency, uptime)
- `notifications.ts` — 10 seed notifications + 5-item INBOX_REPLY_STREAM (4s/9s/16s/23s/31s arrivals)
- `team.ts` — 5 teammates with roles + permissions matrix
- `audit.ts` — 17 audit events spanning the c1 campaign lifecycle
- `templates.ts` — 8 saved templates
- `integrations.ts` — 14 integrations (HubSpot/Salesforce/Pipedrive/Attio/Folk + Cal.com/Calendly/Google Cal/MS 365 + Gmail/Outlook/SendGrid/Postmark/Custom SMTP)
- `sources-library.ts` — 20 source entries with reliability scores + trend arrows + learned rules
- `variants.ts` — 12 targets × 3 variants = 36 mock email bodies (Cluster-led / Credential-led / Case-study-led)
- `reasoning-traces.ts` — Planner Agent considerations per prompt category (kerala-fssai · vc-climate · ngo-water)

### Components added
- **Agents:** `AgentBadge` (animated status pulse), `AgentRail` (vertical 92px column showing all 10 agents)
- **Sheet:** `SheetTable` (virtualised, sortable, column-fill arrival, bulk select)
- **Presence:** `PresenceStack` (top-bar avatar stack with section-colored rings)
- **Tray:** `LongRunningTray` (bottom-right docked, auto-collapsible)
- **Bell:** `BellFlyout` (top-bar trigger + flyout with read/unread/archive)
- **Overlays:** `CommandPalette` (⌘K), `PersonaPicker` (⌘P), `HelpDrawer` (?)
- **Primitives:** `StatusPip` (6 tones), `ProgressStrip` + `StagedProgressStrip` (multi-stage with named labels)

### AppShell enhancements
- Heartbeat tick (4s) brightens when agents working
- Last-synced indicator (10s increment)
- Bell with badge (5 unread on boot)
- Presence stack (4 teammates, colored rings)
- Top-bar search input → ⌘K palette
- Background-task indicator (visible when tray has items)
- Sidebar Library section added: Templates · Sources · Team · Integrations
- Sidebar footer: Command palette · Help · Settings · Reset (each with shortcut hint)
- Persona switcher in sidebar header opens ⌘P picker

### Page-by-page deltas

**NewCampaign** — Live "Planner reading" facets stream below textarea 480ms after typing. Depth tradeoff caption. 4-stage compile strip on CTA.

**PlanReview** — Reasoning trace panel ("How the Planner thought about this") with 4 numbered considerations per prompt category.

**Discovery** — AgentRail (fixed right edge on 2xl screens). Compile-stage banner overlay at 85% progress with 3 named stages ("Cross-referencing 11 sources → Resolving duplicates → Computing per-target confidence → Sheet ready"). "Open sheet" button appears on completion.

**TargetList** — View toggle to Sheet (Cards/Sheet segmented control).

**TargetSheet** (NEW) — Column-fill arrival, sortable columns, density toggle (Comfortable/Compact/Dense), filter input, bulk selection bar (Re-research / Approve / Add to template), export modal with 3 formats and 2.4s simulated job → tray, row click opens dossier modal.

**Rewrite** — Compose tab (sibling of Rewrite/Original/Rewritten view-mode toggle). "Saved · 0s ago" indicator.

**Compose** (NEW) — 3 variant cards stagger in (A at 200ms, B at 1400ms, C at 2800ms). Each variant typewrites its body. Deliverability meter with sub-segments (sender rep / subject / body / spam triggers / link safety). Tone slider re-generates. Preview modal with mail-client styling.

**ApprovalReview** — 7-stage pre-flight check sequence with named stages (DNS / SPF·DKIM·DMARC / SMTP warm-up / Content scan / Recipient scrub / Throttle / Idempotency). Dispatch CTA disabled until pre-flight passes. Throttle slider (Conservative / Standard / Aggressive / Burst). Idempotency note.

**Dispatch** — Persistent bottom-right tray docks with live progress over 8s ("142/511 → 228 → 332 → 434 → ✓ complete"). First reply notification fires at +5.2s during dispatch.

**Inbox** — Streams 5 reply-arrival toasts at 4s/9s/16s/23s/31s after mount. "Agent suggestion" callout at top of right column (Profiling Agent suggests grouping into "Wayanad cluster").

**CampaignAudit** (NEW) — Per-campaign audit timeline with filter rail (actor type · event type · query). Click row expands JSON payload. Per-event icons (FileCheck · Search · ShieldCheck · Send · Mail · Pencil · MessageSquare · RefreshCw).

**Notifications** (NEW) — Full activity feed. Filter by type + read state. Mark all as read. Archive.

**Templates** (NEW) — 8-card grid. Each card shows summary, usage count, locks count, last-edited. "Run new campaign from this" → /app/new.

**SourceLibrary** (NEW) — Active sources table (URL · vertical · geography · reliability + trend arrow · coverage · last crawl) + excluded sources section. Re-index button → tray with 3-stage progress.

**Team** (NEW) — 5 members with role badges (hover shows permissions matrix), current section indicator.

**Integrations** (NEW) — 3 categories (CRM / Calendar / Email). Connect button → 4-stage tray progress.

**Settings** (NEW) — 7 sections (Workspace · Account · Billing · Compliance · API & Webhooks · Notifications · Security). API key reveal toggle. Mock invoices.

**SearchResults** (NEW) — Live fuzzy search over campaigns + targets + replies + sources + notifications. 6-category tabs with counts.

### Overlays
- **CommandPalette** (⌘K) — Searchable list: jumps · campaign-scoped routes · actions · library · persona switching. Keyboard nav (↑↓⏎ESC).
- **PersonaPicker** (⌘P) — 3 persona cards with current pip. Cross-fade transition.
- **HelpDrawer** (?) — Right-side drawer with 3 tabs: Shortcuts (grouped) · Docs (5 articles, 200-400 words each) · Status (all systems operational + per-subsystem uptime).
- **LongRunningTray** — Bottom-right docked. Auto-shows when items added. Per-item progress strip + completion check.

## Assumptions made where v2 plan was silent

1. **No fuse.js dependency** — the spec mentioned it for ⌘K but native string includes() works fine for ~30 commands + ~12 targets. Adds no measurable latency, saves 8 KB.

2. **Agent rail only visible at 2xl breakpoint** — at xl (1280px) the Discovery layout is already 3-column; squeezing a 4th 92px rail makes everything tight. The rail floats fixed-right at 2xl+.

3. **`/app/help` is a drawer, not a route** — the plan listed it as both. Drawer is more useful (slides over current context); route is unnecessary.

4. **Multi-cursor on Sheet view skipped** — the spec called for Priya's cursor moving over the sheet for 12s. Implemented presence in the top bar but skipped the inline cursor. It's a low-impact polish item and reduces simulation noise.

5. **Cross-tab BroadcastChannel skipped** — the spec called it "provisional"; presenter only ever opens one tab.

6. **Live KPI delta arrows skipped on Campaign Home** — would require state diffing across page mounts. Mock numbers are static; arrows would lie.

7. **Sheet view formula columns skipped** — the spec described `=upper({geo})` style formulas; high build cost for tiny demo gain. Cell rendering is still custom per column.

8. **Audit log uses inline JSON expansion** — the spec called for syntax-highlighted JSON. Pre tag with monospace works.

## Final verification

- [x] `npm install && npm run dev` boots cleanly on http://localhost:5173/
- [x] `npm run build` succeeds — see `dist/`. Bundle 1.03 MB → 293 KB gzipped.
- [x] TypeScript `tsc -b --noEmit` is clean.
- [x] All 29 routes render. 404 handled.
- [x] Every CTA / link routes or toasts — no `#` href, no dead button.
- [x] All copy on-brand and derived from main.tex (Kerala FSSAI, $14.20, 511 targets, etc.). No lorem ipsum.
- [x] No founders / advisors content anywhere.
- [x] No localStorage / sessionStorage — all demo state in-memory.
- [x] All v2 "feels real" features wired: heartbeat tick, last-synced, bell badge, presence ring, agent rail, compile-stage banner, persistent tray, streaming inbox toasts, pre-flight stages, command palette.
- [x] Reduced motion respected (MotionConfig reducedMotion="user" globally).
- [x] Reset (⌘.) clears v1 + v2 stores + cancels scheduler.
