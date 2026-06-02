import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, FileText, Globe, Sparkles, ShieldCheck, Lock, Zap } from 'lucide-react'
import { PageTransition } from '@/components/motion/PageTransition'
import { mockService } from '@/lib/mock/service'
import { cn } from '@/lib/cn'

const SCRAPE_STEPS = [
  'Scanning studio31.in ...',
  "Found brand voice: 'precise, evidence-led'",
  "Found primary capabilities: 'B2B BD-as-a-service'",
  'Brand knowledge graph built.',
]

const STEPS = [
  { id: 0, label: 'Sign in', detail: 'Simulated · any credentials work' },
  { id: 1, label: 'Workspace', detail: 'Name · plan · region' },
  { id: 2, label: 'Brand', detail: 'Auto-detect from your website' },
  { id: 3, label: 'Proposal', detail: 'Upload the deck we will personalise' },
]

export const Onboarding: React.FC = () => {
  const navigate = useNavigate()
  const [step, setStep] = React.useState(0)
  const [loading, setLoading] = React.useState(false)
  const [loadingText, setLoadingText] = React.useState('Preparing your workspace…')
  const [scrapeIdx, setScrapeIdx] = React.useState(0)

  const [email, setEmail] = React.useState('maya@studio31.in')
  const [pwd, setPwd] = React.useState('demo')
  const [wsName, setWsName] = React.useState('Studio 31 — Maya Iyer')
  const [plan, setPlan] = React.useState<'enthusiast' | 'enterprise'>('enterprise')
  const [region, setRegion] = React.useState<'us' | 'eu' | 'india'>('india')
  const [url, setUrl] = React.useState('studio31.in')

  React.useEffect(() => {
    if (step !== 2) return
    if (scrapeIdx >= SCRAPE_STEPS.length) return
    const t = window.setTimeout(() => setScrapeIdx((i) => i + 1), 380)
    return () => window.clearTimeout(t)
  }, [step, scrapeIdx])

  const onFinish = async () => {
    setLoading(true)
    setLoadingText('Preparing your workspace…')
    setTimeout(() => setLoadingText('Building source map for India…'), 600)
    setTimeout(() => setLoadingText('Ready.'), 1200)
    await mockService.completeOnboarding()
    navigate('/app')
  }

  return (
    <PageTransition>
      <div className="bg-mist-100 min-h-screen flex flex-col">
        {/* Top rail */}
        <div className="border-b border-mist-200 bg-white/40 backdrop-blur-sm">
          <div className="mx-auto max-w-[1280px] px-6 py-2.5 flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
            <span>Onboarding · 4 steps</span>
            <span className="hidden md:inline">Demo mode · no real credentials stored</span>
            <span className="inline-flex items-center gap-1.5 text-jade-700">
              <ShieldCheck className="h-3 w-3" />
              ~20 seconds end-to-end
            </span>
          </div>
        </div>

        <div className="flex-1 mx-auto max-w-[1280px] w-full px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-10">
          {/* LEFT — step rail + form */}
          <div className="lg:col-span-7">
            {/* Step rail */}
            <ol className="space-y-3 mb-12">
              {STEPS.map((s) => {
                const done = step > s.id
                const active = step === s.id
                return (
                  <li
                    key={s.id}
                    className={cn(
                      'flex items-start gap-4 transition-opacity',
                      !done && !active && 'opacity-40',
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-mono font-medium flex-shrink-0 transition-all',
                        done && 'bg-jade-500 text-white',
                        active && 'bg-forest-500 text-white ring-4 ring-mint-100',
                        !done && !active && 'border border-mist-300 text-mist-400 bg-white',
                      )}
                    >
                      {done ? <Check className="h-4 w-4" strokeWidth={3} /> : s.id + 1}
                    </span>
                    <div className="pt-1.5 min-w-0">
                      <div
                        className={cn(
                          'text-sm font-medium',
                          active ? 'text-forest-500' : 'text-mist-500',
                        )}
                      >
                        {s.label}
                      </div>
                      <div className="text-xs text-mist-400 mt-0.5">{s.detail}</div>
                    </div>
                  </li>
                )
              })}
            </ol>

            {/* Form card */}
            <div className="rounded-2xl bg-white border border-mist-200 p-8 lg:p-10 shadow-[0_20px_40px_-12px_rgba(31,111,95,0.08)]">
              <AnimatePresence mode="wait" initial={false}>
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                      Step 1 · sign in
                    </div>
                    <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight">
                      Welcome back.
                    </h2>
                    <p className="mt-3 text-mist-500 leading-relaxed">
                      The demo accepts any credentials. We do not store them, do not send them
                      anywhere, and reset everything when you reload the page.
                    </p>
                    <div className="mt-8 space-y-4">
                      <FormField label="Work email">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="form-input"
                        />
                      </FormField>
                      <FormField label="Password">
                        <input
                          type="password"
                          value={pwd}
                          onChange={(e) => setPwd(e.target.value)}
                          className="form-input"
                        />
                      </FormField>
                    </div>
                    <PrimaryButton onClick={() => setStep(1)} className="mt-8">
                      Continue
                    </PrimaryButton>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.26 }}
                  >
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                      Step 2 · workspace
                    </div>
                    <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight">
                      Name your workspace.
                    </h2>
                    <div className="mt-8 space-y-6">
                      <FormField label="Workspace name">
                        <input
                          type="text"
                          value={wsName}
                          onChange={(e) => setWsName(e.target.value)}
                          className="form-input"
                        />
                      </FormField>

                      <FormField label="Plan">
                        <div className="grid grid-cols-2 gap-2">
                          {(['enthusiast', 'enterprise'] as const).map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPlan(p)}
                              className={cn(
                                'rounded-lg border p-4 text-left transition-all',
                                plan === p
                                  ? 'border-jade-500 bg-mint-50 shadow-[0_0_0_3px_rgba(111,207,151,0.2)]'
                                  : 'border-mist-200 hover:border-mist-300',
                              )}
                            >
                              <div className="font-display text-base font-semibold text-forest-500 capitalize">
                                {p}
                              </div>
                              <div className="text-xs text-mist-400 mt-1">
                                {p === 'enterprise' ? '3 workspaces · agency tier' : 'Solo · 1–5 team'}
                              </div>
                              <div className="mt-3 font-mono text-xs text-jade-700">
                                ${p === 'enterprise' ? '2,500' : '249'}/mo
                              </div>
                            </button>
                          ))}
                        </div>
                      </FormField>

                      <FormField label="Region · data residency">
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'india', label: 'India', sub: 'DPDP' },
                            { id: 'eu', label: 'EU', sub: 'GDPR' },
                            { id: 'us', label: 'US', sub: 'CAN-SPAM' },
                          ].map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => setRegion(r.id as typeof region)}
                              className={cn(
                                'rounded-lg border p-3 text-center transition-all',
                                region === r.id
                                  ? 'border-jade-500 bg-mint-50'
                                  : 'border-mist-200 hover:border-mist-300',
                              )}
                            >
                              <div className="font-medium text-sm text-forest-500">{r.label}</div>
                              <div className="text-[0.6875rem] text-mist-400 font-mono mt-0.5">
                                {r.sub}
                              </div>
                            </button>
                          ))}
                        </div>
                      </FormField>
                    </div>
                    <PrimaryButton onClick={() => setStep(2)} className="mt-8">
                      Continue
                    </PrimaryButton>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.26 }}
                  >
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                      Step 3 · brand
                    </div>
                    <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight">
                      Where do you do business?
                    </h2>
                    <p className="mt-3 text-mist-500 leading-relaxed">
                      We crawl your public website to extract brand voice, capabilities, and
                      categorical context. Nothing is shared with third parties.
                    </p>
                    <div className="mt-8">
                      <FormField label="Website URL">
                        <input
                          type="text"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          className="form-input"
                        />
                      </FormField>
                    </div>
                    <div className="mt-7 rounded-lg bg-forest-500 text-mint-50 px-5 py-4 min-h-[180px] font-mono text-[0.8125rem] space-y-2.5">
                      {SCRAPE_STEPS.slice(0, scrapeIdx).map((line, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-2"
                        >
                          {i === SCRAPE_STEPS.length - 1 ? (
                            <Check className="h-3.5 w-3.5 text-mint-300 mt-1 flex-shrink-0" />
                          ) : (
                            <span className="text-mint-300 mt-1 flex-shrink-0">›</span>
                          )}
                          <span>{line}</span>
                        </motion.div>
                      ))}
                      {scrapeIdx >= SCRAPE_STEPS.length && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-wrap gap-1.5 pt-2 border-t border-mint-300/20"
                        >
                          {['precise', 'evidence-led', 'B2B BD-as-a-service'].map((tag) => (
                            <span
                              key={tag}
                              className="text-[0.6875rem] bg-mint-300/15 text-mint-300 px-2 py-0.5 rounded-full font-sans border border-mint-300/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </motion.div>
                      )}
                    </div>
                    <PrimaryButton
                      onClick={() => setStep(3)}
                      disabled={scrapeIdx < SCRAPE_STEPS.length}
                      className="mt-8"
                    >
                      Continue
                    </PrimaryButton>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.26 }}
                  >
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                      Step 4 · proposal
                    </div>
                    <h2 className="mt-3 font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight">
                      Upload the proposal we will personalise.
                    </h2>
                    <p className="mt-3 text-mist-500 leading-relaxed">
                      PPTX, DOCX, or PDF. We preserve every font, image, page structure. Mark
                      slides you never want touched as locked.
                    </p>
                    <div className="mt-7 rounded-xl border-2 border-dashed border-jade-500/40 bg-mint-50 p-6">
                      <div className="flex items-center gap-4 rounded-lg bg-white border border-mist-200 p-4">
                        <div className="h-10 w-10 rounded-md bg-mint-100 text-jade-700 flex items-center justify-center">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-forest-500">
                            Studio31_Partnership_Deck.pptx
                          </div>
                          <div className="text-xs text-mist-400">14 slides · 4.2 MB · uploaded</div>
                        </div>
                        <Check className="h-5 w-5 text-jade-500" />
                      </div>
                      <p className="text-xs text-jade-700 mt-3">
                        Drop files here, or click to browse. Section locks can be set later.
                      </p>
                    </div>
                    <PrimaryButton
                      onClick={onFinish}
                      loading={loading}
                      className="mt-8"
                    >
                      {loading ? loadingText : 'Finish setup'}
                    </PrimaryButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT — contextual preview */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              <ContextualPreview step={step} email={email} wsName={wsName} plan={plan} region={region} url={url} />
            </div>
          </div>
        </div>
      </div>

      {/* Helper styles */}
      <style>{`
        .form-input {
          width: 100%;
          height: 2.75rem;
          border-radius: 0.5rem;
          border: 1px solid #DDDDDD;
          background: #FAFAFA;
          padding: 0 0.875rem;
          font-size: 0.9375rem;
          color: #1F6F5F;
          transition: all 180ms;
        }
        .form-input:focus {
          outline: none;
          border-color: #2FA084;
          box-shadow: 0 0 0 3px rgba(111, 207, 151, 0.2);
          background: #FFFFFF;
        }
      `}</style>
    </PageTransition>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

const FormField: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label className="block text-[0.6875rem] uppercase tracking-[0.12em] text-mist-400 font-mono mb-2">
      {label}
    </label>
    {children}
  </div>
)

const PrimaryButton: React.FC<{
  onClick: () => void
  className?: string
  disabled?: boolean
  loading?: boolean
  children: React.ReactNode
}> = ({ onClick, className, disabled, loading, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled || loading}
    className={cn(
      'group w-full inline-flex items-center justify-center gap-2 rounded-full h-12 text-sm font-medium transition-all',
      'bg-jade-500 hover:bg-forest-500 text-white shadow-[0_8px_24px_-8px_rgba(47,160,132,0.5)]',
      'disabled:bg-mist-300 disabled:cursor-not-allowed disabled:shadow-none',
      className,
    )}
  >
    {children}
    {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />}
  </button>
)

const ContextualPreview: React.FC<{
  step: number
  email: string
  wsName: string
  plan: 'enthusiast' | 'enterprise'
  region: 'us' | 'eu' | 'india'
  url: string
}> = ({ step, email, wsName, plan, region, url }) => {
  return (
    <AnimatePresence mode="wait">
      {step === 0 && (
        <motion.div
          key="preview-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="rounded-2xl bg-white border border-mist-200 p-6">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-3">
              About this demo
            </div>
            <ul className="space-y-3 text-sm text-mist-500">
              <li className="flex items-start gap-3">
                <Lock className="h-4 w-4 text-jade-500 mt-0.5 flex-shrink-0" />
                <span><span className="font-medium text-forest-500">No data is stored.</span> The demo runs entirely in-memory. A page reload resets everything.</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="h-4 w-4 text-jade-500 mt-0.5 flex-shrink-0" />
                <span><span className="font-medium text-forest-500">No API calls.</span> Every "backend" interaction is simulated locally with believable latency.</span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="h-4 w-4 text-jade-500 mt-0.5 flex-shrink-0" />
                <span><span className="font-medium text-forest-500">No signup required.</span> Any email and password progresses you to the next step.</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-2">
              Total time
            </div>
            <div className="font-display tabular-nums text-4xl font-semibold text-forest-500">
              ~20 seconds
            </div>
            <p className="mt-2 text-sm text-mist-500">
              Four clicks. Pre-filled. Demo opens directly into the campaign home with a morning briefing.
            </p>
          </div>
        </motion.div>
      )}

      {step === 1 && (
        <motion.div
          key="preview-1"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-white border border-mist-200 p-6"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-3">
            Your workspace at a glance
          </div>
          <div className="space-y-3">
            <PreviewRow label="Workspace name" value={wsName} />
            <PreviewRow label="Plan" value={plan === 'enterprise' ? 'Enterprise · $2,500/mo' : 'Enthusiast · $249/mo'} />
            <PreviewRow label="Region" value={region === 'india' ? '🇮🇳 India · DPDP' : region === 'eu' ? '🇪🇺 EU · GDPR' : '🇺🇸 US · CAN-SPAM'} />
            <PreviewRow label="Owner" value={email} />
            <PreviewRow
              label="Workspaces included"
              value={plan === 'enterprise' ? '3 client workspaces' : '1 workspace'}
            />
            <PreviewRow
              label="Team seats"
              value={plan === 'enterprise' ? 'Up to 25 / workspace' : 'Up to 5'}
            />
          </div>
          <div className="mt-5 pt-4 border-t border-mist-200 text-xs text-mist-400">
            You can change plan and region from <span className="font-mono text-jade-700">/app/settings</span> later.
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          key="preview-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-white border border-mist-200 p-6"
        >
          <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-3 flex items-center gap-2">
            <Globe className="h-3 w-3" />
            What we extract from {url}
          </div>
          <BrandGraph />
          <div className="mt-5 pt-4 border-t border-mist-200">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-2">
              Used to
            </div>
            <ul className="space-y-2 text-sm text-mist-500">
              <li className="flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-jade-500 mt-0.5 flex-shrink-0" />
                Personalise outreach in your brand's actual voice
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-jade-500 mt-0.5 flex-shrink-0" />
                Filter targets that fit your capabilities
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-jade-500 mt-0.5 flex-shrink-0" />
                Build evidence packets aligned with your service model
              </li>
            </ul>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          key="preview-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="rounded-2xl bg-white border border-mist-200 p-6">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-3">
              What happens to your deck
            </div>
            <ul className="space-y-3 text-sm">
              {[
                ['Index 14 slides', 'Layout, fonts, images catalogued'],
                ['Detect locked sections', 'Pricing + Compliance auto-flagged'],
                ['Per-target rewrite plan', 'Slides 4, 6, 8 personalised; others untouched'],
              ].map(([title, sub]) => (
                <li key={title as string} className="flex items-start gap-3">
                  <Check className="h-4 w-4 text-jade-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-forest-500">{title as string}</div>
                    <div className="text-xs text-mist-400">{sub as string}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-jade-500 to-forest-500 text-white p-6">
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono mb-3">
              Coming up next
            </div>
            <div className="font-display text-2xl font-semibold leading-snug">
              Your morning briefing,<br />
              47 replies overnight,<br />
              <span className="text-mint-300">and your first campaign.</span>
            </div>
            <div className="mt-4 text-sm text-mint-50/85">
              Setup completes in ~1.4 seconds.
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const PreviewRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex items-baseline justify-between border-b border-mist-200 pb-2 last:border-b-0">
    <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">{label}</span>
    <span className="text-sm text-forest-500 font-medium text-right max-w-[60%] truncate">{value}</span>
  </div>
)

const BrandGraph: React.FC = () => {
  return (
    <div className="relative aspect-square w-full max-w-[260px] mx-auto">
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="bg-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6FCF97" />
            <stop offset="100%" stopColor="#1F6F5F" />
          </linearGradient>
        </defs>
        {/* Connecting lines */}
        {[
          [50, 50, 25, 28],
          [50, 50, 75, 28],
          [50, 50, 50, 78],
        ].map(([x1, y1, x2, y2], i) => (
          <motion.line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#2FA084"
            strokeWidth="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
          />
        ))}
        {/* Central node */}
        <motion.circle
          cx={50}
          cy={50}
          r={9}
          fill="url(#bg-grad)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4 }}
        />
        {/* Three nodes */}
        {[
          [25, 28, 'Voice'],
          [75, 28, 'Capabilities'],
          [50, 78, 'Style'],
        ].map(([cx, cy, _], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r={6}
            fill="#FFFFFF"
            stroke="#2FA084"
            strokeWidth="0.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.2 }}
          />
        ))}
      </svg>
      {/* Labels overlaid as HTML */}
      <span className="absolute top-[20%] left-[15%] text-[0.6875rem] font-mono text-jade-700 font-medium">
        Voice
      </span>
      <span className="absolute top-[20%] right-[10%] text-[0.6875rem] font-mono text-jade-700 font-medium">
        Capabilities
      </span>
      <span className="absolute bottom-[12%] left-1/2 -translate-x-1/2 text-[0.6875rem] font-mono text-jade-700 font-medium whitespace-nowrap">
        Style
      </span>
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.6875rem] font-mono text-white font-semibold">
        Brand
      </span>
    </div>
  )
}
