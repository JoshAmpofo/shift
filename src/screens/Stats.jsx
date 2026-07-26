import BigButton from '../components/BigButton.jsx'

function Card({ label, value }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-clay p-5">
      <span className="text-4xl font-bold text-teal">{value}</span>
      <span className="mt-1 text-center text-sm text-teal/70">{label}</span>
    </div>
  )
}

export default function Stats({ stats, onBack }) {
  return (
    <div className="flex h-full flex-col p-6">
      <h1 className="mb-6 text-2xl font-semibold text-teal">Your progress</h1>
      <div className="grid grid-cols-2 gap-4">
        <Card label="Current streak" value={stats.current} />
        <Card label="Longest streak" value={stats.longest} />
        <Card label="Total check-ins" value={stats.totalCheckIns} />
        <Card label="Urges survived this week" value={stats.urgesThisWeek} />
      </div>
      <div className="mt-auto">
        <BigButton className="bg-teal text-white" onClick={onBack}>Back home</BigButton>
      </div>
    </div>
  )
}
