import { motion } from 'framer-motion'

export default function FloatingAstronaut({ name, alt, duration, drift = 14, tilt = 3 }) {
  return (
    <motion.img
      src={`${import.meta.env.BASE_URL}assets/astronauts/${name}.png`}
      alt={alt}
      className={`sprite ${name}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, -drift, 0], rotate: [-tilt, tilt, -tilt] }}
      transition={{
        opacity: { duration: 1.2 },
        y: { duration, repeat: Infinity, ease: 'easeInOut' },
        rotate: { duration: duration * 1.6, repeat: Infinity, ease: 'easeInOut' },
      }}
    />
  )
}