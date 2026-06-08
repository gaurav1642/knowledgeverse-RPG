import { motion } from 'framer-motion'
import { useMemo } from 'react'

export function Confetti({ active }: { active: boolean }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        color: ['#8b5cf6', '#fbbf24', '#22c55e', '#3b82f6', '#ef4444'][i % 5],
        size: 4 + Math.random() * 8,
      })),
    []
  )

  if (!active) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{ left: `${p.x}%`, width: p.size, height: p.size, backgroundColor: p.color }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: '100vh', opacity: 0, rotate: 360 * 3 }}
          transition={{ duration: 2 + Math.random(), delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
