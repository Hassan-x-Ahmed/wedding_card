import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { guardOpening, motionQuery } from '../opening'
import { Engraving } from './Engraving'

function unfold(root: HTMLElement, finish: () => void) {
  const short = window.matchMedia('(max-height: 560px)').matches
  const timeline = gsap.timeline({ onComplete: finish, defaults: { ease: 'power2.out' } })
  timeline.to('.seal', { scale: .97, borderColor: '#FFF0C7', duration: .25 }, 0)
    .to('.shine', { xPercent: 460, duration: .45, ease: 'none' }, .2)
    .to('.seal', { y: -6, scale: 1, opacity: 0, duration: .31, ease: 'power1.in' }, .29)
  root.querySelectorAll('.panel').forEach((panel, i) => {
    const sign = i ? 1 : -1
    timeline.to(panel, {
      ...(short ? { xPercent: sign * 102 } : { rotationY: sign * 103 }),
      duration: 1.25, ease: 'power1.inOut',
    }, .6)
  })
  timeline.to('.shadow', { scaleX: 0, opacity: 0, duration: 1.25, ease: 'power1.inOut' }, .6)
    .from(document.querySelector('#couple'), { opacity: 0, y: 8, duration: .8 }, 1.35)
    .from(document.querySelector('.date-group'), { opacity: 0, y: 5, duration: .35 }, 2.05)
}

export function InvitationCover({ onFinish }: { onFinish: () => void }) {
  const cover = useRef<HTMLDivElement>(null)
  const [opening, setOpening] = useState(false)
  const [guard] = useState(() => guardOpening(onFinish))
  const [missing, setMissing] = useState(false)

  useLayoutEffect(() => {
    const root = cover.current!
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    root.focus({ preventScroll: true })
    // Keep the arch aligned if the text needs a taller sheet on a small phone.
    const sheet = document.querySelector('.hero .frame')!
    const size = typeof ResizeObserver !== 'undefined' && new ResizeObserver(([entry]) => {
      root.style.setProperty('--sheet-art', entry.contentRect.height + 'px')
    })
    if (size) size.observe(sheet)
    const motion = window.matchMedia?.(motionQuery)
    const keydown = (e: KeyboardEvent) => { if (e.key === 'Escape') guard.finish() }
    window.addEventListener('keydown', keydown)
    window.addEventListener('hashchange', guard.finish)
    motion?.addEventListener?.('change', guard.finish)
    const context = gsap.context(() => {}, root)
    const open = () => guard.start(() => {
      setOpening(true)
      context.add(() => unfold(root, guard.finish))
    })
    const button = root.querySelector('button')!
    button.addEventListener('click', open)
    return () => {
      document.documentElement.style.overflow = previous
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('hashchange', guard.finish)
      motion?.removeEventListener?.('change', guard.finish)
      button.removeEventListener('click', open)
      if (size) size.disconnect()
      context.revert()
    }
  }, [guard])

  useLayoutEffect(() => {
    if (opening) cover.current?.querySelector<HTMLButtonElement>('.skip')?.focus({ preventScroll: true })
    return () => { if (opening) guard.cancel() }
  }, [opening, guard])

  return <div className="cover" tabIndex={-1} ref={cover} role="dialog" aria-modal="true" aria-label="Wedding invitation">
    <div className="fold">
      <div className="shadow left"/><div className="shadow right"/>
      {['left', 'right'].map(side => <div key={side} className={'panel ' + side}>
        <div className="stock"><Engraving/></div>
      </div>)}
      <button type="button" className="open-button" disabled={opening} aria-label="Open invitation">
        <span className="seal">
          {missing ? <span className="initials">A│A</span> :
            <img width="361" height="283" src={import.meta.env.BASE_URL + 'monogram.png'} alt="" onError={() => setMissing(true)}/>}
          <span className="shine"/>
        </span>
        <span className="open-label">Open invitation</span>
      </button>
      <button className={'skip ' + (opening ? 'active' : '')} type="button" onClick={guard.finish}>
        {opening ? 'Skip' : 'View details'}
      </button>
    </div>
  </div>
}
