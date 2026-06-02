import React from 'react'
import { cn } from '@/lib/cn'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helper?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helper, className, id, ...rest }, ref) => {
    const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-mist-500">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            'h-11 rounded-sm border border-mist-300 bg-mist-50 px-3.5 text-[0.9375rem] text-forest-500 placeholder:text-mist-300 transition-all duration-fast ease-standard',
            'focus:border-jade-500 focus:shadow-ring-jade focus:outline-none',
            'disabled:bg-mist-100 disabled:text-mist-300',
            className,
          )}
          {...rest}
        />
        {helper && <span className="text-xs text-mist-400">{helper}</span>}
      </div>
    )
  },
)
Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helper?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helper, className, id, ...rest }, ref) => {
    const inputId = id || `ta-${Math.random().toString(36).slice(2, 8)}`
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-mist-500">
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            'min-h-[120px] rounded-md border border-mist-300 bg-mist-50 px-5 py-4 text-[1.0625rem] leading-relaxed text-forest-500 placeholder:italic placeholder:text-mist-300 transition-all duration-fast ease-standard resize-none',
            'focus:border-jade-500 focus:shadow-ring-jade focus:outline-none',
            className,
          )}
          {...rest}
        />
        {helper && <span className="text-xs text-mist-400">{helper}</span>}
      </div>
    )
  },
)
Textarea.displayName = 'Textarea'
