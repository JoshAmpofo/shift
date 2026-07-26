import BigButton from '../components/BigButton.jsx'

export default function Home({ streak, onUrge, onSlip, onStats }) {
  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex justify-end">
        <button aria-label="stats" onClick={onStats} className="p-3 text-2xl">📊</button>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center">
        <p className="text-sm uppercase tracking-widest text-teal/70">Current streak</p>
        <p className="text-7xl font-bold text-teal">{streak.current}</p>
        <p className="mt-1 text-sm text-teal/60">Longest: {streak.longest}</p>
      </div>
      <div className="flex flex-col gap-4">
        <BigButton className="bg-teal text-white text-xl min-h-[88px]" onClick={onUrge}>
          I need this right now
        </BigButton>
        <BigButton className="bg-clay text-slip" onClick={onSlip}>
          I slipped today
        </BigButton>
      </div>
    </div>
  )
}
