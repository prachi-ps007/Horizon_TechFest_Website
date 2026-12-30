import { forwardRef, useImperativeHandle, useRef } from 'react'
import DecorativeAssets from '../DecorativeAssets.jsx'
import { asset } from '../../data/events.js'

const PORTHOLE = { x: 0.5, y: 0.51, r: 0.186 }
const clamp = (v) => Math.max(0, Math.min(1, v))

const PortalIntro = forwardRef(function PortalIntro(_, ref) {
  const root = useRef(null), stage = useRef(null), left = useRef(null), right = useRef(null)
  const copy = useRef(null)
  useImperativeHandle(ref, () => ({
    update(t, still) {
      root.current.style.visibility = t < 1 ? 'visible' : 'hidden'
      root.current.style.opacity = still ? 1 - t : clamp((1 - t) / 0.15)
      const fade = clamp(1 - t / 0.2)
      copy.current.style.opacity = fade
      copy.current.style.visibility = fade ? 'inherit' : 'hidden'
      const open = clamp((t - 0.25) / 0.3)
      left.current.style.transform = `translateX(${-open * PORTHOLE.r * 100}%)`
      right.current.style.transform = `translateX(${open * PORTHOLE.r * 100}%)`
      stage.current.style.transform = `translate(-50%, -50%) scale(${still ? 1 : 1 + t * 0.3 + clamp((t - 0.45) / 0.55) ** 2 * 5})`
    },
  }))
  const src = asset('backgrounds/hero-background.png')
  const vars = { '--px': `${PORTHOLE.x * 100}%`, '--py': `${PORTHOLE.y * 100}%`, '--pr': `${PORTHOLE.r * 100}cqw` }
  return (
    <div ref={root} className="portal">
      <div ref={stage} className="portal-stage" style={vars} aria-hidden="true">
        <div className="portal-glass">
          <img ref={left} src={src} alt="" className="half-left" />
          <img ref={right} src={src} alt="" className="half-right" />
        </div>
        <img src={src} alt="" className="portal-wall" />
        <DecorativeAssets />
        <img src={asset('astronauts/astronaut-floating.png')} alt="" style={{ left: '9.5%', top: '11%', width: '15%' }} />
        <img src={asset('astronauts/astronaut-upside-down.png')} alt="" style={{ left: '65.7%', top: '6%', width: '18%' }} />
        <img src={asset('astronauts/astronaut-tablet.png')} alt="" style={{ left: '70.5%', top: '56%', width: '16%' }} />
      </div>
      <div ref={copy}>
        <div className="portal-shade" />
        <section className="copy">
          <p className="presents">Scaler School of Technology presents</p>
          <h1>Horizon</h1>
          <p>Beyond the ordinary.<br />Into the infinite.</p>
          <p className="fest">Annual Tech &amp; Cultural Festival 2027</p>
          <div className="actions">
            <button type="button" className="btn primary"
              onClick={() => window.scrollBy({ top: window.innerHeight * 2.5, behavior: 'smooth' })}>Explore events</button>
            <a href="#about" className="btn">Discover Horizon</a>
          </div>
        </section>
      </div>
    </div>
  )
})

export default PortalIntro