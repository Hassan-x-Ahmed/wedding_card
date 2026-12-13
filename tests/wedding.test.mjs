import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wedding, eventTime, longDate } from '../src/data/wedding.ts'
import { countdown, calendar } from '../src/data/timing.ts'
import { guardOpening } from '../src/opening.ts'

const [barat, valima] = wedding.events

test('dates, weekdays and start times stay in Karachi', () => {
  assert.equal(longDate(barat.schedule[0].start), 'Thursday, 14 January 2027')
  assert.equal(longDate(valima.schedule[0].start), 'Saturday, 16 January 2027')
  assert.equal(eventTime('2027-01-14T15:00Z'), '8:00 PM')
  assert.equal(eventTime(valima.schedule[0].start), '2:00 PM')
})

test('guests overseas see the same countdown', () => {
  for (const now of ['2027-01-12T10:00-05:00', '2027-01-13T00:00+09:00']) {
    assert.deepEqual(countdown(barat, Date.parse(now)), {days:2,hours:0,minutes:0})
  }
})

test('Karachi midnight boundaries include the entire wedding day', () => {
  assert.deepEqual(countdown(barat, Date.parse('2027-01-13T18:59Z')), {days:0,hours:20,minutes:1})
  assert.equal(countdown(barat, Date.parse('2027-01-13T19:00Z')), 'today')
  assert.equal(countdown(barat, Date.parse('2027-01-14T18:59Z')), 'today')
  assert.equal(countdown(barat, Date.parse('2027-01-14T19:00Z')), null)
})

test('calendar entries require confirmed, offset-qualified ranges', () => {
  assert.equal(calendar({ ...barat, confirmed:false }, 0), null)
  assert.equal(calendar({ ...barat, end:'2027-01-14T22:00' }, 0), null)
  assert.equal(calendar({ ...barat, end:barat.schedule[1].start }, 0), null)
  assert.equal(countdown({ ...barat, confirmed:false }, 0), null)
  assert.match(calendar(barat, 0), /DTSTART:20270114T150000Z\r\nDTEND:20270114T170000Z/)
  assert.match(calendar(valima, 0), /DTSTART:20270116T090000Z\r\nDTEND:20270116T110000Z/)
  for (const e of wedding.events) {
    assert.ok(calendar(e, 0).split('\r\n').every(line => Buffer.byteLength(line) <= 75))
  }
})

test('repeated activation, skip and completion finish once', () => {
  let started = 0, finished = 0
  const gate = guardOpening(() => finished++)
  gate.start(() => started++)
  gate.start(() => started++)
  gate.finish()
  gate.finish()
  assert.deepEqual([started, finished], [1,1])
})

test('animation errors fail open and unmount cancels recovery', () => {
  let finished = 0
  guardOpening(() => finished++).start(() => {throw Error('animation failed')})
  const gate = guardOpening(() => finished++)
  gate.cancel()
  gate.finish()
  assert.equal(finished, 1)
})

test('a stalled animation is removed after 3.5 seconds', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  let finished = 0
  const gate = guardOpening(() => finished++)
  gate.start(() => {})
  t.mock.timers.tick(3499)
  assert.equal(finished, 0)
  t.mock.timers.tick(1)
  assert.equal(finished, 1)
})
