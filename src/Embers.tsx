import type { CSSProperties } from 'react'

const COUNT = 60
const DURATION = 22 // seconds per crossing, shared by every ember so they move together
const SWAY = 5 // seconds per sway, one side to the other

// evenly scattered 0..1 values: multiples of an irrational step never clump the way random numbers do
const spread = (i: number, step: number) => (i * step) % 1

// Pure CSS animation. Positions and timings come from the index, so there is no random state to manage.
const Embers = ({ on }: { on: boolean }) => (
  <div className={on ? 'embers' : 'embers off'} aria-hidden="true">
    {Array.from({ length: COUNT }, (_, i) => {
      const size = 2 + (i % 3)
      const drift = 35 + spread(i, 0.5497) * 35 // vw travelled left: low is steep, high is shallow
      const phase = spread(i, 0.671)
      return (
        <span
          key={i}
          className="ember"
          style={
            {
              // start anywhere from the left edge to one drift past the right edge, so the right side refills too
              left: `${spread(i, 0.8192) * (100 + drift)}vw`,
              width: `${size}px`,
              height: `${size}px`,
              '--drift': `${-drift}vw`,
              animationDuration: `${DURATION}s, ${SWAY}s`,
              // negative delays start each ember partway through, so the screen is already full at load
              animationDelay: `${-phase * DURATION}s, ${-phase * SWAY * 2}s`,
            } as CSSProperties
          }
        />
      )
    })}
  </div>
)

export default Embers
