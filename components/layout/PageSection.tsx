import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageSectionProps {
  children: ReactNode
  className?: string
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '4xl' | '7xl' | 'full'
  noPadding?: boolean
}

const maxWidthClasses = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  '4xl': 'max-w-[1600px]',
  '7xl': 'max-w-[1920px]',
  full: 'max-w-full',
}

export function PageSection({
  children,
  className,
  maxWidth = '7xl',
  noPadding = false,
}: PageSectionProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full',
        maxWidthClasses[maxWidth],
        !noPadding && 'px-4 sm:px-6 lg:px-8 py-6 lg:py-8',
        className
      )}
    >
      {children}
    </div>
  )
}
