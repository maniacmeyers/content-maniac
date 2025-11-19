'use client'

import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface TopNavProps {
  title?: string | ReactNode
  logo?: ReactNode
  actions?: ReactNode
  avatar?: ReactNode
  className?: string
}

export function TopNav({ title, logo, actions, avatar, className }: TopNavProps) {
  return (
    <div
      className={cn(
        'h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between',
        'glass-strong border-b border-neutral-800',
        className
      )}
    >
      {/* Left section */}
      <div className="flex items-center gap-4">
        {logo}
        {title && (
          <div className="text-lg font-semibold text-neutral-100">
            {typeof title === 'string' ? title : title}
          </div>
        )}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {actions}
        {avatar && (
          <div className="ml-2 pl-2 border-l border-neutral-700">{avatar}</div>
        )}
      </div>
    </div>
  )
}

interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeStyles = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

export function Avatar({
  src,
  alt = 'User avatar',
  fallback = 'U',
  size = 'md',
  className,
}: AvatarProps) {
  return (
    <div
      className={cn(
        'rounded-full overflow-hidden flex items-center justify-center font-semibold',
        'bg-gradient-to-br from-primary-500 to-secondary-500 text-white',
        'ring-2 ring-neutral-800 ring-offset-2 ring-offset-neutral-950',
        sizeStyles[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span>{fallback}</span>
      )}
    </div>
  )
}
