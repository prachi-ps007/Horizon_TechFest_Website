import { motion } from 'framer-motion'

export default function FlightLog({ rows, selected, onSelect }) {
  if (!rows.length) return <p className="sc-screen">Nothing on this channel today. Try another day or channel.</p>
  return (
    <ol className="sc-screen sc-log">
      {rows.map(([time, title, , venue], i) => (
        <motion.li key={title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
          <button type="button" aria-pressed={title === selected} onClick={() => onSelect(title)}>
            <time>{time}</time>
            <span><strong>{title}</strong><small>{venue}</small></span>
            <i aria-hidden="true" />
          </button>
        </motion.li>
      ))}
    </ol>
  )
}