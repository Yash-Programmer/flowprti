// The full ~80-line agent activity log streamed during /discovery.
// Lines arrive irregularly to feel real.

export type LogTag = 'PLANNER' | 'CRAWLER-1' | 'CRAWLER-2' | 'EXTRACT' | 'PROFILE'

export interface LogLine {
  tag: LogTag
  text: string
  delayMs: number  // delay BEFORE this line appears, relative to previous
}

export const DISCOVERY_LOG: LogLine[] = [
  { tag: 'PLANNER',   text: 'decomposed prompt → 5 sub-queries, 12 sources', delayMs: 0 },
  { tag: 'PLANNER',   text: 'compute budget reserved: $14.20', delayMs: 80 },
  { tag: 'CRAWLER-1', text: 'GET apeda.gov.in/exporters?state=KE&category=organic', delayMs: 240 },
  { tag: 'CRAWLER-2', text: 'GET fssai.gov.in/license-search?act=KE&category=export', delayMs: 220 },
  { tag: 'CRAWLER-1', text: '200 OK · 38 records parsed · 1.2s', delayMs: 460 },
  { tag: 'EXTRACT',   text: 'normalizing 38 entities against entity-resolver v3', delayMs: 180 },
  { tag: 'CRAWLER-2', text: '200 OK · 62 records parsed · 1.6s', delayMs: 360 },
  { tag: 'EXTRACT',   text: 'deduplicating · 7 dupes merged across registries', delayMs: 200 },
  { tag: 'PROFILE',   text: 'Aranyam Organic Farms Pvt Ltd · evidence packet built', delayMs: 380 },
  { tag: 'CRAWLER-1', text: 'GET apeda.gov.in/tracenet/farm-certifications', delayMs: 240 },
  { tag: 'CRAWLER-2', text: 'GET indianspices.com/export/registered-exporters?state=kerala', delayMs: 220 },
  { tag: 'CRAWLER-2', text: '429 Too Many Requests · backing off 4s · re-queued', delayMs: 460 },
  { tag: 'PROFILE',   text: 'Kuttanad Agri Collective · evidence packet built', delayMs: 280 },
  { tag: 'CRAWLER-1', text: '200 OK · 62 records parsed · 2.0s', delayMs: 380 },
  { tag: 'EXTRACT',   text: 'source-reliability score for apeda.gov.in: 0.96 (Q1)', delayMs: 160 },
  { tag: 'CRAWLER-2', text: 'resumed · 26 records parsed · backoff cleared', delayMs: 320 },
  { tag: 'PROFILE',   text: 'Western Ghats Spice Collective · evidence packet built', delayMs: 320 },
  { tag: 'CRAWLER-2', text: '200 OK · 78 records parsed · 2.2s', delayMs: 280 },
  { tag: 'EXTRACT',   text: 'cross-validating FSSAI ↔ APEDA records · 24 matched', delayMs: 240 },
  { tag: 'PROFILE',   text: 'Malabar Coast Cashew Exporters Co-op · evidence packet built', delayMs: 280 },
  { tag: 'CRAWLER-1', text: 'GET organic.kerala.gov.in/certified-list', delayMs: 240 },
  { tag: 'CRAWLER-2', text: 'GET nabard.org/fpo-portal/state-kerala', delayMs: 220 },
  { tag: 'PROFILE',   text: 'Attappadi Hill Farmers Federation · evidence packet built', delayMs: 320 },
  { tag: 'CRAWLER-1', text: '200 OK · 92 records parsed · 2.4s', delayMs: 400 },
  { tag: 'EXTRACT',   text: 'organic-certification cross-walk · 19 new matches', delayMs: 200 },
  { tag: 'PROFILE',   text: 'Palakkad Heritage Rice FPO · evidence packet built', delayMs: 240 },
  { tag: 'CRAWLER-2', text: '200 OK · 48 records parsed · 1.8s', delayMs: 280 },
  { tag: 'EXTRACT',   text: 'low-confidence drop: 11 entities below 0.82 floor', delayMs: 220 },
  { tag: 'PROFILE',   text: 'Vaikom Coconut Producer Company · evidence packet built', delayMs: 320 },
  { tag: 'CRAWLER-1', text: 'GET startup.india.gov.in/dpiit/state-kerala?vertical=agri', delayMs: 240 },
  { tag: 'CRAWLER-2', text: 'GET coconutboard.gov.in/affiliated-fpcs/kerala', delayMs: 220 },
  { tag: 'PROFILE',   text: 'Wayanad Coffee & Cardamom Estate · evidence packet built', delayMs: 280 },
  { tag: 'CRAWLER-1', text: '200 OK · 74 records parsed · 2.0s', delayMs: 320 },
  { tag: 'EXTRACT',   text: 'Spices Board ↔ Coffee Board cross-reference · 8 matches', delayMs: 180 },
  { tag: 'PROFILE',   text: 'Nilambur Teak & Spice Producers · evidence packet built', delayMs: 240 },
  { tag: 'CRAWLER-2', text: '200 OK · 33 records parsed · 1.4s', delayMs: 280 },
  { tag: 'EXTRACT',   text: 'contact-discovery: domain-pattern firstname@org.* · 487 verified via MX+SMTP', delayMs: 260 },
  { tag: 'PROFILE',   text: 'Thrissur Organic Banana FPO · evidence packet built', delayMs: 320 },
  { tag: 'CRAWLER-1', text: 'GET indianspices.com/quality-mark-listed?state=kerala', delayMs: 240 },
  { tag: 'PROFILE',   text: 'Kannur Coir & Coconut Federation · evidence packet built', delayMs: 240 },
  { tag: 'CRAWLER-1', text: '200 OK · 26 records parsed · 1.0s', delayMs: 320 },
  { tag: 'PROFILE',   text: 'Kochi Spice & Tea Trading Co-op · evidence packet built', delayMs: 240 },
  { tag: 'EXTRACT',   text: 'risk-check pass: 511 entities · DNC=0 · spam-history=0', delayMs: 240 },
  { tag: 'PROFILE',   text: '+ 499 additional evidence packets built', delayMs: 300 },
  { tag: 'PLANNER',   text: '511 / 511 targets ready · cost utilised $11.40 / $14.20', delayMs: 220 },
]
