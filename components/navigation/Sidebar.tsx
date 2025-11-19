'use client'

import React, { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export interface NavItem {
  label: string
  href: string
  icon?: ReactNode
  badge?: string | number
}

interface SidebarProps {
  logo?: ReactNode
  navItems: NavItem[]
  footer?: ReactNode
  className?: string
}

export function Sidebar({ logo, navItems, footer, className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div
      className={cn(
        'h-full flex flex-col bg-neutral-900 border-r border-neutral-800',
        className
      )}
    >
      {/* Logo */}
      {logo && (
        <div className="flex items-center h-16 px-6 border-b border-neutral-800">
          {logo}
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-primary-500/20 to-secondary-500/20 text-primary-300 glow-border-teal'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
              )}
            >
              {item.icon && (
                <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>
              )}
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="flex-shrink-0 px-2 py-0.5 text-xs font-semibold rounded-full bg-primary-500/20 text-primary-300">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      {footer && (
        <div className="px-6 py-4 border-t border-neutral-800">{footer}</div>
      )}
    </div>
  )
}
