export type Celebration = {
  id: string
  name: string
  confirmed: boolean
  schedule: { name: string; start: string; room?: string }[]
  end?: string
  venue: { name: string; address: string; pin: string }
}

type Wedding = {
  names: [string, string]
  city: string
  timeZone: string
  events: Celebration[]
  rsvp?: { url: string; instructions: string }
}

// Each day's first entry is its start. All instants specify the Karachi offset.
export const wedding: Wedding = {
  names: ['Ammar', 'Areej'],
  city: 'Karachi',
  timeZone: 'Asia/Karachi',
  events: [
    {
      id: 'barat', name: 'Barat', confirmed: true,
      schedule: [
        { name: 'Guest welcome', start: '2027-01-14T20:00:00+05:00' },
        { name: 'Barat arrival', start: '2027-01-14T20:30:00+05:00' },
        { name: 'Dinner', start: '2027-01-14T21:00:00+05:00' },
        { name: 'Rukhsati', start: '2027-01-14T21:45:00+05:00' },
      ],
      end: '2027-01-14T22:00:00+05:00',
      venue: {
        name: 'La Grande Marquee',
        address: 'Rashid Minhas Road, near Lucky One Mall, Federal B Area Block 21, Gulberg Town, Karachi',
        pin: 'W3QP+Q5Q, Karachi, Pakistan',
      },
    },
    {
      id: 'valima', name: 'Valima', confirmed: true,
      schedule: [
        { name: 'Guest welcome', start: '2027-01-16T14:00:00+05:00' },
        { name: 'Lunch', start: '2027-01-16T14:30:00+05:00' },
        { name: 'Family photos', start: '2027-01-16T15:30:00+05:00' },
      ],
      end: '2027-01-16T16:00:00+05:00',
      venue: {
        name: 'The Sapphire Banquet',
        address: 'D-5, Block J, North Nazimabad, Karachi',
        pin: '24.9528076,67.0557227',
      },
    },
  ],
}

export const couple = wedding.names.join(' & ')
export const title = couple + ' | Wedding Invitation'

export function longDate(instant: string) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: wedding.timeZone, dateStyle: 'full',
  }).format(new Date(instant))
}

export function eventTime(instant: string) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: wedding.timeZone, hour: 'numeric', minute: '2-digit', hour12: true,
  }).format(new Date(instant))
}

export function directions(event: Celebration) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(event.venue.pin)
}

export const description = 'Celebrate with ' + couple + ' in ' + wedding.city + '. ' +
  wedding.events.filter(e => e.confirmed).map(e => e.name + ' on ' + longDate(e.schedule[0].start)).join(' and ') + '.'
