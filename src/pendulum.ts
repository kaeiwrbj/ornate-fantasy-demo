export interface Point {
  x: number
  y: number
}

const LENGTH = 270 // px from the hinge to the swinging weight; longer swings slower
const GRAVITY = 5000 // px/s², higher snaps back to hanging straight sooner
const DRAG = 1.3 // higher settles faster
export const STEP = 1 / 120 // seconds per physics step

export interface Pendulum {
  weight: Point
  previous: Point
}

export const hang = (hinge: Point): Pendulum => {
  const weight = { x: hinge.x, y: hinge.y + LENGTH }
  return { weight, previous: weight }
}

// One step: the weight coasts and falls, then is pulled back to a fixed distance from the hinge.
// Moving the hinge drags the weight along, and that is what makes it swing.
export function swing({ weight, previous }: Pendulum, hinge: Point): Pendulum {
  const keep = Math.exp(-DRAG * STEP)
  const dx = weight.x + (weight.x - previous.x) * keep - hinge.x
  const dy = weight.y + (weight.y - previous.y) * keep + GRAVITY * STEP * STEP - hinge.y
  const scale = LENGTH / (Math.hypot(dx, dy) || 1)
  return { weight: { x: hinge.x + dx * scale, y: hinge.y + dy * scale }, previous: weight }
}

// clockwise rotation in radians, 0 when hanging straight down
export const angle = ({ weight }: Pendulum, hinge: Point) => Math.atan2(hinge.x - weight.x, weight.y - hinge.y)
