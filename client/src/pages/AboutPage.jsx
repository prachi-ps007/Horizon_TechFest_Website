import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'
import Astronaut from '../components/events/Astronaut.jsx'
import CosmicBit from '../components/events/CosmicBit.jsx'
import { EVENTS, asset } from '../data/events.js'
import { CREW } from '../data/crew.js'
import '../styles/events.css'
import '../styles/about.css'

const VISION = [
  ['Innovation', 'Try the idea nobody has tested yet, then build it.'],
  ['Collaboration', 'Coders, makers, artists and performers on one crew.'],
  ['Curiosity', 'Walk into a room to learn something you did not plan to.'],
  ['Creativity', 'Design, music, theatre and code all count as making.'],
]

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const sky = useRef(null)
  const [ch, setCh] = useState(0)
  const event = EVENTS[ch]
  return (
    <MotionConfig reducedMotion="user">
      <main className="about">
        <div className="ab-nav"><Navbar /></div>

        <section className="ab-deck">
          <div className="ab-window" ref={sky}>
            <img src={asset('galaxy/milkyway-background.png')} alt="" className="ab-fill" />
            <motion.img src={asset('space/distant-moon.png')} alt="" className="ab-moon"
              animate={{ y: [0, -10, 0] }} transition={{ duration: 14, repeat: Infinity }} />
            <motion.div className="ab-drag" drag dragConstraints={sky} dragElastic={0.3} whileDrag={{ scale: 1.1, rotate: 12 }}>
              <img src={asset('astronauts/astronaut-floating.png')} alt="Astronaut you can drag around the window" draggable="false" />
            </motion.div>
          </div>
          <div className="ab-console">
            <div>
              <h1>Behind the mission</h1>
              <p>HORIZON is the annual tech and cultural festival presented by Scaler School of Technology. This is the control room.</p>
            </div>
            <div className="ab-panel">
              <div className="ab-screen" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div key={event.id} initial={{ opacity: 0, scaleY: 0.05 }} animate={{ opacity: 1, scaleY: 1 }} exit={{ opacity: 0, scaleY: 0.05 }} transition={{ duration: 0.18 }}>
                    <img src={asset(`banners/${event.image}.png`)} alt="" />
                    <div>
                      <h3>{event.title}</h3>
                      <ul>{event.items.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="ab-keys" role="group" aria-label="Choose an event channel">
                {EVENTS.map((e, i) => (
                  <motion.button key={e.id} type="button" whileTap={{ y: 4 }} aria-pressed={i === ch} onClick={() => setCh(i)}>{e.title.replace(' Events', '')}</motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="ab-ticker" aria-hidden="true">
          <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
            {[...EVENTS, ...EVENTS].map((e, i) => <span key={i}>✦ {e.title}</span>)}
          </motion.div>
        </div>

        <section className="ab-story ab-ivory">
          <div className="ab-porthole" role="img" aria-label="Round spacecraft window looking out on Earth"
            style={{ backgroundImage: `url(${asset('backgrounds/hero-background.png')})` }} />
          <div>
            <h2>Our story</h2>
            <p className="ab-lead">A horizon is the line you can see but have not reached. The festival is named for the walk towards it.</p>
            <p>HORIZON is a space for innovation, creativity and exploration. A circuit on a workbench and a song on a stage belong to the same journey: someone made something and was brave enough to show it.</p>
            <p>Come to compete, to build, to perform, or just to look around.</p>
          </div>
        </section>

        <section className="ab-vision">
          <h2>Our vision</h2>
          <Astronaut name="astronaut-upside-down" speed={12} style={{ right: '8%', top: '1rem', width: 'min(12vw, 150px)' }} />
          <CosmicBit sheet="cosmic-fragments" box={[1424, 184, 188, 148]} className="drift" style={{ left: '45%', bottom: '2rem', width: '4vw' }} />
          <ul>
            {VISION.map(([name, text], i) => (
              <li key={name}>
                <CosmicBit sheet="cosmic-sparkles" box={i % 2 ? [1894, 747, 417, 451] : [859, 213, 416, 450]} className="twinkle ab-star" />
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="ab-experience">
          <img src={asset('galaxy/milkyway-particle-trail.png')} alt="" className="ab-trail" />
          <h2>The Horizon experience</h2>
          <ul>
            {EVENTS.map((e) => (
              <li key={e.id}>
                <motion.a href="#events" whileHover={{ y: -8, rotate: -1 }} whileFocus={{ y: -8 }}>
                  <img src={asset(`banners/${e.image}.png`)} alt="" />
                  <h3>{e.title}</h3>
                  <p>{e.blurb}</p>
                </motion.a>
              </li>
            ))}
          </ul>
        </section>

        <section className="ab-crew ab-ivory">
          <h2>The mission crew</h2>
          <p>The organising team will be announced.</p>
          <ul>
            {CREW.map((c) => (
              <li key={c.id}>
                <div className="ab-badge">{c.photo ? <img src={asset(`crew/${c.photo}`)} alt={c.name} /> : <span>Photo to come</span>}</div>
                <h3>{c.name}</h3>
                <p>{c.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="ab-final">
          <CosmicBit sheet="cosmic-fragments" box={[367, 247, 215, 208]} className="drift" style={{ left: '10%', top: '20%', width: '5vw' }} />
          <Astronaut name="astronaut-tablet" speed={10} style={{ right: '6%', bottom: '8%', width: 'min(16vw, 180px)' }} />
          <h2>Ready to explore the horizon?</h2>
          <a href="#events" className="ev-plaque">Explore events</a>
        </section>
      </main>
    </MotionConfig>
  )
}