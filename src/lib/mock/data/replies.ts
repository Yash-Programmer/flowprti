import type { Reply } from '@/types'
import { KERALA_TARGETS } from './targets-kerala'

const t = (id: string) => KERALA_TARGETS.find((x) => x.id === id)!

export const REPLIES: Reply[] = [
  {
    id: 'r-001',
    targetId: 't-aranyam-001',
    sender: { name: t('t-aranyam-001').contact.name, email: t('t-aranyam-001').contact.email, org: t('t-aranyam-001').name },
    subject: 'Re: Cardamom & pepper sourcing — Studio 31 distribution partnership',
    body: `Hi Maya,

Thanks for the personalised outreach — the case study reference to a Wayanad-cluster cardamom placement into Whole Foods is precisely the route we have been looking for.

Open to a 6-week pilot on cardamom export to US specialty channels. Can you share certificate of analysis docs and a sample sourcing contract?

A call this week works for me — Wednesday or Thursday after 4pm IST.

Regards,
Naveen Pillai
Managing Director, Aranyam Organic Farms Pvt Ltd`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    classification: 'positive',
    classifierConfidence: 0.97,
    reasoning:
      'Positive intent: "interested in exploring a sample shipment partnership" and explicit availability for a call.',
    suggestedAction: 'add-to-crm',
    hotLead: true,
  },
  {
    id: 'r-002',
    targetId: 't-kuttanad-002',
    sender: { name: t('t-kuttanad-002').contact.name, email: t('t-kuttanad-002').contact.email, org: t('t-kuttanad-002').name },
    subject: 'Re: Pokkali rice export — distribution partnership for Kuttanad',
    body: `Maya — appreciate the precision of the email.

The Pokkali GI angle and the 380-acre cluster figures are accurate, and the Northeast specialty positioning sounds right.

Send a slot for a call this Thursday after 4pm IST.

— Anita George
CEO, Kuttanad Agri Collective`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
    classification: 'positive',
    classifierConfidence: 0.94,
    reasoning: 'Explicit meeting request with a time window.',
    suggestedAction: 'add-to-crm',
    hotLead: true,
  },
  {
    id: 'r-003',
    targetId: 't-westernghats-003',
    sender: { name: t('t-westernghats-003').contact.name, email: t('t-westernghats-003').contact.email, org: t('t-westernghats-003').name },
    subject: 'Re: Idukki cardamom & cinnamon — a US specialty co-pack programme',
    body: `Maya, this is well-researched. The Quality-Mark certification reference is correct.

We are in middle of an existing co-pack programme with a Singapore buyer through Q2-2026 — would prefer to revisit in Q3.

Glad to be on a watch list for the Q3 cohort.

— Rohan Varghese`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    classification: 'objection',
    classifierConfidence: 0.86,
    reasoning: 'Soft timing objection with constructive re-engage signal (Q3 watch list).',
    suggestedAction: 'add-to-crm',
    hotLead: false,
  },
  {
    id: 'r-004',
    targetId: 't-malabar-005',
    sender: { name: t('t-malabar-005').contact.name, email: t('t-malabar-005').contact.email, org: t('t-malabar-005').name },
    subject: 'Re: 8,400 MT cashew capacity — a North-American specialty programme',
    body: `Studio 31 — your $4.6M FOB reference for the Kollam co-operative is impressive.

Please loop in our export ops lead Sangeetha Iyer (sangeetha@malabarcashew.coop). She handles co-packer scoping.

— Mathew Joseph
Export Director`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    classification: 'referral',
    classifierConfidence: 0.91,
    reasoning: 'Hand-off to a colleague — a referral with named replacement contact.',
    suggestedAction: 'add-to-crm',
    hotLead: false,
  },
  {
    id: 'r-005',
    targetId: 't-wynad-008',
    sender: { name: t('t-wynad-008').contact.name, email: t('t-wynad-008').contact.email, org: t('t-wynad-008').name },
    subject: 'Re: Wayanad Arabica — US specialty coffee placement',
    body: `Maya, the Rainforest-Alliance + Wayanad-GI framing is exactly right.

Interested in detailed conversation. Can you share your usual contracting structure (FOB? Forward? Multi-buyer syndication?) ahead of a call?

— Deepa Kurian
Estate Director, Wayanad Coffee & Cardamom Estate`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    classification: 'positive',
    classifierConfidence: 0.92,
    reasoning: 'Asks for structural details — high-intent commercial response.',
    suggestedAction: 'draft-response',
    hotLead: false,
  },
  {
    id: 'r-006',
    targetId: 't-attappadi-004',
    sender: { name: t('t-attappadi-004').contact.name, email: t('t-attappadi-004').contact.email, org: t('t-attappadi-004').name },
    subject: 'Re: Attappadi millets — partnership for the IYM-2023 momentum',
    body: `Hello — your message reached us in Malayalam translation, thank you.

Federation is currently revising governance structure post a state-board audit. Will respond formally in 4–6 weeks.

— Suja Kumari`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    classification: 'objection',
    classifierConfidence: 0.82,
    reasoning: 'Procedural delay; not a refusal.',
    suggestedAction: 'archive',
    hotLead: false,
  },
  {
    id: 'r-007',
    targetId: 't-ekm-012',
    sender: { name: t('t-ekm-012').contact.name, email: t('t-ekm-012').contact.email, org: t('t-ekm-012').name },
    subject: 'Re: Cardamom + tea bundle — US specialty placement, 2026',
    body: `Maya — yes, the Q1 reliability score reference is accurate.

We can move to a 60-minute commercial conversation next week. Tuesday or Wednesday IST evening works.

— Anjali Thomas
Trade Director, Kochi Spice & Tea Trading Co-op`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    classification: 'positive',
    classifierConfidence: 0.93,
    reasoning: 'Commercial-meeting confirmation with availability.',
    suggestedAction: 'add-to-crm',
    hotLead: false,
  },
  {
    id: 'r-008',
    targetId: 't-vaikom-007',
    sender: { name: t('t-vaikom-007').contact.name, email: t('t-vaikom-007').contact.email, org: t('t-vaikom-007').name },
    subject: 'Re: Virgin coconut oil — US specialty co-pack opportunity',
    body: `Maya — appreciate the personalised note.

For the moment we are tied into a Sri Lankan co-packer through 2027. Please remove us from the immediate cohort.

— Prakash Nair`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
    classification: 'not-interested',
    classifierConfidence: 0.89,
    reasoning: 'Existing contractual commitment cited; explicit "remove".',
    suggestedAction: 'archive',
    hotLead: false,
  },
  {
    id: 'r-009',
    targetId: 't-palakkad-006',
    sender: { name: t('t-palakkad-006').contact.name, email: t('t-palakkad-006').contact.email, org: t('t-palakkad-006').name },
    subject: 'Re: Navara GI rice — heritage-grain placement programme',
    body: `Maya — Whole Foods grains team approval for Navara is genuinely something we have been pursuing.

Are you the placement partner of record? If yes, please share a placement-partner agreement template.

— Lakshmi Menon
Chief Operations, Palakkad Heritage Rice FPO`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    classification: 'positive',
    classifierConfidence: 0.91,
    reasoning: 'Asks for a partnership-of-record agreement — strong commercial intent.',
    suggestedAction: 'draft-response',
    hotLead: false,
  },
  {
    id: 'r-010',
    targetId: 't-nilambur-009',
    sender: { name: t('t-nilambur-009').contact.name, email: t('t-nilambur-009').contact.email, org: t('t-nilambur-009').name },
    subject: 'Re: Forest-grown pepper + vanilla — single-origin US placement',
    body: `Vinod here — currently out of office through end of month. Will respond on return.

Out-of-office automatic message.`,
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 40).toISOString(),
    classification: 'oof',
    classifierConfidence: 0.96,
    reasoning: 'Automatic OOO signature.',
    suggestedAction: 'archive',
    hotLead: false,
  },
]
