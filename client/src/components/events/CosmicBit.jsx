import { asset } from '../../data/events.js'

export default function CosmicBit({ sheet, box: [x, y, w, h], className, style }) {
  return (
    <span className={`ev-bit ${className}`} style={{
      ...style,
      aspectRatio: `${w} / ${h}`,
      backgroundImage: `url(${asset(`details/${sheet}.png`)})`,
      backgroundSize: `${(2688 / w) * 100}% ${(1512 / h) * 100}%`,
      backgroundPosition: `${(x / (2688 - w)) * 100}% ${(y / (1512 - h)) * 100}%`,
    }} />
  )
}