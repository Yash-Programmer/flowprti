export type Persona = 'maya' | 'aarav' | 'diya'

export type Plan = 'enthusiast' | 'enterprise'
export type Region = 'us' | 'eu' | 'india'

export interface Workspace {
  id: string
  name: string
  client: string
  industry: string
  plan: Plan
  region: Region
  brand: {
    voice: string
    capabilities: string[]
    colors: string[]
  }
  asset: {
    filename: string
    slides: number
    sizeBytes: number
  }
  kpis30d: {
    campaigns: number
    replies: number
    hotLeads: number
  }
  status: 'active' | 'setup'
  replyTrend: number[]
}

export type CampaignStep =
  | 'brief'
  | 'plan'
  | 'discovery'
  | 'targets'
  | 'rewrite'
  | 'review'
  | 'dispatch'
  | 'inbox'
  | 'analytics'

export interface SourceLeaf {
  id: string
  url: string
  expectedCount: number
  lastSuccessfulCrawl: string
  extractionSuccessRate: number
}

export interface PlannerSubQuery {
  id: string
  label: string
  sources: SourceLeaf[]
}

export interface PlannerOutput {
  subQueries: PlannerSubQuery[]
  estimatedTargets: number
  estimatedCostUsd: number
  estimatedRuntimeMin: number
  confidenceFloor: number
  locks: { slide: number; reason: string }[]
  compliance: Array<'DPDP' | 'GDPR' | 'CAN-SPAM' | 'CASL'>
}

export interface EvidenceClaim {
  id: string
  claim: string
  sources: {
    url: string
    snippet: string
    crawledAt: string
    extractionConfidence: number
  }[]
  claimConfidence: number
}

export type SectionType =
  | 'title'
  | 'agenda'
  | 'about'
  | 'value-prop'
  | 'how-it-works'
  | 'case-study'
  | 'pricing'
  | 'why-partner'
  | 'compliance'
  | 'next-steps'

export interface SlideRewrite {
  slide: number
  sectionType: SectionType
  locked: boolean
  original: string
  rewritten: string
  title?: string
}

export interface Target {
  id: string
  name: string
  geography: { city: string; state: string; country: string; lat: number; lng: number }
  industry: string
  confidence: number
  evidence: EvidenceClaim[]
  contact: {
    name: string
    role: string
    email: string
    smtpVerified: boolean
    linkedinUrl: string
  }
  riskCheck: {
    onDnc: boolean
    spamHistory: number
    domainRep: number
    regime: 'India · DPDP' | 'EU · GDPR' | 'US · CAN-SPAM'
  }
  rewrites: SlideRewrite[]
  emailSubject: string
  emailPreview: string
}

export type ApprovalState =
  | { status: 'pending' }
  | { status: 'approved'; approvedAt: string }
  | { status: 'edited'; approvedAt: string; editNotes: string }
  | { status: 'locked'; reason: string }

export interface Reply {
  id: string
  targetId: string
  sender: { name: string; email: string; org: string }
  subject: string
  body: string
  receivedAt: string
  classification: 'positive' | 'referral' | 'objection' | 'not-interested' | 'oof'
  classifierConfidence: number
  reasoning: string
  suggestedAction: 'add-to-crm' | 'draft-response' | 'archive'
  hotLead: boolean
}

export interface AnalyticsSnapshot {
  sent: number
  delivered: number
  opened: number
  replied: number
  meetingsBooked: number
  pipelineUsd: number
  costPerMeetingUsd: number
  sourcePerf: { sourceUrl: string; contributedTargets: number; highConfShare: number }[]
  funnel: { step: string; count: number; pct: number }[]
}

export interface Campaign {
  id: string
  workspaceId: string
  name: string
  prompt: string
  icpSummary: string
  depth: 'fast' | 'deep'
  createdAt: string
  currentStep: CampaignStep
  status: 'live' | 'draft' | 'complete'
  plan: PlannerOutput
  targetCountDisplay: number
  targets: Target[]
  approvals: Record<string, ApprovalState>
  inbox: Reply[]
  analytics: AnalyticsSnapshot
  attachedDeck: string
}

export interface KgNode {
  id: string
  kind: 'org' | 'source' | 'vertical'
  label: string
  weight: number
  geography?: string
  lastRefresh?: string
  refCount?: number
  confidence?: number
  vertical?: string
  firstCrawledMonthsAgo?: number
}

export interface KgEdge {
  source: string
  target: string
  weight: number
}

export interface KnowledgeGraph {
  nodes: KgNode[]
  edges: KgEdge[]
  metrics: {
    cacheHitRate: number
    meanCostPerTargetUsd: number
    sourceReliabilityRules: number
    totalEntities: number
    countriesIndexed: number
  }
}
