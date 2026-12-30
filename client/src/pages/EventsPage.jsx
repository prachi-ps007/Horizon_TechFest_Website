import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/Navbar.jsx'
import EventBanner from '../components/events/EventBanner.jsx'
import Astronaut from '../components/events/Astronaut.jsx'
import CosmicBit from '../components/events/CosmicBit.jsx'
import PortalIntro from '../components/events/PortalIntro.jsx'
import { EVENTS, asset } from '../data/events.js'
import { layout, pointAt, scaleAt } from '../utils/path.js'
import '../styles/events.css'
import '../styles/event-details.css'

gsap.registerPlugin(ScrollTrigger)
const DUST = Array.from({ length: 36 }, (_, i) => ({ at: (i * 6.37) % 17, off: ((i * 37) % 19) - 9 }))

export default function EventsPage() {
  const root = useRef(null), world = useRef(null), sky = useRef(null), trail = useRef(null)
  const portal = useRef(null), near = useRef(null), banners = useRef([]), dust = useRef([]), dialog = useRef(null)
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(EVENTS[0])

  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { t: 0, p: -1.6 }
    const render = () => {
      const vw = root.current.clientWidth, vh = root.current.clientHeight
      const box = layout(vw, vh)
      Object.assign(trail.current.style, { width: `${box.w}px`, left: `${box.left}px`, top: `${box.top}px` })
      const sway = still ? 0 : Math.sin(state.p * Math.PI)
      world.current.style.transform = `translate3d(${sway * vw * -0.012}px, ${Math.abs(sway) * vh * 0.008}px, 0) rotate(${sway * 0.5}deg)`
      sky.current.style.transform = `translate3d(${sway * vw * -0.004 - state.p * 4}px, 0, 0)`
      banners.current.forEach((b) => b.update(state.p, box))
      portal.current.update(state.t, still)
      DUST.forEach((m, i) => {
        const q = pointAt((((m.at + state.p * 3) % 17) + 17) % 17)
        const s = scaleAt(q.y)
        dust.current[i].style.transform = `translate3d(${box.left + q.x * box.w + m.off * s * 14}px, ${box.top + q.y * box.h + ((m.off * 5) % 7) * s * 6}px, 0) scale(${0.3 + s})`
      })
      const pass = (state.p - 2) / 2
      near.current.style.transform = `translate3d(${(0.5 - pass) * vw * 0.3}px, ${pass * vh * 0.25}px, 0) rotate(${pass * 25}deg)`
      near.current.style.opacity = Math.max(0, Math.min(0.95, Math.min(pass, 1 - pass) * 5))
      const i = Math.round(state.p)
      setActive(state.t === 1 && Math.abs(state.p - i) < 0.12 ? i : -1)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onUpdate: render,
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1000%', pin: true, scrub: still ? true : 0.8, invalidateOnRefresh: true },
      }).to(state, { t: 1, duration: 2, ease: 'none' })
      EVENTS.forEach((_, i) => {
        tl.to(state, { p: i, duration: 1, ease: 'sine.inOut' }, i ? '>' : '-=0.4').to(state, { p: i + 0.04, duration: 0.6, ease: 'none' })
      })
    }, root)

    render()
    window.addEventListener('resize', render)
    return () => { window.removeEventListener('resize', render); ctx.revert() }
  }, [])

  const toEvents = () => window.scrollTo({ top: window.innerHeight * 2.5, behavior: 'smooth' })

  useEffect(() => {
    if (window.location.hash === '#events') toEvents()
  }, [])

  const onNavClick = (e) => {
    const href = e.target.closest('a')?.getAttribute('href')
    if (href !== '#events' && href !== '#home') return
    e.preventDefault()
    if (href === '#events') toEvents()
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const event = EVENTS[active]
  return (
    <main onClick={onNavClick}>
      <section ref={root} className="events">
        <h1 className="sr-only">HORIZON events</h1>
        <img ref={sky} className="ev-sky" src={asset('galaxy/milkyway-background.png')} alt="" />
        <div ref={world} className="ev-world">
          <img ref={trail} className="ev-trail" src={asset('galaxy/milkyway-particle-trail.png')} alt="" />
          {DUST.map((_, i) => <span key={i} ref={(n) => { dust.current[i] = n }} className="ev-dust" />)}
          <Astronaut name="astronaut-floating" speed={7} style={{ left: '41%', top: '15%', width: 'min(8vw, 120px)' }} />
          <Astronaut name="astronaut-tablet" speed={11} style={{ left: '56%', top: '72%', width: 'min(6vw, 90px)' }} />
          {EVENTS.map((e, i) => <EventBanner key={e.id} ref={(n) => { banners.current[i] = n }} event={e} order={i} />)}
        </div>
        <CosmicBit sheet="cosmic-fragments" box={[367, 247, 215, 208]} className="drift" style={{ left: '4%', top: '22%', width: '4vw' }} />
        <CosmicBit sheet="cosmic-fragments" box={[1424, 184, 188, 148]} className="drift" style={{ right: '6%', bottom: '9%', width: '5vw' }} />
        <CosmicBit sheet="cosmic-sparkles" box={[859, 213, 416, 450]} className="twinkle" style={{ left: '42%', top: '14%', width: '2.2vw' }} />
        <CosmicBit sheet="cosmic-sparkles" box={[1894, 747, 417, 451]} className="twinkle" style={{ right: '9%', top: '22%', width: '1.6vw' }} />
        <Astronaut innerRef={near} name="astronaut-upside-down" speed={9} style={{ right: '2%', top: '9%', width: 'min(17vw, 260px)', opacity: 0 }} />

        <div className={`ev-panel ${event ? 'show' : ''}`} inert={!event}>
          {event && (
            <div key={event.id} className="ev-card">
              <span className="ev-count">{active + 1} of {EVENTS.length}</span>
              <h2>{event.title}</h2>
              <p>{event.blurb}</p>
              <ul className="ev-chips">{event.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <button type="button" className="ev-plaque" onClick={() => { setOpen(event); dialog.current.showModal() }}>Explore event</button>
            </div>
          )}
        </div>
        <PortalIntro ref={portal} />
        <Navbar />
      </section>
      <dialog ref={dialog} className="ev-dialog" aria-label={open.title}>
        <div className="ev-hero">
          <img src={asset(`banners/${open.image}.png`)} alt="" />
          <h2>{open.title}</h2>
          <p>{open.blurb}</p>
        </div>
        <div className="ev-body">
          <ul>{open.items.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>Dates and registration will be announced.</p>
          <div className="ev-actions">
            <form method="dialog"><button className="ev-plaque">Close</button></form>
            <a href="#schedule">View schedule</a>
          </div>
        </div>
      </dialog>
    </main>
  )
}