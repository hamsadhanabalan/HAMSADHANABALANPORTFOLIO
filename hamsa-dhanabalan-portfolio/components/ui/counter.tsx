'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface CounterProps {
  from?: number
  to: number
  duration?: number
  suffix?: string
  className?: string
}

export function Counter({ from = 0, to, duration = 2, suffix = '', className = '' }: CounterProps) {
  const [count, setCount] = useState(from)

  useEffect(() => {
    let start: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = (timestamp - start) / (duration * 1000)

      if (progress < 1) {
        setCount(Math.floor(from + (to - from) * progress))
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(to)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [from, to, duration])

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {count}
      {suffix}
    </motion.span>
  )
}
