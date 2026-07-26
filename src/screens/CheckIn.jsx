import BigButton from '../components/BigButton.jsx'

const MOODS = [
  { value: 'steady', label: '🟢 Steady', color: 'bg-teal text-white' },
  { value: 'tempted', label: '🟡 Tempted', color: 'bg-amber-soft text-white' },
  { value: 'struggling', label: '🔴 Struggling', color: 'bg-slip text-white' }
]

export default function CheckIn({ onSelect }) {
  return (
    <div className="flex h-full flex-col justify-center gap-4 p-6">
      <h1 className="mb-4 text-center text-2xl font-semibold text-teal">How are you feeling today?</h1>
      {MOODS.map((m) => (
        <BigButton key={m.value} className={m.color} onClick={() => onSelect(m.value)}>
          {m.label}
        </BigButton>
      ))}
    </div>
  )
}
