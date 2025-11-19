'use client'

import React, { useState } from 'react'
import { cn } from '@/lib/utils'

export interface SegmentOption {
  value: string
  label: string
  icon?: React.ReactNode
}

interface SegmentedControlProps {
  options: SegmentOption[]
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export function SegmentedControl({
  options,
  value: controlledValue,
  onChange,
  className,
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(options[0]?.value || '')
  const value = controlledValue ?? internalValue

  const handleChange = (newValue: string) => {
    if (!controlledValue) {
      setInternalValue(newValue)
    }
    onChange?.(newValue)
  }

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 p-1 bg-neutral-900 rounded-xl border border-neutral-800',
        className
      )}
    >
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => handleChange(option.value)}
          className={cn(
            'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
            value === option.value
              ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-glow-teal'
              : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
          )}
        >
          {option.icon && <span className="mr-2 inline-block">{option.icon}</span>}
          {option.label}
        </button>
      ))}
    </div>
  )
}
