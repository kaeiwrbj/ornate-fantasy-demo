import { STEP, type Point } from './pendulum'

const TRAIL = 0.15 // seconds the slash lingers behind the blade
const SLOW = 500 // blade tip speed in px/s where the slash starts to show
const FAST = 1700 // and where it reaches full strength
const STRENGTH = 0.6 // brightest the slash gets, 0 to 1

// where the blade was at one physics step; `inner` is partway down the blade
export interface Cut {
  inner: Point
  tip: Point
  strength: number
}

export function addCut(trail: Cut[], hinge: Point, angle: number, length: number) {
  const along = (distance: number) => ({
    x: hinge.x - Math.sin(angle) * distance,
    y: hinge.y + Math.cos(angle) * distance,
  })
  const tip = along(length)
  const last = trail.at(-1)
  const speed = last ? Math.hypot(tip.x - last.tip.x, tip.y - last.tip.y) / STEP : 0
  trail.push({ inner: along(length * 0.45), tip, strength: Math.min(Math.max((speed - SLOW) / (FAST - SLOW), 0), 1) })
  if (trail.length > TRAIL / STEP) trail.shift()
}

// fills the area the blade just swept, brightest at the tip and nearest the blade
export function drawSlash(ctx: CanvasRenderingContext2D, trail: Cut[]) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  for (let i = 1; i < trail.length; i++) {
    const from = trail[i - 1]
    const to = trail[i]
    const alpha = to.strength * STRENGTH * (i / trail.length) ** 2
    if (alpha < 0.005) continue
    const fill = ctx.createLinearGradient(to.inner.x, to.inner.y, to.tip.x, to.tip.y)
    fill.addColorStop(0, 'rgba(255, 214, 80, 0)')
    fill.addColorStop(0.8, `rgba(255, 224, 110, ${alpha * 0.6})`)
    fill.addColorStop(1, `rgba(255, 250, 215, ${alpha})`)
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.moveTo(from.inner.x, from.inner.y)
    ctx.lineTo(from.tip.x, from.tip.y)
    ctx.lineTo(to.tip.x, to.tip.y)
    ctx.lineTo(to.inner.x, to.inner.y)
    ctx.fill()
  }
}
