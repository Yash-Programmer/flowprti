import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, FileText, Check, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/primitives/Button'
import { Textarea } from '@/components/primitives/Input'
import { PageTransition } from '@/components/motion/PageTransition'
import { mockService } from '@/lib/mock/service'
import { useCampaignStore } from '@/store/campaignStore'
import { cn } from '@/lib/cn'

const DEFAULT_PROMPT =
  "Find organic farms in Kerala with FSSAI export certifications and personalize our distribution partnership proposal for each of them."

const EXAMPLES = [
  'Climate-tech focused seed VCs in Mumbai and Bangalore',
  'DPIIT-recognized hardware incubators in tier-2 Indian cities',
  'NGOs in Uttar Pradesh focused on water sanitation',
]

function interpretPrompt(p: string): string[] {
  const lower = p.toLowerCase()
  const facets: string[] = []
  if (/organic\s+farm/.test(lower)) facets.push('organic farms')
  else if (/farm/.test(lower)) facets.push('farms')
  if (/vc|venture|seed/.test(lower)) facets.push('seed-stage VCs')
  if (/ngo/.test(lower)) facets.push('NGOs')
  if (/hardware/.test(lower)) facets.push('hardware')
  if (/incubator/.test(lower)) facets.push('incubators')
  if (/kerala/.test(lower)) facets.push('Kerala')
  if (/mumbai/.test(lower)) facets.push('Mumbai')
  if (/bangalore|bengaluru/.test(lower)) facets.push('Bengaluru')
  if (/uttar pradesh|u\.?p\.?/.test(lower)) facets.push('Uttar Pradesh')
  if (/tier-?2|tier 2/.test(lower)) facets.push('tier-2 city')
  if (/fssai/.test(lower)) facets.push('FSSAI export tier ≥ 2')
  if (/fcra/.test(lower)) facets.push('FCRA-registered')
  if (/dpiit/.test(lower)) facets.push('DPIIT-recognised')
  if (/csr/.test(lower)) facets.push('CSR-eligible')
  if (/water sanitation/.test(lower)) facets.push('water sanitation focus')
  if (/climate/.test(lower)) facets.push('climate-tech thesis')
  if (/partnership/.test(lower)) facets.push('partnership outreach')
  if (/cold email|outreach/.test(lower)) facets.push('outbound outreach')
  if (facets.length === 0) facets.push('general outreach')
  return facets.slice(0, 6)
}

export const NewCampaign: React.FC = () => {
  const navigate = useNavigate()
  const [prompt, setPrompt] = React.useState(DEFAULT_PROMPT)
  const [debounced, setDebounced] = React.useState(DEFAULT_PROMPT)
  const [depth, setDepth] = React.useState<'fast' | 'deep'>('deep')
  const [loading, setLoading] = React.useState(false)
  const [stage, setStage] = React.useState(0)
  const setStep = useCampaignStore((s) => s.setStep)

  React.useEffect(() => {
    const t = window.setTimeout(() => setDebounced(prompt), 480)
    return () => window.clearTimeout(t)
  }, [prompt])

  const facets = React.useMemo(() => interpretPrompt(debounced), [debounced])

  const STAGES = [
    'Parsing intent …',
    'Mapping sources for India / Kerala / FSSAI …',
    'Estimating compute cost …',
    'Compiling plan …',
  ]

  const onPlan = async () => {
    setLoading(true)
    setStage(0)
    const t1 = window.setTimeout(() => setStage(1), 320)
    const t2 = window.setTimeout(() => setStage(2), 640)
    const t3 = window.setTimeout(() => setStage(3), 960)
    const { campaignId } = await mockService.planCampaign(prompt, depth)
    setStep(campaignId, 'plan')
    navigate(`/app/campaign/${campaignId}/plan`)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-12 max-w-3xl mx-auto">
        <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-500 font-semibold">
          Step 1 of 7 · Brief
        </div>
        <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold text-forest-500 leading-[1.05] tracking-tight">
          Describe who to reach.
        </h1>
        <p className="mt-4 text-lg text-mist-500 leading-relaxed max-w-prose">
          Natural language. No filters. The Planner Agent turns this into a research strategy in
          seconds.
        </p>

        <div className="mt-10">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={5}
            placeholder="e.g., Find organic farms in Kerala with FSSAI export certifications…"
            className="font-display text-lg"
          />

          {/* Live interpretation */}
          <motion.div
            initial={false}
            animate={{ opacity: facets.length > 0 ? 1 : 0 }}
            className="mt-3 px-1 flex items-center gap-2 text-xs text-mist-400 flex-wrap"
          >
            <Sparkles className="h-3 w-3 text-jade-500 flex-shrink-0" />
            <span className="font-mono">Planner reading ·</span>
            {facets.map((f, i) => (
              <React.Fragment key={f}>
                <motion.span
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.22 }}
                  className="text-forest-500 font-medium"
                >
                  {f}
                </motion.span>
                {i < facets.length - 1 && <span className="text-mist-300">↦</span>}
              </React.Fragment>
            ))}
          </motion.div>

          <div className="mt-5 flex flex-wrap items-center gap-3 justify-between">
            <div className="inline-flex p-0.5 rounded-md bg-white border border-mist-200">
              {(['fast', 'deep'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDepth(d)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-sm transition-all duration-fast ease-standard',
                    depth === d
                      ? 'bg-forest-500 text-white shadow-sm'
                      : 'text-mist-500 hover:text-forest-500',
                  )}
                >
                  {d === 'fast' ? 'Fast · $0.05 / target' : 'Deep · $0.25 / target'}
                </button>
              ))}
            </div>
            <div className="text-xs text-mist-400">
              {depth === 'deep'
                ? '+18 min · ~$2.40 more · 3× more sources crawled'
                : 'Saves 18 min; may miss long-tail entities'}
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-mist-200 px-3 py-1.5 text-xs text-mist-500 hover:border-jade-300 transition"
            >
              <FileText className="h-3.5 w-3.5 text-jade-500" />
              <span>Studio31_Partnership_Deck.pptx</span>
              <Check className="h-3.5 w-3.5 text-success-600" />
            </button>
          </div>
        </div>

        <div className="mt-10">
          <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold mb-3">
            Try an example
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => setPrompt(ex)}
                className="text-left text-xs px-3 py-2 rounded-md border border-mist-200 bg-white text-mist-500 hover:border-jade-500 hover:text-forest-500 transition-all duration-fast ease-standard hover:-translate-y-px"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 sticky bottom-4">
          <Button
            fullWidth
            size="lg"
            loading={loading}
            onClick={onPlan}
            rightIcon={!loading && <ArrowRight className="h-4 w-4" />}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={loading ? `stage-${stage}` : 'plan'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {loading ? STAGES[stage] : 'Plan campaign'}
              </motion.span>
            </AnimatePresence>
          </Button>
          {loading && (
            <div className="mt-3 h-1 rounded-full bg-mist-200 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-jade-500 to-forest-500"
                initial={{ width: '0%' }}
                animate={{ width: `${((stage + 1) / STAGES.length) * 100}%` }}
                transition={{ duration: 0.32 }}
              />
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
