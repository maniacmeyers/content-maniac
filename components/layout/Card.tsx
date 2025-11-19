import React, { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

export type CardVariant = 'solid' | 'glass' | 'glow' | 'glow-teal' | 'glow-blue' | 'glow-purple'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: CardVariant
  hover?: boolean
  className?: string
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, variant = 'solid', hover = false, className, ...props }, ref) => {
    const baseStyles = 'rounded-2xl transition-all duration-200'

    const variantStyles = {
      solid: 'bg-neutral-900 border border-neutral-800',
      glass: 'glass',
      glow: 'glass glow-border-teal',
      'glow-teal': 'glass glow-border-teal',
      'glow-blue': 'glass glow-border-blue',
      'glow-purple': 'glass glow-border-purple',
    }

    const hoverStyles = hover
      ? 'cursor-pointer hover:scale-[1.02] hover:shadow-elevated'
      : ''

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], hoverStyles, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

interface CardHeaderProps {
  children: ReactNode
  className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div className={cn('px-6 py-4 border-b border-neutral-800', className)}>
      {children}
    </div>
  )
}

interface CardBodyProps {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function CardBody({ children, className, noPadding = false }: CardBodyProps) {
  return (
    <div className={cn(!noPadding && 'p-6', className)}>
      {children}
    </div>
  )
}

interface CardFooterProps {
  children: ReactNode
  className?: string
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn('px-6 py-4 border-t border-neutral-800', className)}>
      {children}
    </div>
  )
}
