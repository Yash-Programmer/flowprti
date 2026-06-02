import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { Button } from './Button'
import { cn } from '@/lib/cn'

interface Props {
  icon?: LucideIcon
  headline: string
  body?: string
  action?: {
    label: string
    onClick: () => void
    icon?: React.ReactNode
  }
  className?: string
  variant?: 'default' | 'compact'
}

export const EmptyState: React.FC<Props> = ({
  icon: Icon,
  headline,
  body,
  action,
  className,
  variant = 'default',
}) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center text-center',
      variant === 'default' && 'py-16 px-6',
      variant === 'compact' && 'py-8 px-4',
      className,
    )}
    role="status"
  >
    {Icon && (
      <div
        className={cn(
          'rounded-full bg-mist-50 border border-mist-200 flex items-center justify-center text-mist-400 mb-4',
          variant === 'default' && 'h-12 w-12',
          variant === 'compact' && 'h-9 w-9',
        )}
      >
        <Icon className={variant === 'default' ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden />
      </div>
    )}
    <div
      className={cn(
        'font-display font-semibold text-forest-500 max-w-[40ch]',
        variant === 'default' && 'text-lg',
        variant === 'compact' && 'text-sm',
      )}
    >
      {headline}
    </div>
    {body && (
      <p
        className={cn(
          'mt-2 text-mist-400 max-w-[44ch] leading-relaxed',
          variant === 'default' && 'text-sm',
          variant === 'compact' && 'text-xs',
        )}
      >
        {body}
      </p>
    )}
    {action && (
      <Button
        size={variant === 'default' ? 'md' : 'sm'}
        className="mt-5"
        onClick={action.onClick}
        rightIcon={action.icon}
      >
        {action.label}
      </Button>
    )}
  </div>
)
