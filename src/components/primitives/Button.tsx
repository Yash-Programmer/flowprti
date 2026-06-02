import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'ghost' | 'secondary' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  loading?: boolean
  fullWidth?: boolean
}

const VARIANT: Record<Variant, string> = {
  primary:
    'bg-jade-500 text-white hover:bg-forest-500 active:bg-forest-700 active:translate-y-px shadow-md hover:shadow-lg disabled:bg-mist-300 disabled:shadow-none',
  ghost:
    'bg-transparent text-forest-500 hover:bg-mist-50 hover:border-mist-300 border border-transparent active:translate-y-px disabled:text-mist-300',
  secondary:
    'bg-mist-100 text-forest-500 hover:bg-mist-200 active:bg-mist-200 active:translate-y-px disabled:opacity-50',
  danger:
    'bg-error-600 text-white hover:bg-error-600/90 active:translate-y-px shadow-md disabled:bg-mist-300',
}

const SIZE: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm rounded-sm gap-1.5',
  md: 'h-11 px-5 text-[0.9375rem] rounded-md gap-2',
  lg: 'h-13 px-6 text-base rounded-md gap-2',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      loading,
      fullWidth,
      className,
      disabled,
      children,
      ...rest
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium tracking-tight transition-all duration-fast ease-standard focus-visible:shadow-ring-jade select-none whitespace-nowrap',
        VARIANT[variant],
        SIZE[size],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : leftIcon ? (
        <span className="-ml-0.5 flex items-center">{leftIcon}</span>
      ) : null}
      <span className={cn(loading && 'opacity-70')}>{children}</span>
      {!loading && rightIcon && <span className="-mr-0.5 flex items-center">{rightIcon}</span>}
    </button>
  ),
)
Button.displayName = 'Button'
