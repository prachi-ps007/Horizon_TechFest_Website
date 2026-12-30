// [left %, top %, delay s, duration s]
const STARS = [[15, 0, 0, 5], [40, 5, 1.7, 7], [70, 0, 3.1, 6], [95, 10, 0.8, 8], [55, 30, 4.4, 9], [85, 45, 2.3, 7], [30, 55, 5.6, 8], [100, 65, 3.8, 6]]

export default function ShootingStars() {
  return (
    <div className="sc-meteors" aria-hidden="true">
      {STARS.map(([x, y, delay, time]) => (
        <span key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s`, animationDuration: `${time}s` }} />
      ))}
    </div>
  )
}