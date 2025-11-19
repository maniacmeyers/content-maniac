import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

export type PillVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'

interface PillProps {
  children: ReactNode
  variant?: PillVariant
  onRemove?: () => void
  className?: string
}

const variantStyles = {
  default: 'bg-neutral-800 text-neutral-200 border border-neutral-700',
  primary: 'bg-primary-500/20 text-primary-300 border border-primary-500/30',
  secondary: 'bg-secondary-500/20 text-secondary-300 border border-secondary-500/30',
  success: 'bg-success-500/20 text-success-300 border border-success-500/30',
  warning: 'bg-warning-500/20 text-warning-300 border border-warning-500/30',
  error: 'bg-error-500/20 text-error-300 border border-error-500/30',
}

export function Pill({
  children,
  variant = 'default',
  onRemove,
  className,
}: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium',
        variantStyles[variant],
        className
      )}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:bg-white/10 rounded-full p-0.5 transition-colors"
          aria-label="Remove"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  )
}
