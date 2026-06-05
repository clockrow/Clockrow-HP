import type { ContentInfo, EventData, TeamSize } from '@/data/works'

export type DisplayWork = {
  info: ContentInfo
  typeLabel: string
  scheduleText: string
  eventName?: string
  eventUrl?: string
  location?: string
  teamText?: string
  requiredTimeText?: string
  timeLimitText?: string
  timestamp: number
}

const typeLabels: Record<ContentInfo['contentType'], string> = {
  hall: 'ホール',
  room: 'ルーム',
  exploration: '探索',
  kit: 'キット',
  line: 'LINE',
  web: 'WEB',
  other: 'その他',
}

export const getEventTimestamp = (event: EventData): number => {
  const dates = [event.endDate, event.startDate].filter((date): date is string => Boolean(date))
  const timestamps = dates.map((date) => Date.parse(date)).filter((value) => !Number.isNaN(value))

  if (timestamps.length === 0) {
    return Number.NEGATIVE_INFINITY
  }

  return Math.max(...timestamps)
}

export const getLatestEventTimestamp = (work: ContentInfo): number => {
  const events = work.eventSchedule ?? []
  const timestamps = events.map(getEventTimestamp)

  if (timestamps.length === 0) {
    return Number.NEGATIVE_INFINITY
  }

  return Math.max(...timestamps)
}

export const getPrimaryEvent = (work?: ContentInfo): EventData | undefined => {
  if (!work?.eventSchedule?.length) {
    return undefined
  }

  let primaryEvent = work.eventSchedule[0]
  let primaryTimestamp = getEventTimestamp(primaryEvent as EventData)

  for (const event of work.eventSchedule.slice(1)) {
    const timestamp = getEventTimestamp(event)

    if (timestamp > primaryTimestamp) {
      primaryEvent = event
      primaryTimestamp = timestamp
    }
  }

  return primaryEvent
}

export const formatSchedule = (event?: EventData): string => {
  if (!event) {
    return 'TBD'
  }

  if (event.startDate && event.endDate && event.startDate !== event.endDate) {
    return `${event.startDate} - ${event.endDate}`
  }

  return event.startDate ?? event.endDate ?? 'TBD'
}

export const formatTeamSize = (team?: TeamSize): string | undefined => {
  if (!team) {
    return undefined
  }

  if (team.min === team.max) {
    return `${team.min}人`
  }

  return `${team.min}-${team.max}人`
}

export const formatWorkData = (work: ContentInfo): DisplayWork => {
  const primaryEvent = getPrimaryEvent(work)
  const timestamp = primaryEvent ? getEventTimestamp(primaryEvent) : Number.NEGATIVE_INFINITY

  return {
    info: work,
    typeLabel: typeLabels[work.contentType],
    scheduleText: formatSchedule(primaryEvent),
    eventName: primaryEvent?.eventName,
    eventUrl: primaryEvent?.eventUrl ?? primaryEvent?.ticketSiteUrl,
    location: primaryEvent?.location,
    teamText: formatTeamSize(work.teamSize),
    requiredTimeText: work.requiredTimeMinutes ? `約${work.requiredTimeMinutes}分` : undefined,
    timeLimitText: work.timeLimitMinutes ? `${work.timeLimitMinutes}分` : undefined,
    timestamp,
  }
}

export const getLatestWork = (items: ContentInfo[]): ContentInfo | undefined => {
  if (items.length === 0) {
    return undefined
  }

  return items.reduce((latest, current) => {
    return getLatestEventTimestamp(current) > getLatestEventTimestamp(latest) ? current : latest
  })
}
