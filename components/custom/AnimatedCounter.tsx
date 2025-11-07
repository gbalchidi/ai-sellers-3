'use client'

import { useEffect, useState } from 'react'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface AnimatedCounterProps {
  value: number
  duration?: number
  decimals?: number
  prefix?: string
  suffix?: string
}

export default function AnimatedCounter({
  value,
  duration = 2,
  decimals = 0,
  prefix = '',
  suffix = ''
}: AnimatedCounterProps) {
  const [isStarted, setIsStarted] = useState(false)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  })

  useEffect(() => {
    if (inView) {
      setIsStarted(true)
    }
  }, [inView])

  return (
    <span ref={ref}>
      {prefix}
      {isStarted ? (
        <CountUp
          end={value}
          duration={duration}
          decimals={decimals}
          separator=" "
        />
      ) : (
        0
      )}
      {suffix}
    </span>
  )
}