import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import HomePage from './pages/HomePage.jsx'
import EventsPage from './pages/EventsPage.jsx'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => { setHash(window.location.hash); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const isEvents = hash === '#events' || hash === '#technical'
  return (
    <MotionConfig reducedMotion="user">
      {isEvents ? <EventsPage /> : <HomePage />}
    </MotionConfig>
  )
}