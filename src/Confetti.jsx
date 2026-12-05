import { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = ['#ff7eb6', '#ffd166', '#3cc8c8', '#2f6fd6', '#ffffff']

export default function Confetti({ count = 70 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        drift: (Math.random() - 0.5) * 30,
        delay: Math.random() * 2.5,
        duration: 3.5 + Math.random() * 3,
        rotate: Math.random() * 720 - 360,
        color: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 6,
      })),
    [count],
  )

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: `${p.x}%`, background: p.color, width: p.w, height: p.w * 0.45 }}
          initial={{ y: '-10vh', x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', x: `${p.drift}vw`, rotate: p.rotate, opacity: [1, 1, 0.6] }}
          transition={{ delay: p.delay, duration: p.duration, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}
