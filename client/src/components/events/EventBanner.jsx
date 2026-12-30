import { forwardRef, useImperativeHandle, useRef } from 'react'
import { indexForDepth, pointAt, scaleAt } from '../../utils/path.js'
import { asset } from '../../data/events.js'

const EventBanner = forwardRef(function EventBanner({ event, order }, ref) {
  const el = useRef(null)
  useImperativeHandle(ref, () => ({
    update(progress, box) {
      const d = order - progress
      const node = el.current
      const fade = Math.max(0, Math.min(1, (d + 0.6) / 0.45, 3.6 - d))
      node.style.visibility = fade ? 'visible' : 'hidden'
      if (!fade) return
      const p = pointAt(indexForDepth(d))
      const x = box.left + p.x * box.w, y = box.top + p.y * box.h
      node.style.height = `${box.banner}px`
      node.style.opacity = fade
      node.style.zIndex = Math.round(100 - d * 10)
      node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scaleAt(p.y)}) translate(-50%, -97%) perspective(1400px) rotateY(${Math.max(-1, Math.min(2, d)) * -9}deg)`
    },
  }), [order])
  return <img ref={el} className="ev-banner" src={asset(`banners/${event.image}.png`)} alt={`${event.title} signboard`} />
})

export default EventBanner