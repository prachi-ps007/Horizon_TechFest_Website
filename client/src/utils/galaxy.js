export const pathX = (z) => 4.5 * Math.sin(z / 14) + 1.5 * Math.sin(z / 6)
const CAM_HEIGHT = 3.2

export function createCamera(s, width, height) {
  const x = pathX(s)
  const yaw = Math.atan2(pathX(s + 14) - x, 14)
  const cos = Math.cos(yaw), sin = Math.sin(yaw)
  const f = Math.min(height, width * 1.35)
  return {
    yaw,
    project(wx, wy, wz) {
      const dx = wx - x, dz = wz - s
      const depth = dx * sin + dz * cos
      const k = f / depth
      return { depth, k, x: width / 2 + (dx * cos - dz * sin) * k, y: height * 0.2 + (CAM_HEIGHT - wy) * k }
    },
  }
}

let seed = 7
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const gauss = () => (rand() + rand() + rand() - 1.5) / 1.5

const dust = Array.from({ length: 30000 }, () => {
  const z = rand() * 110 - 4
  const lane = [-1.6, 0, 1.5][Math.floor(rand() * 3)]
  const x = pathX(z) + lane + gauss() * (rand() < 0.75 ? 0.9 : 2.8)
  return { x, y: gauss() * 0.12, z, r: 0.008 + rand() ** 3 * 0.04, a: 0.25 + rand() * 0.7 }
})
const stars = Array.from({ length: 260 }, () => ({ x: rand(), y: rand(), r: rand() * 1.4 + 0.3 }))

export function drawGalaxy(ctx, cam, s, width, height) {
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = '#cfd6ee'
  ctx.globalAlpha = 0.6
  for (const p of stars) {
    ctx.fillRect((((p.x - cam.yaw * 0.25) % 1) + 1) % 1 * width, p.y * height, p.r, p.r)
  }

  ctx.fillStyle = '#b4c0e4'
  ctx.globalAlpha = 0.03
  for (const half of [3.4, 2.6, 1.9, 1.2, 0.6]) {
    const left = [], right = []
    for (let z = s + 2; z < s + 75; z += 1.5) {
      left.push(cam.project(pathX(z) - half, 0, z))
      right.unshift(cam.project(pathX(z) + half, 0, z))
    }
    ctx.beginPath()
    for (const p of [...left, ...right]) ctx.lineTo(p.x, p.y)
    ctx.fill()
  }

  ctx.fillStyle = '#eef1fa'
  for (const p of dust) {
    if (p.z - s < 0.8 || p.z - s > 80) continue
    const q = cam.project(p.x, p.y, p.z)
    if (q.depth < 1 || q.x < 0 || q.x > width || q.y > height) continue
    const size = Math.min(Math.max(p.r * q.k, 0.6), 4)
    ctx.globalAlpha = p.a * Math.min(1, (80 - q.depth) / 35)
    ctx.fillRect(q.x, q.y, size, size)
  }
  ctx.globalAlpha = 1
}