import { motion } from 'framer-motion'
import Navbar from './Navbar.jsx'
import FloatingAstronaut from './FloatingAstronaut.jsx'
import SpaceParticles from './SpaceParticles.jsx'
import DecorativeAssets from './DecorativeAssets.jsx'

const rise = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } }

export default function Hero() {
  return (
    <main id="home" className="hero">
      <Navbar />
      <div className="viewport">
        <div className="stage">
          <img className="backdrop" alt="Spacecraft interior with a round window looking out on Earth"
            src={`${import.meta.env.BASE_URL}assets/backgrounds/hero-background.png`} />
          <SpaceParticles />
          <DecorativeAssets />
          <FloatingAstronaut name="astronaut-floating" alt="Astronaut floating" duration={7} />
          <FloatingAstronaut name="astronaut-upside-down" alt="Astronaut drifting upside down" duration={9} drift={18} />
          <FloatingAstronaut name="astronaut-tablet" alt="Seated astronaut waving" duration={8} drift={10} tilt={2} />
        </div>
      </div>
      <motion.section className="copy" initial="initial" animate="animate"
        transition={{ staggerChildren: 0.15, delayChildren: 0.3 }}>
        <motion.p variants={rise} className="presents">Scaler School of Technology presents</motion.p>
        <motion.h1 variants={rise}>Horizon</motion.h1>
        <motion.p variants={rise}>Beyond the ordinary.<br />Into the infinite.</motion.p>
        <motion.p variants={rise} className="fest">Annual Tech &amp; Cultural Festival 2027</motion.p>
        <motion.div variants={rise} className="actions">
          <motion.a href="#events" className="btn primary" whileTap={{ scale: 0.97 }}>Explore events</motion.a>
          <motion.a href="#about" className="btn" whileTap={{ scale: 0.97 }}>Discover Horizon</motion.a>
        </motion.div>
      </motion.section>
    </main>
  )
}