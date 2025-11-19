'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { Search, X } from 'lucide-react'

export interface CommandItem {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
  onSelect: () => void
  keywords?: string[]
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  items: CommandItem[]
  placeholder?: string
  className?: string
}

export function CommandPalette({
  isOpen,
  onClose,
  items,
  placeholder = 'Search commands...',
  className,
}: CommandPaletteProps) {
  const [search, setSearch] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filteredItems = useMemo(() => {
    if (!search) return items

    const searchLower = search.toLowerCase()
    return items.filter((item) => {
      const matchLabel = item.label.toLowerCase().includes(searchLower)
      const matchDescription = item.description?.toLowerCase().includes(searchLower)
      const matchKeywords = item.keywords?.some((kw) =>
        kw.toLowerCase().includes(searchLower)
      )
      return matchLabel || matchDescription || matchKeywords
    })
  }, [items, search])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setSearch('')
      setSelectedIndex(0)
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((prev) =>
            prev < filteredItems.length - 1 ? prev + 1 : prev
          )
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev))
          break
        case 'Enter':
          e.preventDefault()
          if (filteredItems[selectedIndex]) {
            filteredItems[selectedIndex].onSelect()
            onClose()
          }
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose, filteredItems, selectedIndex])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Command Palette */}
      <div
        className={cn(
          'relative w-full max-w-2xl glass-strong rounded-2xl shadow-elevated-lg overflow-hidden animate-scale-in',
          className
        )}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-800">
          <Search className="h-5 w-5 text-neutral-400 flex-shrink-0" />
          <input
            type="text"
            placeholder={placeholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setSelectedIndex(0)
            }}
            className="flex-1 bg-transparent text-neutral-100 placeholder:text-neutral-500 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-neutral-500">
              No results found
            </div>
          ) : (
            <div className="py-2">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onSelect()
                    onClose()
                  }}
                  className={cn(
                    'w-full flex items-start gap-3 px-4 py-3 text-left transition-colors',
                    index === selectedIndex
                      ? 'bg-primary-500/20 border-l-2 border-primary-500'
                      : 'hover:bg-neutral-800 border-l-2 border-transparent'
                  )}
                >
                  {item.icon && (
                    <span className="flex-shrink-0 w-5 h-5 text-neutral-400">
                      {item.icon}
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-neutral-100">
                      {item.label}
                    </div>
                    {item.description && (
                      <div className="text-xs text-neutral-400 mt-0.5">
                        {item.description}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 border-t border-neutral-800 flex items-center gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded">↑↓</kbd>
            <span>Navigate</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded">↵</kbd>
            <span>Select</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded">Esc</kbd>
            <span>Close</span>
          </div>
        </div>
      </div>
    </div>
  )
}
