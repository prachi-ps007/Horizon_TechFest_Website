import { asset } from '../../data/events.js'

export default function Astronaut({ name, style, speed, innerRef }) {
  return (
    <div ref={innerRef} className="ev-astro" style={style}>
      <img src={asset(`astronauts/${name}.png`)} alt="" style={{ animationDuration: `${speed}s` }} />
    </div>
  )
}