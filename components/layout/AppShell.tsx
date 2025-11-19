'use client'

import React, { ReactNode, useState } from 'react'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: ReactNode
  sidebar?: ReactNode
  topNav?: ReactNode
  className?: string
}

export function AppShell({ children, sidebar, topNav, className }: AppShellProps) {
  return (
    <div className={cn('min-h-screen bg-neutral-950 flex', className)}>
      {/* Sidebar */}
      {sidebar && (
        <aside className="hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 xl:w-72">
          {sidebar}
        </aside>
      )}

      {/* Main content area */}
      <div className={cn('flex-1 flex flex-col', sidebar && 'lg:pl-64 xl:pl-72')}>
        {/* Top nav */}
        {topNav && (
          <header className="sticky top-0 z-40">
            {topNav}
          </header>
        )}

        {/* Page content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
