import { useEffect, useRef } from 'react'
import { angle, hang, STEP, swing, type Point } from './pendulum'
import { addCut, drawSlash, type Cut } from './slash'

interface Props {
  start: Point // where the mouse is when the sword appears
  shown: boolean // turning this off fades the sword out
  onGone: () => void // called once it has fully faded
}

// Hangs from the mouse by the tip of its handle.
const Sword = ({ start, shown, onGone }: Props) => {
  const img = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let mouse = start
    let hinge = start
    let pendulum = hang(start)
    let last = performance.now()
    let unspent = 0
    let frame = 0
    const trail: Cut[] = []

    const onMove = (e: PointerEvent) => {
      mouse = { x: e.clientX, y: e.clientY }
    }

    const draw = (now: number) => {
      // the cap stops a huge catch-up after the tab was in the background
      unspent += Math.min(Math.max(now - last, 0) / 1000, 0.05)
      last = now
      // fixed-size steps keep the swing the same on 60Hz and 144Hz screens
      for (let steps = Math.floor(unspent / STEP); steps > 0; steps--) {
        // spread the mouse movement over this frame's steps so fast flicks stay smooth
        hinge = { x: hinge.x + (mouse.x - hinge.x) / steps, y: hinge.y + (mouse.y - hinge.y) / steps }
        pendulum = swing(pendulum, hinge)
        if (img.current) addCut(trail, hinge, angle(pendulum, hinge), img.current.offsetHeight)
        unspent -= STEP
      }
      if (img.current) {
        img.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translateX(-50%) rotate(${angle(pendulum, hinge)}rad)`
      }
      const ctx = canvas.current?.getContext('2d')
      if (ctx) {
        const { clientWidth, clientHeight } = ctx.canvas
        if (ctx.canvas.width !== clientWidth) ctx.canvas.width = clientWidth
        if (ctx.canvas.height !== clientHeight) ctx.canvas.height = clientHeight
        drawSlash(ctx, trail)
      }
      frame = requestAnimationFrame(draw)
    }

    window.addEventListener('pointermove', onMove)
    frame = requestAnimationFrame(draw)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [start])

  return (
    <div className={shown ? 'sword-layer' : 'sword-layer leaving'} onTransitionEnd={() => !shown && onGone()}>
      <canvas ref={canvas} className="slash" />
      <img
        ref={img}
        className="sword"
        src={`${import.meta.env.BASE_URL}sword.webp`}
        alt=""
        style={{ transform: `translate(${start.x}px, ${start.y}px) translateX(-50%)` }}
      />
    </div>
  )
}

export default Sword
