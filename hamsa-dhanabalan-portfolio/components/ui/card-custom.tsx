import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  glass?: boolean
}

export function Card({ children, className = '', glass = true }: CardProps) {
  return (
    <div
      className={`rounded-lg p-6 transition-all duration-300 hover:shadow-lg ${
        glass ? 'glass' : 'bg-card border border-border'
      } ${className}`}
    >
      {children}
    </div>
  )
}
