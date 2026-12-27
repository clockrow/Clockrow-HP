import type { Work, WorkAppearance } from '../works'

const campus = '東京科学大学 大岡山キャンパス'

export const market2026: WorkAppearance = {
  date: '2026-11-07',
  edition: 'ナゾトキマーケット2026',
  facts: { 開催日: '2026年11月7日・8日 (仮)', 会場: '東京ドームシティ プリズムホール' },
  links: [
    { label: '出展のお知らせ (仮)', url: 'https://x.com/C_lock_row/status/2117949993638052193' },
  ],
}

export function nazogaku2023(price: string): WorkAppearance {
  return {
    date: '2023-11-04',
    edition: 'ナゾガク2023',
    facts: {
      開催日: '2023年11月4日・5日 (仮)',
      会場: 'みずほ台井上病院スタジオ 3-K',
      販売価格: price,
    },
    links: [
      {
        label: 'ナゾガク2023の出展情報 (仮)',
        url: 'https://sites.google.com/view/nazogaku2023/出展団体情報部屋貸し',
      },
    ],
  }
}

const osaka = {
  date: '2026-11-14',
  edition: '大阪',
  facts: { 開催日: '2026年11月14日・15日 (仮)', 会場: '大阪・浪速区民センター' },
}

const festival2025 = {
  date: '2025-11-02',
  edition: '工大祭2025',
  facts: { 学祭会期: '2025年11月2日・3日 (仮)', 会場: campus },
}

// 同じ作品の初演と再演には同じIDを使う。
export const additionalHistory: Record<string, WorkAppearance[]> = {
  'limit-answer': [
    {
      date: '2023-10-28',
      edition: '工大祭2023',
      facts: { 学祭会期: '2023年10月28日・29日 (仮)', 会場: '東京工業大学 大岡山キャンパス' },
      links: [
        {
          label: '初演を紹介した謎解きフェスタの案内 (仮)',
          url: 'https://huntersvillage.jp/quest/nazofesta-takarush8',
        },
      ],
    },
  ],
  'alchemy-academy': [
    {
      date: '2024-11-03',
      edition: '工大祭2024',
      facts: {
        開催日: '2024年11月3日・4日 (仮)',
        会場: campus + ' 南2号館201教室 (仮)',
        ハッシュタグ: '#しろくろアミアミ',
      },
      links: [
        {
          label: '工大祭での公演告知 (仮)',
          url: 'https://x.com/C_lock_row/status/1849065774637580579',
        },
      ],
    },
  ],
  'materialize-mystery': [
    {
      ...festival2025,
      links: [
        { label: '工大祭2025の出展情報 (仮)', url: 'https://2025.koudaisai.jp/events/?plan=I-013' },
      ],
    },
  ],
  '2': [
    {
      ...osaka,
      links: [
        {
          label: '第2回チケット争奪戦謎解き (仮)',
          url: 'https://x.com/C_lock_row/status/2106731059060625704',
        },
      ],
    },
    {
      ...festival2025,
      facts: {
        ...festival2025.facts,
        会場: campus + ' 南2号館201教室 (仮)',
        ハッシュタグ: '#しろくろに',
      },
      links: [
        {
          label: '工大祭での公演告知 (仮)',
          url: 'https://x.com/C_lock_row/status/1979502723562172582',
        },
      ],
    },
  ],
  nibunnoichi: [
    {
      ...osaka,
      links: [
        {
          label: '第2回チケット争奪戦謎解き (仮)',
          url: 'https://x.com/C_lock_row/status/2106368674294886434',
        },
        {
          label: '第3回チケット争奪戦謎解き (仮)',
          url: 'https://x.com/C_lock_row/status/2110294547515466183',
        },
      ],
    },
  ],
  tenbai: [market2026, nazogaku2023('2,500円')],
}

const tokyoTicketPosts: Record<string, string> = {
  '2': 'https://x.com/C_lock_row/status/1994738120353255868',
  nibunnoichi: 'https://x.com/C_lock_row/status/2078812095420723299',
}

export function withHistory(work: Work): Work {
  const additions = additionalHistory[work.id]
  if (!additions) return work

  const history = [...(work.history ?? [])]
  let facts = work.facts
  let links = work.links

  // 元データで作品直下にある東京公演の条件は大阪公演に適用しない。
  if (work.id === 'nibunnoichi' && !history.length) {
    history.push({ date: work.date, edition: '東京', facts, links })
    facts = {}
    links = []
  }
  if (work.id === 'tenbai' && !history.length) {
    history.push({ date: work.date, edition: '通販開始', editionIsDraft: true, links: [] })
  }

  for (const entry of additions) {
    if (!history.some(({ date, edition }) => date === entry.date && edition === entry.edition)) {
      history.push(entry)
    }
  }
  const url = tokyoTicketPosts[work.id]
  const tokyo = history.findIndex((entry) => entry.edition === '東京')
  if (url && tokyo !== -1) {
    const entry = history[tokyo]
    if (entry && !entry.links.some((link) => link.url === url)) {
      history[tokyo] = {
        ...entry,
        links: [...entry.links, { label: '第1回チケット争奪戦謎解き (仮)', url }],
      }
    }
  }
  history.sort((a, b) => b.date.localeCompare(a.date))
  const date = work.format === '持ち帰り謎' ? work.date : (history[0]?.date ?? work.date)
  return { ...work, date, facts, links, history }
}
