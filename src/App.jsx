import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sendTickets } from './sendTickets.js'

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

const ease = [0.22, 1, 0.36, 1]

function Intro({ onOpen }) {
  const drop = (delay) => ({
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { delay, duration: 0.8, ease } },
  })
  return (
    <motion.section className="scene intro" {...fade}>
      <motion.article
        className="envelope"
        initial={{ y: 40, rotate: -2, opacity: 0 }}
        animate={{ y: 0, rotate: -1.2, opacity: 1, transition: { duration: 1, ease } }}
      >
        <div className="envelope-inner">
          <div className="stamp-row">
            <p className="par-avion">
              Par avion
              <br />
              <span>Letecky · Por avião</span>
            </p>
            <motion.div
              className="stamp"
              initial={{ rotate: 8, scale: 1.25, opacity: 0 }}
              animate={{ rotate: 4, scale: 1, opacity: 1, transition: { delay: 0.6, duration: 0.5, ease } }}
            >
              <img src={POSTER} alt="" />
              <span className="stamp-value">CZ · 5.12.</span>
            </motion.div>
            <motion.div
              className="postmark"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.4 }}
              animate={{ opacity: 0.75, scale: 1, transition: { delay: 1.1, duration: 0.25 } }}
            >
              <span>PRAHA</span>
              <span>· 2026 ·</span>
            </motion.div>
          </div>

          <div className="address">
            <motion.p className="hand hand-lg" {...drop(1.3)}>
              Terko,
            </motion.p>
            <motion.h1 {...drop(1.6)}>
              všechno nejlepší k&nbsp;narozeninám.
            </motion.h1>
            <motion.p className="note" {...drop(2)}>
              Uvnitř je malý film. Pusť si ho se zvukem.
            </motion.p>
          </div>

          <motion.button
            className="rubber"
            onClick={onOpen}
            initial={{ opacity: 0, scale: 1.3, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3, transition: { delay: 2.4, duration: 0.3, ease } }}
            whileTap={{ scale: 0.94 }}
          >
            Otevřít
          </motion.button>
        </div>
      </motion.article>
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

  const show = (delay) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay, duration: 0.6 } },
  })

  return (
    <motion.section className="scene reveal" {...fade}>
      <div className="reveal-bg" style={{ backgroundImage: `url(${LISBON})` }} />

      <div className="reveal-stack">
        <motion.div
          className="pass"
          initial={{ clipPath: 'inset(0 0 100% 0)', y: -12 }}
          animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, transition: { duration: 1.6, ease: 'easeOut', delay: 0.3 } }}
        >
          <div className="pass-main">
            <div className="pass-head">
              <span>Palubní lístek</span>
              <span>TAP · 2027</span>
            </div>

            <div className="pass-route">
              <div>
                <b>PRG</b>
                <small>Praha</small>
              </div>
              <svg className="plane" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
              </svg>
              <div>
                <b>LIS</b>
                <small>Lisabon</small>
              </div>
            </div>

            <dl className="pass-grid">
              <div>
                <dt>Cestující</dt>
                <dd>Terka + Honza</dd>
              </div>
              <div>
                <dt>Let</dt>
                <dd>TP1241</dd>
              </div>
              <div>
                <dt>Odlet</dt>
                <dd>St 16. 6. · 13:40</dd>
              </div>
              <div>
                <dt>Zpět</dt>
                <dd>Ne 20. 6. · 13:55</dd>
              </div>
            </dl>
            <motion.div
              className="approved"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 2.2, rotate: -24 }}
              animate={{ opacity: 0.9, scale: 1, rotate: -14, transition: { delay: 2.3, duration: 0.22, ease: 'easeIn' } }}
            >
              Parabéns!
            </motion.div>
          </div>

          <div className="perforation" aria-hidden="true" />

          <div className="pass-stub">
            <span className="stub-kicker">Admit two · Vstup pro dva</span>
            <p className="stub-title">Karol G</p>
            <p className="stub-line">Tropitour · Estádio da Luz</p>
            <p className="stub-line">Pá 18. 6. 2027 · 19:00 · Porta 10 · Sector 08</p>
          </div>

        </motion.div>

        <motion.p className="hand hand-note" {...show(2.9)}>
          Sbal se nalehko, jedeme spolu.
        </motion.p>

        <motion.p className={`mail mail-${mail}`} {...show(3.4)}>
          {mail === 'sending' && 'Posílám lístky do tvého mailu…'}
          {mail === 'sent' && 'Lístky máš v mailu. Mrkni.'}
          {mail === 'failed' && 'Lístky ti dám osobně.'}
        </motion.p>

        <motion.button className="replay" onClick={onReplay} {...show(3.8)}>
          Pustit film znovu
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
          <button className="rubber play-overlay" onClick={playFilm}>
            Pustit
          </button>
        )}
        {canSkip && scene === 'film' && (
          <button className="skip" onClick={toReveal}>
            přeskočit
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
