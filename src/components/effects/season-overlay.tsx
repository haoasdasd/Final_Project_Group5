import { useEffect, useState } from "react"
import { usePreferences } from "@/components/preferences/preferences-context"

export type SeasonEffect =
  | "off"
  | "snow"
  | "christmas"
  | "leaves"
  | "rain"
  | "wind"
  | "heat"
  | "tet"

type Intensity = "low" | "medium" | "high"

function countByIntensity(intensity: Intensity, base: number) {
  if (intensity === "low") return Math.max(8, Math.floor(base * 0.6))
  if (intensity === "high") return Math.floor(base * 1.5)
  return base
}

export function SeasonOverlay() {
  const { prefs } = usePreferences()
  const { seasonEffect, intensity } = prefs

  if (seasonEffect === "off") return null

  if (seasonEffect === "snow") return <SnowOverlay intensity={intensity} />
  if (seasonEffect === "rain") return <RainOverlay intensity={intensity} />
  if (seasonEffect === "wind") return <WindOverlay intensity={intensity} />
  if (seasonEffect === "heat") return <HeatOverlay intensity={intensity} />
  if (seasonEffect === "tet") return <TetOverlay intensity={intensity} />
  if (seasonEffect === "christmas") return <ChristmasOverlay intensity={intensity} />
  if (seasonEffect === "leaves") return <LeavesOverlay intensity={intensity} />

  return null
}

/** random list sinh trong useEffect => không dính lỗi “impure render” */
function useRandomList<T>(count: number, factory: (i: number) => T) {
  const [items, setItems] = useState<T[]>([])

  useEffect(() => {
    setItems(Array.from({ length: count }, (_, i) => factory(i)))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  return items
}

/* ================= ❄️ SNOW ================= */
function SnowOverlay({ intensity }: { intensity: Intensity }) {
  const flakesCount = countByIntensity(intensity, 50)

  const flakes = useRandomList(flakesCount, (i) => {
    const left = Math.random() * 100
    const delay = Math.random() * 5
    const duration = 6 + Math.random() * 6
    const size = 4 + Math.random() * 6
    return { i, left, delay, duration, size }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.i}
          style={{
            left: `${f.left}vw`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.duration}s`,
          }}
          className="absolute -top-10 rounded-full bg-white/85 animate-[snowFall_linear_infinite]"
        />
      ))}
    </div>
  )
}

/* ================= 🌧️ RAIN ================= */
function RainOverlay({ intensity }: { intensity: Intensity }) {
  const dropsCount = countByIntensity(intensity, 70)

  const drops = useRandomList(dropsCount, (i) => {
    const left = Math.random() * 100
    const delay = Math.random() * 2
    const dur = 0.7 + Math.random() * 0.7
    const height = 12 + Math.random() * 20
    return { i, left, delay, dur, height }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {drops.map((d) => (
        <span
          key={d.i}
          style={{
            left: `${d.left}vw`,
            height: d.height,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
          className="absolute -top-10 w-[2px] rotate-[12deg] rounded-full bg-white/70 animate-[rainFall_linear_infinite]"
        />
      ))}
    </div>
  )
}

/* ================= 💨 WIND ================= */
function WindOverlay({ intensity }: { intensity: Intensity }) {
  const bitsCount = countByIntensity(intensity, 40)

  const bits = useRandomList(bitsCount, (i) => {
    const top = Math.random() * 100
    const delay = Math.random() * 2
    const dur = 3 + Math.random() * 4
    const size = 2 + Math.random() * 4
    return { i, top, delay, dur, size }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {bits.map((b) => (
        <span
          key={b.i}
          style={{
            top: `${b.top}vh`,
            width: b.size,
            height: b.size,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.dur}s`,
          }}
          className="absolute -left-10 rounded-full bg-white/60 animate-[windDrift_linear_infinite]"
        />
      ))}
    </div>
  )
}

/* ================= ☀️ HEAT ================= */
function HeatOverlay({ intensity }: { intensity: Intensity }) {
  const opacity = intensity === "low" ? 0.15 : intensity === "high" ? 0.45 : 0.3

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      <div
        className="absolute inset-0 animate-[heatPulse_ease-in-out_infinite]"
        style={{
          opacity,
          background:
            "radial-gradient(800px 400px at 50% 10%, rgba(255,200,120,0.5), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 animate-[heatShimmer_ease-in-out_infinite]"
        style={{
          opacity: 0.25,
          background:
            "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.08) 40%, transparent 70%)",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  )
}

/* ================= 🧧 TET ================= */
function TetOverlay({ intensity }: { intensity: Intensity }) {
  const itemsCount = countByIntensity(intensity, 18)
  const colors = ["bg-red-500/80", "bg-amber-400/80", "bg-orange-400/80"] as const

  const items = useRandomList(itemsCount, (i) => {
    const left = Math.random() * 100
    const delay = Math.random() * 3
    const dur = 6 + Math.random() * 6
    const size = 12 + Math.random() * 10
    return { i, left, delay, dur, size }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {items.map((it) => (
        <span
          key={it.i}
          style={{
            left: `${it.left}vw`,
            width: it.size,
            height: it.size * 1.2,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.dur}s`,
          }}
          className={`absolute -top-14 rounded-md ${colors[it.i % colors.length]} animate-[tetFloat_linear_infinite]`}
        />
      ))}
    </div>
  )
}

/* ================= 🎅 CHRISTMAS (Snow + Santa) ================= */
function ChristmasOverlay({ intensity }: { intensity: Intensity }) {
  return (
    <>
      <SnowOverlay intensity={intensity} />
      <SantaFly intensity={intensity} />
    </>
  )
}

function SantaFly({ intensity }: { intensity: Intensity }) {
  const santaCount = intensity === "low" ? 1 : intensity === "high" ? 3 : 2

  const santas = useRandomList(santaCount, (i) => {
    const top = 8 + Math.random() * 22
    const delay = i * 4 + Math.random() * 2
    const dur = 10 + Math.random() * 6
    const scale = 0.85 + Math.random() * 0.35
    return { i, top, delay, dur, scale }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[61] overflow-hidden">
      {santas.map((s) => (
        <div
          key={s.i}
          style={{
            top: `${s.top}vh`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            transform: `scale(${s.scale})`,
          }}
          className="absolute -left-40 select-none whitespace-nowrap animate-[santaFly_linear_infinite]"
        >
          <span className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]">🎅🛷🦌🦌</span>
        </div>
      ))}
    </div>
  )
}

/* ================= 🍂 LEAVES ================= */
function LeavesOverlay({ intensity }: { intensity: Intensity }) {
  const leavesCount = countByIntensity(intensity, 30)

  const leaves = useRandomList(leavesCount, (i) => {
    const left = Math.random() * 100
    const delay = Math.random() * 4
    const dur = 6 + Math.random() * 6
    const size = 8 + Math.random() * 8
    return { i, left, delay, dur, size }
  })

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {leaves.map((l) => (
        <span
          key={l.i}
          style={{
            left: `${l.left}vw`,
            width: l.size,
            height: l.size,
            animationDelay: `${l.delay}s`,
            animationDuration: `${l.dur}s`,
          }}
          className="absolute -top-10 rounded-full bg-orange-400/70 animate-[leafFall_linear_infinite]"
        />
      ))}
    </div>
  )
}
