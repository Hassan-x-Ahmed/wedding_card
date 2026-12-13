import { wedding, longDate, couple } from '../data/wedding'
import { Engraving, Divider } from './Engraving'

export function InvitationHero() {
  return <header className="hero ivory">
    <Engraving/>
    <div className="hero-text">
      <p className="families">Together with their families</p>
      <h1 id="couple" tabIndex={-1}>{wedding.names[0]} <em>&amp;</em> {wedding.names[1]}</h1>
      <p className="invite">invite you to celebrate their wedding</p>
      <div className="date-group">
        <Divider/>
        <p className="city">{wedding.city}, Pakistan</p>
        {wedding.events.map(({ id, name, schedule }) =>
          <p className="occasion" key={id}>{name} <span>·</span> <time dateTime={schedule[0].start}>{longDate(schedule[0].start)}</time></p>)}
        <div className="shortcuts">
          <a href="#events">Wedding details <span aria-hidden="true">↓</span></a>
          <a href="#venue">Directions <span aria-hidden="true">↘</span></a>
        </div>
      </div>
    </div>
  </header>
}

export function Blessing() {
  return <section className="blessing ivory" aria-label="Blessing">
    <p lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
    <blockquote>“And among His signs is that He created for you spouses that you may find tranquility in them; and He placed between you affection and mercy.”</blockquote>
    <cite>Surah Ar-Rum 30:21</cite>
    <Divider/>
  </section>
}

export function Closing({ replay }: { replay?: () => void }) {
  return <footer className="stock">
    <img width="372" height="265" loading="lazy" alt="" src={import.meta.env.BASE_URL + 'pavilion.webp'}/>
    <h2>Thank you</h2>
    <p>Your presence will make our day even more special.</p>
    <p>With love,</p>
    <p className="signature">{couple}</p>
    {wedding.rsvp && <a className="action" href={wedding.rsvp.url}>RSVP · {wedding.rsvp.instructions}</a>}
    <img width="361" height="283" loading="lazy" alt="" src={import.meta.env.BASE_URL + 'monogram.png'}/>
    {replay && <button className="replay" onClick={replay}>Replay opening</button>}
  </footer>
}
