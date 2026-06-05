export type TeamSize = {
  min: number
  max: number
}

export type EventData = {
  eventName: string
  eventUrl?: string
  startDate?: string
  endDate?: string
  location?: string
  ticketSiteUrl?: string
}

export type Label = 'black' | 'white'

export type Credit = {
  role: string
  names: string[]
}

export interface ContentInfo {
  id: string
  title: string
  shortDescription: string
  description: string
  mainVisualUrl?: string
  teamSize?: TeamSize
  timeLimitMinutes?: number
  requiredTimeMinutes?: number
  labels?: [] | ['black'] | ['white'] | ['black', 'white']
  eventSchedule?: EventData[]
  hashtag: string
  credits?: Credit[]
  contentType: 'hall' | 'room' | 'exploration' | 'kit' | 'line' | 'web' | 'other'
}

export const works: ContentInfo[] = [
  {
    id: 'hall-2',
    title: '2',
    shortDescription:
      '『謎解き公演に慣れているあなたなら、2nd stepから始まる公演も無事にクリアできることでしょう。』',
    description:
      '普通の謎解き公演に飽きたあなたは、怪しげな告知に惹かれ、とある謎解きイベントへと参加することにした。\n' +
      '特別な体験を期待して来たものの、いつも通りの会場に、いつも通りの注意事項。\n\n' +
      '何も変わらないとがっかりするあなたの耳に、突然心を奪われる言葉が入ってくる。\n\n' +
      '『謎解き公演に慣れているあなたなら、2nd stepから始まる公演も無事にクリアできることでしょう。』\n\n' +
      '異色の公演が、幕を開けるーー',
    mainVisualUrl: '/MV/2.png',
    teamSize: { min: 4, max: 4 },
    requiredTimeMinutes: 120,
    labels: ['black'],
    eventSchedule: [
      {
        eventName: '工大祭2025',
        eventUrl: 'https://koudaisai.jp/',
        startDate: '2025-11-02',
        endDate: '2025-11-03',
        location: '東京科学大学 大岡山キャンパス',
      },
      {
        eventName: 'よだか再演',
        eventUrl: 'https://x.com/C_lock_row/status/1994738120353255868',
        startDate: '2025-12-24',
        endDate: '2025-12-28',
        location: 'よだかのレコード　ドラマチック謎解きゲーム1号店 -CLASSIC-',
      },
    ],
    hashtag: 'しろくろに',
    credits: [
      {
        role: '制作指揮',
        names: ['おふとん'],
      },
      {
        role: 'テキスト',
        names: ['京極みやび', 'おふとん', 'どぐえぐ', 'あかさ', '火楸', 'こう', 'ぴな'],
      },
      {
        role: 'MV',
        names: ['おふとん'],
      },
      {
        role: '全体構成',
        names: ['京極みやび', 'おふとん', 'どぐえぐ', 'あかさ', '火楸', 'こう', 'ぴな'],
      },
      {
        role: 'デザイン',
        names: ['おふとん', 'Flores', '火楸'],
      },
      {
        role: '争奪戦謎制作',
        names: ['京極みやび', 'おふとん', 'あかさ', '火楸', '翡翠', 'ぴな'],
      },
      {
        role: '音楽',
        names: ['おふとん'],
      },
      {
        role: '動画',
        names: ['おふとん'],
      },
      {
        role: '制作進行',
        names: ['火楸'],
      },
      {
        role: 'システム',
        names: ['ぴな'],
      },
      {
        role: '映像',
        names: ['京極みやび'],
      },
      {
        role: '謎制作',
        names: ['京極みやび', 'おふとん', 'どぐえぐ', 'あかさ', '火楸', 'こう', '翡翠', 'ぴな'],
      },
      {
        role: 'スライド',
        names: ['京極みやび', '火楸'],
      },
    ],
    contentType: 'hall',
  },
  {
    id: 'web-2',
    title: '2 チケット争奪戦謎解き',
    shortDescription: '2 のチケットをかけて、X 上で開催された謎解き速解きイベント',
    description: '2 のチケットをかけて、X 上で開催された謎解き速解きイベント。',
    labels: ['black'],
    eventSchedule: [
      {
        eventName: '2 チケット争奪戦謎解き',
        eventUrl: 'https://x.com/C_lock_row/status/1994738120353255868',
        startDate: '2025-11-29',
        location: 'X 上',
      },
    ],
    hashtag: 'しろくろにチケット争奪戦謎解き',
    credits: [
      {
        role: '謎制作',
        names: ['京極みやび', 'おふとん', 'あかさ', '火楸', '翡翠', 'ぴな'],
      },
    ],
    contentType: 'web',
  },
]
