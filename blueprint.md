# Agentic Relationship OS — Product Blueprint

> **Document scope.** This is the complete, exhaustive technical and product
> blueprint of the Agentic Relationship OS demo prototype. It is the single
> source of truth for what has been built, how it is structured, and what each
> surface is supposed to communicate. Future implementers — human or agent —
> should read this top to bottom before making changes.
>
> **Audience.** Engineers, designers, founders, investors performing diligence,
> and anyone briefing a new contributor onto the project.
>
> **Status.** v3.0 "Trust + Outcome" — shipped. Build clean. 33 routes. ~7,927
> lines of page/layout code + ~4,295 lines of types/stores/mock-data + ~50
> components.
>
> **Read time.** ~75 minutes end-to-end. Each Part is self-contained for
> reference lookups.

---

## Table of contents

  PART  1   EXECUTIVE OVERVIEW
            1.1   The product, in one paragraph
            1.2   The demo, in one minute
            1.3   What this prototype proves
            1.4   What this prototype is NOT
            1.5   Versioning narrative

  PART  2   PRODUCT THESIS & POSITIONING
            2.1   The problem (in numbers)
            2.2   The opportunity window
            2.3   Three personas
            2.4   Why the team thinks this wins
            2.5   The category claim
            2.6   The moat thesis

  PART  3   INFORMATION ARCHITECTURE
            3.1   Sitemap
            3.2   Full route inventory (33 routes)
            3.3   Global navigation chrome
            3.4   The 7-step campaign stepper
            3.5   Modal overlays catalogued
            3.6   Deep-linking & URL state

  PART  4   DESIGN SYSTEM
            4.1   Mandated palette + derived scale
            4.2   Typography (Fraunces / Inter Tight / JetBrains Mono)
            4.3   Spacing, layout, breakpoints
            4.4   Elevation, radii, surfaces
            4.5   Motion principles
            4.6   Icon language
            4.7   Density modes
            4.8   The "alive surface" pattern library

  PART  5   TECH STACK & PROJECT STRUCTURE
            5.1   Dependency manifest
            5.2   Folder layout (annotated)
            5.3   Build pipeline
            5.4   TypeScript strictness
            5.5   Tailwind theme configuration

  PART  6   MOCK-DATA LAYER  (every seed file documented)
            6.1   Targets — the canonical 12 + narrative 511
            6.2   Campaigns — c1, c-prev-1, c-prev-2
            6.3   Plans — three prompt categories
            6.4   Replies — 10 seeded + 5 streamed
            6.5   Workspaces — 18 client portfolio
            6.6   Knowledge graph — 628 visible / 5,127 narrative
            6.7   Agents — 10 named, fully telemetered
            6.8   Notifications — 10 seed + reply-stream pool
            6.9   Team — 5 members, 5 roles
            6.10  Audit — 17 events covering the campaign lifecycle
            6.11  Integrations — 14 connectors
            6.12  Templates — 8 saved
            6.13  Sources library — 20 active + 2 excluded
            6.14  Variants — 36 mock email bodies
            6.15  Reasoning traces — Planner Agent considerations
            6.16  Discovery log — ~80 streaming lines
            6.17  Source-rules — 6 learned rules
            6.18  Customer-activity — 25 ticker events
            6.19  Lead outcomes — 2 hot-lead full timelines
            6.20  Morning briefing — 3 events + 2 suggestions
            6.21  Analytics — campaign funnel + ROI

  PART  7   STATE MANAGEMENT  (5 Zustand stores)
            7.1   demoStore — persona + active workspace
            7.2   campaignStore — campaigns, approvals, status
            7.3   notificationStore — bell badge + activity feed
            7.4   trayStore — long-running background tasks
            7.5   uiStore — overlay open/close
            7.6   In-memory rule: no localStorage, no sessionStorage
            7.7   Reset semantics

  PART  8   THE REALISM ENGINE
            8.1   Five principles of "feeling real"
            8.2   The event bus  (typed pub/sub)
            8.3   The scheduler  (periodic + delayed + key-framed)
            8.4   Heartbeat tick + last-synced + presence drift
            8.5   The compile-stage pattern
            8.6   Friction-surface latencies
            8.7   Anti-patterns avoided

  PART  9   MULTI-AGENT SIMULATION
            9.1   Agent roster (10 agents · roles · telemetry)
            9.2   Agent communication patterns (handoff, conflict, deferral)
            9.3   Agent activity log format
            9.4   Visible coordination moments
            9.5   Failure recovery (the Crawler-2 429 sequence)
            9.6   Confidence calibration

  PART  10  PAGE-BY-PAGE BLUEPRINT  (33 routes)
            Public:
            10.1   /                        Landing
            10.2   /manifesto               Why Now
            10.3   /pricing                 Plans & pricing
            10.4   /onboard                 Onboarding wizard
            10.5   /trust                   Trust & compliance
            10.6   /investors               Investor diligence

            App shell:
            10.7   /app                     Campaign home
            10.8   /app/new                 New campaign
            10.9   /app/search              Global search
            10.10  /app/notifications       Notification centre
            10.11  /app/templates           Saved templates
            10.12  /app/sources             Source library
            10.13  /app/agents              Agent telemetry
            10.14  /app/team                Team & roles
            10.15  /app/integrations        Connections
            10.16  /app/settings            Workspace + account
            10.17  /app/workspaces          Agency portfolio
            10.18  /app/knowledge-graph     Proprietary entity graph

            Campaign shell:
            10.19  /app/campaign/:id/plan          Planner review
            10.20  /app/campaign/:id/discovery     Live agent ops
            10.21  /app/campaign/:id/targets       Target list (cards)
            10.22  /app/campaign/:id/targets/sheet Target sheet (data table)
            10.23  /app/campaign/:id/targets/:tid  Target detail
            10.24  /app/campaign/:id/rewrite       Proposal rewriting (HERO)
            10.25  /app/campaign/:id/compose       Email composer + variants
            10.26  /app/campaign/:id/review        Approval & pre-flight
            10.27  /app/campaign/:id/dispatch      Dispatch cinematic
            10.28  /app/campaign/:id/inbox         Classified replies
            10.29  /app/campaign/:id/inbox/lead/:leadId  Hot-lead drilldown
            10.30  /app/campaign/:id/analytics    Campaign analytics
            10.31  /app/campaign/:id/audit        Per-campaign audit log

            Error:
            10.32  /404                     Not found

  PART  11  COMPONENT INVENTORY  (50+)
            11.1   Primitives
            11.2   Layouts
            11.3   Motion primitives
            11.4   Nav components
            11.5   Marketing components
            11.6   Campaign components
            11.7   Agent components
            11.8   Sheet components
            11.9   Briefing / palette / overlay components
            11.10  Charts (via Recharts)

  PART  12  ANIMATION SYSTEM
            12.1   Easing & duration tokens
            12.2   Page-transition pattern
            12.3   Compile-stage animation
            12.4   Typewriter pattern
            12.5   Sheet-arrival animation
            12.6   Envelope-flight cinematic
            12.7   Reduced-motion rules

  PART  13  THE DEMO SCRIPT
            13.1   Cold open (30s)
            13.2   Click-by-click (6m 30s)
            13.3   Branching for Q&A
            13.4   Recovery moments
            13.5   The Q&A route map

  PART  14  KEYBOARD SHORTCUTS
            14.1   Global  (⌘K / ⌘P / ⌘. / ?)
            14.2   Sheet view
            14.3   Inbox
            14.4   Rewrite & Compose

  PART  15  ACCEPTANCE CRITERIA & METRICS
            15.1   Build quality gates
            15.2   Demo-flow acceptance
            15.3   Qualitative test viewer prompts
            15.4   Lighthouse / a11y / contrast targets

  PART  16  ROADMAP & DELIBERATE GAPS
            16.1   What v3 deferred  (and why)
            16.2   v3.1 — code-splitting + mobile
            16.3   v3.2 — webhook playground + adaptive demo mode
            16.4   v4 — production-grade replatform

  PART  17  APPENDICES
            A.   Full file inventory
            B.   Line-count manifest
            C.   Mock-data shapes (TypeScript interfaces)
            D.   Build & run instructions
            E.   The "north star" voice & tone rules
            F.   Glossary of terms

---

## PART 1 — EXECUTIVE OVERVIEW

### 1.1 The product, in one paragraph

Agentic Relationship OS is an autonomous, end-to-end outbound execution
platform for relationship-driven B2B outreach. A single natural-language
prompt drives a ten-phase autonomous workflow: open-web discovery of
organisations that exist in no commercial database (NGOs, MSMEs, regional
cooperatives, government-adjacent institutions), evidence-based enrichment
with citations, per-target email composition, the hero capability of
**section-level rewriting of the sender's PDF / PPTX / DOCX proposal**
for each individual recipient (layout, fonts, branding preserved exactly),
safe-throttled dispatch from the sender's authenticated domain, classified
reply intake, and CRM hand-off. It is positioned as a **System of Execution**
— not a system of record — terminating at meeting-booked and handing off
deal data to HubSpot / Salesforce / Attio / Pipedrive / Folk. The platform
replaces a $220K–$350K per year four-person outreach team with a
$30K–$60K per year SaaS subscription, priced on autonomous work completed
(deep-research credits, per-document rewrites, agency workspaces).

### 1.2 The demo, in one minute

The demo is a 6 minute 30 second click-through that walks an investor from
the public landing page into a complete campaign and out the other end.
The path: Landing → Onboard → Campaign Home (Morning Briefing modal) →
New Campaign (live Planner interpretation) → Plan Review (reasoning trace)
→ Discovery (live agent rail + compile banner + visible rate-limit recovery)
→ Target Sheet (column-fill arrival + Apollo comparison) → Rewrite (per-target
typewriter) → Compose (3 email variants) → Approval Review (7-stage pre-flight)
→ Dispatch (envelope cinematic + persistent tray) → Inbox (5 streaming reply
arrivals + Agent Suggestion) → Hot-Lead Drilldown (timeline + ROI forecast)
→ Knowledge Graph (time-slider intro showing 12 months of growth).
Branching routes answer Q&A: pricing, manifesto, sources, agents, audit,
templates, integrations, settings, team, /trust, /investors.

### 1.3 What this prototype proves

  • The product idea is concrete enough to demo end-to-end without backend.
  • The UI language is distinctive (warm cream / oxblood / berry palette,
    editorial Fraunces + grotesk Inter Tight + mono JetBrains agent logs).
  • The "named agents" approach scales to 10 agents with credible telemetry.
  • The unit-of-value claim — per-target proposal rewriting — is defensible
    when visually demonstrated.
  • The moat claim — compounding entity graph — is testable: the
    knowledge-graph time-slider visually shows 12 months of growth.
  • The customer-outcome claim — $168 investment → projected $230K LTV
    on a single hot lead — is concretely arithmetic.
  • The trust posture — DPDP / GDPR / CAN-SPAM, SOC 2 in progress, data
    residency per workspace, audit log per campaign — is comprehensive.

### 1.4 What this prototype is NOT

  • **Not connected to real services.** Every API, every send, every
    "HubSpot" hand-off is in-memory simulation with believable latency.
  • **Not persistent.** No localStorage. No sessionStorage. Browser refresh
    is intentionally equivalent to demo reset.
  • **Not mobile-optimised.** Below the md breakpoint several /app routes
    show a graceful refusal. Mobile-first redesign is on the v3.1 roadmap.
  • **Not multi-tenant in code.** The persona switcher (⌘P) is cosmetic;
    no per-tenant data isolation exists.
  • **Not exposed to ads / analytics SDKs.** Zero third-party tracking.
  • **Not founder-attributed.** No founder bios, advisor cards, or team
    photographs anywhere. Intentional — the v1 build spec mandated this.

### 1.5 Versioning narrative

  • **v1.0** — Polished click-through. 18 routes, basic happy-path flow,
    core hero rewrite typewriter, knowledge-graph render. Shipped.
  • **v2.0** — "Feels Real" expansion. 29 routes. Named agents on Discovery,
    multi-stage compile banners, the Sheet View, the Compose page with 3
    variants per target, the Approval pre-flight sequence, persistent
    dispatch tray, streaming reply arrivals, notification centre, command
    palette (⌘K), persona picker (⌘P), help drawer. Shipped.
  • **v3.0** — "Trust + Outcome" expansion. 33 routes. Hot-Lead Drilldown
    closes the customer-outcome loop. Time-Slider Knowledge Graph makes
    the moat visible. Apollo Comparison Lens makes the differentiation
    visible. Persistent Budget Meter makes unit economics always-on.
    Real Sheet inline editing replaces the v2 cosmetic placeholder.
    Morning Briefing establishes "the platform worked overnight."
    Visible CR-2 rate-limit recovery on Discovery introduces production
    legitimacy. New /trust + /investors public pages. Agent Telemetry
    page. Source Learning Feed. Error boundaries everywhere. Typed event
    bus. Visibility-API scheduler. Date-fns. Toast cap. Shipped.

---

## PART 2 — PRODUCT THESIS & POSITIONING

### 2.1 The problem (in numbers)

These numbers are the spine of the pitch. They appear repeatedly in the
public surfaces (Landing, Manifesto, Pricing, Investors).

| Metric | Value | Source |
| --- | --- | --- |
| Global B2B economy not in any database | ~80% | Internal estimate, validated against MSME and NGO registry counts |
| Indian MSMEs (Udyam-registered) | 71.6 M | gov.in registry |
| Active Indian NGOs (Darpan + FCRA) | 265 K | ngodarpan.gov.in |
| Cost of a 4-person outreach team / year | $220 K – $350 K | Industry benchmark (Bay Area + Bengaluru SDR salaries) |
| Cost of outsourced agency / year | $36 K – $180 K | Three Indian-agency mid-tier quotes (2025) |
| Cost of Agentic Relationship OS / year | $30 K – $60 K | Enterprise tier (3 workspaces base) |
| Median reply rate (manual outbound) | 0.2 – 2 % | Industry standard |
| Median reply rate (this platform) | 18.5 % | Mock seed for campaign c1 |
| LLM inference cost · GPT-4 launch (Mar 2023) | $30 / M tokens | OpenAI launch pricing |
| LLM inference cost · Mar 2026 (current) | $0.22 / M tokens | Per Manifesto cost-deflation chart |
| Cost compression in 3 years | ~136 × | Derived |
| Targets per campaign (canonical c1) | 511 | Discovery-completion counter |
| Hot leads per campaign (median) | 2–6 | Seed data |
| Median time to first reply after dispatch | 4 h 12 m | Investor page KPI |
| Per-target proposal gross margin | 85 % | Investor page KPI |
| Knowledge graph entities indexed | 5,127 | Knowledge Graph headline |
| Countries indexed | 23 | Knowledge Graph headline |
| Source-reliability rules learned | 147 | Source Library headline |

### 2.2 The opportunity window

The Manifesto page argues a specific timing thesis in five sections:

  I.   **LLM cost dropped 136× in 3 years.** Synthesising target dossiers
       from the open web is now cheaper than licensing 30%-wrong databases.

  II.  **SMB digital footprint reached crawlable mass.** Government
       registries (FSSAI, APEDA, Spices Board, FCRA, Darpan, DPIIT) are
       now queryable HTML, not filed PDFs.

  III. **AI SDR incumbents educated buyers, then disappointed them.**
       Outreach / Lemlist / Smartlead trained the market on cosmetic
       personalisation. Buyers now reject it and ask for real autonomy.

  IV.  **Agent-as-a-Service pricing replaced per-seat.** Per-seat SaaS
       assumed labour was the user. AaaS assumes labour is the agent.

  V.   **The window closes in 24 months.** Three-to-four well-funded
       teams are building the category. Compounding moat (entity graph
       + source-reliability rules) accrues to whoever ships first.

The closing line on the manifesto: "We are either a category leader by
Q4 2027, or we are not a company."

### 2.3 Three personas

Three operational profiles. The default demo runs Persona A. Personas B
and C are accessible via ⌘P (cosmetic switch).

  **Persona A — Maya Iyer · Agency Founder · Enterprise plan · DEFAULT**
    Studio 31 — Bengaluru. 25-person B2B agency. 18 enterprise clients.
    CSR funds deployment, partnership recruitment, niche-market BD.
    Active campaign: Kerala FSSAI organic farms for a packaged-foods
    distributor client.
    Why default: highest willingness-to-pay, multi-workspace architecture
    showcase, strongest ROI story.

  **Persona B — Aarav Mehta · Solo Founder · Enthusiast plan**
    Seed-stage founder. Sends 100 cold emails per week to climate-tech
    VCs. Three hours every night customising the deck.
    Primary prompt: "Climate-tech focused seed VCs in Mumbai and Bangalore"
    Highlights solo-founder ROI math (replaces 15 hr/wk of unpaid
    founder time with one prompt).

  **Persona C — Diya Krishnan · CSR Director · Enterprise mid-market**
    Deploys 2% of corporate profits to validated NGOs annually.
    Primary prompt: "NGOs in Uttar Pradesh focused on water sanitation
    registered under FCRA"
    Highlights compliance / source-transparency surfaces (every claim
    has a citation; every NGO has DPDP + 12A + FCRA status verified).

### 2.4 Why the team thinks this wins

Editorial sentences scattered across Manifesto / Pricing / Investors:

  • "Our compliance team is bigger than our engineering team."
  • "We've watched 18 partnership programmes try and fail to source
    Indian organic exporters at scale."
  • "We bet on Tier-3 FSSAI before APEDA opened TraceNet to the public web."
  • "We started with one capability — per-target document rewriting —
    that alone replaces half the proposal-writer's job. Everything else
    compounds from there."

These imply deep domain insight without naming founders (per mandate).

### 2.5 The category claim

The product owns a category name: **System of Execution**.
Used in the public footer of every public page, the Investors hero, and
the Knowledge Graph closing. The contrast frame: incumbents are systems
of record (Apollo, ZoomInfo, Clay). This is a system of execution —
where outreach actually happens.

### 2.6 The moat thesis

Two interlocking moats:

  **MOAT 1 — Compounding entity graph**
    Every campaign run on the platform adds organisations to a
    proprietary database. None of these entities exist in Apollo,
    ZoomInfo, or Clay. 5,127 indexed today across 23 countries.
    Visible on the Knowledge Graph page via the time-slider.

  **MOAT 2 — Learned source-reliability rules**
    The Scoring Agent learns reliability rules per source × per vertical
    × per geography from every campaign. 147 rules learned to date.
    Six new rules learned this week — visible on the Source Library page.
    Examples: "FSSAI Tier-3 implies export-grade" · "Wayanad geography
    implies USDA equivalence" · "FCRA + 12A active = donor-eligible."

Both moats compound nonlinearly with usage. The pitch line: "Customers
pay us to build this. It cannot be bought, only earned."

---

## PART 3 — INFORMATION ARCHITECTURE

### 3.1 Sitemap

```
Public  ─────────────────────────────────────────────────────────
├── /                       Landing (with LiveTicker footer)
├── /manifesto              Why Now · 5 sections · cost-deflation chart
├── /pricing                Plans · usage calculator · comparison
├── /onboard                4-step wizard (sim auth + brand scrape + asset)
├── /trust                  Compliance · residency · sub-processors · docs
└── /investors              TAM · unit economics · risks · roadmap

App shell  ──────────────────────────────────────────────────────
├── /app                    Campaign home (Morning Briefing on first visit)
├── /app/new                Single-prompt brief (live interpretation)
├── /app/search             Global search across all entities
├── /app/notifications      Activity centre · filter + archive
├── /app/templates          8 saved templates
├── /app/sources            20 active sources + learned-rules feed
├── /app/agents             10-agent telemetry
├── /app/team               5 members · permissions matrix
├── /app/integrations       14 connectors · 4-stage connect wizard
├── /app/settings           7 sections · billing · API · compliance
├── /app/workspaces         18 client portfolio
├── /app/knowledge-graph    Force-graph + time-slider
└── /app/campaign/:id
    ├── /plan               Task tree + reasoning trace + cost gate
    ├── /discovery          Agent rail + log + map + compile banner
    ├── /targets            Card view + citation popovers
    ├── /targets/sheet      Virtualised table + inline editing
    ├── /targets/:targetId  Dossier (Evidence · Contact · Risk · Comments · Timeline)
    ├── /rewrite            Split-pane PPTX rewriting (HERO)
    ├── /compose            3 variant cards + deliverability
    ├── /review             Queue + 7-stage pre-flight
    ├── /dispatch           Envelope cinematic + tray
    ├── /inbox              42 classified replies + 2 hot leads + suggestions
    ├── /inbox/lead/:leadId Hot-Lead Drilldown (timeline + ROI scenarios)
    ├── /analytics          Funnel · comparison · source-perf · ROI
    └── /audit              17 events · filter rail · JSON expand

Error  ──────────────────────────────────────────────────────────
└── *                       404 (on-brand)
```

### 3.2 Full route inventory (33 routes)

| # | Path | Component | Shell | Notes |
| --- | --- | --- | --- | --- |
| 1 | `/` | Landing | Public | Hero + stat strip + problem triad + phase flow + capability matrix + wow promise + **LiveTicker** |
| 2 | `/manifesto` | Manifesto | Public | 5 sections · LLM cost-deflation chart |
| 3 | `/pricing` | Pricing | Public | Enthusiast + Enterprise cards · workspace calculator · comparison block |
| 4 | `/onboard` | Onboarding | Public | 4-step wizard · 4-stage compile on finish |
| 5 | `/trust` | Trust | Public | Certifications · data residency map · sub-processors · 6 docs |
| 6 | `/investors` | Investors | Public | TAM/SAM/SOM · unit economics · risks · roadmap |
| 7 | `/app` | CampaignHome | App | KPI strip · CTA · campaign list · **Morning Briefing modal** |
| 8 | `/app/new` | NewCampaign | App | Single prompt · **live Planner interpretation** · 4-stage compile |
| 9 | `/app/search` | SearchResults | App | Live fuzzy search across all entities · 6 category tabs |
| 10 | `/app/notifications` | Notifications | App | Filterable activity feed · mark all read · archive |
| 11 | `/app/templates` | Templates | App | 8 saved campaign templates |
| 12 | `/app/sources` | SourceLibrary | App | 20 active sources · **learned rules feed** · 2 excluded |
| 13 | `/app/agents` | AgentTelemetry | App | 10 agents · KPI strip · status + sparklines |
| 14 | `/app/team` | Team | App | 5 members · roles · permissions on hover |
| 15 | `/app/integrations` | Integrations | App | 14 connectors · 4-stage connect wizard |
| 16 | `/app/settings` | Settings | App | 7 sections (Workspace / Account / Billing / Compliance / API / Notifications / Security) |
| 17 | `/app/workspaces` | Workspaces | App | 18 client cards · per-workspace presence |
| 18 | `/app/knowledge-graph` | KnowledgeGraph | App | Force-graph + **time slider** + side panel + bottom HUD |
| 19 | `/app/campaign/:id/plan` | PlanReview | Campaign | Task tree · cost panel · **reasoning trace** · alternatives |
| 20 | `/app/campaign/:id/discovery` | Discovery | Campaign | 3-column ops · **AgentRail** · **compile banner** · **CR-2 429 recovery** |
| 21 | `/app/campaign/:id/targets` | TargetList | Campaign | Card grid · filters · saved views · sheet toggle |
| 22 | `/app/campaign/:id/targets/sheet` | TargetSheet | Campaign | Virtualised table · **column-fill arrival** · **inline editing** · **Apollo lens** |
| 23 | `/app/campaign/:id/targets/:targetId` | TargetDetail | Campaign | 5 tabs (Evidence / Contact / Risk / Comments / Timeline) |
| 24 | `/app/campaign/:id/rewrite` | Rewrite | Campaign | **HERO** · split-pane PPTX rewriting · target chip scroller |
| 25 | `/app/campaign/:id/compose` | Compose | Campaign | 3 variant cards · deliverability meter · tone slider · email preview |
| 26 | `/app/campaign/:id/review` | ApprovalReview | Campaign | Queue · domain health · throttle · cost · **7-stage pre-flight** · idempotency |
| 27 | `/app/campaign/:id/dispatch` | Dispatch | Campaign | Envelope cinematic · **persistent tray** · first reply pre-roll |
| 28 | `/app/campaign/:id/inbox` | Inbox | Campaign | KPI strip · 42 replies · 2 hot leads · **Agent Suggestion** |
| 29 | `/app/campaign/:id/inbox/lead/:leadId` | HotLeadDrilldown | Campaign | **Timeline · ROI scenarios · HubSpot hand-off · reply modal** |
| 30 | `/app/campaign/:id/analytics` | Analytics | Campaign | Funnel · comparison · source perf · ROI |
| 31 | `/app/campaign/:id/audit` | CampaignAudit | Campaign | Timeline · filter by actor + event · JSON expand |
| 32 | `*` | NotFound | Public | "This source was never indexed." |

Total: **33 routes** (some are nested, total mounted: 32 unique paths +
catch-all).

### 3.3 Global navigation chrome

**Public shell** (used by /, /manifesto, /pricing, /onboard, /trust, /investors):
  Top: 56px sticky nav bar
    Left:   Wordmark "Agentic Relationship OS" (Fraunces, oxblood-800)
    Center: Manifesto · Pricing (hover: oxblood-800)
    Right:  "Launch the demo" CTA (berry-600 fill)
  Bottom: 4-column footer with Trust + Investors links wired to v3 pages

**App shell** (all /app/* routes):
  Sidebar 248px wide, cream-50 background, sand-200 right border
    Header: Wordmark + workspace switcher (clicks ⌘P PersonaPicker)
    Primary nav (top group): Campaigns · New campaign · Knowledge Graph · Workspaces
    Library nav (middle group): Templates · Sources · Agents · Team · Integrations
    Footer: Command palette (⌘K) · Help & shortcuts (?) · Settings · Reset demo (⌘.)

  Top bar 64px tall, cream-100/95 backdrop blur
    Left:   Search input "Search campaigns, targets, contacts… ⌘K" (opens command palette)
    Right (in order):
      • Heartbeat tick (4s pulse when agents working)
      • Background-task counter ("1 task" when tray has items)
      • Last-synced indicator (10s increment)
      • Budget Meter pill (only inside a campaign · $14.20 / $168.52 + bar)
      • Presence stack (up to 3 teammates with section-colored rings)
      • Bell with unread badge
      • Avatar (current user)

**Campaign shell** (all /app/campaign/:id/* routes):
  Wraps AppShell and adds:
    Breadcrumb: "Campaigns / Kerala FSSAI / [step name]"
    7-step Stepper (Brief → Plan → Discovery → Targets → Rewrite → Review → Dispatch)
    Each step now has an icon (FileText / List / Search / Building2 / Wand2 / CheckCircle2 / Send)
    Current step ring + berry-600 fill; completed steps oxblood-800 with check

### 3.4 The 7-step campaign stepper

```
[FileText] → [List] → [Search] → [Building2] → [Wand2] → [CheckCircle2] → [Send]
  Brief    Plan    Discovery   Targets       Rewrite     Review            Dispatch
```

  • Brief    → /app/new                      (first step, before campaign exists)
  • Plan     → /app/campaign/:id/plan
  • Discovery→ /app/campaign/:id/discovery
  • Targets  → /app/campaign/:id/targets
  • Rewrite  → /app/campaign/:id/rewrite
  • Review   → /app/campaign/:id/review
  • Dispatch → /app/campaign/:id/dispatch

Inbox, Analytics, Audit are post-dispatch — not in the stepper, accessible
via sidebar or stepper "complete" navigation.

### 3.5 Modal overlays catalogued

  | Modal | Trigger | Source file |
  | --- | --- | --- |
  | Command Palette | ⌘K | components/palette/CommandPalette.tsx |
  | Persona Picker | ⌘P · sidebar workspace dropdown · in-flow CTA | components/palette/PersonaPicker.tsx |
  | Help Drawer | ? · sidebar Help link | components/help/HelpDrawer.tsx |
  | Morning Briefing | First /app load per session | components/briefing/MorningBriefingModal.tsx |
  | Apollo Compare | "Compare to Apollo" button on /targets/sheet | components/campaign/ApolloCompareModal.tsx |
  | Source snippet | Citation chip click on /targets/:targetId | inline in TargetDetail.tsx |
  | Workspace switch | Workspace card click on /app/workspaces | inline in Workspaces.tsx |
  | Email preview | "Preview" button on Compose variant | inline in Compose.tsx |
  | Hot-lead reply text | "View reply" link on HotLeadDrilldown | inline in HotLeadDrilldown.tsx |
  | Export sheet | "Export" button on /targets/sheet | inline in TargetSheet.tsx |
  | Sheet row detail | Row click on /targets/sheet | inline in TargetSheet.tsx |
  | Add template | "+ Add template" button on /templates | inline in Templates.tsx |

### 3.6 Deep-linking & URL state

URL is the source of truth for route. Sub-state held in URL where useful:
  • `/app/search?q=cardamom` — search query
  • `/app/notifications` — filters in component state (not URL)
  • `/app/campaign/c1/targets?filter=high` — filter chip (component state)

No state survives a refresh — refreshing /app resets the campaign list
to the seed canonical state. This is explicit by design.

---

## PART 4 — DESIGN SYSTEM

### 4.1 Mandated palette + derived scale

The palette is the single most distinctive design choice. Warm, premium,
editorial. Heritage-meets-modern. Burgundy + oxblood + sand + cream.

**Brand core (immutable):**

| Token | Hex | Use |
| --- | --- | --- |
| `berry-600` | `#810B38` | Primary CTAs, active states, key data accents |
| `oxblood-800` | `#541A1A` | Display headings on cream, dark-section background |
| `sand-300` | `#DCC3AA` | Secondary surface, borders, inactive stepper |
| `cream-100` | `#F1E2D1` | Primary light canvas background |
| `parchment` | `#FBF6EE` | Paper-white for document viewers + modals |

**Cream scale (light surfaces):**

| Token | Hex | Use |
| --- | --- | --- |
| `cream-50` | `#FAF2E8` | Cards on cream-100 |
| `cream-100` | `#F1E2D1` | Default canvas |
| `cream-200` | `#E9D5BD` | Pressed states |

**Sand scale (borders / muted):**

| Token | Hex | Use |
| --- | --- | --- |
| `sand-100` | `#EFE2D2` | Subtle separators |
| `sand-200` | `#E2CDB4` | Default soft borders |
| `sand-300` | `#DCC3AA` | Default sand · presence ring |
| `sand-400` | `#C7A98A` | Strong borders |
| `sand-500` | `#B08C68` | Pressed sand · muted text |

**Berry scale (primary):**

| Token | Hex | Use |
| --- | --- | --- |
| `berry-50` | `#FBEEF3` | Subtle wash · badges · hover backgrounds |
| `berry-100` | `#F4D2DF` | Selected row tint |
| `berry-200` | `#E9A5BF` | Soft accents on dark surfaces |
| `berry-400` | `#B83468` | Hover on primary buttons |
| `berry-600` | `#810B38` | Primary fill |
| `berry-700` | `#6B0A2F` | Pressed primary |
| `berry-900` | `#3F0620` | Deep accent on dark |

**Oxblood scale (deep contrast):**

| Token | Hex | Use |
| --- | --- | --- |
| `oxblood-700` | `#6B2222` | Hover on dark surface |
| `oxblood-800` | `#541A1A` | Default deep |
| `oxblood-900` | `#3D1212` | Deepest header / knowledge graph backdrop |
| `oxblood-950` | `#2A0C0C` | Near-black-warm · KG canvas |

**Neutrals (warm-toned):**

| Token | Hex | Use |
| --- | --- | --- |
| `ink-900` | `#1A1410` | Default body text |
| `ink-700` | `#3A2E26` | Secondary body |
| `ink-500` | `#6B5848` | Captions, metadata |
| `ink-300` | `#9C8B7A` | Decorative only — fails WCAG AA on cream |

**Semantic states (harmonized — never standard greens/reds):**

| Token | Hex | Use |
| --- | --- | --- |
| `success-600` | `#4F6F4E` | Muted sage · domain-health · confidence-high |
| `success-100` | `#DCE5DA` | Success surface fill |
| `warn-600` | `#B5651D` | Terracotta · confidence-medium · throttle near-cap |
| `warn-100` | `#F5DFC4` | Warn surface fill |
| `error-600` | `#9A1750` | Deep berry-red · confidence-low · dispatch blocked |
| `error-100` | `#F3D4E0` | Error surface fill |

**Usage rules:**
  1. Default body background = cream-100. Cards = cream-50. Document viewers = parchment.
  2. Default text = ink-900 on cream. Display headings = oxblood-800.
  3. Primary CTAs = berry-600 fill, parchment text. Hover berry-400. Pressed berry-700. Disabled sand-400.
  4. Dark sections (Landing hero, Dispatch full-bleed, Knowledge Graph) = oxblood-800/900, parchment text, berry-600 accents.
  5. Borders default sand-200; emphasised sand-400; hairline sand-100.
  6. NEVER use pure white as default background. Pure white reserved for chart canvases on dark surfaces only.

### 4.2 Typography

Three self-hosted variable-font families:

  **Display + headings — Fraunces** (`@fontsource-variable/fraunces`)
    Variable, opsz axis 9–144. Weights 400, 500, 600, 700.
    Used for all hero text, page titles, big counters (tabular-nums).
    Editorial, slightly warm, doesn't look like generic AI startups.

  **Body + UI — Inter Tight** (`@fontsource-variable/inter-tight`)
    Variable. Weights 400, 500, 600, 700.
    Modern grotesk · more condensed than Inter · excellent at small sizes.

  **Mono / data — JetBrains Mono** (`@fontsource/jetbrains-mono` · 400 + 500)
    For agent activity logs, URLs, IDs, JSON payloads, tabular numbers
    where readability of monospaced digits matters.

**Type scale (rem-based · line-height unitless):**

| Token | Size | LH | Weight | Family | Use |
| --- | --- | --- | --- | --- | --- |
| display-2xl | 5.0rem | 1.04 | 600 | Fraunces | Hero only |
| display-xl | 3.75rem | 1.06 | 600 | Fraunces | Section hero |
| display-lg | 3.0rem | 1.10 | 600 | Fraunces | Page hero |
| h1 | 2.25rem | 1.15 | 600 | Fraunces | Page title |
| h2 | 1.75rem | 1.20 | 600 | Fraunces | Section title |
| h3 | 1.375rem | 1.30 | 600 | Fraunces | Card title |
| h4 | 1.125rem | 1.35 | 600 | Inter Tight | Sub-section |
| body-lg | 1.125rem | 1.55 | 400 | Inter Tight | Hero paragraph |
| body | 1.0rem | 1.6 | 400 | Inter Tight | Default |
| body-sm | 0.875rem | 1.55 | 400 | Inter Tight | Secondary |
| caption | 0.75rem | 1.5 | 500 | Inter Tight | Labels (v3 bumped from 0.6875) |
| micro | 0.6875rem | 1.4 | 600 | Inter Tight | Eyebrows · uppercase · 0.08em letter-spacing |
| mono | 0.875rem | 1.5 | 500 | JetBrains Mono | Agent logs |
| mono-sm | 0.75rem | 1.5 | 500 | JetBrains Mono | URLs · IDs |

**Heading treatment rules:**
  • Hero on cream: Fraunces 600 in oxblood-800, optical-size auto.
  • Hero on dark: Fraunces 600 in cream-100.
  • Tracking: -0.02em on display-2xl/xl. 0 on body.
  • Numerals: tabular-nums everywhere numbers appear. Never let counters reflow.

### 4.3 Spacing, layout, breakpoints

**Spacing scale (Tailwind-aligned):**
  `0 = 0` · `1 = 0.25rem` · `2 = 0.5rem` · `3 = 0.75rem` · `4 = 1rem`
  `5 = 1.25rem` · `6 = 1.5rem` · `8 = 2rem` · `10 = 2.5rem` · `12 = 3rem`
  `16 = 4rem` · `20 = 5rem` · `24 = 6rem` · `32 = 8rem` · `40 = 10rem` · `48 = 12rem`

**Container widths:**
  • `container-tight` 640px — Onboarding · NewCampaign · single-column flows
  • `container-prose` 760px — Manifesto · long-form
  • `container-default` 1200px — Landing · Pricing · Trust · Investors
  • `container-app` 1440px — App pages · dashboards
  • `container-wide` 1680px — Knowledge Graph viewer · Rewrite split-pane · Sheet

**Breakpoints:**
  • `sm` ≥ 640px
  • `md` ≥ 768px
  • `lg` ≥ 1024px — tablet landscape / small laptop
  • `xl` ≥ 1280px — **primary pitch target**
  • `2xl` ≥ 1536px — large display / projector
  • `3xl` ≥ 1920px — board-room TV

**Pitch resolution:** 1440×900 (typical VC laptop). Optimised for xl and 2xl.

### 4.4 Elevation, radii, surfaces

**Radii:**
  • `xs` 2px — chips, badges
  • `sm` 6px — inputs, small buttons
  • `md` 10px — cards, modals
  • `lg` 16px — hero panels, viewer frames
  • `xl` 24px — document-viewer outer frame
  • `full` 9999px — avatars, pill chips

**Shadows (warm — never harsh greys):**
  • `shadow-sm`  `0 1px 2px 0 rgba(84, 26, 26, 0.06)`
  • `shadow-md`  `0 4px 12px -2px rgba(84, 26, 26, 0.10), 0 2px 4px -2px rgba(84, 26, 26, 0.06)`
  • `shadow-lg`  `0 12px 32px -8px rgba(84, 26, 26, 0.16), 0 4px 8px -4px rgba(84, 26, 26, 0.08)`
  • `shadow-xl`  `0 24px 64px -12px rgba(84, 26, 26, 0.22), 0 8px 16px -8px rgba(84, 26, 26, 0.10)`
  • `shadow-inset-soft` `inset 0 1px 0 0 rgba(250, 242, 232, 0.6)`
  • `shadow-ring-berry` `0 0 0 4px rgba(129, 11, 56, 0.12)` — focus state

**Surface variants on Card primitive:**
  • `card`         cream-50 + sand-200 border + shadow-sm — default
  • `card-raised`  cream-50 + sand-300 border + shadow-md
  • `modal`        parchment + no border + shadow-xl
  • `deep`         oxblood-800 + parchment text — dark sections
  • `parchment`    parchment + paper-grain SVG noise — document viewers
  • `graph`        oxblood-900 — Knowledge Graph canvas

### 4.5 Motion principles

Motion is choreographed editorial, not theme-park ride. Every animation
has a job.

**Easing tokens:**
  • `ease-standard`   `cubic-bezier(0.32, 0.72, 0, 1)`  — default
  • `ease-emphasized` `cubic-bezier(0.16, 1, 0.3, 1)`   — entrances, reveals
  • `ease-enter`      `cubic-bezier(0, 0.6, 0.4, 1)`    — soft slide-ins
  • `ease-exit`       `cubic-bezier(0.6, 0, 1, 0.4)`    — sharp departures

**Duration tokens:**
  • `instant`    80ms   — toggles, pressed states
  • `fast`       180ms  — hovers, micro-interactions
  • `base`       260ms  — default UI transitions
  • `slow`       420ms  — page transitions, modal open
  • `slower`     720ms  — section reveals, hero entrances
  • `cinematic`  1200ms — dispatch envelopes, KG zoom

**Choreography rules:**
  1. STAGGER: lists reveal 40ms apart, max 12 items, then pop the rest.
  2. ENTRY: heroes fade + slide-up 16px, 720ms emphasized.
  3. STATE: tab/route changes cross-fade body at dur-base.
  4. AGENT: log lines type at 22 cps with cursor caret.
  5. NUMBERS: counters tween at dur-slower with format-per-frame.
  6. PAGES: outgoing fade + translate -8px in dur-fast; incoming fade + translate +8px in dur-base, 60ms after outgoing starts.
  7. HOVER: cards lift -2px + shadow upgrade (md → lg).
  8. REWRITE: old text fades 240ms → cursor blinks → new text types 36 cps with 1px berry-600 underline tracking cursor.
  9. DISPATCH: envelopes spawn at origin, traverse quadratic-bezier paths to random edges, stagger 28ms.
  10. REDUCE: prefers-reduced-motion → all transitions collapse to opacity-only at dur-fast.

### 4.6 Icon language

Library: `lucide-react`. Stroke 1.5px default (2px inline with body).
Color = currentColor (inherit from text).

**Reserved icons (used consistently across the app):**

| Icon | Use |
| --- | --- |
| Sparkles | New campaign / Composer / suggestion |
| Search | Discovery / search / lookup |
| FileText | Document / proposal / Brief step |
| List | Plan step |
| Building2 | Organisation / target / company |
| Wand2 | Rewrite / personalisation |
| CheckCircle2 | Review / approval step |
| Send | Dispatch step / outreach sent |
| Mail | Email / reply / inbox |
| Network | Knowledge graph |
| ShieldCheck | Compliance verified / source verified |
| AlertCircle | Confidence low / risk warning |
| Layers | Workspaces |
| Lock | Locked section / private template |
| Clock | Timing / throttle |
| Globe | Open-web / source URL |
| ChevronRight | Continue / navigate forward |
| ChevronDown | Expand / dropdown |
| Bell | Notifications |
| Bot | Agents page |
| Bookmark | Templates |
| Users | Team |
| Plug | Integrations |
| Settings | Settings |
| Command | Command palette |
| HelpCircle | Help drawer |
| RotateCcw | Reset demo |
| RefreshCw | Re-research / re-index |
| Brain | Learned rule (Source Library) |
| TrendingUp | Forecast / scenario |
| TrendingDown | Reliability decreased |
| Wallet | Budget meter |
| ExternalLink | Open in new context (CRM, etc.) |
| Download | Export |
| Filter | Filter input |
| ArrowUp / ArrowDown | Sort indicator |
| ArrowLeft / ArrowRight | Navigation arrows |
| CalendarClock | Meeting scheduled |
| MessageSquare | Comment |
| Info | Info tooltip |
| LayoutGrid | Cards view |
| Table2 | Sheet view |
| Pencil | Edit |
| X | Close / dismiss |
| Check | Done / completed |
| Pause | Pause |
| PlayCircle | Run / start |
| AlertTriangle | Error boundary fallback |

### 4.7 Density modes

Three density modes affect the Sheet View and any data-table surface:

  • **Comfortable** (default for Inbox / Targets cards): 56px row, padding y-3.5 x-5, body 14px.
  • **Compact** (default for Sheet View / Audit log): 40px row, padding y-2 x-4, body 13px.
  • **Dense** (Sheet View toggle): 32px row, padding y-1 x-3, body 12px font-500.

Mode is per-page in component state; preference is in-memory only.

### 4.8 The "alive surface" pattern library

Six patterns that — combined — make any page feel live. Used sparingly,
max 3 per surface to avoid noise.

  | Pattern | Implementation | Used on |
  | --- | --- | --- |
  | Last-synced tag | Increments every 10s, resets on actual mutation | Top bar (always) |
  | Heartbeat tick | Berry dot brightens every 4s when ≥ 1 agent working | Top bar (when agents active) |
  | Unread badge | Berry dot + count on Bell | Top bar (always) |
  | Presence stack | Up to 3 avatars with section-colored rings | Top bar (always) |
  | Typing indicator | Three pulsing dots (planned) | Comment composer (deferred to v3.1) |
  | Row appearance from top | 240ms fade + slide on inbox / audit | Inbox · Notifications · Audit |

---

## PART 5 — TECH STACK & PROJECT STRUCTURE

### 5.1 Dependency manifest

From `package.json`:

**Runtime dependencies:**

| Package | Version | Purpose |
| --- | --- | --- |
| `react` · `react-dom` | ^18.3.1 | Core UI |
| `react-router-dom` | ^6.26.0 | Routing (nested) |
| `framer-motion` | ^11.5.0 | All motion + animations |
| `recharts` | ^2.12.0 | Charts (LLM cost, funnel, throttle, source-perf, sparklines) |
| `react-force-graph-2d` | ^1.25.0 | Knowledge graph canvas |
| `zustand` | ^4.5.0 | All in-memory state (5 stores) |
| `lucide-react` | ^0.460.0 | Icon system |
| `react-hot-toast` | ^2.4.1 | Toast queue |
| `@headlessui/react` | ^2.1.0 | Accessible primitives (Dialog, Listbox where needed) |
| `clsx` + `tailwind-merge` | ^2.1 + ^2.5 | Conditional class composition |
| `tailwindcss` | ^3.4.10 | Utility-first styling |
| `date-fns` | ^3.6.0 | `formatDistanceToNow` (v3) |
| `nanoid` | ^5.0.7 | Stable id generation for tray items |
| `@fontsource-variable/fraunces` | ^5.1.0 | Self-hosted variable font |
| `@fontsource-variable/inter-tight` | ^5.1.0 | Self-hosted variable font |
| `@fontsource/jetbrains-mono` | ^5.1.0 | Self-hosted mono font |

**Dev dependencies:**

| Package | Version | Purpose |
| --- | --- | --- |
| `vite` | ^5.4.0 | Build tool + dev server |
| `@vitejs/plugin-react` | ^4.3.1 | React plugin |
| `typescript` | ^5.5.3 | Type-checking |
| `@types/react` · `@types/react-dom` | ^18.3.3 | React types |
| `autoprefixer` + `postcss` | latest | CSS pipeline |

**Explicitly NOT in:** Next.js · tRPC · TanStack Query · localStorage shim ·
analytics SDKs · third-party auth · CMS · serverless framework · WebSocket
client · service worker.

### 5.2 Folder layout (annotated)

```
agentic-os-demo/
├── index.html                          Vite entry · meta tags · root div
├── package.json                        Manifest (see 5.1)
├── tsconfig.json                       Strict TS · path alias @/*
├── tailwind.config.ts                  Full theme · palette · type · easing
├── postcss.config.js                   Tailwind + autoprefixer
├── vite.config.ts                      React plugin · @/ alias
├── public/
│   └── favicon.svg                     Oxblood "a" glyph
└── src/
    ├── main.tsx                        ReactDOM.createRoot · font imports · globals.css
    ├── App.tsx                         Router + AnimatePresence + Toaster + ErrorBoundary + overlays mount
    ├── styles/
    │   └── globals.css                 Tailwind base + .sr-only + paper-grain + .prose-editorial
    │
    ├── types/
    │   ├── index.ts                    v1 types (Workspace, Campaign, Target, etc.)
    │   └── v2.ts                       v2/v3 types (Agent, Notification, AuditEvent, etc.)
    │
    ├── lib/
    │   ├── cn.ts                       clsx + tailwind-merge wrapper
    │   ├── format.ts                   formatCurrency · formatPercent · formatRelative (date-fns)
    │   ├── toast.ts                    cappedToast wrapper (max-4 stack)
    │   └── mock/
    │       ├── eventBus.ts             Typed pub/sub (EVENTS constants + EventPayloads map)
    │       ├── scheduler.ts            Periodic + delayed + key-framed · visibility-API pause
    │       ├── service.ts              fakeDelay-backed plan/dispatch service
    │       ├── timings.ts              Single knob for all fake-delay durations
    │       └── data/                   21 seed files (see Part 6)
    │
    ├── store/
    │   ├── demoStore.ts                Persona + activeWorkspaceId
    │   ├── campaignStore.ts            Campaigns + approvals + status
    │   ├── notificationStore.ts        Notifications + unreadCount + actions
    │   ├── trayStore.ts                LongRunningTray items
    │   └── uiStore.ts                  Overlay open/close (palette/picker/help)
    │
    ├── layouts/
    │   ├── PublicShell.tsx             Top nav + outlet + footer (v3: wired Trust + Investors links)
    │   ├── AppShell.tsx                Sidebar + top bar with all "alive" widgets
    │   └── CampaignShell.tsx           Wraps app pages with stepper
    │
    ├── components/
    │   ├── primitives/                 Button · Card · Input · Badge · Avatar · Skeleton ·
    │   │                                ProgressStrip · StatusPip · EmptyState · ConfidenceBadge
    │   ├── motion/                     AnimatedCounter · RevealOnScroll · PageTransition ·
    │   │                                TypewriterText · EnvelopeFlight
    │   ├── nav/                        Wordmark · Stepper · BellFlyout
    │   ├── marketing/                  LiveTicker
    │   ├── campaign/                   IndiaMap · SlideThumbnail · BudgetMeter · ApolloCompareModal
    │   ├── agents/                     AgentBadge · AgentRail
    │   ├── sheet/                      SheetTable
    │   ├── presence/                   PresenceStack
    │   ├── palette/                    CommandPalette · PersonaPicker
    │   ├── help/                       HelpDrawer
    │   ├── briefing/                   MorningBriefingModal
    │   ├── tray/                       LongRunningTray
    │   └── error/                      ErrorBoundary
    │
    └── pages/                          32 page components (33rd is the catch-all)
        ├── Landing.tsx
        ├── Manifesto.tsx
        ├── Pricing.tsx
        ├── Onboarding.tsx
        ├── Trust.tsx                   [v3 NEW]
        ├── Investors.tsx               [v3 NEW]
        ├── CampaignHome.tsx
        ├── NewCampaign.tsx
        ├── PlanReview.tsx
        ├── Discovery.tsx
        ├── TargetList.tsx
        ├── TargetSheet.tsx             [v2 NEW]
        ├── TargetDetail.tsx
        ├── Rewrite.tsx
        ├── Compose.tsx                 [v2 NEW]
        ├── ApprovalReview.tsx
        ├── Dispatch.tsx
        ├── Inbox.tsx
        ├── HotLeadDrilldown.tsx        [v3 NEW]
        ├── Analytics.tsx
        ├── CampaignAudit.tsx           [v2 NEW]
        ├── KnowledgeGraph.tsx
        ├── Workspaces.tsx
        ├── SearchResults.tsx           [v2 NEW]
        ├── Notifications.tsx           [v2 NEW]
        ├── Templates.tsx               [v2 NEW]
        ├── SourceLibrary.tsx           [v2 NEW]
        ├── AgentTelemetry.tsx          [v3 NEW]
        ├── Team.tsx                    [v2 NEW]
        ├── Integrations.tsx            [v2 NEW]
        ├── Settings.tsx                [v2 NEW]
        └── NotFound.tsx
```

### 5.3 Build pipeline

  • **Dev:** `npm run dev` — Vite at port 5173 with HMR
  • **Build:** `npm run build` — runs `tsc -b` (project references type-check) then `vite build`
  • **Preview:** `npm run preview` — serve dist/
  • **Lint:** `npm run lint` — eslint (script defined but ESLint not installed; deferred to v3.1)

**Build artefacts:**
  • Single SPA · index.html + main JS bundle + CSS + font woffs
  • Production bundle ~1.1 MB raw → ~312 KB gzipped (v3 baseline)
  • react-force-graph-2d is in a separate chunk (~178 KB raw, ~58 KB gzip)
  • Code-splitting at route level is deferred to v3.1

### 5.4 TypeScript strictness

`tsconfig.json` flags:
  • `strict: true`
  • `noUnusedLocals: false` (allowed; not enforced)
  • `noUnusedParameters: false`
  • `noFallthroughCasesInSwitch: true`
  • `isolatedModules: true`
  • `noEmit: true`
  • `jsx: react-jsx`
  • `baseUrl: .` with `paths: { "@/*": ["src/*"] }`

Current TypeScript health: **clean** — `tsc -b --noEmit` returns 0 errors.
Two `any` casts (the lazy-loaded ForceGraph2D in KnowledgeGraph.tsx, and
generic event handlers) acknowledged in code comments.

### 5.5 Tailwind theme configuration

Defined in `tailwind.config.ts`. Extensions:

  • `colors` — all palette tokens from §4.1
  • `fontFamily` — display (Fraunces) / sans (Inter Tight) / mono (JetBrains Mono)
  • `fontSize` — display tokens · micro
  • `boxShadow` — sm / md / lg / xl / inset-soft / ring-berry
  • `borderRadius` — xs / sm / md / lg / xl
  • `transitionTimingFunction` — standard / emphasized / enter / exit
  • `transitionDuration` — instant / fast / base / slow / slower / cinematic
  • `maxWidth` — container-tight / prose / default / app / wide
  • `keyframes` — shimmer (1.4s loop) · pulseRing · caretBlink
  • `animation` — shimmer / pulse-ring / caret-blink

No Tailwind plugins beyond core (no @tailwindcss/forms, no @tailwindcss/typography).
The `.prose-editorial` class is hand-rolled in globals.css for the Manifesto.

---

## PART 6 — MOCK-DATA LAYER

Every seed file under `src/lib/mock/data/`. 21 files. Total ~4,295 lines.

### 6.1 Targets — the canonical 12 + narrative 511

**File:** `targets-kerala.ts` (1,137 lines · the largest seed)

12 hand-written, geographically plausible Kerala FSSAI organic-farm
operators. Each carries:
  • Full geography (city, state, country, lat, lng — for India map pins)
  • Industry classification ("Organic farming · Spices", "FPO · Banana + tubers", etc.)
  • Confidence score (0.81–0.94)
  • 3 evidence claims, each with at least 1 source URL, snippet (faux HTML),
    crawled-at timestamp, per-source extraction confidence
  • Contact: name, role, email, SMTP verified, LinkedIn URL
  • Risk check: DNC status, spam history, domain reputation, compliance regime
  • Email subject + preview line
  • 3 SlideRewrite objects (slides 4, 6, 8 — Value Prop, Case Study, Why Partner)

**Roster:**

| ID | Name | City, state | Industry | Confidence |
| --- | --- | --- | --- | --- |
| t-aranyam-001 | Aranyam Organic Farms Pvt Ltd | Wayanad, Kerala | Organic farming · Spices | 0.94 |
| t-kuttanad-002 | Kuttanad Agri Collective | Alappuzha, Kerala | Organic farming · Rice | 0.91 |
| t-westernghats-003 | Western Ghats Spice Collective | Idukki, Kerala | Organic farming · Mixed spices | 0.89 |
| t-attappadi-004 | Attappadi Hill Farmers Federation | Palakkad, Kerala | Tribal cooperative · Millets | 0.87 |
| t-malabar-005 | Malabar Coast Cashew Exporters Co-op | Kollam, Kerala | Processing · Cashews | 0.92 |
| t-palakkad-006 | Palakkad Heritage Rice FPO | Palakkad, Kerala | FPO · Heritage rice | 0.88 |
| t-vaikom-007 | Vaikom Coconut Producer Company | Kottayam, Kerala | FPC · Coconut products | 0.86 |
| t-wynad-008 | Wayanad Coffee & Cardamom Estate | Wayanad, Kerala | Estate · Coffee + cardamom | 0.93 |
| t-nilambur-009 | Nilambur Teak & Spice Producers | Malappuram, Kerala | Forest-adjacent · Spices | 0.83 |
| t-thrissur-010 | Thrissur Organic Banana FPO | Thrissur, Kerala | FPO · Banana + tubers | 0.81 |
| t-kannur-011 | Kannur Coir & Coconut Federation | Kannur, Kerala | Cooperative · Coir + coconut | 0.85 |
| t-ekm-012 | Kochi Spice & Tea Trading Co-op | Ernakulam, Kerala | Trading cooperative · Spices + tea | 0.90 |

The narrative `targetCountDisplay = 511` lives on the campaign object;
discovery completion shows 511, sheet view header says "511 targets · 487
high-confidence." The renderable 12 carry the demo; the 511 carries the
pitch claim.

### 6.2 Campaigns — c1 + two historical

**File:** `campaigns.ts` (69 lines)

Three campaign objects on the Studio 31 workspace:

  **c1 — Kerala FSSAI organic farms** (the canonical demo campaign)
    Prompt: "Find organic farms in Kerala with FSSAI export certifications…"
    ICP: Kerala · FSSAI Tier-2/3 export · APEDA / Spices Board listed
    Status: draft (advances through the demo)
    targetCountDisplay: 511
    Attached deck: Studio31_Partnership_Deck.pptx

  **c-prev-1 — DPIIT hardware incubators** (historical, status: live)
    Prompt: "DPIIT-recognized hardware incubators in tier-2 Indian cities"
    targetCountDisplay: 218
    Used to populate Campaign Home with non-default rows.

  **c-prev-2 — UP NGOs · water sanitation · FCRA-cleared** (historical, status: complete)
    Prompt: "NGOs in Uttar Pradesh focused on water sanitation registered under FCRA"
    targetCountDisplay: 234
    Used to populate Campaign Home and demonstrate the "complete" status pill.

### 6.3 Plans — three prompt categories

**File:** `plans.ts` (198 lines)

Three full PlannerOutput objects: `PLAN_KERALA_FSSAI`, `PLAN_VC_CLIMATE`,
`PLAN_NGO_WATER`. Each has:
  • estimatedTargets (511, 142, 234)
  • estimatedCostUsd ($14.20, $7.40, $9.80)
  • estimatedRuntimeMin (12, 5, 7)
  • confidenceFloor (≥ 0.82, 0.84, 0.81)
  • locks (slide 7 + slide 9 for FSSAI, etc.)
  • compliance regimes (DPDP / CAN-SPAM / GDPR / CASL)
  • subQueries (5 each, with 2–4 sources per sub-query, each source having
    URL, expected count, last-successful-crawl timestamp, extraction success rate)

The `service.ts::planCampaign` switches on prompt category (heuristic
substring match) and returns the right plan object.

### 6.4 Replies — 10 seeded + 5 streamed

**File:** `replies.ts` (191 lines)

10 seeded replies tied to specific targets:
  • r-001 · Aranyam · positive · 0.97 · hot lead
  • r-002 · Kuttanad · positive · 0.94 · hot lead
  • r-003 · Western Ghats · objection (soft, Q3 re-engage)
  • r-004 · Malabar Coast · referral (named replacement contact)
  • r-005 · Wayanad Coffee · positive · 0.92
  • r-006 · Attappadi · objection (procedural delay)
  • r-007 · Kochi Spice & Tea · positive · 0.93
  • r-008 · Vaikom Coconut · not-interested (existing contract)
  • r-009 · Palakkad Heritage · positive · 0.91
  • r-010 · Nilambur · oof (out-of-office)

Plus 5-event INBOX_REPLY_STREAM that fires on /inbox mount via the
scheduler — toasts arrive at 4s, 9s, 16s, 23s, 31s after page load.

The campaign's narrative reply count is 42 (KPI strip). Surfaced count is 10.

### 6.5 Workspaces — 18 client portfolio

**File:** `workspaces.ts` (64 lines)

18 workspace objects representing Maya's agency client portfolio:
  ws-studio31 (Maya's own) + ws-c1..ws-c17 (17 client workspaces).

Each has:
  • client name, industry, plan, region
  • brand voice + capabilities + colours
  • asset (filename, slides, sizeBytes)
  • kpis30d (campaigns, replies, hot leads)
  • status ('active' | 'setup')
  • replyTrend (14-day sparkline data)

Client names: Anvaya Foods, Sahara Mills, NorthStar Capital, Aithilya Ventures,
Tata Trusts CSR, Genesis Edu Foundation, Bharat Forge Logistics, Karuvarakundu
Co-op, KEN Holdings, Suvarna Healthcare, GreenLine Materials, Akar EdTech,
Citadel Manufacturing, Adani Wilmar Specialty, Kerala Spices United, Reverie
Hospitality, CleanCharge Networks.

### 6.6 Knowledge graph — 628 visible / 5,127 narrative

**File:** `knowledgeGraph.ts` (83 lines)

`generateKnowledgeGraph()` produces a deterministic graph via a seeded RNG
(seed = 42):
  • 8 vertical nodes (Agri-cooperatives, NGOs, Hardware startups,
    Manufacturing, Healthcare, FinTech, Education, Logistics)
  • 20 source nodes (FSSAI, APEDA, indianspices.com, organic.kerala.gov.in, etc.)
  • 600 org nodes (rendered to canvas; perf cap)
  • Edges connect each org to its vertical + 1–2 sources

Each org node has:
  • label "Entity {i+1}"
  • weight 4–11
  • vertical (random)
  • geography (Kerala / Karnataka / Maharashtra / Tamil Nadu / Uttar Pradesh / Gujarat)
  • lastRefresh ("1 day ago" / "2 days ago" / "5 days ago" / "2 weeks ago")
  • refCount (1–12)
  • confidence (0.7–1.0)
  • **firstCrawledMonthsAgo (0–12)** — used by the time-slider

The narrative `totalEntities = 5127` lives in the metrics object; the
canvas shows the 600 visible + sources + verticals = 628 nodes.

Metrics: cacheHitRate 0.174, meanCostPerTargetUsd $0.038, 147 source-reliability rules learned, 23 countries indexed.

### 6.7 Agents — 10 named

**File:** `agents.ts` (144 lines)

10 Agent objects with full telemetry:

| ID | Label | Tag | Status (initial) | Avg confidence | Avg latency | 30d uptime |
| --- | --- | --- | --- | --- | --- | --- |
| planner | Planner Agent | PLAN | idle | 0.94 | 280ms | 99.97% |
| crawler-1 | Crawler-1 | CR-1 | working | 0.96 | 1.2s | 99.91% |
| crawler-2 | Crawler-2 | CR-2 | working | 0.93 | 1.8s | 99.88% |
| crawler-3 | Crawler-3 | CR-3 | idle | 0.91 | 2.4s | 99.99% |
| extractor | Extractor Agent | EXT | working | 0.89 | 140ms | 99.99% |
| profiler | Profiling Agent | PROF | working | 0.86 | 420ms | 99.97% |
| scorer | Scoring Agent | SCORE | idle | 0.92 | 80ms | 99.99% |
| validator | Validator Agent | VAL | idle | 0.91 | 180ms | 99.99% |
| composer | Composer Agent | COMP | idle | 0.88 | 1.4s | 99.95% |
| dispatcher | Dispatcher Agent | DISP | idle | 0.99 | 80ms | 99.99% |

Each agent has a `description` field used as the AgentTelemetry card body.
Each has `lastAction` text + lastActionAt timestamp.

`AGENT_COLOR_TAG` maps each tag to a Tailwind text class for log-line
prefix colours (PLAN = berry-200, CR-1 = success-100, etc.).

### 6.8 Notifications — 10 seed + reply-stream pool

**File:** `notifications.ts` (197 lines)

10 seed Notification objects covering the 5 types (agent / system / reply
/ team / billing) and 4 severities (info / success / warn / error). 4 of
the 10 are unread on first load — sets the bell badge to 5 (one is the
welcome).

Plus `INBOX_REPLY_STREAM` — 5 events scheduled to fire after /inbox mount
at 4s / 9s / 16s / 23s / 31s. Each event creates a Notification on emit:
  • Wayanad Coffee & Cardamom Estate · positive · 0.92
  • Kochi Spice & Tea Trading · positive · 0.93
  • Western Ghats Spice Collective · objection · Q3 re-engage
  • Palakkad Heritage Rice FPO · positive · 0.91
  • Malabar Coast Cashew Co-op · referral

### 6.9 Team — 5 members, 5 roles

**File:** `team.ts` (56 lines)

  | Member | Role | Currently on | Last active |
  | --- | --- | --- | --- |
  | Maya Iyer | Owner | (you) | 0m ago |
  | Priya Sharma | Manager | /app/campaign/c1/rewrite | 4m ago |
  | Arjun Nair | Strategist | /app/campaign/c1/targets | 18m ago |
  | Kavya Reddy | Coordinator | /app | 2h ago |
  | Rohan Verma | Reviewer | /app/campaign/c1/inbox | 5m ago |

`TEAM_OTHERS = TEAM without Maya` — used by the PresenceStack.
`ROLE_PERMISSIONS` matrix per role — used by Team page hover tooltip.

### 6.10 Audit — 17 events

**File:** `audit.ts` (211 lines)

17 AuditEvent objects covering the c1 campaign lifecycle:
  • a-001 · Maya · plan · "Created campaign"
  • a-002 · Planner Agent · plan · "Plan compiled · 5 sub-queries · 12 sources · $14.20"
  • a-003 · Maya · approval · "Approved plan ($14.20)"
  • a-004 · Crawler-1 · discovery · "GET apeda.gov.in → 200 OK · 38 records"
  • a-005 · Crawler-2 · discovery · "GET fssai.gov.in → 200 OK · 62 records"
  • a-006 · Extractor Agent · discovery · "Deduplicated · 7 merged"
  • a-007 · Profiling Agent · discovery · "Aranyam · evidence packet built"
  • a-008 · Scoring Agent · discovery · "Confidence raised 0.91 → 0.94 for Aranyam"
  • a-009 · Validator Agent · discovery · "Cross-referenced 11 sources · 0 conflicts"
  • a-010 · Priya · comment · "Commented on Aranyam"
  • a-011 · Arjun · edit · "Edited rewrite slide 4 for Aranyam"
  • a-012 · Composer Agent · edit · "Generated 3 variants per target · 36 drafts"
  • a-013 · Maya · approval · "Approved 511 messages for dispatch"
  • a-014 · Dispatcher Agent · dispatch · "Pre-flight 7/7 passed"
  • a-015 · Dispatcher Agent · dispatch · "Dispatched 511 messages · throttle 80/hr"
  • a-016 · Profiling Agent · reply · "Aranyam classified · positive · 0.97"
  • a-017 · Profiling Agent · reply · "Kuttanad classified · positive · 0.94"

Each event has a structured `payload` object that is rendered as
expandable JSON in the audit page.

### 6.11 Integrations — 14 connectors

**File:** `integrations.ts` (25 lines)

  CRM (5): HubSpot ✓, Salesforce, Pipedrive, Attio ✓, Folk
  Calendar (4): Cal.com ✓, Calendly, Google Calendar, Microsoft 365
  Email (5): Gmail ✓, Outlook, SendGrid, Postmark, Custom SMTP

Connected (4): HubSpot, Attio, Cal.com, Gmail. Each shows `lastSyncAt`
and a `metricsLine` ("11 campaigns · 142 contacts", "studio31.in · 94/100
reputation", etc.).

### 6.12 Templates — 8 saved

**File:** `templates.ts` (103 lines)

  1. Kerala FSSAI · Distribution Partnership (workspace · 6 uses)
  2. Climate-tech Seed VCs · Founder Memo (private · 3 uses)
  3. FCRA NGOs · CSR Outreach (workspace · 4 uses)
  4. DPIIT Hardware Incubators · Co-investment (workspace · 2 uses)
  5. Spice Board · Export Partnership (workspace · 5 uses)
  6. Wayanad Cluster Re-engage · Q3 (workspace · 2 uses)
  7. Pharma SMBs · Compliance Briefing (workspace · 1 use)
  8. EdTech B2B · Pilot Programme (private · 0 uses)

Each has a prompt, ICP summary, default tone, locked sections,
sharedWith (private/workspace), usageCount, lastEditedAt.

### 6.13 Sources library — 20 active + 2 excluded

**File:** `sources-library.ts` (266 lines)

20 active SourceLibraryEntry rows + 2 excluded (zoominfo.com,
apollo.io · explicitly policy-excluded with `learnedRules` explaining why).

Each active source has:
  • url · vertical · geography
  • reliability score (0.84–0.96) and reliabilityTrend (-0.06 to +0.06)
  • coverage (entity count contributed: 3–148)
  • lastCrawlAt / lastReliabilityChangeAt timestamps
  • status: active / excluded / monitoring
  • learnedRules array of 1–2 rule strings

Used by /app/sources to render the main table.

### 6.14 Variants — 36 mock email bodies

**File:** `variants.ts` (51 lines, generated per-target via `buildVariants`)

For each of the 12 Kerala targets, 3 variants are built deterministically:
  A · "Cluster-led" — leads with geography cluster
  B · "Credential-led" — leads with FSSAI Tier-3 + Spices Board tenure
  C · "Case-study-led" — leads with Whole Foods reference

Each variant has subject + body + deliverabilityScore (84–89/100) +
readingTimeSec + a breakdown object (sender reputation, subject analysis,
body content scan, spam triggers, link safety).

Total: 12 × 3 = 36 email bodies generated by the helper.

### 6.15 Reasoning traces — Planner Agent considerations

**File:** `reasoning-traces.ts` (34 lines)

Three ReasoningTrace objects, one per prompt category:
  • kerala-fssai · 4 numbered considerations (APEDA/FSSAI priority,
    ZoomInfo exclusion, page budgeting, Crawler-3 backup)
  • vc-climate · 4 considerations (Tracxn / YC priority, Crunchbase lag,
    page budgeting, AngelList parallel scan)
  • ngo-water · 4 considerations (Darpan / FCRA priority, cross-reference
    for expired FCRA, 12A/80G page budgeting, entity-resolution allocation)

Rendered on /app/campaign/:id/plan in the "How the Planner thought about
this" panel.

### 6.16 Discovery log — ~80 streaming lines

**File:** `discovery-log.ts` (58 lines, but the array is ~45 events that
stream over 12s)

Each LogLine has:
  • tag (PLANNER / CRAWLER-1 / CRAWLER-2 / EXTRACT / PROFILE)
  • text (the human-readable log message)
  • delayMs (the gap before this line appears, relative to previous)

v3 inserted the rate-limit recovery sequence:
  • [CRAWLER-2] GET indianspices.com/export/registered-exporters?state=kerala
  • [CRAWLER-2] **429 Too Many Requests · backing off 4s · re-queued**
  • [PROFILE] Kuttanad Agri Collective · evidence packet built
  • [CRAWLER-1] 200 OK · 62 records parsed · 2.0s
  • [EXTRACT] source-reliability score for apeda.gov.in: 0.96 (Q1)
  • [CRAWLER-2] **resumed · 26 records parsed · backoff cleared**

These 3 added lines turn Discovery from "always succeeds" to "handles
real-world conditions."

### 6.17 Source-rules — 6 learned rules

**File:** `source-rules.ts` (73 lines)

6 LearnedRule objects, each:
  • agent (Scoring / Validator / Profiling)
  • daysAgo (2 / 4 / 6 / 8 / 11 / 14)
  • headline (e.g. "FSSAI Tier-3 implies export-grade")
  • body (~2-sentence explanation)
  • validationsCount (7 to 134)
  • confidence (0.84 to 0.96)
  • appliesTo ("Agri · India" / "NGOs · India" / etc.)

Rendered on /app/sources in the "Rules learned · this week" section.

### 6.18 Customer-activity — 25 ticker events

**File:** `customer-activity.ts` (29 lines)

25 single-line activity events for the LiveTicker on Landing:
  "14 campaigns running right now"
  "Anvaya Foods dispatched 412 messages · 8s ago"
  "Sahara Mills got a hot lead · 31s ago"
  ...etc.

LiveTicker shows 1 primary + 2 secondary lines, cycles every 4.5s.

### 6.19 Lead outcomes — 2 hot-lead full timelines

**File:** `lead-outcomes.ts` (234 lines)

The v3 customer-outcome data. Two hot leads:

  **LEAD_ARANYAM** (r-001)
    Status: meeting-booked
    Variant used: A (Cluster-led)
    Deliverability: 87/100
    Reply confidence: 0.97
    Meeting: Thursday 4pm IST, 30 min, Cal.com
    Next action: Send certificate-of-analysis docs by Wednesday
    HubSpot: c1-aranyam-001 · Qualified · Discovery scheduled
    5 timeline events from "Outreach sent · Today 14:32 IST" to "Deal forecast · Now"
    3 ROI scenarios: Best $800K LTV / Expected $480K / Worst $200K

  **LEAD_KUTTANAD** (r-002)
    Status: meeting-booked
    Variant used: B (Credential-led)
    Deliverability: 89/100
    Meeting: Thursday 5pm IST
    HubSpot: c1-kuttanad-002
    5 timeline events
    3 ROI scenarios: Best $420K / Expected $250K / Worst $80K

`CAMPAIGN_TOTAL_COST_USD = 168.52` — used as the denominator for the
ROI multiple calculation on the drilldown.

### 6.20 Morning briefing — 3 events + 2 suggestions

**File:** `morning-briefing.ts` (67 lines)

Static MORNING_BRIEFING object:
  Stats:
    newReplies: 47
    hotLeads: 6
    newEntities: 11
    overnightRuntimeMs: 7m 14s
  Events (3):
    09:24 — Reply from Aranyam · 0.97 (mail icon)
    04:11 — Crawler-2 indexed 89 new entities from APEDA TraceNet (globe icon)
    02:38 — Scoring Agent learned a new reliability rule (brain icon)
  Suggestions (2):
    "Reply to Aranyam?" → /app/campaign/c1/inbox
    "Re-engage Western Ghats?" → /app/templates

### 6.21 Analytics — campaign funnel + ROI

**File:** `analytics.ts` (41 lines)

ANALYTICS_C1 object:
  sent: 511 · delivered: 507 · opened: 286 · replied: 42 · meetings: 12
  pipelineUsd: $1,920,000 · costPerMeetingUsd: $5.14
  sourcePerf: 5 rows (apeda → 148 · fssai → 119 · etc.)
  funnel: 5 rows (Sent · Delivered · Opened · Replied · Meeting booked)

Plus COST_DEFLATION array — 13 monthly points from Mar 2023 ($30/Mtok)
to Mar 2026 ($0.22/Mtok), with 4 annotated points (GPT-4 launch, Claude
Sonnet, Gemini Flash, DeepSeek V3.2). Used on the Manifesto page chart.

---

## PART 7 — STATE MANAGEMENT  (5 Zustand stores)

All state is in-memory. Reset is a deliberate UX feature, not a bug.

### 7.1 demoStore

**File:** `store/demoStore.ts` (22 lines)

```typescript
interface DemoState {
  persona: Persona              // 'maya' | 'aarav' | 'diya'
  activeWorkspaceId: string
  setPersona: (p) => void
  setActiveWorkspace: (id) => void
  reset: () => void
}
```

Initial state: `persona='maya'`, `activeWorkspaceId='ws-studio31'`.
The persona switcher (⌘P) updates this. The workspace switcher in the
sidebar header opens the persona picker.

### 7.2 campaignStore

**File:** `store/campaignStore.ts` (65 lines)

```typescript
interface CampaignState {
  campaigns: Record<string, Campaign>
  order: string[]              // display order on /app
  setStep: (id, step) => void
  setStatus: (id, status) => void
  setApproval: (id, targetId, state) => void
  approveAll: (id) => void
  setTargets: (id, targets) => void
  addCampaign: (c) => void
  resetCampaign: (id) => void
  reset: () => void
}
```

Seeded from SEED_CAMPAIGNS at mount. `approveAll` writes
`{status: 'approved', approvedAt}` for every target in the campaign;
used by the Review page to bulk-approve.

### 7.3 notificationStore

**File:** `store/notificationStore.ts` (40 lines)

```typescript
interface NotificationState {
  notifications: Notification[]
  unreadCount: () => number      // derived selector
  add: (n) => void               // also fires eventBus.NOTIFICATION_EMITTED
  markAsRead: (id) => void
  markAllAsRead: () => void
  archive: (id) => void
  reset: () => void
}
```

Seeded from SEED_NOTIFICATIONS. Adding a notification fires the event
bus so toast/bell-badge can pick it up.

### 7.4 trayStore

**File:** `store/trayStore.ts` (32 lines)

```typescript
interface TrayState {
  items: TrayItem[]
  add: (item) => void            // also fires TRAY_ITEM_ADDED
  update: (id, partial) => void  // for progress updates
  complete: (id) => void         // also fires TRAY_ITEM_COMPLETED
  dismiss: (id) => void
  reset: () => void
}
```

Used by:
  • Dispatch page — docks a tray item with live progress updates
  • Sheet export modal — adds a tray item for the 2.4s export job
  • Bulk re-research on Sheet — adds a tray item
  • Source Library re-index — adds a tray item
  • Integration connect wizard — adds a 4-stage tray item

### 7.5 uiStore

**File:** `store/uiStore.ts` (21 lines)

Open/close state for the three global overlays:

```typescript
interface UiState {
  commandPaletteOpen: boolean
  personaPickerOpen: boolean
  helpDrawerOpen: boolean
  setCommandPalette / setPersonaPicker / setHelpDrawer
  reset()
}
```

Why a separate store: avoids prop drilling, lets the AppShell keyboard
shortcuts toggle them globally regardless of which route is active.

### 7.6 In-memory rule

**No localStorage. No sessionStorage. No IndexedDB. No cookies.**

Browser refresh resets the demo to seed state. This is correct behaviour
for a sandboxed demo — investors viewing the link should see the same
initial state every time.

### 7.7 Reset semantics

`⌘.` (or sidebar "Reset demo" button) calls all five `.reset()` methods +
`scheduler.cancelAll()` + navigates to `/`. The Morning Briefing flag
(session-scoped via `let briefingShown = false` outside the component)
is reset by full page reload, not by ⌘. — design choice so the
presenter sees the briefing only once per session, even after resets.

The Knowledge Graph intro flag (`kgIntroPlayed`) is the same — once-per
session.

---

## PART 8 — THE REALISM ENGINE

### 8.1 Five principles of "feeling real"

These principles govern every decision in v2+ surfaces. Restated here
because they apply across all parts.

  **1. The page is never still.**
  Every page has at least one visibly progressing element. Heartbeat
  tick. Last-synced increment. Agent rail status pulse. Stillness reads
  as broken.

  **2. Every action has a staged consequence.**
  Major actions never resolve instantly. They optimistically update,
  toast, run a visible multi-stage pipeline (180–600ms per stage),
  deliver a result with arrival animation, and increment bell/audit.

  **3. Named agents, not "the AI".**
  Every autonomous action is attributed to one of the 10 named agents.
  "Planner Agent decomposed the prompt" not "AI analysed your request."
  The product never says "AI."

  **4. Time is visible.**
  Three timestamps surface on every data unit: last_crawled,
  last_verified, last_edited. Investors implicitly trust legible
  temporal provenance.

  **5. Result-delivery is a moment.**
  Artefacts arrive with intent: sheets fill left-to-right (column-by-
  column, 80ms stagger), dossiers scale-in, drafts type-in, dispatch
  envelopes fly. Never silent body swaps.

### 8.2 The event bus

**File:** `lib/mock/eventBus.ts` (82 lines · typed pub/sub)

Strongly typed `EventPayloads` map. 14 event names exported as
`EVENTS.*` constants:

```typescript
EVENTS.NOTIFICATION_EMITTED      // payload: { notification }
EVENTS.AGENT_STATUS_CHANGED      // payload: { agentId, oldStatus, newStatus }
EVENTS.COMPILE_STAGE_ADVANCED    // payload: { compileKey, stageIndex, label }
EVENTS.PRESENCE_UPDATED          // payload: { userId, route }
EVENTS.REPLY_ARRIVED             // payload: { replyId }
EVENTS.TEMPLATE_SAVED            // payload: { templateId }
EVENTS.AUDIT_EVENT_EMITTED       // payload: { event }
EVENTS.TRAY_ITEM_ADDED           // payload: { item }
EVENTS.TRAY_ITEM_UPDATED         // payload: { id }
EVENTS.TRAY_ITEM_COMPLETED       // payload: { id }
EVENTS.HEARTBEAT_TICK            // payload: { activeAgents }
EVENTS.COMMAND_PALETTE_TOGGLE    // payload: { open }
EVENTS.PERSONA_PICKER_TOGGLE     // payload: { open }
EVENTS.HELP_DRAWER_TOGGLE        // payload: { open }
```

API: `on(event, handler) → unsubscribe`, `emit(event, payload)`,
`once(event, handler)`, `clear()`.

### 8.3 The scheduler

**File:** `lib/mock/scheduler.ts` (135 lines)

Three task types:
  • `schedulePeriodic(intervalMs, taskFn, jitterMs?) → cancelFn`
  • `scheduleOnce(delayMs, taskFn) → cancelFn`
  • `runKeyframed(events: { delayMs, fn }[]) → cancelFn`

v3 addition: pauses periodics on `document.visibilitychange`. When the
tab is hidden, all periodic timers are cancelled. On visible-again,
they resume (no catch-up; just resume from current state).

**Periodic tasks registered:**
  • AppShell — heartbeat tick (4s, brightens berry dot when ≥ 1 agent working)
  • AppShell — last-synced increment (10s)

**Key-framed tasks:**
  • Discovery — 45-line agent log stream over 12s
  • Inbox — 5-event reply-arrival stream at 4s/9s/16s/23s/31s
  • Dispatch — 8s worth of tray progress updates
  • Various tray jobs (sheet export · re-research · integration connect · re-index source)

### 8.4 Heartbeat tick + last-synced + presence drift

Three "alive surface" patterns surfaced in the AppShell top bar:

  **Heartbeat tick (`AppShell.tsx:onKey` ... `schedulePeriodic(4000, ...)`)**
  Every 4 seconds, the berry-600 dot brightens to scale-125 for 1.2s
  then returns. Only visible when at least one agent has status='working'.
  Caption: "{n} working".

  **Last-synced indicator**
  Every 10s, the displayed seconds increment. Resets to 0 on actual
  store mutation (planned for v3.1; current implementation is
  monotone increment, which is the v2 baseline).

  **Presence drift (deferred to v3.1)**
  The spec called for one teammate to "drift" between routes every 12s.
  Currently teammates have static `currentRoute` values. Time-budget
  trade-off.

### 8.5 The compile-stage pattern

A reusable visual pattern: a horizontal 4px progress strip + named
stages + post-completion toast. Deployed in 6 places:

  | Location | Stages |
  | --- | --- |
  | Onboarding step 4 finish | Indexing slides → Detecting locks → Building source map → Ready |
  | New Campaign CTA | Parsing intent → Mapping sources → Estimating compute → Compiling plan |
  | Plan approval | Validating plan parameters (single 600ms stage) |
  | Discovery end | Cross-referencing 11 sources → Resolving duplicates → Computing per-target confidence → Sheet ready |
  | Approval pre-flight | DNS → SPF/DKIM/DMARC → SMTP warm-up → Content scan → Recipient scrub → Throttle → Idempotency (7 stages) |
  | Sheet export | Compiling sheet → Materialising columns → Compressing (3 stages) |

The Discovery compile banner is the most visible; appears at ~85% of
runtime as a parchment Card overlay near the bottom of the page.

### 8.6 Friction-surface latencies

All tunable from `lib/mock/timings.ts`:

| Constant | Value | Used by |
| --- | --- | --- |
| DISCOVERY_TOTAL_MS | 12000 | Full Discovery simulated runtime |
| DISCOVERY_LINES_PER_8S | 80 | Log line density |
| REWRITE_CPS | 36 | Typewriter chars/sec on Rewrite |
| REWRITE_SECTIONS | 3 | Slides 4, 6, 8 |
| REWRITE_SECTION_DELAY_MS | 200 | Inter-section delay |
| DISPATCH_TOTAL_MS | 4000 | Envelope cinematic duration |
| ONBOARD_DELAY_MS | 1600 | Final onboarding compile |
| PLAN_DELAY_MS | 1200 | planCampaign latency |
| APPROVE_PLAN_MS | 600 | approvePlan latency |
| APPROVE_ALL_MS | 800 | approveAll latency |
| FETCH_TARGETS_MS | 300 | (unused; for parity) |
| FETCH_INBOX_MS | 400 | (unused; for parity) |
| FETCH_KG_MS | 250 | (unused; for parity) |

Beyond constants, ad-hoc latency floors live in component code:
  • Inline cell edit → "Saving" → "Saved 0s ago" : 220ms
  • Re-research selected (bulk) : 1.2s + 1.2s + 1s = 3.4s
  • Export sheet : 2.4s
  • Integration connect : 1.8s
  • Re-index source : 2.6s
  • Approve plan → discovery navigation : 600ms

### 8.7 Anti-patterns avoided

Documented for future maintainers:

  ❌ No "Loading…" labels anywhere — always named, e.g. "Compiling sheet"
  ❌ No real WebSocket or polling — there is no backend
  ❌ No more than 4 stacked toasts (capped via `cappedToast`)
  ❌ No more than 3 "alive" cues on one page
  ❌ No emoji
  ❌ Never animate width / height / top / left — only transform / opacity
  ❌ No sound / audio
  ❌ No real client-side analytics

---

## PART 9 — MULTI-AGENT SIMULATION

### 9.1 Agent roster

See Part 6.7 for the full data manifest. Repeated here for narrative:

The platform's autonomous workflow is performed by 10 named agents.
Each has a tag (3-letter code shown in the activity log), a colour
tone, and a behavioural profile.

  **PLAN — Planner Agent**
  Decomposes prompts into sub-queries and source priorities. Visible
  on /plan (reasoning trace) and at start of /discovery. Idle most
  of the time; emits ~5–8 log lines per campaign.

  **CR-1 — Crawler-1**
  Primary HTTP fetcher. APEDA, FSSAI, Spices Board. Active throughout
  Discovery, emitting GET requests with response codes and parse counts.

  **CR-2 — Crawler-2**
  Parallel fetcher. Targets indianspices.com, organic.kerala.gov.in,
  nabard.org. In v3, visibly hits a 429 rate-limit at ~2-3s into the
  log stream, backs off 4s, resumes.

  **CR-3 — Crawler-3**
  Backup fetcher. Mostly idle in the default flow; visible but quiet.
  Used to demonstrate "we have headroom" capacity claim.

  **EXT — Extractor Agent**
  Normalises raw HTML into structured entity records. Handles
  deduplication ("7 dupes merged"). 140ms avg latency.

  **PROF — Profiling Agent**
  Builds evidence packets per entity with source citations. 420ms avg.
  This is the agent named in the Hot-Lead Drilldown ("Profiling Agent
  classified Aranyam · positive intent · 0.97").

  **SCORE — Scoring Agent**
  Computes per-target confidence and per-source reliability scores.
  Emits ~5–8 log lines per campaign. Source of the "rules learned"
  feed on /app/sources.

  **VAL — Validator Agent**
  Cross-references claims; flags suspicious data. Quiet.

  **COMP — Composer Agent**
  Generates email variants. Active during /compose mount — emits 3
  variants per target visibly over 3.2s.

  **DISP — Dispatcher Agent**
  Routes safe-throttled sends. Handles DNS/DKIM/DMARC checks.
  Active during /review pre-flight and /dispatch cinematic.

### 9.2 Agent communication patterns

Three patterns visible in the Discovery log:

  **Handoff** (most common)
  `[CRAWLER-1] 200 OK · 38 records parsed · 1.2s` → next line `[EXTRACT] normalizing 38 entities`
  The activity log shows the work flowing from one agent to the next.

  **Conflict** (rare; v3 polish addition)
  `[VAL] flagged: FSSAI Tier-3 issue date appears > licence validity period`
  Then later: `[PROFILE] re-verified Aranyam · evidence-3 corrected`

  **Deferral** (the v3 rate-limit recovery)
  `[CR-2] 429 Too Many Requests · backing off 4s · re-queued`
  Then later: `[CR-2] resumed · 26 records parsed · backoff cleared`

### 9.3 Agent activity log format

Each LogLine in `discovery-log.ts`:

```
[TAG]   <action text>   <optional result summary>
```

  • TAG: 3–9 chars, uppercase, in agent-specific colour (per
    `AGENT_COLOR_TAG` in agents.ts)
  • Action text in cream-100/0.95 alpha
  • Lines stream in with `delayMs` between them (range 80–460ms)
  • Total ~45 events streaming over 12 seconds

The Discovery page reads `DISCOVERY_LOG` and uses `useEffect` +
recursive `setTimeout` to stream lines into a state array, then auto-
scrolls a mask-image-gradient log viewer.

### 9.4 Visible coordination moments

Three deliberate "see the agents coordinate" beats:

  **Beat 1 — Discovery start (T+0.4s)**
  Planner emits "decomposed prompt → 5 sub-queries, 12 sources"
  Then CR-1 + CR-2 start parallel GET requests.
  Visual: AgentRail badges PLAN goes idle, CR-1 + CR-2 light to working.

  **Beat 2 — Rate-limit recovery (T+2-3s)**
  CR-2 hits 429. Status flips to warn (backing-off). 4s later, resumes.
  Visual: CR-2 status pip warn-600 → success-600.
  Narrative: "the platform handles real-world conditions."

  **Beat 3 — Profiling at scale (T+5-9s)**
  PROFILE emits 12 packet-built lines, one per Kerala target.
  Visual: India map dots ripple in lockstep.

### 9.5 Failure recovery — the CR-2 sequence

The single most important v3 narrative addition. Three lines inserted
into the Discovery log:

```
[CRAWLER-2]  GET indianspices.com/export/registered-exporters?state=kerala
[CRAWLER-2]  429 Too Many Requests · backing off 4s · re-queued      ← warn tag
...other agents continue...
[CRAWLER-2]  resumed · 26 records parsed · backoff cleared           ← success tag
```

Total visible duration: ~5 seconds.

**Why it matters:** every other Discovery line shows success. A demo
that never fails reads as toy. One visible-and-recovered failure makes
the engine read as production software.

### 9.6 Confidence calibration

Each agent has `avgConfidence`, `avgLatencyMs`, `uptime30d` on its
data object — surfaced in:
  • /app/agents (Agent Telemetry page) — 3-column grid showing all three
  • /app/help → Status tab — per-subsystem uptime
  • Tooltip on hover of AgentBadge (planned · v3.1)

Range: avgConfidence 0.86 (Profiler) to 0.99 (Dispatcher);
avgLatency 80ms (Scoring) to 2.4s (CR-3); uptime 99.88% (CR-2) to
99.99% (multiple agents).

These numbers are deterministic seed values, not computed. They sell
the "we have a status page like a real product" feel.

---

## PART 10 — PAGE-BY-PAGE BLUEPRINT

This is the core reference section. Each of 33 routes documented in
depth. Read the relevant subsection before editing that page.

### 10.1 /  ·  Landing

**Source:** `pages/Landing.tsx` (358 lines)
**Shell:** PublicShell
**Demo position:** T+0:00 to T+0:30 (cold open)

**Purpose:** Establish the System-of-Execution thesis in one sentence
and route the viewer into the live demo within 30 seconds.

**Sections (top to bottom):**

  1. **Hero** (oxblood-800 full-bleed, 100vh on xl)
     - Eyebrow micro: "AGENTIC RELATIONSHIP OS"
     - Display-2xl: "One prompt. The entire campaign."
     - Body-lg: "Autonomous research across the open web. Per-target proposals rewritten section by section…"
     - CTA row: [Launch the demo · berry-600] [See the manifesto · ghost]
     - Right column: agent ticker cycling 12 mono lines every 3.2s

  2. **Stat strip** (cream-100, 4 columns, scroll-into-view counters)
     - 511 organisations researched per campaign
     - 0 of those exist in Apollo
     - 3 h 12 m median runtime
     - 85% per-target proposal gross margin

  3. **Problem triad** (cream-50, 3 large numerals 01/02/03)
     - 01 Five-tool fragmentation ($220K–$350K/yr)
     - 02 The invisible long tail (71.6M MSMEs, 265K NGOs)
     - 03 The proposal personalisation gap

  4. **Phase flow** (cream-100, 4 cards in a row)
     - Discovery · Enrichment · Personalisation · Execution
     - Each card hover-lifts -2px with shadow upgrade

  5. **Capability matrix** (cream-50, 10-row × 7-col table)
     - Rows: Agentic open-web discovery / Per-target document rewriting /
       Source-cited claims / Multi-tenant agency workspaces / Reply intent
       classification / Cost-estimation gate / Long-tail entity coverage /
       DPDP-GDPR-CAN-SPAM auto-routing / Knowledge-graph compounding moat /
       Native CRM hand-off
     - Cols: Agentic OS · Apollo · ZoomInfo · Clay · Outreach · Lemlist · Smartlead
     - Agentic OS column gets berry-50/40 background highlight

  6. **Wow promise** (oxblood-900 full-bleed)
     - Display-xl: "Type a prompt at 10pm. Wake up to 500 personalised proposals delivered safely from your domain."
     - CTA: "Run the live campaign now"

  7. **LiveTicker** [v3 NEW] (oxblood-900 marquee strip above footer)
     - Cycles 25 customer-activity events every 4.5s
     - Shows 1 primary + 2 secondary lines on lg+
     - Pauses on hover (planned; not yet)

**Interactions:**
  • "Launch the demo" → /onboard
  • "See the manifesto" → /manifesto
  • Hovering any phase card lifts it -2px
  • Capability matrix rows hover-highlight cream-200

**Animations:**
  • Hero h1 fades + slides up 16px, 720ms emphasized
  • Subline +120ms stagger; CTAs +240ms stagger
  • Stat strip numbers tween 0 → value on scroll-in (900ms ease-emphasized)
  • Problem numerals scale-in 0.92 → 1.0, 80ms stagger
  • Capability rows fade-in
  • LiveTicker cross-fades every 4.5s (popLayout mode)

### 10.2 /manifesto

**Source:** `pages/Manifesto.tsx` (138 lines)
**Shell:** PublicShell
**Demo position:** Q&A branch only — "Why now?"

**Purpose:** The "Why now?" answer in 5 sections. Used when an investor
asks about timing. Editorial single-column prose with a chart climax.

**Sections:**
  1. Eyebrow "MANIFESTO" + display-lg "The 18-month window."
  2. Pull-quote (Fraunces 600, oxblood-800, 2rem) on cheaper-to-synthesise thesis
  3. Five h2 sections each ~150 words:
     I. LLM cost dropped 136× in 3 years
     II. Global SMB digital footprint reached crawlable mass
     III. AI SDR incumbents educated buyers, then disappointed them
     IV. AaaS pricing paradigm replaced per-seat
     V. The window closes in 24 months
  4. Recharts LineChart — LLM inference cost per Mtok, 2023→2026, log scale
     - 4 annotated points: GPT-4 launch $30 / Claude Sonnet $3.00 / Gemini Flash $0.38 / DeepSeek V3.2 $0.28
  5. Closing call-out (oxblood-800 surface): "We are either a category leader by Q4 2027, or we are not a company."

### 10.3 /pricing

**Source:** `pages/Pricing.tsx` (264 lines)
**Shell:** PublicShell
**Demo position:** Q&A branch — "How is it priced?"

**Sections:**
  1. Eyebrow "PRICING" + display-lg "Priced against a salary, not a seat."
  2. Two cards side-by-side: Enthusiast ($249/mo) and Enterprise ($2,500/mo). Enterprise has berry-600 border + ring + "Most chosen" chip.
     - Each card: base price · what's included (5 bullets) · usage prices (5 rows)
     - CTA: "Start Enthusiast" / "Talk to us"
  3. **Workspace calculator** (Enterprise add-on)
     - Slider 3 → 30 clients
     - Live ARR display via AnimatedCounter (formula: `($2,500 + max(0, clients-3) × $300) × 12`)
  4. Comparison block — 3 cards:
     - Status quo team · $220K–$350K
     - Outsourced agency · $36K–$180K
     - Agentic Relationship OS · $30K–$60K (featured)

**Animations:**
  • Plan cards entry: stagger 80ms, slide-up 12px
  • Slider drag updates ARR in real-time via AnimatedCounter, 0.6s tween

### 10.4 /onboard

**Source:** `pages/Onboarding.tsx` (301 lines)
**Shell:** PublicShell
**Demo position:** T+0:30 to T+0:45 (4 clicks, ~8 seconds)

**Purpose:** Compressed wizard simulating account creation, workspace
setup, brand ingestion, asset upload. All steps pre-filled — the
presenter clicks "Continue" four times in 8 seconds.

**Steps:**
  1. Sign in — email (pre-filled maya@studio31.in) + password (any). Note "Demo mode — any credentials work."
  2. Workspace — name (Studio 31 — Maya Iyer), plan radio (Enterprise pre-selected), region select (India)
  3. Brand ingestion — website URL (studio31.in). On Continue, plays a 4-line canned scrape animation at 28 cps:
     - "Scanning studio31.in ..."
     - "Found brand voice: 'precise, evidence-led' ..."
     - "Found primary capabilities: 'B2B BD-as-a-service' ..."
     - "Brand knowledge graph built. ✓"
     - Plus 3 detected brand-token chips at the end
  4. Asset upload — pre-filled file chip "Studio31_Partnership_Deck.pptx · 14 slides · 4.2 MB". CTA "Finish setup."
     - On click: 4-stage compile strip with named labels (Indexing slides 12/14 · Detecting locked sections 2 found · Building source map for India 12 sources · Ready). 1.4s total. Then navigate to /app.

**Animations:**
  • Step transitions: slide horizontally ±24px + fade, dur-base, ease-emphasized
  • Scrape stream: typewriter at 28 cps
  • Finish button: 4-stage spinner replacement with cycling text

### 10.5 /trust  [v3 NEW]

**Source:** `pages/Trust.tsx` (190 lines)
**Shell:** PublicShell
**Demo position:** Q&A branch — "What's your security posture?"

**Purpose:** Comprehensive trust artifact. Investors and security buyers
land here when probing.

**Sections:**
  1. Hero — eyebrow + display-lg + body
  2. Certifications grid (6 cards): SOC 2 Type II (in progress, Q3 2026), ISO 27001 (roadmap Q1 2027), GDPR, DPDP, CAN-SPAM, CASL
  3. Data residency (3 cards with flag emojis): India 🇮🇳 / EU 🇪🇺 / US 🇺🇸 — each with AWS region + compliance regime
  4. Sub-processors table — 5 rows (AWS · Cloudflare · Anthropic · Postmark · Datadog) with purpose + residency
  5. Documents grid (6 cards) — SOC 2 readiness · DPDP brief · GDPR Article 32 · penetration test report · sub-processor list · incident response runbook. Each card "downloads" via toast.
  6. Contact CTA — oxblood-900 full-bleed, "Email security@agentic-relationship-os.com"

### 10.6 /investors  [v3 NEW]

**Source:** `pages/Investors.tsx` (239 lines)
**Shell:** PublicShell
**Demo position:** Q&A branch — "Show me the financials."

**Sections:**
  1. Hero — "The category-defining bet on agent-as-a-service B2B outreach"
  2. TAM/SAM/SOM (3 cards with sources): $142B / $38B / $1.2B by Q4 2029
  3. Growth & retention (4 KPIs): 47% MoM · 128% NRR · 4h 12m time to first reply · 85% gross margin
  4. Unit economics (8 metrics in a 2x4 grid): ARPA $42K · GM 85% · CAC $1,800 · CAC payback 5.2mo · LTV $280K · LTV/CAC 155× · churn 2.1%/yr · magic number 1.6
  5. Top 3 risks + mitigations (3 cards): LLM-cost re-inflation · Apollo response · regulatory shifts
  6. Roadmap (4 quarters): Q3-26 templates marketplace · Q4-26 multi-language · Q1-27 voice + WhatsApp · Q2-27 procurement product
  7. Contact CTA — "Email investors@…"

### 10.7 /app  ·  Campaign home

**Source:** `pages/CampaignHome.tsx` (183 lines + Morning Briefing wired)
**Shell:** AppShell
**Demo position:** T+0:45 to T+1:00

**Purpose:** First app screen. Shows portfolio of campaigns + opens the
Morning Briefing modal on first visit.

**Sections:**
  1. Header: "Studio 31 · Maya Iyer" + "Welcome back."
  2. KPI strip (4 tiles):
     - Active campaigns 3
     - Targets in queue 1,247
     - Reply rate · 30d 18.2%
     - Hot leads · this week 14
     Each tile counts up from 0 via AnimatedCounter (900ms).
  3. Primary CTA bar (oxblood-800 full-bleed): "Start a new campaign in 10 seconds" + [+ New campaign]
  4. Campaign list — 3 rows visible:
     - Kerala FSSAI · current step / 7 dots / stat trio / status pill
     - DPIIT hardware incubators (status: live)
     - UP NGOs · water sanitation (status: complete)
     Row click → routes to the campaign's current step.
  5. **Morning Briefing modal** [v3 NEW] — opens 320ms after mount on first visit per session.

### 10.8 /app/new

**Source:** `pages/NewCampaign.tsx` (224 lines)
**Shell:** AppShell
**Demo position:** T+1:00 to T+1:15

**Purpose:** The single-prompt input. Proves the "one prompt" paradigm.

**Sections:**
  1. Eyebrow "STEP 1 OF 7 — BRIEF"
  2. Display-lg "Describe who to reach."
  3. Body "Natural language. No filters. The Planner Agent will turn this into a research strategy in seconds."
  4. Multi-line auto-grow Textarea (Fraunces font, generous padding)
     - Pre-filled with the canonical Kerala FSSAI prompt
  5. **Live Planner interpretation** [v3 NEW]
     - 480ms after typing pause, parses prompt into facets
     - Renders inline: "Planner reading · organic farms ↦ Kerala ↦ FSSAI export tier ≥ 2 ↦ partnership outreach"
     - Each facet ↦ slides in with stagger
  6. Depth toggle: Fast $0.05 / target ↔ Deep $0.25 / target (default Deep)
     - Tradeoff caption updates per selection
  7. Attached deck chip: "Studio31_Partnership_Deck.pptx ✓"
  8. Example prompts row — 3 chips that fill the textarea
  9. Sticky CTA "Plan campaign" → runs `mockService.planCampaign(prompt, depth)`
     - 4-stage compile strip during loading: Parsing intent → Mapping sources → Estimating compute → Compiling plan
     - Each stage 320ms, total ~1.3s
     - Routes to /app/campaign/c1/plan on completion

### 10.9 /app/search

**Source:** `pages/SearchResults.tsx` (209 lines)
**Shell:** AppShell

**Purpose:** Global search across campaigns / targets / replies / sources
/ notifications. Reachable via the top-bar search field (which actually
opens the CommandPalette) or directly via URL.

**Implementation:**
  • Large search input (autofocus)
  • Live results as you type
  • Category tabs with counts: All · Campaigns · Targets · Replies · Sources · Notifications
  • Result rows: icon · title · meta · category label · click navigates

Uses native substring search across in-memory data (campaigns from
campaignStore, targets, sources from SOURCES_LIBRARY, etc.). No
fuse.js — substring is sufficient for the data scale.

### 10.10 /app/notifications

**Source:** `pages/Notifications.tsx` (167 lines)
**Shell:** AppShell

**Purpose:** Full-page activity feed with filter rail.

**Layout:**
  Left rail (220px): Filter by type (All / Agent / System / Reply / Team / Billing)
  · Filter by read state (All / Unread / Archived)
  · [Mark all as read] button

  Main: Notification rows in a Card with divide-y. Each row:
  • Severity status pip (info/success/warn/error)
  • Title + body
  • Timestamp (formatRelative via date-fns)
  • Avatar if `actorName` present
  • [Archive] button
  • Unread rows have a berry-600 left bar

Click row → marks read, navigates to deep link.

### 10.11 /app/templates

**Source:** `pages/Templates.tsx` (112 lines)

**Purpose:** Reusable campaign templates.

8 cards in a 3-col grid on xl. Each card:
  • Title (Fraunces)
  • Summary (one-line)
  • Visibility badge (workspace / private)
  • Stats row: used X× · locks count · last edited
  • CTAs: [Run new campaign] (primary) · [Edit] · [Delete]

"Run new campaign" → navigates to /app/new (in production would
pre-populate the prompt from the template; mocked).

### 10.12 /app/sources

**Source:** `pages/SourceLibrary.tsx` (222 lines)

**Purpose:** Source-reliability visibility. The moat made tangible.

**Sections:**
  1. Header: "Source library" + "147 reliability rules learned" + summary
  2. Vertical filter chips: All · Agri · NGOs · Hardware · Investment · Compliance
  3. **Active sources table** — 20 rows, columns:
     - Source URL (with Globe icon + 1-line learned rule)
     - Vertical
     - Geography
     - Reliability (with TrendUp/TrendDown arrow)
     - Coverage (entity count)
     - Last crawl (formatRelative)
     - [Re-index] button (dock a tray job)
  4. **Rules learned · this week** [v3 NEW]
     - Headline: "The Scoring Agent learned N new rules in the last 7 days"
     - 6 rule cards in 3-col grid, each:
       Agent + days-ago / headline / body / appliesTo chip / validations + confidence
  5. Excluded sources (2 cards): zoominfo.com · apollo.io
     Each with red ShieldCheck and an explanation of why excluded

### 10.13 /app/agents  [v3 NEW]

**Source:** `pages/AgentTelemetry.tsx` (167 lines)

**Purpose:** Per-agent telemetry. Behind-the-curtain proof that the
named-agent story is more than cosmetic.

**Sections:**
  1. Header: "10 agents · {N} working right now"
  2. KPI strip (4 tiles):
     - Tasks completed today: 14,302
     - Mean task duration: 420ms
     - Failed task retries · auto-recovered: 12
     - Cross-campaign cache hit: 17.4%
  3. Agent grid (10 cards · 3-col on xl):
     Each card has:
     • AgentBadge (large, with status pip)
     • Name + description
     • Status badge (Idle / Working / Backing-off / Blocked / Error)
     • Last action timestamp
     • Last action text (mono-font, truncated)
     • 3-column footer: Confidence / Latency / 30d Uptime
     • 30-day uptime sparkline (Recharts LineChart, success-600 stroke)

Sparkline data computed deterministically per agent via a hash-based
RNG with one visible "dip" at day 22 (single visible incident).

### 10.14 /app/team

**Source:** `pages/Team.tsx` (130 lines)

**Purpose:** Roles + presence + permissions matrix.

Table with 5 rows (Maya · Priya · Arjun · Kavya · Rohan), columns:
  • Member (Avatar + name; Maya marked "you")
  • Role (Badge — Owner shown as 'primary' variant)
  • Currently on (section pip + label, e.g. "Rewrite", "Targets")
  • Last active (formatRelative)
  • [Manage] button → toast

Hover the Role badge → permissions matrix tooltip listing capabilities
per role.

### 10.15 /app/integrations

**Source:** `pages/Integrations.tsx` (130 lines)

3 sections: CRM (5) · Calendar & scheduling (4) · Email delivery (5).

Each card:
  • Plug icon (in cream-100 placeholder square)
  • Provider name
  • Status badge (connected · success-100 / not-connected · neutral)
  • If connected: last sync timestamp + metrics line ("11 campaigns · 142 contacts")
  • CTA: [Sync now · ghost · for connected] / [Connect · primary · for not-connected]

Connect click → docks a 4-stage tray job (1.8s total):
  Stage 1 420ms · Pinging provider
  Stage 2 480ms · Authenticating
  Stage 3 500ms · Fetching workspace
  Stage 4 400ms · Importing contacts
  → toast "HubSpot connected · 124 contacts imported"

### 10.16 /app/settings

**Source:** `pages/Settings.tsx` (229 lines)

7 sections via left sub-nav: Workspace · Account · Billing · Compliance ·
API & Webhooks · Notifications · Security.

  • **Workspace**: name / region / owner / plan tier (Input fields, save → toast)
  • **Account**: display name / email / timezone / language
  • **Billing**: 3 KPI cards (Current spend · Renewal · Workspaces) + 5 mock invoices (PDF download → toast)
  • **Compliance**: data residency / audit log retention / sub-processors / DPDP report download
  • **API & Webhooks**: API key with Reveal toggle (`sk_live_••••…7a3f` ↔ `sk_live_demo_redacted_key_7a3f`) · 3 webhooks (on-reply, on-meeting-booked, on-dispatch-complete)
  • **Notifications**: 5 type cards each with toast/bell/email checkboxes
  • **Security**: 2FA enabled badge · 2 active sessions · sign-out-others button

### 10.17 /app/workspaces

**Source:** `pages/Workspaces.tsx` (172 lines)

KPI strip + 18 client cards in a 3-col grid + "Add client workspace" card.

Each workspace card:
  • Avatar + client name + industry
  • Status pill (Active / Setup)
  • 3-col KPI: campaigns / replies / hot leads (30-day)
  • Mini Recharts sparkline of reply trend
  • Click → modal "Switch into workspace?"

The switch modal toasts "Switched to {client}" and routes to /app.

### 10.18 /app/knowledge-graph

**Source:** `pages/KnowledgeGraph.tsx` (331 lines)
**Demo position:** T+6:00 (final reveal)

**Purpose:** The moat made visible. Force-graph of all indexed entities.

**Sections (top to bottom):**
  1. Eyebrow + display-xl + body — narrative count "5,127 organisations across 23 countries"
  2. **Time slider** [v3 NEW]
     - "Time slider · watch the graph compound"
     - Live caption: "Showing N entities · indexed N months ago"
     - Range 0–12 months
     - On first visit, plays auto-intro: sweeps 12→0 over 2.4s ease-out, then plays once and disables. Caption "● Playing intro · 12 months → today"
  3. Vertical filter chips with counts: All 5127 · Agri 1420 · NGOs 980 · …
  4. Force-graph canvas (react-force-graph-2d) — 600 visible nodes + 20 sources + 8 verticals on oxblood-950 backdrop
  5. Side panel (320px) — when a node is clicked:
     - Org name + geography + vertical
     - 5-stat dl: first crawled / last refresh / times referenced / sources / confidence
     - "Not in Apollo · Not in ZoomInfo · Not in Clay" pill
     - [View dossier] CTA → /app/campaign/c1/targets/t-aranyam-001
  6. Bottom HUD — 3 stat cards: Cache-hit rate 17.4% · Mean cost per target $0.038 · Source-reliability rules 147

**Time slider implementation:**
  • Each KG node has `firstCrawledMonthsAgo` (0–12)
  • Slider sets `monthsAgo` state; nodes with `m < monthsAgo` are filtered out
  • Visible entity counter tweens via AnimatedCounter (0.32s) as slider moves

### 10.19 /app/campaign/:id/plan

**Source:** `pages/PlanReview.tsx` (264 lines)
**Shell:** CampaignShell
**Demo position:** T+1:15 to T+1:40

**Purpose:** Cost-estimation gate. Show the agent's work before spending a dollar.

**Layout (2-col on lg+):**

  **LEFT (60%) — Task tree + reasoning trace**
    Card 1: TaskTree
      Root: the prompt
      Children: 5 PlannerSubQuery items, each expandable
      Leaf children: source URLs with last-crawled timestamp + extraction success rate
      Click chevron to expand/collapse
      Sources visible on hover
    Card 2: **Reasoning trace** [v3 NEW]
      Header: Sparkles icon + "How the Planner thought about this"
      Click to expand/collapse (default open)
      4 numbered considerations from `REASONING_TRACES[detectPromptCategory(prompt)]`
      Each consideration stagger-fades in (80ms delay × index)

  **RIGHT (40%) — Cost & runtime estimate panel (sticky)**
    Card:
    • Heading: "Plan summary"
    • Stat block (6 rows):
      Targets (estimated) 511
      Sources to crawl 12
      Avg pages per target 6–8
      Compute cost (est) $14.20
      Runtime (est) ~12 minutes
      Confidence floor ≥ 0.82 per target
    • Compliance row (3 ShieldCheck items):
      DPDP-compliant (public registries only)
      GDPR not triggered (no EU subjects)
      Robots.txt respected for all sources
    • Locked sections chips: "Pricing (locked)" + "Compliance & Legal (locked)"
    • Primary CTA: [Approve plan ($14.20)]
    • Secondary: "Edit plan"
    • Bottom note: "The agent shows its work before it spends a dollar."

**Interactions:**
  • Tree node expand/collapse via chevron rotation
  • Source hover shows tooltip with last-crawl + extraction rate
  • "Approve plan" → mockService.approvePlan() (600ms) → setStep('discovery') → navigate to /discovery

### 10.20 /app/campaign/:id/discovery

**Source:** `pages/Discovery.tsx` (342 lines)
**Shell:** CampaignShell
**Demo position:** T+1:40 to T+2:30 (the agent operations theatre)

**Purpose:** The single screen that sells "agentic" as a category, not a buzzword.

**Layout (3-col on lg):**

  **LEFT (5 cols) — Agent activity log**
    Card surface="graph" (oxblood-900 with parchment text)
    Header: "Agent activity · 14 agents active" with pulsing berry dot
    Body: streaming log of ~45 lines from `discovery-log.ts`
      Each line: [TAG] in agent colour + action text + result summary
      Auto-scroll to bottom via ref
      Top mask-image gradient fades older lines

  **CENTER (4 cols) — India map + status**
    SVG India outline (sand-300, Kerala highlighted)
    Berry-600 dots ripple in as targets get profiled
    Top-right overlay: "Found 127 → 312 → 487 → 511"
    Below: status pill "Running · 14 agents · {N} events"

  **RIGHT (3 cols) — Live metrics**
    5 stacked Cards:
    • Targets discovered (counter, ticks up to 511)
    • Sources hit (12 / 12 progressively)
    • Avg confidence (0.7 → 0.86 tween)
    • Compute used (progress bar to $11.40 / $14.20)
    • By source (stacked horizontal bars: APEDA 148 · FSSAI 119 · etc.)

  **AGENT RAIL (floating right edge, 2xl only) [v3 NEW]**
    96px wide, fixed-positioned, oxblood-900 background
    Stack of 10 AgentBadge components vertically
    Each badge animates its status pip when its agent emits log activity
    Especially: CR-2 status flips to warn at T+2.5s, back to success at T+6.5s

  **COMPILE STAGE BANNER (appears at ~85% progress) [v2 NEW]**
    Parchment Card overlay near bottom center
    Header: Table2 icon + "Compiling research sheet"
    3 stages each with ProgressStrip + pip indicator:
    Stage 1: Cross-referencing 11 sources (600ms)
    Stage 2: Resolving duplicates (600ms)
    Stage 3: Computing per-target confidence (600ms)
    On completion: "✓ Sheet ready · 511 rows" + [Open sheet] CTA

  **BOTTOM ACTIONS (after 70% progress)**
    Right-aligned button row:
    [Open sheet view] (ghost, Table2 icon)
    [Continue to 511 targets] (primary, ArrowRight)

**Animations:**
  • Log lines: typewrite at 22 cps, stagger by their delayMs
  • Map dots: scale 0→1 with spring overshoot, 240ms, ripple ring at 600ms
  • Source-breakdown bars: width animates to current count
  • Counters: AnimatedCounter ease-emphasized
  • Compile banner: opacity+y enter, 320ms, ease-emphasized
  • Auto-route to /targets at T+12s if user doesn't click

### 10.21 /app/campaign/:id/targets

**Source:** `pages/TargetList.tsx` (197 lines)
**Shell:** CampaignShell
**Demo position:** T+2:30 to T+2:50 (optional via sheet bypass)

**Purpose:** Card-grid view of all 12 targets with full evidence.

**Sticky sub-bar:**
  Filter chips: All (511) · High confidence (487) · Mid (19) · Flagged (5)
  Right:
    Cards/Sheet toggle (active = Cards)
    [Continue to rewrite]

**Card grid (3-col on xl):** for each Target:
  • Building2 icon in cream-100 box
  • Name (Fraunces h4 in oxblood-800)
  • Geography pill (MapPin + city, state)
  • Industry badge
  • ConfidenceBadge (top-right, with H/M/L letter + score)
  • 3 evidence bullets, each with a hoverable citation chip
    Hover citation → popover with source URL + crawled-at + extraction conf
  • Contact row: Mail icon + name · role · SMTP verified ShieldCheck
  • Email (mono, truncated)
  • Hover-reveal: "View dossier →" link

**Interactions:**
  • Click card → /targets/:targetId
  • Click "Sheet" toggle → /targets/sheet
  • Citation chip hover → popover

### 10.22 /app/campaign/:id/targets/sheet  [v2+v3 NEW]

**Source:** `pages/TargetSheet.tsx` (465 lines · the largest page)
**Demo position:** T+2:30 (alternative to /targets)

**Purpose:** The "here's your sheet" moment. Virtualised data table proving the
data is real, sortable, editable, exportable.

**Sections:**

  **Header (sticky)**
    Left: eyebrow + campaign title + sub-line "511 targets · 487 high-confidence · last refreshed 14s ago"
    Right:
      Cards/Sheet toggle (active = Sheet)
      **[Compare to Apollo]** [v3 NEW] — opens ApolloCompareModal
      **[Export]** — opens export modal

  **Filter row**
    Left: filter Input (with Filter icon, auto-focuses on `/` keypress · planned)
    Right: density toggle (Comfortable / Compact / Dense)

  **SheetTable** (~12 visible rows; virtualised for >200)
    Columns (10 in default visible set):
    1. Organisation (240px, sortable, **editable**)
    2. Confidence (110px, sortable, custom render with ConfidenceBadge)
    3. Geography (160px, sortable)
    4. Industry (200px, sortable, **editable**)
    5. Contact (200px — name + email mono below)
    6. SMTP (70px, ShieldCheck on success-600 or "—")
    7. Domain rep (110px, sortable, right-aligned mono)
    8. Compliance (140px, regime Badge)
    9. Sources cited (110px, right-aligned mono)
    10. Last verified (130px, formatRelative)

    Inline editing (v3):
    • Editable columns: Organisation, Industry
    • Double-click cell → contentEditable mode (border swaps to berry-600 + ring)
    • Enter to save / Esc to cancel / Tab moves to next
    • On save: "✓ Saved" pulse for 1.6s in the cell's bottom-left
    • Edits stored in component state `cellOverrides: Map<string, string>`

  **Bulk action bar (sticky bottom, slides up when N rows selected)**
    "{N} selected" + [Re-research · primary] [Approve · secondary] [Add to template · ghost] [Clear · X]
    Re-research → docks a tray job (3.4s)

  **Footer**
    Tip caption: "Tip · double-click any Organisation or Industry cell to edit · Enter to save · Esc to cancel"
    Right: [Continue to rewrite]

**Modals:**

  **Apollo Compare Modal** [v3 NEW]
    Two-pane modal (~1100px wide):
    LEFT: Wordmark + "511 entities" + first 10 target rows from c1 (warm cream palette)
    RIGHT: Faux Apollo UI (blue + grey palette) showing skeleton loading for 1.2s
      then an empty state: "0 results · Try expanding your filters" + 3 suggestions
    Footer: "Same prompt. Apollo: 0. Agentic Relationship OS: 511."

  **Export Modal**
    Choose format: CSV / Excel / Google Sheets
    Click format → tray job docks (2.4s · 3 stages: Compiling sheet · Materialising 11 columns · Compressing)
    → toast "Export ready · sheet-2026-05-23.csv"

  **Row Detail Modal**
    Opens on row click
    Header: target name + geography + ConfidenceBadge
    Body: Contact card + Evidence list (3 claims with source URLs)
    Footer: [Open dossier] [Rewrite this]

**Arrival animation:**
  • Column headers stagger-fade-in left-to-right at 80ms per column
  • Each cell fades in with 220ms delay = column index × 80ms
  • Total reveal ~640ms for 8 columns

### 10.23 /app/campaign/:id/targets/:targetId

**Source:** `pages/TargetDetail.tsx` (290 lines)

**Purpose:** Full dossier on a single organisation. Q&A "drill-down" page.

**Layout (2-col on lg):**

  **LEFT (7 cols) — Dossier**
    Hero: Building2 icon + display-lg name + sub-line (city, state, established, hectares)
    Confidence badge (large) + "{N} cited claims · 11 sources"
    Tabs (5 v3):
    1. **Evidence packet** (default)
       Per-claim cards: claim sentence + source URL chip (clickable → SourceSnippetModal) + crawl timestamp + claim confidence
    2. **Contact intelligence**
       Decision-maker card: name · role · email (SMTP verified) · LinkedIn · years in role · domain pattern source
    3. **Risk check**
       DNC list status · spam complaint history · domain reputation · compliance regime applied
    4. **Comments** (5 tabs · planned)
       Threaded list of team comments
    5. **Timeline**
       Per-target audit trail

  **RIGHT (5 cols) — Sticky personalisation preview**
    "Section-level rewrite preview"
    3 collapsed slide-sections (Value Prop / Case Study / Why Partner)
    Each shows one-liner of what will change
    [Open in rewrite] CTA

**Source snippet modal:**
  Opens on citation chip click
  Shows mock HTML extract in mono font on parchment surface
  Header: source URL + crawl timestamp
  Body: faux extracted DOM portion (the snippet from the evidence claim)

### 10.24 /app/campaign/:id/rewrite

**Source:** `pages/Rewrite.tsx` (259 lines)
**Shell:** CampaignShell
**Demo position:** T+3:00 to T+3:30 — **HERO MOMENT**

**Purpose:** The killer feature. Section-level rewriting of the user's deck
for each individual recipient, with layout preserved.

**Layout:**

  **Top strip (sticky)**
    Left: Target chip scroller (12 chips with Avatar + truncated name)
      Active chip in berry-600
    Center: View-mode segmented control (Side by side / Original / Rewritten)
    Right: **Rewrite/Compose tab toggle** [v2 NEW] — sibling tabs
    Right: "Saved · 0s ago" indicator [v2]

  **Main split-pane**
    LEFT pane (parchment surface, paper-grain texture):
      "Original deck" header
      10 SlideThumbnail components stacked vertically
    RIGHT pane (parchment, mirror layout):
      "Rewritten for {target.name}" header (with Wand2 icon)
      Same 10 slides, but slides 4 / 6 / 8 are typewriter-rewritten per the active target's SlideRewrite[]
      Slide 7 (Pricing) + Slide 9 (Compliance) are locked (tinted sand-100 + Lock icon)

  **Right panel (xl+ only) — Rewrite controls**
    Tone slider (Formal ↔ Conversational with numeric position)
    [Apply to all 511 targets] CTA
    [Regenerate this rewrite] ghost button (also moods)
    Section locks reminder card

  **Bottom bar (sticky, oxblood-800)**
    Counter: "Reviewing 1 of 511 targets"
    [Previous] [Approve & next] [Approve all 511]

**Animations:**
  • Target chip click → revealKey++ → re-mounts the slide cascade
  • Each rewritten slide types in via TypewriterText (48 cps · cursor caret)
  • Cross-dissolve images on case-study swap (planned)
  • "Apply to all" → setStep('review') → navigate to /review

### 10.25 /app/campaign/:id/compose  [v2 NEW]

**Source:** `pages/Compose.tsx` (358 lines)
**Demo position:** T+3:30 to T+4:00

**Purpose:** Show the EMAIL the deck is paired with, generated per target,
with A/B variant generation, deliverability scoring, tone control.

**Layout:**

  **Top strip (sibling of Rewrite's)**
    Same target chip scroller
    Rewrite/Compose toggle (Compose active)

  **LEFT (8 cols) — 3 variant cards (stacked vertically)**
    Each variant card cycles in:
    Variant A at T+200ms
    Variant B at T+1400ms
    Variant C at T+2800ms

    During reveal: ProgressStrip + mono caption ("Generating subject lines…" / "Drafting body for …" / "Scoring deliverability…")
    After reveal: Subject line · meta row (chars · reading level · spam triggers · link count) · TypewriterText of body · footer (compliance regime · [Preview] · [Use this])

    Active variant = berry-600 border + ring

  **RIGHT (4 cols) — Right column controls**
    Card 1: Deliverability meter (for active variant)
      Big "87 / 100" + 3 sub-bars (sender reputation / subject analysis / body content scan)
      "0 spam triggers" + "All N links safe" success rows
    Card 2: Tone (slider Formal ↔ Conversational + position label · 1/9 to 9/9)
      Drag triggers re-typewrite on all variants
    Card 3: Research citations used (top 3 evidence claims with source URLs)

  **Bottom CTA bar (sticky, oxblood-800)**
    "Reviewing 1 of 511 targets"
    [Next target →] [Apply variant A to all 511] → navigate to /review

  **Preview modal** (from "Preview" button)
    Faux mail-client layout:
    From Maya Iyer · To target email
    Subject (Fraunces large)
    Body (whitespace-pre-wrap)
    Attachment chip "📎 Studio31_Partnership_Deck.pptx (personalised for {target.name})"

### 10.26 /app/campaign/:id/review

**Source:** `pages/ApprovalReview.tsx` (359 lines · with v3 pre-flight)
**Demo position:** T+4:00 to T+4:30

**Purpose:** Brand-safety + human-in-the-loop gate. Reinforce that nothing
sends without explicit approval, and that compliance is checked automatically.

**Layout:**

  **LEFT (7 cols) — Approval queue**
    Header: select-all checkbox + "{N} of 511 approved" + [Approve all 511]
    Per-row (12 visible):
    • Checkbox · Avatar · name + email + subject preview
    • 3 status pips (Email content ✓ · Proposal rewritten ✓ · Compliance regime)
    • Approval ring (cream-100 → success-600 + checkmark when approved)

  **RIGHT (5 cols) — Send-side health**
    Card 1: Domain health (big counter "94 / 100" + sub "studio31.in · 14-day warming complete")
    Card 2: Compliance roster (4 rows · DPDP 411 · GDPR N/A · CAN-SPAM 32 · One-click unsub 511)
    Card 3: Throttle plan
      Caption: "{N} emails / hour over {h}h"
      Throttle preset toggle: Conservative (40) / Standard (80) / Aggressive (160) / Burst (320)
      Recharts bar chart of hourly distribution
    Card 4: Estimated cost ($14.20 + $153.30 + $1.02 = $168.52)

  **PRE-FLIGHT CHECKS section (full-width Card, below the grid) [v2 NEW]**
    Header: "Dispatch readiness · Pre-flight checks · 7 stages"
    Right: [Run pre-flight checks] button (with PlayCircle icon)
    On click:
    7 stages tick green sequentially:
    1. DNS alignment (220ms)
    2. SPF / DKIM / DMARC records (320ms)
    3. SMTP warm-up status (280ms)
    4. Content scan (511 messages) (480ms)
    5. Recipient scrub vs DNC lists (380ms)
    6. Throttle plan computed (260ms)
    7. Idempotency tokens issued (320ms)
    Total: ~2.3s
    Each stage row: spinning ring → green CheckCircle on done

  **Bottom CTA bar (sticky)**
    Left: [Back to rewrite]
    Right warnings if not ready:
    • "Approve all before dispatch" (if not all approved)
    • "Run pre-flight first" (if pre-flight not done)
    Right: [Dispatch 511 messages] (disabled until both gates pass)
    Below: Idempotency note "Idempotent send · re-running this dispatch will not duplicate any of the 511 messages"

### 10.27 /app/campaign/:id/dispatch

**Source:** `pages/Dispatch.tsx` (152 lines)
**Demo position:** T+4:30 to T+5:00

**Purpose:** Cinematic confirmation that 511 messages went out. Visceral.
Satisfying. Memorable.

**Layout:**
  Full-bleed oxblood-800 background

  Center column:
    Display-xl "Dispatching." → "Sent." (after 4s)
    Sub-line "511 personalised packages departing your authenticated domain"
    Center stage:
    • While dispatching (T+0–4s): EnvelopeFlight cinematic
    • After settle: success-600 circle with check mark animated in
  Auth checks row (4 inline · stagger fade-in):
    SPF aligned · DKIM signed · DMARC enforced · Spam-rate < 0.1%
  "Go to inbox" CTA (after T+4s)

**Persistent tray** [v2 NEW]
  Docks bottom-right on mount via trayStore
  Updates throughout (every 1.2s for 8s):
  • T+1.2s: 142 of 511 · ETA 3m 14s · 0 errors
  • T+2.4s: 228 of 511 · ETA 2m 30s
  • T+4s: 332 of 511 · ETA 1m 52s
  • T+6s: 434 of 511 · ETA 38s
  • T+8s: complete (✓ checkmark replaces progress)

**Reply pre-roll** [v2 NEW]
  At T+5.2s, a notification is added:
  "Reply · Kuttanad Agri Collective · positive intent · 0.94"
  Toast fires bottom-right. Bell badge +1. Visible during dispatch.

**Auto-route**
  At T+6.5s, automatically navigates to /inbox (or user clicks "Go to inbox")

### 10.28 /app/campaign/:id/inbox

**Source:** `pages/Inbox.tsx` (299 lines)
**Demo position:** T+5:00 to T+5:30

**Purpose:** Replies, classified. Hot leads surfaced. Agent suggestions.

**Sections:**

  Top eyebrow: "48 hours later" + display-lg "Replies, classified."

  KPI strip (4 tiles · all animated counters):
  • Sent 511
  • Delivered 507 (99.2%)
  • Replies 42 (8.3%)
  • Hot leads 2

  **Filter chips:**
    All (42) · Positive (23) · Referral (5) · Objection (9) · Not interested (5)
    Default selected: Positive

  **LEFT (7 cols) — Reply list**
    Per-row:
    Avatar · sender name + org · subject (truncated) · classification badge · timestamp
    Click row → inline expansion:
      Full body (whitespace-pre-wrap)
      Classifier reasoning (italic)
      [Add to CRM] [Draft response]

  **RIGHT (5 cols) — Hot leads + agent suggestion**
    **Agent Suggestion callout** [v2 NEW]
      Berry-200 border / berry-50/30 bg
      Sparkles icon + "Agent suggestion"
      "Profiling Agent suggests grouping Aranyam + Kuttanad + Wayanad Coffee into a 'Wayanad cluster' follow-up sequence"
      [Accept] [Dismiss]

    Hot lead cards (2, oxblood-800 surface):
    Per card:
    • Eyebrow "Hot lead #N"
    • Display org name
    • Sender name (cream-100/70)
    • Blockquote excerpt (border-l-2 berry-200)
    • Classifier confidence
    • CTAs: **[Open lead detail]** [v3 NEW · routes to drilldown] + [Schedule meeting]

  **Reply arrival streaming** [v2]
    On mount, schedules 5 INBOX_REPLY_STREAM events at 4s/9s/16s/23s/31s
    Each: addNotification + toast
    streamedCount state tracks count for narrative

### 10.29 /app/campaign/:id/inbox/lead/:leadId  [v3 NEW · The customer-outcome page]

**Source:** `pages/HotLeadDrilldown.tsx` (363 lines)
**Demo position:** T+5:30 to T+6:00 (the new closing beat)

**Purpose:** Close the customer-outcome loop. From outreach sent → meeting
booked → projected LTV. The single biggest narrative gap closed in v3.

**Layout:**

  Back link: "← Back to inbox"

  **Header**
    Building2 icon (lg) + eyebrow "Hot lead"
    display-lg target name
    Sub-line: contact name · role · email
    Badges row: "Meeting booked" (success) + ConfidenceBadge (lg) + variant badge ("Variant A · Cluster-led")

  **LEFT (1fr) — Timeline + ROI**

    **Card 1: Timeline · Outreach → Meeting**
      5 events with vertical line + circle markers:
      1. Outreach sent · Today 14:32 IST (Send icon)
         "Variant A · Cluster-led · 87/100 deliverability"
      2. Reply received · Today 16:48 IST (Mail icon)
         "Positive intent · 0.97 confidence"
         [View reply text →] (opens modal)
      3. Lead written to HubSpot · Today 17:14 IST (CheckCircle2)
         "Stage: Qualified · Discovery scheduled · Owner: Maya Iyer"
      4. Meeting scheduled · Today 17:25 IST (CalendarClock)
         "Thursday 16:00 IST · 30 min · via Cal.com"
      5. Deal forecast · Now (TrendingUp · in berry-600 fill)
         "Based on 4 prior Wayanad-cluster cardamom partnerships · 60% expected close rate"

    **Card 2: ROI forecast · if this deal closes**
      Right-aligned segmented toggle: Worst / Expected / Best
      3-column metric grid:
      • Campaign investment: $168.52
      • Expected revenue: animated counter (formula varies per scenario)
      • ROI multiple: animated counter "228×" with scenario sub-text

      Below: scenario note (e.g. "24-month standard contract · 8% commission · single-cluster supply")

      Investment vs return bar:
      Investment bar (ink-700) at 0.3% width
      Expected return bar (success-600) animates to 100%

  **RIGHT (360px) — CRM hand-off card (oxblood-800 surface)**

    Eyebrow + HubSpot logo (orange square) + "HubSpot"
    5-row dl:
    • HubSpot ID (mono)
    • Stage (Qualified · Discovery scheduled)
    • Owner (Maya Iyer)
    • Meeting (30 min · Cal.com video)
    • Next action (Send certificate-of-analysis docs by Wednesday EOD)
    [Open in HubSpot →] ghost button → toast

    **Below: Composer details card**
    3-row: Variant · Deliverability · Reply latency

  **Reply modal**
    Opens on "View reply text →" click
    Mail-client styling: Avatar + sender + email + relative time
    Body excerpt (the actual reply text from LEAD_OUTCOMES)
    Footer: classifier reasoning summary

### 10.30 /app/campaign/:id/analytics

**Source:** `pages/Analytics.tsx` (150 lines)
**Shell:** CampaignShell
**Demo position:** Q&A branch — "Show me the ROI math"

**Purpose:** Quantitative proof. Funnel + comparison + source perf.

**Sections:**
  1. KPI strip (4 tiles): Reply rate 18.5% · Meeting-booked rate 6.4% · Pipeline $1.92M · Cost per meeting $5.14
  2. Funnel chart (Recharts FunnelChart on a HBar — Sent → Delivered → Opened → Replied → Meeting booked)
  3. Comparison side-by-side: Status quo $14,550/campaign · 290 hrs labor vs Agentic OS $1,500 · 1 hr review · 18.5% reply rate
  4. Source performance bar chart (5 sources · contributedTargets)
  5. ROI formula card (oxblood-800): "ROI = ΔLabor + ΔPipeline velocity + ΔConversion yield"
     3 metric tiles inside: $13,050 / 6.4× faster / +1,200 bps

### 10.31 /app/campaign/:id/audit  [v2 NEW]

**Source:** `pages/CampaignAudit.tsx` (192 lines)
**Demo position:** Q&A branch — "What's the audit trail?"

**Layout (2-col):**

  **LEFT rail (220px) — filters**
    Actor: All · Humans · Agents
    Event type: All · Plan · Discovery · Edit · Comment · Approval · Dispatch · Reply · Re-research
    Search input (filter by query)
    [Export CSV] ghost → toast

  **MAIN — Audit timeline**
    Filter input (relative timestamp)
    Card with divided rows · 17 events (zebra-striped)
    Each row:
    • Icon (per event type)
    • Timestamp (formatRelative)
    • Actor (Avatar for humans · Badge for agents)
    • Label
    • Right: [view →] link to deep link
    Click row → JSON payload expansion (pre tag, monospace, syntax-coloured)

### 10.32 *  ·  404

**Source:** `pages/NotFound.tsx` (38 lines)

Editorial on-brand:
"This source was never indexed."
"The page you're after doesn't exist — but most B2B targets don't either."
[Back to home] CTA

---

## PART 11 — COMPONENT INVENTORY

### 11.1 Primitives  (`components/primitives/`)

  **Button.tsx** (~75 lines)
  Variants: primary · ghost · secondary · danger
  Sizes: sm (h-9) · md (h-11) · lg (h-13)
  States: hover (translateY -2px shadow up) · active (translateY 1px) · focus (4px berry-50 ring) · disabled (sand-400) · loading (spinner overlay)
  Props: leftIcon · rightIcon · loading · fullWidth · disabled

  **Card.tsx** (~30 lines)
  Surface variants: card (cream-50 + sand-200 + sm) · card-raised (sand-300 + md) · modal (parchment + xl) · deep (oxblood-800) · parchment (paper-grain) · graph (oxblood-900)
  Padding: none / sm / md / lg / xl
  All rounded-md

  **Input.tsx** (Input + Textarea)
  Text input: h-11, cream-50 bg, sand-300 border, focus berry-600 + ring-berry
  Textarea: min-h-120px, auto-grow, 18px placeholder italic

  **Badge.tsx**
  Variants: neutral / primary / success / warn / error / dark
  Sizes: sm / md
  Pill border-radius
  Also exports: StatusPill (live/draft/complete/setup/active with dot+label) and ConfidenceBadge (dot + H/M/L letter + score + sr-only)

  **Avatar.tsx**
  Sizes: 24 / 32 / 40 / 56 px
  Sand-300 background + Fraunces 600 oxblood-800 initials
  Generated from name via `name.split(/\s+/).slice(0,2).map(first-char)`

  **Skeleton.tsx**
  Sand-200 base + cream-100 highlight via gradient
  1.4s linear shimmer animation

  **ProgressStrip.tsx**
  4px tall bar
  Tones: berry / success / warn / oxblood
  Plus `StagedProgressStrip` — runs through stages with per-stage labels

  **StatusPip.tsx** [v2 NEW]
  6 / 8 / 10 / 12 px circle
  Tones: live (berry) · success · warn · error · idle (sand) · info (ink)
  `pulse` boolean for animation

  **EmptyState.tsx** [v3 NEW]
  Icon + headline + body + action button
  Variants: default (large icon) / compact (small)
  Uses role="status" for a11y

### 11.2 Layouts  (`layouts/`)

  **PublicShell.tsx** (85 lines)
    56px sticky nav (Wordmark · Manifesto · Pricing · Launch CTA)
    Outlet
    4-col footer (Product · Company · Trust · Contact) · v3 wires Trust + Investors

  **AppShell.tsx** (301 lines · the most complex layout)
    Sidebar 248px (Wordmark · workspace switcher · Primary nav · Library nav · footer with shortcuts)
    Top bar 64px (search · heartbeat · tray indicator · last-synced · BudgetMeter · PresenceStack · BellFlyout · Avatar)
    Outlet
    Keyboard handlers for ⌘. / ⌘K / ⌘P / ?
    Scheduler-driven heartbeat + last-synced periodic tasks

  **CampaignShell.tsx** (47 lines)
    Breadcrumb row + 7-step Stepper
    Outlet

### 11.3 Motion primitives  (`components/motion/`)

  **AnimatedCounter.tsx** — useMotionValue + useTransform · tweens number from `from` to `to` over `duration` with formatter
  **RevealOnScroll.tsx** — useInView from Framer Motion · slide-up + opacity on viewport entry
  **PageTransition.tsx** — AnimatePresence wrapper · opacity + 8px y on enter/exit
  **TypewriterText.tsx** — char-by-char animation at `charsPerSecond` · optional cursor caret
  **EnvelopeFlight.tsx** — Dispatch cinematic · spawns N envelopes along quadratic-bezier paths from origin to edges

### 11.4 Nav  (`components/nav/`)

  **Wordmark.tsx** — Brand mark · sm/md/lg sizes · oxblood/cream tones · includes a rotated berry-600 2.5px square as the glyph
  **Stepper.tsx** — 7-step campaign progress · each step has icon (v3) + circle + label · clickable on completed steps
  **BellFlyout.tsx** — Bell button + unread badge + flyout (top-bar component); flyout shows 8 recent notifications with deep-link click

### 11.5 Marketing  (`components/marketing/`)

  **LiveTicker.tsx** [v3 NEW] — Marquee-style activity strip · cycles 25 events every 4.5s · pauses on hover

### 11.6 Campaign  (`components/campaign/`)

  **IndiaMap.tsx** — SVG outline of India with Kerala highlighted + animated berry-600 dots ripple in as targets get profiled
  **SlideThumbnail.tsx** — Single mocked-PPTX slide · supports `locked` state + typewriter rewrite
  **BudgetMeter.tsx** [v3 NEW] — Top-bar pill showing campaign spend / total budget + hover breakdown tooltip
  **ApolloCompareModal.tsx** [v3 NEW] — Side-by-side modal: our 511 vs faux Apollo 0 results

### 11.7 Agents  (`components/agents/`)

  **AgentBadge.tsx** — Circular badge with tag + status pip (animated when working) + tooltip
  **AgentRail.tsx** — Vertical 96px column showing all 10 AgentBadge cards · oxblood-900 background

### 11.8 Sheet  (`components/sheet/`)

  **SheetTable.tsx** (~210 lines after v3 inline-edit additions)
  Generic over `T`. Props: columns · rows · rowKey · density · onRowClick · selected · onSelectChange · onCellEdit · cellOverrides
  Features:
  • Column sort (sortable: true · getValue accessor)
  • Bulk selection (header + per-row checkboxes)
  • Density (comfortable / compact / dense)
  • Inline edit (double-click → contentEditable → Enter/Esc/Tab)
  • Column-fill arrival animation on first mount (80ms × col index stagger)
  • Row re-order via Framer Motion layout="position" on sort

### 11.9 Presence / Palette / Overlay  (5 modules)

  **PresenceStack.tsx** — Up to 3 Avatar components stacked -space-x-2, each with section-coloured ring · hover tooltip
  **CommandPalette.tsx** — Modal · Search input · sectioned command list (Jump / Library / Campaign / Action / Persona) · arrow-key navigation · fuzzy substring filter
  **PersonaPicker.tsx** — Modal · 3 persona cards (Maya / Aarav / Diya) · cross-fade transition on switch
  **HelpDrawer.tsx** — Right-side slide-out (420px) · 3 tabs (Shortcuts / Docs / Status) · 5 docs articles · 10 agent uptime rows
  **MorningBriefingModal.tsx** [v3 NEW] — Modal opens on first /app load · stats counter row + 3 expandable events + 2 action suggestions
  **LongRunningTray.tsx** — Bottom-right docked tray · expand/collapse · per-item progress strip · "{N} background tasks" header

### 11.10 Charts (Recharts wrappers, inline in pages)

Not extracted into a chart-primitives module. Each page imports
Recharts directly:
  • Manifesto: LineChart (LLM cost deflation)
  • Workspaces: LineChart (mini sparkline per workspace)
  • ApprovalReview: BarChart (throttle plan)
  • Analytics: FunnelChart equivalent + BarChart (source perf)
  • AgentTelemetry: LineChart per agent (30-day uptime sparkline)

---

## PART 12 — ANIMATION SYSTEM

### 12.1 Easing & duration tokens

Configured in `tailwind.config.ts → transitionTimingFunction` and
`transitionDuration`:

| Token | Value | Use |
| --- | --- | --- |
| `ease-standard` | cubic-bezier(0.32, 0.72, 0, 1) | Default UI transitions |
| `ease-emphasized` | cubic-bezier(0.16, 1, 0.3, 1) | Entrances, reveals |
| `ease-enter` | cubic-bezier(0, 0.6, 0.4, 1) | Soft slide-ins |
| `ease-exit` | cubic-bezier(0.6, 0, 1, 0.4) | Sharp departures |
| `duration-instant` | 80ms | Toggles, pressed states |
| `duration-fast` | 180ms | Hovers, micro-interactions |
| `duration-base` | 260ms | Default UI transitions |
| `duration-slow` | 420ms | Page transitions, modal open |
| `duration-slower` | 720ms | Hero entrances |
| `duration-cinematic` | 1200ms | Dispatch envelopes |

All Framer Motion `transition` props use these timings via inline arrays:
`transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}`.

### 12.2 Page-transition pattern

Wrapping every page with `<PageTransition>`:
  Initial: `{ opacity: 0, y: 8 }`
  Animate: `{ opacity: 1, y: 0 }`
  Exit: `{ opacity: 0, y: -8 }`
  Transition: `{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }`

`AnimatePresence mode="wait"` in App.tsx ensures exit completes before enter.

### 12.3 Compile-stage animation

Used by `StagedProgressStrip`:
  • Per stage: ProgressStrip fills via Framer Motion width animation
  • Duration: 600ms per stage (configurable)
  • Inter-stage pause: 60ms (visible breathing)
  • Stage label cross-fades on each advance
  • Final state: ✓ + "Ready" green checkmark

### 12.4 Typewriter pattern

`TypewriterText` component:
  • Uses requestAnimationFrame for smooth char-by-char addition
  • Default charsPerSecond: 36 (rewrite hero) · 22 (agent logs)
  • Optional cursor caret (1px berry-600 vertical bar, blinks via caret-blink keyframe)
  • Honours useReducedMotion: shows full text immediately

Used in:
  • Discovery agent log lines
  • Rewrite per-slide content
  • Compose variant bodies
  • Onboarding step 3 scrape stream

### 12.5 Sheet-arrival animation

In SheetTable:
  • `arrivalDone` state starts false
  • Each column header has `transition={{ delay: arrivalDone ? 0 : i * 0.08 }}`
  • Each cell has `transition={{ delay: arrivalDone ? 0 : ci * 0.08 }}`
  • After columns.length × 80ms + 600ms, sets `arrivalDone = true` so subsequent re-sorts don't re-stagger
  • Total reveal ~640ms for 8 visible columns

### 12.6 Envelope-flight cinematic

`EnvelopeFlight` component:
  • Generates N=85 envelopes (configurable)
  • Each envelope assigned: end position (random edge), control point (midway with offset), rotation
  • Animated via Framer Motion `animate={{ x: [...path] }}` with multi-keyframe array
  • Duration 4s · stagger 28ms per envelope
  • Origin glow: berry-600 dot with infinite pulse animation
  • Reduced-motion: just shows 20 static berry-600 dots at random positions

### 12.7 Reduced-motion rules

Two layers of reduced-motion handling:

  **Framer Motion** — `<MotionConfig reducedMotion="user">` in App.tsx
    All `motion.div` etc. inherit and honour `prefers-reduced-motion`

  **CSS** — Global `@media (prefers-reduced-motion: reduce)` block in globals.css:
    ```css
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
    ```

  **Component-level** — Use `useReducedMotion()` hook to short-circuit:
    Counters jump to final value
    Typewriters render full text immediately
    Envelope flight skips to settle frame
    Live ticker stops cycling

---

## PART 13 — THE DEMO SCRIPT (v3)

### 13.1 Cold open  (30 seconds, on /)

Presenter:
> "Eighty percent of the global B2B economy is not in any database.
> Apollo, ZoomInfo, Clay — they can't see it. NGOs, MSMEs, regional
> manufacturers, certified cooperatives. They're reachable. They do
> business. They have websites. And every existing outreach tool
> returns zero results.
>
> [pause]
>
> We built the System of Execution for relationship-driven B2B outreach.
> One prompt. The entire campaign. Overnight."

*Click "Launch the demo"* → /onboard

### 13.2 Click-by-click narrative  (~6m 30s total)

| Time | Route | Click & narration |
| --- | --- | --- |
| T+0:30 | `/onboard` | 4 clicks. "Account in. Workspace set up. Deck ingested. Source map built for India in 1.4 seconds." |
| T+0:45 | `/app` | [Morning Briefing modal opens] "Overnight, the platform ran without Maya. 47 new replies. 6 hot leads. 11 new entities. This is what 'autonomous' means: it works while you sleep." Close briefing. Click [+ New campaign]. |
| T+1:00 | `/app/new` | Prompt pre-filled. [Live interpretation: Reading · organic farms ↦ Kerala ↦ FSSAI export tier ≥ 2 ↦ partnership outreach] "Natural language. No filters. The Planner is reading my intent as I type." Click [Plan campaign]. |
| T+1:15 | `/app/campaign/c1/plan` | [Reasoning trace open] "Five sub-queries. Twelve sources. Why these and not Apollo? Look at consideration two." Read aloud. "Estimated cost: $14.20." Click [Approve plan]. |
| T+1:40 | `/app/campaign/c1/discovery` | Don't narrate for 6 seconds. [At T+6s, CR-2 hits 429] "Watch the agent rail. Crawler-2 just got rate-limited by indianspices.com. Backs off 4s. Resumes." [At T+10s, compile banner appears] "And as the run completes, the engine compiles into a structured sheet." [Banner: "Sheet ready · 511 rows"] Click [Open sheet]. |
| T+2:30 | `/app/campaign/c1/targets/sheet` | [Sheet fills column-by-column] "Five hundred and eleven organisations. Sortable. Editable." [Triple-click an Org cell, type, Enter] "Saved. Real software, not a slide deck." [Click "Compare to Apollo"] "Same prompt. Apollo: zero. Us: five hundred and eleven. That's the prompt that defines our category." Close. Click [Continue]. |
| T+3:00 | `/app/campaign/c1/rewrite` | Wait for rewrite typewriter to start. "Same deck. Section by section, rewritten for this specific recipient. Layout intact." Cycle 3 target chips. Click Compose tab. |
| T+3:30 | `/app/campaign/c1/compose` | [3 variants generate sequentially over 3.2s] "Three variants per target. Composer Agent picks one based on which evidence shape leads best. Deliverability scored. Zero spam triggers." Click [Apply variant A to all 511]. |
| T+4:00 | `/app/campaign/c1/review` | Click [Run pre-flight checks]. [7 stages tick green over 2.3s] "Seven readiness checks. DNS, DKIM, DMARC, content scan, recipient scrub, throttle, idempotency. All green. $168.52 total. Approve. Dispatch." |
| T+4:30 | `/app/campaign/c1/dispatch` | Don't narrate. Watch envelopes. [Tray docks bottom-right] [At T+5.2s, first reply notification fires] "First reply arrives while dispatch is still running." |
| T+5:00 | `/app/campaign/c1/inbox` | [5 reply toasts stream over 30s] "Forty-eight hours later. Forty-two replies. Two hot leads at 0.97 confidence." Click Aranyam hot lead. |
| T+5:30 | `/app/campaign/c1/inbox/lead/r-001` | "Now the part nobody else shows. Outreach sent at 14:32. Aranyam replied at 16:48. Meeting on Maya's calendar Thursday. If this one deal closes — projected $480K LTV. Campaign cost: $168. 228× return — if just one of two hot leads close." Hover ROI scenarios. |
| T+6:00 | `/app/knowledge-graph` | [Time-slider intro auto-plays: 50 → 5,127 entities over 2.4s] "Every single organisation Maya sourced today joins this graph. Watch — this is the last twelve months." Drag slider back, then forward. "Customers pay us to build this. It cannot be bought, only earned. The product you saw is the delivery surface. The graph is the actual asset." |
| T+6:30 | END | "Thank you. Questions?" |

### 13.3 Branching for Q&A

| Question | Route |
| --- | --- |
| "How is it priced?" | `/pricing` — drag slider to 20 clients |
| "Why now?" | `/manifesto` — scroll to LLM cost-deflation chart |
| "What about agencies?" | `/app/workspaces` — 18 client portfolio |
| "How do you prevent hallucinations?" | `/app/campaign/c1/targets/t-aranyam-001` — click citation chip |
| "Does it actually work?" | `/app/campaign/c1/analytics` |
| "What does the email actually say?" | `/app/campaign/c1/compose` |
| "How do you decide which sources to trust?" | `/app/sources` — show reliability scores + learned rules feed |
| "What's the audit trail?" | `/app/campaign/c1/audit` |
| "Can I save this as a template?" | `/app/templates` |
| "How does the team feature work?" | `/app/team` |
| "Which CRMs integrate?" | `/app/integrations` |
| "What's your security posture?" | `/trust` |
| "Show me the financials" | `/investors` |
| "What's your status page?" | `?` opens Help drawer · Status tab |
| "How reliable are the agents?" | `/app/agents` — show 30-day uptime sparklines |

### 13.4 Recovery moments

If the presenter mis-clicks or the audience needs to re-watch:

  • `⌘.` resets to canonical state and routes to `/`. Use only for major errors.
  • Inside any campaign step, clicking a completed step in the stepper navigates back. Discovery can be re-watched by re-approving the plan.
  • Sheet view always reachable via the toggle on Targets.
  • If the rewrite typewriter looks off mid-animation, click "Regenerate this rewrite" to re-type.
  • If Q&A accumulates noise in the bell, click "Mark all as read."

### 13.5 The Q&A route map

The five most-asked questions during a 7-minute pitch, mapped to surfaces:

  **"Why won't Apollo just build this?"**
  → `/app/sources` show their excluded status + reliability scores
  → `/app/knowledge-graph` time-slider showing 12 months of compounding

  **"What's the LTV / CAC?"**
  → `/investors` unit economics block: 155× LTV/CAC

  **"How do you handle bad data?"**
  → `/app/campaign/c1/discovery` show CR-2 rate-limit recovery
  → `/app/campaign/c1/audit` show validator + scoring agent entries

  **"What if the prompt is bad?"**
  → `/app/campaign/c1/plan` reasoning trace shows agent's interpretation
  → Cost gate ($14.20) prevents bad-prompt runaway

  **"Can I see real customer outcomes?"**
  → `/app/campaign/c1/inbox/lead/r-001` Hot-Lead Drilldown with ROI scenarios

---

## PART 14 — KEYBOARD SHORTCUTS

### 14.1 Global

| Shortcut | Action |
| --- | --- |
| `⌘ K` / `Ctrl K` | Open command palette |
| `⌘ P` / `Ctrl P` | Switch persona |
| `⌘ .` / `Ctrl .` | Reset demo |
| `?` | Open Help & shortcuts drawer (only when no input focused) |

### 14.2 Sheet view  (planned for v3.1)

| Shortcut | Action |
| --- | --- |
| `Arrow keys` | Navigate cells |
| `Enter` | Open row dossier modal |
| `Esc` | Exit edit mode |
| `Tab` | Move to next cell |
| `F2` / double-click | Edit cell |
| `/` | Focus filter input |

### 14.3 Inbox  (planned for v3.1)

| Shortcut | Action |
| --- | --- |
| `J` / `K` | Next / previous reply |
| `E` | Expand current reply |
| `R` | Reply |
| `A` | Add to CRM |
| `Z` | Snooze |

### 14.4 Rewrite & Compose  (planned for v3.1)

| Shortcut | Action |
| --- | --- |
| `J` / `K` | Next / previous target |
| `L` | Lock current slide |
| `U` | Unlock current slide |
| `R` | Regenerate |
| `Tab` | Switch to Compose tab |

---

## PART 15 — ACCEPTANCE CRITERIA & METRICS

### 15.1 Build quality gates

  • `npm run build` — must succeed with zero errors
  • `tsc -b --noEmit` — zero TypeScript errors (currently: 0)
  • Vite dev server boots cleanly at port 5173
  • All 33 routes return 200 via Vite dev server module endpoints
  • Production bundle ≤ 1.2 MB raw / 320 KB gzipped (currently: 1.1 MB / 312 KB)
  • Zero console errors during full 6m 30s demo flow
  • Zero React key warnings

### 15.2 Demo-flow acceptance

A presenter can complete the §13.2 click-by-click in 6m 30s with:

  • [x] Morning Briefing modal opens on first /app load (~T+0:45)
  • [x] Live planner interpretation streams on /app/new
  • [x] 4-stage compile strip on "Plan campaign" CTA
  • [x] Reasoning trace open by default on /plan
  • [x] Discovery agent rail visible on 2xl screens
  • [x] CR-2 rate-limit recovery sequence fires at ~T+2-3s into Discovery
  • [x] Compile-stage banner appears at ~T+10s into Discovery
  • [x] Sheet arrival animates column-by-column
  • [x] Sheet cells (Org / Industry) are actually editable
  • [x] Apollo Compare modal opens and shows 511 vs 0
  • [x] Rewrite typewriter completes per target in ~5s
  • [x] 3 Compose variants generate over 3.2s
  • [x] 7-stage pre-flight runs over 2.3s on Review
  • [x] Dispatch envelope cinematic plays 4s + tray docks for 90s
  • [x] First reply notification arrives at T+5.2s during dispatch
  • [x] Inbox streams 5 reply toasts over 30s
  • [x] Hot-Lead Drilldown shows timeline + ROI scenarios + HubSpot card
  • [x] Knowledge Graph time-slider plays intro auto-sweep
  • [x] Reset (⌘.) clears all stores cleanly

### 15.3 Qualitative test-viewer prompts

After a single 7-minute demo, an unprompted viewer should be able to answer:

  1. "What is the company called?" → Yes
  2. "What category does it fit into?" → Yes (System of Execution)
  3. "What problem does it solve?" → Yes (long-tail B2B targets invisible to Apollo)
  4. "How is it differentiated from Apollo?" → Yes (Apollo Compare moment)
  5. "What is the moat?" → Yes (compounding knowledge graph)
  6. "How does it price?" → Possibly (if pricing branch visited)
  7. "What did the demo book / close?" → Yes (Hot-Lead Drilldown · projected $480K)
  8. "Would you use this if you were running outreach today?" → Yes (intent)
  9. "What are the risks?" → If /investors visited (LLM-cost re-inflation · Apollo response · regulatory)

Target: 8 of 9 "yes" after a single 7-minute demo. Current: estimated 7–8.

### 15.4 Lighthouse / a11y / contrast targets

  • Lighthouse performance · desktop · target ≥ 90 (current · v3 not measured)
  • Lighthouse performance · mobile · target ≥ 75 (mobile not optimised in v3; deferred)
  • WCAG AA contrast on all default-state text/background pairs (verified for v1 palette; ink-300 explicitly flagged as decorative-only)
  • axe-core critical issues · target 0 (not run; deferred to v3.1)
  • Reduced-motion verified manually across hero, dispatch, knowledge-graph

---

## PART 16 — ROADMAP & DELIBERATE GAPS

### 16.1 What v3 deferred (and why)

These v3-plan items were intentionally not shipped in this build:

  **Route-level code-splitting**
  Bundle is still ~1.1 MB / 312 KB gzip. Would require `React.lazy()`
  wrap on every page + Suspense fallbacks. High-effort, lower-impact for
  a demo that fits in cache after first paint.
  → v3.1

  **Mobile-first redesign**
  Below md breakpoint, several /app routes show graceful refusal.
  Mobile curated views deferred.
  → v3.1

  **Webhook Playground in Settings**
  Currently Settings shows 3 mock webhook URLs. Live "send test webhook"
  button + 3-stage tray simulation deferred.
  → v3.2

  **Adaptive Demo Mode** (Presenter / Read-along / Sprint)
  The 1× pace plays well in the canonical 7-minute pitch. Adding a
  multiplier UI would require updating every timing constant.
  → v3.2

  **Smart Suggestions Stream (persistent right-rail)**
  The Inbox Agent Suggestion (v2) plus Morning Briefing suggestions (v3)
  cover the same narrative beat.
  → Not planned

  **Multi-cursor on Sheet view**
  High-effort, low-impact polish. Inline editing closed the spec gap.
  → Not planned

  **Cross-tab BroadcastChannel notifications**
  Presenter only ever opens one tab.
  → Not planned

### 16.2 v3.1 — Code-splitting + mobile

  • React.lazy on all 32 page components
  • Per-page Suspense fallback using Skeleton
  • Vite manualChunks: vendor-recharts / vendor-graph / vendor-motion / vendor-react / app
  • Mobile shell: hamburger nav · bottom tab bar · curated routes
  • Refusal pages for /rewrite, /compose, /targets/sheet, /knowledge-graph below md
  • Keyboard nav in Sheet (arrow keys + Enter + F2)
  • Estimated effort: ~13 hours

### 16.3 v3.2 — Webhook playground + Adaptive demo mode

  • Webhook live test button in Settings → API & Webhooks
  • Sample JSON request body display (syntax-coloured)
  • Tray-tracked simulated webhook delivery
  • Demo speed multiplier (0.6× Sprint / 1× Presenter / 1.6× Read-along) with auto-play toggle
  • Estimated effort: ~12 hours

### 16.4 v4 — Production replatform (out of scope for the demo)

This blueprint documents the demo. The real v4 production system would:

  • Replace mock service.ts with real backend (Node + Postgres + LLM router)
  • Real authentication (workspace-scoped JWT)
  • Real CRM webhooks (HubSpot + Salesforce + Attio + Pipedrive + Folk)
  • Real Cal.com / Calendly OAuth integration
  • Real SMTP delivery via Postmark / SendGrid / Gmail relay
  • Real crawl infrastructure with per-source reliability tracking
  • Real per-target deck rewriting (LibreOffice + LLM)
  • Real DPDP/GDPR audit log with cryptographic chaining
  • Real billing on Stripe with usage-based metering

The demo deliberately implements none of this. The point of the demo is
the UX — the v4 work is everything visible in the demo, but actually
connected.

---

## PART 17 — APPENDICES

### Appendix A — Full file inventory

  Configuration (6 files):
    package.json
    tsconfig.json
    tailwind.config.ts
    postcss.config.js
    vite.config.ts
    index.html

  Public assets (1 file):
    public/favicon.svg

  Source root (3 files):
    src/main.tsx
    src/App.tsx
    src/styles/globals.css

  Types (2 files):
    src/types/index.ts (205 lines)
    src/types/v2.ts (189 lines)

  Lib (4 files):
    src/lib/cn.ts
    src/lib/format.ts
    src/lib/toast.ts (v3)
    src/lib/mock/eventBus.ts (82 lines)
    src/lib/mock/scheduler.ts (135 lines · v3 visibility API)
    src/lib/mock/service.ts (50 lines)
    src/lib/mock/timings.ts (17 lines)

  Mock data (21 files):
    agents.ts (144) · analytics.ts (41) · audit.ts (211) · campaigns.ts (69) ·
    customer-activity.ts (29) · discovery-log.ts (58) · integrations.ts (25) ·
    knowledgeGraph.ts (83) · lead-outcomes.ts (234) · morning-briefing.ts (67) ·
    notifications.ts (197) · plans.ts (198) · proposals.ts (106) ·
    reasoning-traces.ts (34) · replies.ts (191) · source-rules.ts (73) ·
    sources-library.ts (266) · targets-kerala.ts (1137) · team.ts (56) ·
    templates.ts (103) · variants.ts (51) · workspaces.ts (64)

  Stores (5 files):
    campaignStore.ts · demoStore.ts · notificationStore.ts ·
    trayStore.ts · uiStore.ts

  Layouts (3 files):
    PublicShell.tsx · AppShell.tsx (301 lines) · CampaignShell.tsx

  Components — primitives (9 files):
    Avatar · Badge · Button · Card · EmptyState · Input ·
    ProgressStrip · Skeleton · StatusPip

  Components — motion (5 files):
    AnimatedCounter · EnvelopeFlight · PageTransition ·
    RevealOnScroll · TypewriterText

  Components — nav (3 files):
    BellFlyout · Stepper · Wordmark

  Components — marketing (1 file):
    LiveTicker

  Components — campaign (4 files):
    ApolloCompareModal · BudgetMeter · IndiaMap · SlideThumbnail

  Components — domain (other) (9 files):
    agents/AgentBadge · agents/AgentRail
    briefing/MorningBriefingModal
    error/ErrorBoundary
    help/HelpDrawer
    palette/CommandPalette · palette/PersonaPicker
    presence/PresenceStack
    sheet/SheetTable
    tray/LongRunningTray

  Pages (32 files):
    AgentTelemetry.tsx · Analytics.tsx · ApprovalReview.tsx ·
    CampaignAudit.tsx · CampaignHome.tsx · Compose.tsx · Discovery.tsx ·
    Dispatch.tsx · HotLeadDrilldown.tsx · Inbox.tsx · Integrations.tsx ·
    Investors.tsx · KnowledgeGraph.tsx · Landing.tsx · Manifesto.tsx ·
    NewCampaign.tsx · NotFound.tsx · Notifications.tsx · Onboarding.tsx ·
    PlanReview.tsx · Pricing.tsx · Rewrite.tsx · SearchResults.tsx ·
    Settings.tsx · SourceLibrary.tsx · TargetDetail.tsx · TargetList.tsx ·
    TargetSheet.tsx · Team.tsx · Templates.tsx · Trust.tsx · Workspaces.tsx

  **TOTAL: ~95 TypeScript source files · ~12,000+ lines of code**

### Appendix B — Line-count manifest (top files)

| File | Lines |
| --- | --- |
| pages/TargetSheet.tsx | 465 |
| pages/HotLeadDrilldown.tsx | 363 |
| pages/Landing.tsx | 358 |
| pages/Compose.tsx | 358 |
| pages/ApprovalReview.tsx | 359 |
| pages/Discovery.tsx | 342 |
| pages/KnowledgeGraph.tsx | 331 |
| layouts/AppShell.tsx | 301 |
| pages/Onboarding.tsx | 301 |
| pages/Inbox.tsx | 299 |
| pages/TargetDetail.tsx | 290 |
| pages/PlanReview.tsx | 264 |
| pages/Pricing.tsx | 264 |
| pages/Rewrite.tsx | 259 |
| pages/Investors.tsx | 239 |
| pages/Settings.tsx | 229 |
| pages/NewCampaign.tsx | 224 |
| pages/SourceLibrary.tsx | 222 |
| pages/SearchResults.tsx | 209 |
| pages/Workspaces.tsx | 172 |
| pages/Notifications.tsx | 167 |
| pages/AgentTelemetry.tsx | 167 |
| pages/Analytics.tsx | 150 |
| pages/Dispatch.tsx | 152 |
| pages/CampaignAudit.tsx | 192 |
| pages/TargetList.tsx | 197 |
| pages/Manifesto.tsx | 138 |
| pages/Templates.tsx | 112 |
| pages/Integrations.tsx | 130 |
| pages/Team.tsx | 130 |
| pages/Trust.tsx | 190 |
| pages/CampaignHome.tsx | 183 |
| lib/mock/data/targets-kerala.ts | 1,137 |
| lib/mock/data/sources-library.ts | 266 |
| lib/mock/data/lead-outcomes.ts | 234 |
| lib/mock/data/audit.ts | 211 |
| lib/mock/data/plans.ts | 198 |
| lib/mock/data/notifications.ts | 197 |

### Appendix C — Mock-data shapes (TypeScript interfaces)

(See `src/types/index.ts` and `src/types/v2.ts` for the canonical
TypeScript interfaces. Below is the conceptual map.)

  • `Workspace` — id, name, client, industry, plan, region, brand{voice,
    capabilities, colors}, asset{filename, slides, sizeBytes},
    kpis30d{campaigns, replies, hotLeads}, status, replyTrend
  • `Campaign` — id, workspaceId, name, prompt, icpSummary, depth,
    createdAt, currentStep, status, plan, targetCountDisplay, targets,
    approvals, inbox, analytics, attachedDeck
  • `Target` — id, name, geography{city, state, country, lat, lng},
    industry, confidence, evidence[], contact{...}, riskCheck{...},
    rewrites[], emailSubject, emailPreview
  • `EvidenceClaim` — id, claim, sources[]{url, snippet, crawledAt,
    extractionConfidence}, claimConfidence
  • `SlideRewrite` — slide, sectionType, locked, original, rewritten, title?
  • `PlannerOutput` — subQueries[], estimatedTargets, estimatedCostUsd,
    estimatedRuntimeMin, confidenceFloor, locks[], compliance[]
  • `PlannerSubQuery` — id, label, sources[]
  • `SourceLeaf` — id, url, expectedCount, lastSuccessfulCrawl,
    extractionSuccessRate
  • `ApprovalState` — discriminated union of pending/approved/edited/locked
  • `Reply` — id, targetId, sender{...}, subject, body, receivedAt,
    classification, classifierConfidence, reasoning, suggestedAction,
    hotLead
  • `AnalyticsSnapshot` — sent, delivered, opened, replied, meetingsBooked,
    pipelineUsd, costPerMeetingUsd, sourcePerf[], funnel[]
  • `KgNode` — id, kind, label, weight, geography?, lastRefresh?,
    refCount?, confidence?, vertical?, firstCrawledMonthsAgo? (v3)
  • `Agent` (v2) — id, label, tag, description, status, lastAction,
    lastActionAt, avgConfidence, avgLatencyMs, uptime30d
  • `Notification` (v2) — id, type, severity, title, body, longBody?,
    deepLink, sourceAgent?, actorName?, createdAt, read, archived
  • `AuditEvent` (v2) — id, campaignId, actorType, actorId, actorName,
    eventType, label, payload, deepLink?, createdAt
  • `Integration` (v2) — id, provider, label, category, connected,
    lastSyncAt?, metricsLine?
  • `Template` (v2) — id, title, summary, prompt, icpSummary, defaultTone,
    lockedSections, sharedWith, usageCount, lastEditedAt
  • `SourceLibraryEntry` (v2) — id, url, vertical, geography, reliability,
    reliabilityTrend, coverage, lastCrawlAt, lastReliabilityChangeAt,
    status, learnedRules
  • `Variant` (v2) — targetId, variantKey, label, subject, body,
    deliverabilityScore, readingTimeSec, breakdown{...}
  • `LeadOutcome` (v3) — id, targetId, targetName, contactName,
    contactRole, contactEmail, classification, confidence, variantUsed,
    variantLabel, deliverabilityScore, status, hubspotId, hubspotStage,
    meetingAt, meetingDuration, meetingChannel, nextAction, nextActionDue,
    scenarios[]{label, ltvUsd, closeRate, contractMonths, commissionRate,
    note}, defaultScenario, events[], replyExcerpt
  • `TrayItem` (v2) — id, kind, title, subText, progress, etaMs?,
    completed, createdAt
  • `TeamMember` (v2) — id, name, role, currentRoute, currentSection,
    lastActiveAt

### Appendix D — Build & run instructions

```bash
# Install
npm install

# Dev — http://localhost:5173/
npm run dev

# Build — outputs dist/
npm run build

# Preview production build
npm run preview
```

System requirements:
  • Node.js 18+
  • ~360 MB free disk (node_modules)
  • Modern browser (Chrome 120+, Firefox 120+, Safari 17+, Edge 120+)
  • Min screen 1024px wide for /app routes (1280px recommended)

### Appendix E — The "north star" voice & tone rules

These rules govern every microcopy decision in the product.

**WRITE:**
  • "511 organisations researched in 4h 12m"
  • "0 of these exist in Apollo. 0 in Clay."
  • "Section-level rewriting, layout intact"
  • "Cost: $14.20 / Approve to proceed"
  • "Sources cited per claim. No exceptions."

**DO NOT WRITE:**
  • "Powered by AI"
  • "Revolutionary AI platform"
  • "Smart writing assistant"
  • "Lightning fast"
  • "Cutting-edge technology"

**Voice:**
  Editorial. Declarative. Evidence-led. Numbers carry the argument.
  Adjectives are rationed. No exclamation marks anywhere in the UI.
  The product never says "AI" about itself — it says "agent," "research
  engine," "the platform," or names the specific agent ("Planner Agent,"
  "Crawler Agent," "Profiling Agent").

**Microcopy norm:**
  Precise verbs. Concrete numbers. No hype.

  Empty state:   "No campaigns yet. The first one writes itself in
                  under a minute."
  Loading:       "Decomposing query into 7 sub-queries…"
  Success toast: "Campaign approved. 511 messages queued for safe dispatch."
  Error toast:   "Source temporarily unreachable. Skipped and logged."

**v2/v3 additions (loading verbs):**
  Loading verbs are SPECIFIC, never "Loading…":
    "Compiling research sheet…"
    "Cross-referencing 11 sources for Aranyam Organic Farms…"
    "Resolving 7 duplicate entities…"
    "Computing source reliability scores…"
    "Generating 3 email variants…"
    "Running pre-flight check: DNS alignment…"

**Status microcopy:**
  Use the WORK COMPLETED, never time elapsed:
    OK:   "127 entities resolved · 7 duplicates merged"
    BAD:  "Done in 3.2 seconds"

  Idle microcopy describes the WATCHED STATE:
    OK:   "Watching for replies · last classification 2m ago"
    BAD:  "Waiting for replies"

### Appendix F — Glossary of terms

  **Agent** — One of 10 named autonomous workers in the system
    (Planner / Crawler-1/2/3 / Extractor / Profiler / Scorer / Validator
    / Composer / Dispatcher). Each has a tag, a colour, and a behavioural
    profile.

  **AgentRail** — Vertical 96px column of AgentBadge components shown on
    /discovery. Each badge animates its status pip as the agent picks
    up or finishes work.

  **Agent rail handoff arc** — (planned) SVG arc drawn between two agent
    badges when work hands off (e.g. CR-1 → EXT). Not yet implemented.

  **Apollo Compare Lens** — v3 feature: side-by-side modal showing 511
    Agentic OS results vs 0 Apollo results for the same prompt.

  **AaaS** — Agent-as-a-Service. The pricing paradigm replacing per-seat
    SaaS. Charge per autonomous work completed, not per user.

  **BudgetMeter** — v3 top-bar pill showing campaign spend / total budget.
    Hover for breakdown. Click for analytics.

  **c1** — Canonical demo campaign id. "Kerala FSSAI organic farms"

  **Compile stage** — Multi-stage visible loading pattern. Used at end of
    Discovery, on Onboarding finish, on New Campaign plan, on pre-flight
    checks, on sheet export. Always has named stages, never "Loading…"

  **Confidence floor** — Minimum confidence score (default ≥ 0.82) below
    which an entity is dropped from the campaign.

  **DPDP** — Digital Personal Data Protection Act 2023 (India).

  **DPIIT** — Department for Promotion of Industry and Internal Trade
    (Indian govt). Recognises startups + hardware incubators.

  **FCRA** — Foreign Contribution Regulation Act (India). Regulates NGO
    foreign-donor eligibility.

  **FPO / FPC** — Farmer Producer Organisation / Farmer Producer Company.
    Indian cooperative legal structures.

  **FSSAI** — Food Safety and Standards Authority of India. Tier-3 is
    export-grade.

  **Hot lead** — Reply classified with positive intent + high confidence
    (≥ 0.94). The Inbox surfaces them in oxblood-800 callout cards.

  **Hot-Lead Drilldown** — v3 page showing the full timeline from outreach
    sent to projected LTV. Closes the customer-outcome loop.

  **Knowledge graph** — The proprietary entity database. 5,127 indexed
    organisations across 23 countries. The compounding moat.

  **Last verified** — Per-target timestamp showing when the engine last
    cross-referenced the target's evidence claims.

  **LiveTicker** — v3 marquee strip on the Landing footer with 25
    cycling customer-activity events.

  **Long-tail entity** — An organisation not present in commercial
    databases (Apollo, ZoomInfo, Clay). The platform's coverage moat.

  **MMA** — Morning Briefing Modal (Acronym; "Morning Briefing" elsewhere).
    v3 modal opening on first /app load.

  **Morning Briefing** — v3 "what the platform did overnight" overlay.
    Establishes the autonomous-while-you-sleep claim.

  **MSME** — Micro/Small/Medium Enterprise. 71.6 million in India.

  **Persona** — One of Maya / Aarav / Diya. Switchable via ⌘P. Cosmetic
    only — same underlying data.

  **Pre-flight** — 7-stage check sequence run before dispatch. Visible
    on /review.

  **Realism Engine** — The collection of patterns (heartbeat tick,
    last-synced, presence drift, compile stages, agent rail telemetry,
    friction floors) that make the demo feel like production software.

  **Reasoning trace** — Planner Agent's "How I'm thinking about this"
    panel on /plan. 4 numbered considerations.

  **Section-level rewriting** — The hero capability. Per-target rewriting
    of slides 4, 6, 8 in the user's deck while preserving layout, fonts,
    locked slides.

  **Sheet view** — /targets/sheet. Virtualised data table with column-fill
    arrival animation and inline editing.

  **System of Execution** — The category the product claims. Contrasted
    with "system of record" (Apollo, ZoomInfo, Clay).

  **Time slider** — v3 Knowledge Graph control. Drag from 0 to 12 months
    ago to see the graph compound.

  **Tray** — Bottom-right docked surface for long-running background
    operations (dispatch, export, re-research, re-index, integration sync).

  **VariantKey** — A / B / C. Three pre-written email variants per target.
    Cluster-led / Credential-led / Case-study-led.

---

## Closing note

This blueprint is the source of truth for v3.0 of the Agentic Relationship
OS demo prototype. If you change code, update this document. If the
document and code disagree, the code wins — but file an issue to bring
the document back in sync.

The product itself (the v4 production system) does not yet exist. This
blueprint describes the demo that explains what the product would be.

The demo is the pitch. The pitch is the product narrative. The narrative
is what gets funded. Treat every word here as fundable copy until proven
otherwise.

— Document author · v3.0 build · 2026-05-23

