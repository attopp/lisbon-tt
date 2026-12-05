import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sendTickets } from './sendTickets.js'
import Confetti from './Confetti.jsx'

const BASE = import.meta.env.BASE_URL
const VIDEO = `${BASE}video.mp4`
const POSTER = `${BASE}poster.jpg`
const LISBON = `${BASE}lisbon.jpg`
const FIRST_FRAME = `${BASE}film-start.jpg`

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8 } },
  exit: { opacity: 0, transition: { duration: 0.5 } },
}

function Intro({ onOpen }) {
  const rise = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0, transition: { delay, duration: 0.7 } },
  })
  return (
    <motion.section className="scene intro" {...fade}>
      <div className="intro-bg" style={{ backgroundImage: `url(${POSTER})` }} />
      <div className="intro-content">
        <motion.p className="eyebrow" {...rise(0.2)}>
          Terko,
        </motion.p>
        <motion.h1 {...rise(0.5)}>všechno nejlepší k&nbsp;narozeninám</motion.h1>
        <motion.p className="hint" {...rise(1)}>
          Mám pro tebe malý dárek. Zesil zvuk 🔊
        </motion.p>
        <motion.div {...rise(1.4)}>
          <button className="btn" onClick={onOpen}>
            Rozbal dárek 🎁
          </button>
        </motion.div>
      </div>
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
          Sbal se, jedeme…
        </motion.p>
        <motion.h1 {...line(0.8)}>do Lisabonu&nbsp;✈️</motion.h1>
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
  // ?scene=reveal opens a given screen directly (for previews, combine with ?nosend)
  const [scene, setScene] = useState(
    () => new URLSearchParams(window.location.search).get('scene') || 'intro',
  )
  const [blocked, setBlocked] = useState(false)
  const [canSkip, setCanSkip] = useState(false)
  const videoRef = useRef(null)

  // play() must run inside the tap handler itself, otherwise iOS Safari
  // refuses to start the video with sound.
  const playFilm = () => {
    const v = videoRef.current
    v.currentTime = 0
    v.muted = false
    v.play().then(
      () => setBlocked(false),
      () => setBlocked(true),
    )
    setScene('film')
  }

  const toReveal = () => {
    videoRef.current.pause()
    setScene('reveal')
  }

  useEffect(() => {
    if (scene !== 'film') return
    setCanSkip(false)
    const t = setTimeout(() => setCanSkip(true), 4000)
    return () => clearTimeout(t)
  }, [scene])

  return (
    <main className="app">
      <section className={`scene film ${scene === 'film' ? 'is-on' : ''}`} aria-hidden={scene !== 'film'}>
        <div className="film-backdrop" style={{ backgroundImage: `url(${POSTER})` }} />
        <video
          ref={videoRef}
          className="film-video"
          src={VIDEO}
          poster={FIRST_FRAME}
          playsInline
          preload="auto"
          onEnded={() => scene === 'film' && toReveal()}
        />
        {blocked && (
          <button className="btn play-overlay" onClick={playFilm}>
            ▶ Pustit
          </button>
        )}
        {canSkip && scene === 'film' && (
          <button className="skip" onClick={toReveal}>
            přeskočit ›
          </button>
        )}
      </section>

      <AnimatePresence mode="wait">
        {scene === 'intro' && <Intro key="intro" onOpen={playFilm} />}
        {scene === 'reveal' && <Reveal key="reveal" onReplay={playFilm} />}
      </AnimatePresence>
    </main>
  )
}
