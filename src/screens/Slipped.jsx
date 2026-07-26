import BigButton from '../components/BigButton.jsx'

export default function Slipped({ onDone }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="text-2xl font-semibold text-teal">That's okay.</p>
      <p className="text-lg text-teal/70">Every day is a new start.</p>
      <BigButton className="bg-teal text-white mt-4" onClick={onDone}>Back home</BigButton>
    </div>
  )
}
