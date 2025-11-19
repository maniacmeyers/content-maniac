import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type BadgeVariant = 'info' | 'success' | 'warning' | 'error' | 'neutral'
export type BadgeSize = 'sm' | 'md' | 'lg'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  className?: string
}

const variantStyles = {
  info: 'bg-secondary-500/20 text-secondary-300 border-secondary-500/30',
  success: 'bg-success-500/20 text-success-300 border-success-500/30',
  warning: 'bg-warning-500/20 text-warning-300 border-warning-500/30',
  error: 'bg-error-500/20 text-error-300 border-error-500/30',
  neutral: 'bg-neutral-700 text-neutral-200 border-neutral-600',
}

const dotVariantStyles = {
  info: 'bg-secondary-400',
  success: 'bg-success-400',
  warning: 'bg-warning-400',
  error: 'bg-error-400',
  neutral: 'bg-neutral-400',
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium border',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full', dotVariantStyles[variant])}
        />
      )}
      {children}
    </span>
  )
}
