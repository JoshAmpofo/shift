import { useEffect, useState } from 'react'
import BigButton from '../components/BigButton.jsx'

const TOTAL = 120
const PHASES = [
  { label: 'Breathe in', scale: 'scale-100' },
  { label: 'Hold', scale: 'scale-100' },
  { label: 'Breathe out', scale: 'scale-50' },
  { label: 'Hold', scale: 'scale-50' }
]

export default function Breathing({ onFinish }) {
  const [remaining, setRemaining] = useState(TOTAL)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (remaining === 0) onFinish(true)
  }, [remaining, onFinish])

  const elapsed = TOTAL - remaining
  const phase = PHASES[Math.floor(elapsed / 4) % 4]
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')

  return (
    <div className="flex h-full flex-col items-center justify-between bg-teal p-6 text-white">
      <p className="mt-8 text-2xl font-medium">{phase.label}</p>
      <div className={`h-56 w-56 rounded-full bg-white/20 transition-transform duration-[4000ms] ease-in-out ${phase.scale}`} />
      <p className="text-4xl font-bold tabular-nums">{mm}:{ss}</p>
      <BigButton className="bg-white/15 text-white" onClick={() => onFinish(false)}>
        Exit
      </BigButton>
    </div>
  )
}
