import { useState } from 'react'
import { useAppState } from './lib/state.js'
import CheckIn from './screens/CheckIn.jsx'
import Home from './screens/Home.jsx'
import Breathing from './screens/Breathing.jsx'
import Slipped from './screens/Slipped.jsx'
import Stats from './screens/Stats.jsx'

export default function App() {
  const app = useAppState()
  const [view, setView] = useState(app.checkedInToday ? 'home' : 'checkin')

  return (
    <div className="mx-auto h-full max-w-md">
      {view === 'checkin' && (
        <CheckIn onSelect={(mood) => { app.checkInToday(mood); setView('home') }} />
      )}
      {view === 'home' && (
        <Home
          streak={app.state.streak}
          onUrge={() => setView('breathing')}
          onSlip={() => { app.slip(); setView('slipped') }}
          onStats={() => setView('stats')}
        />
      )}
      {view === 'breathing' && (
        <Breathing onFinish={(completed) => { app.recordUrge(completed); setView('home') }} />
      )}
      {view === 'slipped' && <Slipped onDone={() => setView('home')} />}
      {view === 'stats' && <Stats stats={app.stats} onBack={() => setView('home')} />}
    </div>
  )
}
