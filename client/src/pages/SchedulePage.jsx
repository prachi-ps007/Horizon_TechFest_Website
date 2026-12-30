import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import Astronaut from '../components/events/Astronaut.jsx'
import RadarScope from '../components/schedule/RadarScope.jsx'
import FlightLog from '../components/schedule/FlightLog.jsx'
import MissionMonitor from '../components/schedule/MissionMonitor.jsx'
import ShootingStars from '../components/schedule/ShootingStars.jsx'
import { DAYS } from '../data/schedule.js'
import { EVENTS, asset } from '../data/events.js'
import '../styles/events.css'
import '../styles/schedule.css'

const CHANNELS = [{ id: 'all', title: 'All' }, ...EVENTS]

export default function SchedulePage() {
  const [dayId, setDayId] = useState(DAYS[0].id)
  const [channel, setChannel] = useState('all')
  const [picked, setPicked] = useState(null)
  const day = DAYS.find((d) => d.id === dayId)
  const rows = day.rows.filter((r) => channel === 'all' || r[2] === channel)
  const current = rows.find((r) => r[1] === picked) ?? rows[0]

  return (
    <main className="sched">
      <ShootingStars />
      <span key={dayId} className="sc-warp" aria-hidden="true" />
      <div className="sc-nav"><Navbar /></div>

      <header className="sc-window">
        <img src={asset('galaxy/milkyway-background.png')} alt="" className="sc-sky" />
        <img src={asset('space/distant-moon.png')} alt="" className="sc-moon" />
        <Astronaut name="astronaut-floating" speed={9} style={{ right: '12%', top: '12%', width: 'min(18vw, 140px)' }} />
        <ShootingStars />
        <h1>Mission schedule</h1>
      </header>

      <div className="sc-deck">
        <section className="sc-panel sc-controls" aria-label="Schedule controls">
          <div className="sc-keys sc-days" role="group" aria-label="Choose a day">
            {DAYS.map((d) => (
              <button key={d.id} type="button" aria-pressed={d.id === dayId} onClick={() => setDayId(d.id)}>{d.label}</button>
            ))}
          </div>
          <p className="sc-readout">{day.date}</p>
          <RadarScope rows={rows} selected={current?.[1]} onSelect={setPicked} />
          <div className="sc-keys" role="group" aria-label="Choose an event channel">
            {CHANNELS.map((c) => (
              <button key={c.id} type="button" aria-pressed={c.id === channel} onClick={() => setChannel(c.id)}>{c.title.replace(' Events', '')}</button>
            ))}
          </div>
        </section>

        <section className="sc-panel" aria-label={`${day.label} flight log`}>
          <FlightLog key={`${dayId}-${channel}`} rows={rows} selected={current?.[1]} onSelect={setPicked} />
          <p className="sc-note">Provisional programme. Times and venues may change.</p>
        </section>

        <MissionMonitor row={current} />
      </div>
    </main>
  )
}