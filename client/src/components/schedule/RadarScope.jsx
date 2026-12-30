// The dial runs clockwise from 09:00 (top) to 21:00.
function position(time, i) {
  const [h, m] = time.split(':').map(Number)
  const angle = (Math.min(Math.max(h + m / 60 - 9, 0), 12) / 12) * Math.PI * 2
  const r = i % 2 ? 26 : 39
  return { left: `${50 + Math.sin(angle) * r}%`, top: `${50 - Math.cos(angle) * r}%` }
}

export default function RadarScope({ rows, selected, onSelect }) {
  return (
    <div className="sc-radar" role="group" aria-label="Events on the radar by start time">
      <span className="sc-sweep" aria-hidden="true" />
      {rows.map(([time, title], i) => (
        <button key={title} type="button" className="sc-blip" style={position(time, i)}
          aria-label={`${time} ${title}`} title={`${time} ${title}`}
          aria-pressed={title === selected} onClick={() => onSelect(title)} />
      ))}
    </div>
  )
}