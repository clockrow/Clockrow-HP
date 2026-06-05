import { describe, expect, it } from 'vitest'
import type { ContentInfo } from '@/data/works'
import {
  formatSchedule,
  formatTeamSize,
  formatWorkData,
  getLatestWork,
} from '@/utils/workFormatter'

const createWork = (id: string, overrides: Partial<ContentInfo> = {}): ContentInfo => {
  return {
    id,
    title: `Work ${id}`,
    shortDescription: 'Short description',
    description: 'Long description',
    hashtag: 'tag',
    contentType: 'hall',
    ...overrides,
  }
}

describe('workFormatter', () => {
  it('formats schedule ranges', () => {
    const schedule = formatSchedule({
      eventName: 'Event',
      startDate: '2025-01-01',
      endDate: '2025-01-02',
    })

    expect(schedule).toBe('2025-01-01 - 2025-01-02')
  })

  it('formats schedule fallbacks', () => {
    const schedule = formatSchedule({
      eventName: 'Event',
      startDate: '2025-01-01',
    })

    expect(schedule).toBe('2025-01-01')
    expect(formatSchedule()).toBe('TBD')
  })

  it('formats team sizes', () => {
    expect(formatTeamSize({ min: 2, max: 2 })).toBe('2人')
    expect(formatTeamSize({ min: 2, max: 4 })).toBe('2-4人')
  })

  it('picks the latest work by schedule', () => {
    const works = [
      createWork('a', {
        eventSchedule: [
          { eventName: 'Event A', startDate: '2024-01-01' },
        ],
      }),
      createWork('b', {
        eventSchedule: [
          { eventName: 'Event B', startDate: '2024-02-01' },
        ],
      }),
    ]

    expect(getLatestWork(works)?.id).toBe('b')
  })

  it('formats display work data', () => {
    const work = createWork('web', {
      contentType: 'web',
      eventSchedule: [
        { eventName: 'Event', startDate: '2025-03-01' },
      ],
      teamSize: { min: 3, max: 5 },
      requiredTimeMinutes: 90,
      timeLimitMinutes: 120,
    })

    const display = formatWorkData(work)

    expect(display.typeLabel).toBe('WEB')
    expect(display.scheduleText).toBe('2025-03-01')
    expect(display.teamText).toBe('3-5人')
    expect(display.requiredTimeText).toBe('約90分')
    expect(display.timeLimitText).toBe('120分')
  })
})
