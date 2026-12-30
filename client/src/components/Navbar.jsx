import { motion } from 'framer-motion'

const links = ['Events', 'About', 'Schedule', 'Competitions', 'Workshops']

export default function Navbar() {
  return (
    <header className="nav">
      <a href="#home" className="wordmark">Horizon</a>
      <nav aria-label="Main">
        {links.map((l) => (
          <motion.a key={l} href={`#${l.toLowerCase()}`} whileHover={{ y: -2 }}
            className={l === 'Register' ? 'plate' : ''}>{l}</motion.a>
        ))}
      </nav>
    </header>
  )
}