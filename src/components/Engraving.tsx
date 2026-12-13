// All three impressions share this exact geometry. Mirror just the half-drawing.
const arch = 'M180 43 C163 66 124 53 117 86 C90 78 67 101 72 123 C45 121 34 147 45 164 Q30 168 30 187 V576'

function Leaf({ at }: { at: string }) {
  return <g transform={at}>
    <path d="M0 0Q-10-8 1-22Q9-9 0 0Z" fill="currentColor" fillOpacity=".25"/>
    <path d="M0 0L1-19M0-6l-3-5M0-10l3-5M0-12l-2-3"/>
  </g>
}

function Flower({ at }: { at: string }) {
  return <g transform={at}>
    {[0,72,144,216,288].map(angle => <g key={angle} transform={`rotate(${angle})`}>
      <path d="M0 0C-3-3-8-12-1-13Q7-13 3-5Z" fill="currentColor" fillOpacity=".14"/>
      <path d="M0-1l-2-8M0-2l1-9M1-3l2-5" strokeWidth=".45"/>
    </g>)}
    <circle r="2.4" fill="currentColor"/>
  </g>
}

function Sprig() {
  return <g strokeWidth=".7">
    <path d="M0 0Q8-28 31-48T50-97M19-36Q24-56 13-78M40-59Q58-77 80-70M28-44Q41-52 64-47M9-22Q16-33 46-27M12-26Q4-46 7-57"/>
    <Leaf at="translate(11 -29) rotate(-28) scale(.95 1.4)"/>
    <Leaf at="translate(15 -30) rotate(91) scale(.72 1.12)"/>
    <Leaf at="translate(20 -44) rotate(14) scale(.9 1.42)"/>
    <Leaf at="translate(35 -52) rotate(63) scale(.75 1.15)"/>
    <Leaf at="translate(47 -72) rotate(39) scale(1 1.25)"/>
    <Leaf at="translate(48 -77) rotate(-20) scale(.74 .96)"/>
    <Leaf at="translate(54 -68) rotate(91) scale(.72 .9)"/>
    <Flower at="translate(14 -79) rotate(18) scale(1.05)"/>
    <Flower at="translate(65 -46) rotate(-12) scale(.85)"/>
    {['translate(50 -96) rotate(-14)','translate(80 -70) rotate(108)','translate(46 -27) rotate(94)'].map(at =>
      <g key={at} transform={at}>
        <path d="M0 0C-9-8 1-19 3-10Q5-5 0 0M0 0l-1-10M-5-4L0 0L5-5"/>
      </g>)}
  </g>
}

function Side() {
  return <>
    <path d={arch} strokeWidth="1.15"/>
    <path d={arch} transform="translate(-5 -7) scale(1.028 1.012)" strokeWidth=".48"/>
    <path d={arch} transform="translate(9 12) scale(.95 .98)" strokeWidth="1.35" strokeDasharray=".1 4.4" opacity=".77"/>
    <path d="M30 576v60Q30 667 64 667H164M26 576v60Q26 671 64 671H157" strokeWidth=".8"/>
    <path d="M30 294l-3 11 3 11 3-11Z M29 576l-3 7 3 7 3-7Z" fill="currentColor"/>
    <g transform="translate(41 649) rotate(4) scale(.77)"><Sprig/></g>
    <g transform="translate(28 27) rotate(84) scale(.82)"><Sprig/></g>
    <path d="M27 28Q23 55 34 89Q45 120 25 146M30 29Q78 18 133 36Q155 43 164 33" strokeWidth=".7"/>
    <Leaf at="translate(34 87) rotate(-28) scale(.82)"/>
    <Leaf at="translate(37 106) rotate(18) scale(.95)"/>
    <Leaf at="translate(35 126) rotate(-16) scale(.65)"/>
    <Leaf at="translate(126 34) rotate(-62) scale(.7)"/>
    <circle cx="25" cy="146" r="1.6" fill="currentColor"/>
    <circle cx="164" cy="33" r="1.4" fill="currentColor"/>
    <path d="M180 109Q158 108 139 124Q129 132 117 130"/>
    <Leaf at="translate(157 114) rotate(-65) scale(.66)"/>
    <Leaf at="translate(165 111) rotate(-122) scale(.65)"/>
    <Leaf at="translate(145 120) rotate(-84) scale(.52)"/>
    <circle cx="117" cy="130" r="1.5" fill="currentColor"/>
  </>
}

export function Engraving() {
  return <div className="frame" aria-hidden="true">
    <svg viewBox="0 0 360 700" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth=".8" strokeLinejoin="round" strokeLinecap="round">
      <Side/><g transform="translate(360 0) scale(-1 1)"><Side/></g>
      <path d="M180 15L175 25L180 35L185 25ZM180 35V43M180 43V83" />
      <circle cx="180" cy="25" r="1.8" fill="currentColor"/>
      <circle cx="180" cy="83" r="2" fill="currentColor"/>
      <Flower at="translate(180 108) scale(1.3)"/>
      <Flower at="translate(180 667) scale(.82)"/>
    </svg>
  </div>
}

export function Divider() {
  return <svg className="divider" aria-hidden="true" viewBox="0 0 100 30" stroke="currentColor" strokeWidth=".9" fill="none">
    <path d="M4 16Q35 22 50 16Q65 22 96 16"/>
    <Leaf at="translate(50 17) scale(.66)"/>
    {[1,-1].map(d => <g key={d} transform={`translate(50 16) scale(${d} 1)`}>
      <Leaf at="translate(6 1) rotate(55) scale(.76)"/><Leaf at="translate(20 3) rotate(67) scale(.68)"/>
      <Leaf at="translate(12 2) rotate(113) scale(.68)"/>
    </g>)}
  </svg>
}
