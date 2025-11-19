'use client'

import React, { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

interface ToastProps {
  message: string
  variant?: ToastVariant
  duration?: number
  onClose?: () => void
  className?: string
}

const variantStyles = {
  success: 'border-success-500/50 bg-success-500/10',
  error: 'border-error-500/50 bg-error-500/10',
  warning: 'border-warning-500/50 bg-warning-500/10',
  info: 'border-secondary-500/50 bg-secondary-500/10',
}

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

const iconColorMap = {
  success: 'text-success-400',
  error: 'text-error-400',
  warning: 'text-warning-400',
  info: 'text-secondary-400',
}

export function Toast({
  message,
  variant = 'info',
  duration = 5000,
  onClose,
  className,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true)
  const Icon = iconMap[variant]

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => onClose?.(), 300)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  if (!isVisible) return null

  return (
    <div
      className={cn(
        'glass-strong rounded-xl border p-4 shadow-elevated animate-slide-in-right',
        'flex items-start gap-3 min-w-[320px] max-w-md',
        variantStyles[variant],
        className
      )}
    >
      <Icon className={cn('h-5 w-5 flex-shrink-0 mt-0.5', iconColorMap[variant])} />
      <p className="flex-1 text-sm text-neutral-100">{message}</p>
      <button
        onClick={() => {
          setIsVisible(false)
          setTimeout(() => onClose?.(), 300)
        }}
        className="flex-shrink-0 text-neutral-400 hover:text-neutral-200 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

// Toast Container Component
export function ToastContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {children}
    </div>
  )
}
