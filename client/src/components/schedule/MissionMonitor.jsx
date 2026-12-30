import { EVENTS, asset } from '../../data/events.js'

export default function MissionMonitor({ row }) {
  if (!row) return null
  const [time, title, id, venue] = row
  const event = EVENTS.find((e) => e.id === id)
  return (
    <aside className="sc-panel sc-monitor" aria-live="polite">
      <div className="sc-screen">
        {event && <img src={asset(`banners/${event.image}.png`)} alt="" />}
        <h2>{title}</h2>
        <p>{time}, {venue}</p>
        {event && <p className="sc-blurb">{event.title}. {event.blurb}</p>}
      </div>
      <a href="#events" className="ev-plaque">Explore events</a>
    </aside>
  )
}