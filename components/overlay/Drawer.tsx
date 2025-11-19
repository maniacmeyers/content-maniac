'use client'

import React, { ReactNode, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  position?: 'left' | 'right'
  className?: string
}

export function Drawer({
  isOpen,
  onClose,
  children,
  position = 'right',
  className,
}: DrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const slideAnimation =
    position === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={cn(
          'absolute top-0 bottom-0 w-full max-w-md bg-neutral-900 border shadow-elevated-lg',
          position === 'right'
            ? 'right-0 border-l border-neutral-800'
            : 'left-0 border-r border-neutral-800',
          slideAnimation,
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

interface DrawerHeaderProps {
  children: ReactNode
  onClose?: () => void
  className?: string
}

export function DrawerHeader({ children, onClose, className }: DrawerHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between px-6 py-4 border-b border-neutral-800',
        className
      )}
    >
      <div className="text-xl font-semibold text-neutral-100">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-neutral-200 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}

interface DrawerBodyProps {
  children: ReactNode
  className?: string
}

export function DrawerBody({ children, className }: DrawerBodyProps) {
  return (
    <div className={cn('px-6 py-4 overflow-y-auto', className)}>{children}</div>
  )
}

interface DrawerFooterProps {
  children: ReactNode
  className?: string
}

export function DrawerFooter({ children, className }: DrawerFooterProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-800',
        className
      )}
    >
      {children}
    </div>
  )
}
