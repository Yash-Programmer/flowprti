// v2 type additions for the Feels Real expansion.

export type AgentId =
  | 'planner'
  | 'crawler-1'
  | 'crawler-2'
  | 'crawler-3'
  | 'extractor'
  | 'profiler'
  | 'scorer'
  | 'validator'
  | 'composer'
  | 'dispatcher'

export type AgentStatus = 'idle' | 'working' | 'backing-off' | 'blocked' | 'error'

export interface Agent {
  id: AgentId
  label: string
  tag: string
  description: string
  status: AgentStatus
  lastAction: string
  lastActionAt: string
  avgConfidence: number
  avgLatencyMs: number
  uptime30d: number
}

export type NotificationType = 'agent' | 'system' | 'reply' | 'team' | 'billing'
export type NotificationSeverity = 'info' | 'success' | 'warn' | 'error'

export interface Notification {
  id: string
  type: NotificationType
  severity: NotificationSeverity
  title: string
  body: string
  longBody?: string
  deepLink: string
  sourceAgent?: AgentId
  actorName?: string
  createdAt: string
  read: boolean
  archived: boolean
}

export type PresenceSection =
  | 'rewrite'
  | 'compose'
  | 'targets'
  | 'inbox'
  | 'plan'
  | 'discovery'
  | 'approval'
  | 'other'

export interface Presence {
  userId: string
  name: string
  avatarSeed: string
  currentRoute: string
  section: PresenceSection
  lastSeenAt: string
}

export type AuditActorType = 'human' | 'agent'

export type AuditEventType =
  | 'plan'
  | 'discovery'
  | 'approval'
  | 'dispatch'
  | 'reply'
  | 'edit'
  | 'comment'
  | 're-research'
  | 'integration'
  | 'setting-change'
  | 'template'

export interface AuditEvent {
  id: string
  campaignId: string
  actorType: AuditActorType
  actorId: string
  actorName: string
  eventType: AuditEventType
  label: string
  payload: Record<string, unknown>
  deepLink?: string
  createdAt: string
}

export type IntegrationCategory = 'crm' | 'calendar' | 'email'

export interface Integration {
  id: string
  provider: string
  label: string
  category: IntegrationCategory
  connected: boolean
  lastSyncAt?: string
  metricsLine?: string
}

export interface Template {
  id: string
  title: string
  summary: string
  prompt: string
  icpSummary: string
  defaultTone: number
  lockedSections: number[]
  sharedWith: 'private' | 'workspace'
  usageCount: number
  lastEditedAt: string
}

export interface SourceLibraryEntry {
  id: string
  url: string
  vertical: string
  geography: string
  reliability: number
  reliabilityTrend: number
  coverage: number
  lastCrawlAt: string
  lastReliabilityChangeAt: string
  status: 'active' | 'excluded' | 'monitoring'
  learnedRules: string[]
}

export type VariantKey = 'A' | 'B' | 'C'

export interface VariantBreakdown {
  senderReputation: number
  subjectAnalysis: number
  bodyContentScan: number
  spamTriggers: number
  links: { count: number; safe: number }
}

export interface Variant {
  targetId: string
  variantKey: VariantKey
  label: string
  subject: string
  body: string
  deliverabilityScore: number
  readingTimeSec: number
  breakdown: VariantBreakdown
}

export interface ReasoningTrace {
  forCategory: 'kerala-fssai' | 'vc-climate' | 'ngo-water'
  agent: 'planner'
  considerations: string[]
}

export interface TeamMember {
  id: string
  name: string
  role: 'Owner' | 'Manager' | 'Strategist' | 'Coordinator' | 'Reviewer'
  currentRoute: string
  currentSection: PresenceSection
  lastActiveAt: string
}

export interface TrayItem {
  id: string
  kind: 'dispatch' | 're-research' | 'export' | 'integration-sync' | 're-index'
  title: string
  subText: string
  progress: number
  etaMs?: number
  completed: boolean
  createdAt: string
}

export interface SavedView {
  id: string
  name: string
  columnsVisible: string[]
  density: 'comfortable' | 'compact' | 'dense'
  sortBy?: string
  sortDir?: 'asc' | 'desc'
  filter?: string
}
