import React from 'react'
import { cn } from '@/lib/cn'

type Surface = 'card' | 'card-raised' | 'modal' | 'deep' | 'parchment' | 'graph'
type Padding = 'none' | 'sm' | 'md' | 'lg' | 'xl'

const SURFACE: Record<Surface, string> = {
  card: 'bg-white border border-mist-200 shadow-sm',
  'card-raised': 'bg-white border border-mist-300 shadow-md',
  modal: 'bg-white shadow-xl',
  deep: 'bg-gradient-to-br from-forest-700 via-forest-500 to-jade-500 text-mist-50',
  parchment: 'bg-mist-50 border border-mist-200',
  graph: 'bg-forest-900 text-mist-50',
}

const PAD: Record<Padding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-12',
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: Surface
  padding?: Padding
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ surface = 'card', padding = 'md', className, children, ...rest }, ref) => (
    <div ref={ref} className={cn('rounded-md', SURFACE[surface], PAD[padding], className)} {...rest}>
      {children}
    </div>
  ),
)
Card.displayName = 'Card'
