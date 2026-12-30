import { motion } from 'framer-motion'

// [folder, file, left %, top %, width %, rotate deg]
const fixed = [
  ['decorations', 'cable-red-04', 26, -1, 11, 4],
  ['decorations', 'cable-metallic-02', 52, 93, 12, -5],
  ['decorations', 'cable-black-01', 86, 0, 11, 12],
  // ['decorations', 'cable-thin-03', 88, 80, 9, 0],
 
  
  ['decorations', 'vent-grille-01', 2, 31, 4.5, 0],
  ['decorations', 'warning-light-red-01', 62, 9, 3, 0],
  ['decorations', 'toggle-switch-01', 89.5, 46, 2.4, 0],
  // ['decorations', 'junction-box-01', 92.5, 62, 5, 0],
]
const drifting = [
  ['space', 'distant-moon', 53, 52, 7, 0, 14],
  // ['space', 'floating-tablet', 64, 69, 6, -8, 7],
  ['decorations', 'porthole-bolt-01', 31, 87, 2, 20, 9],
]

const url = (d, f) => `${import.meta.env.BASE_URL}assets/${d}/${f}.png`
const place = (x, y, w) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%` })

export default function DecorativeAssets() {
  return (
    <div aria-hidden="true">
      {fixed.map(([d, f, x, y, w, r]) => (
        <img key={f} src={url(d, f)} alt="" className="sprite deco"
          style={{ ...place(x, y, w), rotate: `${r}deg` }} />
      ))}
      {drifting.map(([d, f, x, y, w, r, t]) => (
        <motion.img key={f} src={url(d, f)} alt="" className={`sprite deco ${f}`}
          style={place(x, y, w)} initial={{ rotate: r }}
          animate={{ y: [0, -9, 0], rotate: [r, r + 4, r] }}
          transition={{ duration: t, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </div>
  )
}