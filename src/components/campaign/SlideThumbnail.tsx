import React from 'react'
import { Lock } from 'lucide-react'
import { motion } from 'framer-motion'
import { TypewriterText } from '@/components/motion/TypewriterText'
import { cn } from '@/lib/cn'

export interface SlideContent {
  number: number
  title: string
  locked?: boolean
  bodyType: 'title' | 'agenda' | 'about' | 'value-prop' | 'how' | 'case-study' | 'pricing' | 'why' | 'compliance' | 'next'
  body: string
}

interface Props extends SlideContent {
  rewriteText?: string
  typing?: boolean
  highlight?: boolean
  keySig?: string
}

export const SlideThumbnail: React.FC<Props> = ({
  number,
  title,
  locked,
  bodyType,
  body,
  rewriteText,
  typing,
  highlight,
  keySig,
}) => {
  const displayBody = rewriteText && !locked ? rewriteText : body

  return (
    <motion.div
      animate={highlight ? { boxShadow: ['0 0 0 0 rgba(129,11,56,0)', '0 0 0 3px rgba(129,11,56,0.18)', '0 0 0 0 rgba(129,11,56,0)'] } : { boxShadow: '0 0 0 0 rgba(129,11,56,0)' }}
      transition={{ duration: 1.4, ease: 'easeOut' }}
      className={cn(
        'relative aspect-[16/9] rounded-md border border-mist-200 bg-mist-50 overflow-hidden p-5 text-left',
        locked && 'bg-mist-100/50',
      )}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-mono mb-2">
        <span>Slide {number}</span>
        <div className="flex items-center gap-2">
          {locked && (
            <span className="inline-flex items-center gap-1 text-forest-500">
              <Lock className="h-3 w-3" /> locked
            </span>
          )}
          <span>Studio 31</span>
        </div>
      </div>

      <h4 className="font-display text-base lg:text-lg font-semibold text-forest-500 leading-snug">
        {title}
      </h4>

      <div className="mt-2.5 text-[0.75rem] lg:text-[0.8125rem] text-mist-500 leading-relaxed">
        {bodyType === 'case-study' ? (
          <div className="grid grid-cols-3 gap-1.5">
            {['BRAND A', 'BRAND B', 'BRAND C'].map((brand, i) => (
              <div
                key={brand + (rewriteText ?? '')}
                className={cn(
                  'h-7 lg:h-8 rounded-sm flex items-center justify-center text-[0.6875rem] font-mono',
                  i === 0 && 'bg-jade-50 text-jade-500',
                  i === 1 && 'bg-mist-200 text-mist-500',
                  i === 2 && 'bg-forest-500/8 text-forest-500',
                )}
              >
                {rewriteText ? ['WHOLE FOODS', 'SPROUTS', 'THRIVE MKT'][i] : brand}
              </div>
            ))}
          </div>
        ) : bodyType === 'pricing' ? (
          <div className="space-y-1">
            {['Tier A · $4.20 / unit', 'Tier B · $3.80 / unit', 'Tier C · $3.20 / unit'].map(
              (line) => (
                <div key={line} className="flex justify-between font-mono text-[0.6875rem]">
                  <span>{line.split('·')[0]}</span>
                  <span className="tabular-nums">{line.split('·')[1]}</span>
                </div>
              ),
            )}
          </div>
        ) : bodyType === 'compliance' ? (
          <div className="space-y-0.5 text-[0.6875rem] text-mist-400">
            <div>· DPDP Act 2023</div>
            <div>· GDPR Article 32</div>
            <div>· CAN-SPAM</div>
          </div>
        ) : (
          <p key={keySig ?? displayBody}>
            {typing && rewriteText ? (
              <TypewriterText text={displayBody} charsPerSecond={48} cursor />
            ) : (
              <span className="whitespace-pre-line">{displayBody}</span>
            )}
          </p>
        )}
      </div>

      {/* Footer page marker */}
      <div className="absolute bottom-2 right-3 text-[0.625rem] font-mono text-mist-400">
        {number}
      </div>
    </motion.div>
  )
}
