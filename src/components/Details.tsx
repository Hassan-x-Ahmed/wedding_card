import { useEffect, useState } from 'react'
import { directions, eventTime, longDate, wedding, type Celebration } from '../data/wedding'
import { countdown, calendar } from '../data/timing'
import { Divider } from './Engraving'

export function Countdown() {
  const [value, setValue] = useState(() => countdown(wedding.events[0], Date.now()))
  useEffect(() => {
    const id = setInterval(() => setValue(countdown(wedding.events[0], Date.now())), 30000)
    return () => clearInterval(id)
  }, [])
  if (!value) return null
  return <section className="countdown stock" aria-label="Countdown to the wedding">
    {value === 'today' ? <h2>Today is our wedding day</h2> :
      Object.entries(value).map(([unit, n]) => <p key={unit}><span>{String(n).padStart(2, '0')}</span>{unit}</p>)}
  </section>
}

export function EventSchedule({ event }: { event: Celebration }) {
  const start = event.schedule[0].start
  return <section className="schedule" aria-label={event.name + ' schedule'}>
    <h3>{event.name}</h3>
    <time dateTime={start}>{longDate(start)}</time>
    {event.end && <p className="range">
      <time dateTime={start}>{eventTime(start)}</time> – <time dateTime={event.end}>{eventTime(event.end)}</time>
    </p>}
    <ol>{event.schedule.map(({ name, start, room }) =>
      <li key={name}>
        <time dateTime={start}>{eventTime(start)}</time>
        <div><h4>{name}</h4>{room && <p>{room}</p>}</div>
      </li>)}</ol>
  </section>
}

export function Venue({ event }: { event: Celebration }) {
  const { venue } = event
  const [ics] = useState(() => calendar(event, Date.now()))
  return <section className="venue" id={event.id + '-venue'} tabIndex={-1} aria-label={event.name + ' venue'}>
    <svg width="90" height="70" viewBox="0 0 180 140" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M6 127H174M21 121H159M32 117V82Q32 65 45 64Q39 40 64 40Q63 22 90 11Q117 22 116 40Q141 40 135 64Q148 65 148 82V117"/>
      <path d="M40 117V84Q40 71 54 70Q47 45 72 47Q69 31 90 20Q111 31 108 47Q133 45 126 70Q140 71 140 84V117M90 54C66 54 69 81 90 101C111 81 114 54 90 54Z" strokeWidth="2"/>
      <circle cx="90" cy="71" r="6" fill="currentColor"/>
    </svg>
    <p className="subtitle">{event.name} venue</p>
    <h3>{venue.name}</h3>
    <address>{venue.address}</address>
    <Divider/>
    <div className="actions">
      <a className="action" aria-label={'Get directions to ' + venue.name} href={directions(event)} target="_blank" rel="noopener noreferrer">
        Get directions <span aria-hidden="true">↗</span>
      </a>
      {ics && <a className="action" aria-label={'Add ' + event.name + ' to calendar'} download={event.id + '.ics'} href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics)}>Add to calendar</a>}
    </div>
  </section>
}

export function Celebrations() {
  return <section className="details ivory" id="events" tabIndex={-1} aria-labelledby="heading">
    <h2 id="heading">Wedding events</h2>
    <p className="subtitle">All times in {wedding.city}</p>
    <div id="venue" tabIndex={-1} aria-label="Choose a venue" role="group">
      {wedding.events.map(event => <a key={event.id} href={directions(event)} target="_blank" rel="noopener noreferrer">{event.name} map ↗</a>)}
    </div>
    {wedding.events.map(event => <article key={event.id}>
      <EventSchedule event={event}/><Venue event={event}/>
    </article>)}
  </section>
}
