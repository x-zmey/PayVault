import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const stats = [
  { value: 2500, suffix: '+', label: 'Families Enrolled' },
  { value: 99.9, suffix: '%', label: 'Uptime Guarantee' },
  { value: 30, suffix: 'sec', label: 'Average Setup Time' },
  { value: 0, suffix: '', prefix: '$', label: 'Charged at Signup' },
]

function AnimatedNumber({
  value,
  suffix,
  prefix,
}: {
  value: number
  suffix: string
  prefix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (value === 0) {
      setDisplay(0)
      return
    }

    const duration = 1500
    const steps = 40
    const stepTime = duration / steps
    const increment = value / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(value, increment * step)
      setDisplay(Number.isInteger(value) ? Math.round(current) : parseFloat(current.toFixed(1)))
      if (step >= steps) clearInterval(timer)
    }, stepTime)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-[#635bff] to-[#0073e6]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-bold text-white mb-2">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </p>
              <p className="text-white/70 text-sm sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
