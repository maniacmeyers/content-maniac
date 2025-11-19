'use client'

import React, { forwardRef, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  showValue?: boolean
}

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  ({ label, showValue = true, className, id, value, ...props }, ref) => {
    const sliderId = id || `slider-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor={sliderId}
              className="block text-sm font-medium text-neutral-200"
            >
              {label}
            </label>
            {showValue && (
              <span className="text-sm text-neutral-400">{value}</span>
            )}
          </div>
        )}
        <input
          ref={ref}
          type="range"
          id={sliderId}
          value={value}
          className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer slider-thumb"
          {...props}
        />
        <style jsx>{`
          .slider-thumb::-webkit-slider-thumb {
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%);
            cursor: pointer;
            box-shadow: 0 0 10px rgba(20, 184, 166, 0.5);
          }
          .slider-thumb::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%);
            cursor: pointer;
            border: none;
            box-shadow: 0 0 10px rgba(20, 184, 166, 0.5);
          }
        `}</style>
      </div>
    )
  }
)

Slider.displayName = 'Slider'
