import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import HomePage from './pages/HomePage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import SchedulePage from './pages/SchedulePage.jsx'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => { setHash(window.location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const isEvents = hash === '#events' || hash === '#technical'
  const isAbout = hash === '#about'

  const isSchedule = hash === '#schedule'

  return (
    <MotionConfig reducedMotion="user">
      {isSchedule ? <SchedulePage /> : isAbout ? <AboutPage /> : isEvents ? <EventsPage /> : <HomePage />}
    </MotionConfig>
  )
}