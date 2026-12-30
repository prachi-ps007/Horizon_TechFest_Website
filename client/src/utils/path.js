const PATH = [[2050,108],[2250,140],[2440,200],[2300,260],[2000,285],[1750,350],[1700,420],[1830,500],[2050,570],[2160,660],[2080,750],[1800,860],[1450,950],[1050,1040],[700,1150],[450,1270],[250,1420],[100,1560]]
const DEPTH = [[-0.7,17],[0,14.3],[1,9],[2,5.5],[3,3],[4,1]]
const FOCUS_Y = 0.83

export function pointAt(i) {
  const k = Math.max(0, Math.min(PATH.length - 1.001, i))
  const a = Math.floor(k), t = k - a
  const [p0, p1, p2, p3] = [-1, 0, 1, 2].map((o) => PATH[Math.max(0, Math.min(PATH.length - 1, a + o))])
  const spline = (n) => 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * t + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * t * t + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * t ** 3)
  return { x: spline(0) / 2576, y: spline(1) / 1407 }
}

export function indexForDepth(d) {
  const j = DEPTH.findIndex(([k]) => k >= d)
  if (j === 0) return DEPTH[0][1]
  if (j < 0) return DEPTH[DEPTH.length - 1][1]
  const [d0, i0] = DEPTH[j - 1], [d1, i1] = DEPTH[j]
  return i0 + ((d - d0) / (d1 - d0)) * (i1 - i0)
}

export function layout(vw, vh) {
  const mobile = vw / vh < 1
  const w = mobile ? vw * 1.15 : Math.max(vw, vh * 1.83)
  const h = w / 1.83
  return {
    w, h,
    left: mobile ? vw * -0.05 : (vw - w) / 2,
    top: mobile ? vh * 0.62 - FOCUS_Y * h : (vh - h) / 2,
    banner: mobile ? Math.min(vh * 0.5, vw * 1.15) : vh * 0.7,
  }
}

export const scaleAt = (y) => Math.max(0.035, (y / FOCUS_Y) ** 2)