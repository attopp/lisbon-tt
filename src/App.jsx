import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sendTickets } from './sendTickets.js'
import Confetti from './Confetti.jsx'

const BASE = import.meta.env.BASE_URL
const VIDEO = `${BASE}video.mp4`
const POSTER = `${BASE}poster.jpg`
const LISBON = `${BASE}lisbon.jpg`

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8 } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
}

function Intro({ onOpen }) {
  return (
    <motion.section className="scene intro" {...fade}>
      <div className="intro-bg" style={{ backgroundImage: `url(${POSTER})` }} />
      <div className="intro-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }}
        >
          Terko,
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }}
        >
          všechno nejlepší k&nbsp;narozeninám
        </motion.h1>
        <motion.p
          className="hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1.2 } }}
        >
          Mám pro tebe malý dárek. Zesil zvuk 🔊
        </motion.p>
        <motion.button
          className="btn"
          onClick={onOpen}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, transition: { delay: 1.6 } }}
          whileTap={{ scale: 0.95 }}
        >
          Rozbal dárek 🎁
        </motion.button>
      </div>
    </motion.section>
  )
}

function Film({ onEnd }) {
  const ref = useRef(null)
  const [canSkip, setCanSkip] = useState(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const v = ref.current
    v.play().catch(() => setBlocked(true))
    const t = setTimeout(() => setCanSkip(true), 4000)
    return () => clearTimeout(t)
  }, [])

  const retry = () => {
    ref.current.play().then(() => setBlocked(false))
  }

  return (
    <motion.section className="scene film" {...fade}>
      <div className="film-backdrop" style={{ backgroundImage: `url(${POSTER})` }} />
      <video
        ref={ref}
        className="film-video"
        src={VIDEO}
        poster={POSTER}
        playsInline
        preload="auto"
        onEnded={onEnd}
        onError={onEnd}
      />
      {blocked && (
        <button className="btn play-overlay" onClick={retry}>
          ▶ Pustit
        </button>
      )}
      <AnimatePresence>
        {canSkip && (
          <motion.button
            className="skip"
            onClick={onEnd}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
          >
            přeskočit ›
          </motion.button>
        )}
      </AnimatePresence>
    </motion.section>
  )
}

function Reveal({ onReplay }) {
  const [mail, setMail] = useState('sending')

  useEffect(() => {
    let alive = true
    sendTickets().then((ok) => alive && setMail(ok ? 'sent' : 'failed'))
    return () => {
      alive = false
    }
  }, [])

  const line = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7 } },
  })

  return (
    <motion.section className="scene reveal" {...fade}>
      <div className="reveal-bg" style={{ backgroundImage: `url(${LISBON})` }} />
      <Confetti />
      <div className="card">
        <motion.p className="eyebrow" {...line(0.3)}>
          Sbal si plavky, jedeme…
        </motion.p>
        <motion.h1 {...line(0.8)}>do Lisabonu ✈️</motion.h1>
        <motion.p className="dates" {...line(1.3)}>
          16.–20. června 2027
        </motion.p>
        <motion.div className="divider" {...line(1.9)} />
        <motion.p className="eyebrow" {...line(2.3)}>
          …a v pátek jdeme na
        </motion.p>
        <motion.h2 {...line(2.8)}>KAROL G 💃</motion.h2>
        <motion.p className="dates" {...line(3.2)}>
          Estádio da Luz · 18. 6. · 19:00
        </motion.p>
        <motion.p className={`mail mail-${mail}`} {...line(3.8)}>
          {mail === 'sending' && 'Posílám ti lístky do mailu…'}
          {mail === 'sent' && '💌 Mrkni do mailu, lístky už tam jsou'}
          {mail === 'failed' && '💌 Lístky ti přinesu osobně 😘'}
        </motion.p>
        <motion.button className="replay" onClick={onReplay} {...line(4.4)}>
          ↺ pustit znovu
        </motion.button>
      </div>
    </motion.section>
  )
}

export default function App() {
  const [scene, setScene] = useState('intro')
  const toReveal = useCallback(() => setScene('reveal'), [])

  return (
    <main className="app">
      <AnimatePresence mode="wait">
        {scene === 'intro' && <Intro key="intro" onOpen={() => setScene('film')} />}
        {scene === 'film' && <Film key="film" onEnd={toReveal} />}
        {scene === 'reveal' && <Reveal key="reveal" onReplay={() => setScene('film')} />}
      </AnimatePresence>
    </main>
  )
}
