import { motion } from 'framer-motion'

export default function SpaceParticles() {
  return (
    <motion.img
      src={`${import.meta.env.BASE_URL}assets/space/space-particles.png`}
      alt="" className="particles"
      animate={{ y: [0, -12, 0], opacity: [0.45, 0.9, 0.45] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}