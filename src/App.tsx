import { useLayoutEffect, useState } from 'react'
import { InvitationCover } from './components/InvitationCover'
import { InvitationHero, Blessing, Closing } from './components/Stationery'
import { Countdown, Celebrations } from './components/Details'
import { rememberOpening, skipCover } from './opening'

export default function App() {
  const [covered, setCovered] = useState(() => !skipCover())

  useLayoutEffect(() => {
    if (covered) return
    const focusDestination = () => {
      const id = location.hash.slice(1)
      const target = document.getElementById(id)
      if (target && (id === 'events' || id === 'venue' || id.endsWith('-venue'))) {
        target.scrollIntoView()
        target.focus({ preventScroll: true })
      } else document.getElementById('couple')?.focus({ preventScroll: true })
    }
    focusDestination()
    window.addEventListener('hashchange', focusDestination)
    return () => window.removeEventListener('hashchange', focusDestination)
  }, [covered])

  function replay() {
    history.replaceState(null, '', location.pathname + location.search)
    setCovered(true)
  }

  return <>
    {covered && <InvitationCover onFinish={() => {
      rememberOpening()
      setCovered(false)
    }} />}
    <main inert={covered}>
      <InvitationHero/>
      <div className="spread">
        <Blessing/>
        <Countdown/>
        <Celebrations/>
        <Closing replay={replay}/>
      </div>
    </main>
  </>
}
