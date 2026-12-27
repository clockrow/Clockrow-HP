import { additionalWorks } from './catalog/additions.ts'
import { withHistory } from './catalog/appearances.ts'

export const workCategoryByFormat = {
  展示: '展示・公演',
  ホール公演: '展示・公演',
  ルーム公演: '展示・公演',
  カフェ公演: '展示・公演',
  公演: '展示・公演',
  周遊: '周遊・街歩き',
  街歩き: '周遊・街歩き',
  Web謎: 'Web謎',
  LINE謎: 'Web謎',
  SNS謎: 'Web謎',
  持ち帰り謎: '持ち帰り謎',
} as const

export type WorkCategory = (typeof workCategoryByFormat)[keyof typeof workCategoryByFormat]

export interface WorkAppearance {
  // 開催回の初日。日まで確認できない場合は年月を使う。
  date: string
  edition: string
  editionIsDraft?: boolean
  image?: string
  facts?: Record<string, string>
  links: { label: string; url: string }[]
}

export interface Work {
  id: string
  title: string
  titleIsDraft?: boolean
  format: keyof typeof workCategoryByFormat
  // 直近の開催回の初日、または公開日・販売開始日。
  date: string
  status:
    | '開催終了'
    | '出展終了'
    | '開催予定'
    | '開催中'
    | '公開中'
    | '販売中'
    | '通販'
    | '公開記録'
    | '販売記録'
  image: string
  cardImage?: string
  summary: string
  facts: Record<string, string>
  links: { label: string; url: string; primary?: boolean }[]
  history?: WorkAppearance[]
  afterPlay?: { label: string; url: string }[]
}

export function formatWorkTitle(work: Work) {
  return work.titleIsDraft ? work.title + ' (仮)' : work.title
}

export function formatWorkMonth(date: string) {
  return date.slice(0, 7).replace('-', '.')
}

// 画像は各開催回の公開版を使用。横長の告知画像が別にある場合は cardImage に指定する。
export const performance: Work = {
  id: 'cargo',
  image: '/works/cargo.webp',
  cardImage: '/works/cargo-wide.webp',
  title: 'CARGO',
  format: 'ホール公演',
  date: '2027-02-06',
  status: '開催予定',
  summary:
    '機密資料を積んだ輸送船に、仲間が潜入した。情報班のあなたは、届いた通信を読み解き、船内の仲間に指示を送る。 (仮)',
  facts: {
    開催期間: '2027年2月6日（土）〜4月4日（日） (仮)',
    エリア: '東京・池袋',
    会場: 'リドラの謎解きスタジオ（池袋駅から徒歩約5分） (仮)',
    プレイ人数: '1〜4人',
    所要時間: '約120分',
    前売券: '通常 4,000円／4人グループ 15,600円（税込） (仮)',
    当日券: '通常 4,300円／4人グループ 16,800円（税込）。前売完売時は販売なし。 (仮)',
    難易度: '一部の謎はチームごとに難易度を選べます。ヒントあり。 (仮)',
    参加方法:
      '1人から参加できます。通常券では相席や、同行者と別のチームになる場合があります。再参加にはリピーター専用グループ券が必要です。 (仮)',
    受付: '開演20分前に開場、2分前に入場締切。前売券は前日23時59分まで。 (仮)',
    年齢: '中学生以下は18歳以上の保護者同伴、小学生以上はチケットが必要です。未就学児の同伴はグループ券のみです。 (仮)',
    注意事項:
      '日本語のみ。大きな音や光の演出、参加制限があります。エレベーターでの案内が必要な方は1週間前までに主催者へご連絡ください。 (仮)',
    主催: 'RIDDLER',
    共同制作: 'RIDDLER × C-lock-row',
    ハッシュタグ: '#リドラCARGO',
  },
  links: [
    { label: '参加条件・事前連絡の確認 (仮)', url: 'https://st.riddler.co.jp/cargo/#before' },
    { label: '公演特設サイト (仮)', url: 'https://st.riddler.co.jp/cargo/' },
    {
      primary: true,
      label: '日程・チケットを見る (仮)',
      url: 'https://escape.id/riddler-org/e-cargo/',
    },
  ],
}

const atHome: Work[] = [
  {
    id: 'unidentified',
    image: '/works/unidentified.webp',
    title: '正体不明',
    format: 'Web謎',
    date: '2022-04-30',
    status: '公開中',
    summary: '知識と試行錯誤を頼りに、目の前の謎の正体を見極めよう。 (仮)',
    facts: {
      所要時間: '1〜2時間',
      プレイ人数: '協力推奨',
      難易度: '7 / 10（CROWD） (仮)',
      遊び方: 'ブラウザで遊べます。検索も可能です。ヒントは出題サイト内にあります。 (仮)',
      シリーズ: '怪異',
      公開日: '2022年4月30日',
    },
    links: [
      {
        primary: true,
        label: 'CROWDで遊ぶ (仮)',
        url: 'https://clockrow.github.io/crowd/kaii/unidentified/',
      },
    ],
  },
  {
    id: 'comaze',
    image: '/works/comaze.webp',
    title: 'CoMaze',
    format: 'Web謎',
    date: '2022-05-06',
    status: '公開中',
    summary: '仲間と力を合わせて、迷路に挑む長編のWeb謎。 (仮)',
    facts: {
      所要時間: '3時間〜',
      プレイ人数: '協力推奨',
      難易度: '10 / 10（CROWD） (仮)',
      プレイ環境: 'ブラウザのWebフォントを有効にしてください。 (仮)',
      シリーズ: '怪異',
      公開日: '2022年5月6日',
    },
    links: [
      {
        primary: true,
        label: 'CROWDで遊ぶ (仮)',
        url: 'https://clockrow.github.io/crowd/kaii/comaze/',
      },
    ],
  },
  {
    id: 'colorful',
    image: '/works/colorful.webp',
    title: 'カラフル',
    format: 'Web謎',
    date: '2025-12',
    status: '販売中',
    summary: '色と画面の仕掛けを手がかりに、試行錯誤しながら進めるWeb謎。 (仮)',
    facts: {
      所要時間: '90分〜',
      料金: '900円',
      難易度: '4 / 5（ESCAPE.ID GAMES）・中〜上級者向け (仮)',
      プレイ環境: 'PC推奨。スマートフォンやタブレットでは一部操作が難しい場面があります。 (仮)',
      ヒント: '全問にヒントと解答があります。 (仮)',
      制作: 'C-lock-row',
    },
    links: [
      {
        primary: true,
        label: 'ESCAPE.ID GAMESで購入する (仮)',
        url: 'https://escape.id/game/g-c6gnE-colorful/',
      },
    ],
  },
  {
    id: 'tenbai',
    image: '/works/tenbai.webp',
    title: '転売注意',
    format: '持ち帰り謎',
    date: '2023-10-27',
    status: '通販',
    summary: '物語の始まりは、ある架空の転売騒動。自宅に届くキットで謎に挑もう。 (仮)',
    facts: {
      料金: '2,500円',
      販売方法: 'BOOTHで注文後、ご自宅へ配送します。 (仮)',
      販売開始: '2023年10月27日',
      注意事項: '商品の転売は禁止です。在庫、送料、発送時期はショップでご確認ください。 (仮)',
    },
    links: [
      {
        primary: true,
        label: 'BOOTHで商品を見る (仮)',
        url: 'https://c-lock-row.booth.pm/items/5185204',
      },
    ],
  },
]

export const pastWorks: Work[] = [
  {
    id: 'mieru',
    image: '/works/mieru-osaka.webp',
    title: 'みえる謎展',
    format: '展示',
    date: '2026-11-14',
    status: '開催終了',
    summary: '展示を眺めながら、自分のペースで「みえる謎」を巡る、自由入場の謎解き展。 (仮)',
    facts: {},
    links: [],
    history: [
      {
        date: '2026-11-14',
        edition: '大阪',
        facts: {
          開催日: '2026年11月14日・15日 (仮)',
          開催時間: '10:30〜20:00',
          入場料: '300円',
          会場: '大阪・浪速区民センター 第7会議室',
          プレイ人数: '1人',
          所要時間: '5分〜',
          入場方法: 'チケット購入日のみ再入場可 (仮)',
          ハッシュタグ: '#しろくろみえるな',
        },
        links: [
          {
            label: '大阪展示の記録を見る (仮)',
            url: 'https://escape.id/Clockrow-org/e-mierunazoten/',
          },
        ],
      },
      {
        date: '2025-03-16',
        edition: '謎キャン2025',
        image: '/works/archive/mieru-nazocam.webp',
        facts: {
          開催日: '2025年3月16日',
          会場: '東京・蔵前 街ハック！本社 2階222 (仮)',
          プレイ人数: '1人以上',
          所要時間: '5分〜',
          入場料: '1人300円 (仮)',
        },
        links: [
          {
            label: '謎キャン2025の作品紹介 (仮)',
            url: 'https://ivory965016.studio.site/contents/mieru_nazoten',
          },
          {
            label: '謎キャン2025の展示情報 (仮)',
            url: 'https://escape.id/nazocam2025-org/e-Clockrow_222_/',
          },
        ],
      },
    ],
  },
  {
    id: 'koudaisai-2026',
    image: '/works/koudaisai-2026.webp',
    title: 'ナゾトキ防空隊魔法部！〜隕石防衛ミッション〜',
    format: '周遊',
    date: '2026-10-10',
    status: '開催終了',
    summary: 'スマートフォンと冊子を片手にキャンパスを巡り、迫り来る隕石から工大祭を守ろう。 (仮)',
    facts: {
      開催日: '2026年10月10日・11日 (仮)',
      開催場所: '東京科学大学 大岡山キャンパス',
      所要時間: '60〜120分',
      料金: '冊子 200円（税込）',
      必要なもの: 'LINEが使える端末 (仮)',
      共同企画: '工大祭実行委員会（JIZI） × C-lock-row (仮)',
      おまけ謎: '工大祭実行委員会（JIZI）',
    },
    links: [{ label: '工大祭2026の企画を見る (仮)', url: 'https://koudaisai.jp/official/riddle/' }],
  },
  {
    id: 'nibunnoichi',
    image: '/works/nibunnoichi.webp',
    title: 'ニブンノイチ',
    format: 'ホール公演',
    date: '2026-08-29',
    status: '開催終了',
    summary:
      'かつての公演のあらゆるものが半分になったら、あなたのチームは最後まで解き切れるか。 (仮)',
    facts: {
      開催期間: '2026年8月29日〜9月3日',
      会場: '東京・よだかのレコード ドラマチック謎解きゲーム1号店 -CLASSIC- (仮)',
      プレイ人数: '1〜4人',
      所要時間: '約150分',
      レーベル: 'ブラック（高難度・メタ要素あり） (仮)',
      ハッシュタグ: '#しろくろニブイチ',
    },
    links: [
      {
        label: '東京公演の記録を見る (仮)',
        url: 'https://escape.id/Clockrow-org/e-chase-in-purchase/',
      },
    ],
    afterPlay: [
      { label: 'チケット争奪戦の解説 (仮)', url: 'https://note.com/c_lock_row/n/nc4d9bc4c0c68' },
      {
        label: '第2回チケット争奪戦の解説 (仮)',
        url: 'https://note.com/c_lock_row/n/n97e59d2911a5',
      },
    ],
  },
]

// 各作品の履歴は新しい開催回から並べる。
const archivedWorks: (Omit<Work, 'date' | 'facts' | 'links'> & {
  history: [WorkAppearance, ...WorkAppearance[]]
})[] = [
  {
    id: 'nakushimono',
    title: 'なくしもの',
    format: '持ち帰り謎',
    image: '/works/archive/nakushimono.webp',
    status: '出展終了',
    summary:
      '記憶をなくした主人公と、手元に残された1枚の写真。謎を解きながら、その写真をめぐる物語をたどる。 (仮)',
    history: [
      {
        date: '2026-11-07',
        edition: 'ナゾトキマーケット2026',
        facts: {
          開催日: '2026年11月7日・8日 (仮)',
          会場: '東京ドームシティ プリズムホール',
          販売価格: '1,000円',
          必要なもの: 'Webサイトを閲覧できる端末、はさみ (仮)',
          レーベル: 'ホワイト（ヒントあり） (仮)',
          注意事項: '色の識別が必要な謎があります。 (仮)',
        },
        links: [
          {
            label: '出展商品の紹介 (仮)',
            url: 'https://www.scrapmagazine.com/s/nazomarket/product/product.html?pno=p149',
          },
        ],
      },
    ],
  },
  {
    id: '111',
    title: '111',
    format: '持ち帰り謎',
    image: '/works/archive/111.webp',
    status: '出展終了',
    summary:
      '「+1」をテーマに、「告白」「１との遭遇」「カイフウ」の3作品を収録した持ち帰り謎。 (仮)',
    history: [
      {
        date: '2026-11-07',
        edition: 'ナゾトキマーケット2026',
        facts: {
          開催日: '2026年11月7日・8日 (仮)',
          会場: '東京ドームシティ プリズムホール',
          販売価格: '3,000円',
          必要なもの: 'インターネットに接続できる端末 (仮)',
          注意事項:
            '色の識別が必要な謎があります。「告白」「カイフウ」はレーベルブラックです。 (仮)',
        },
        links: [
          {
            label: '出展商品の紹介 (仮)',
            url: 'https://www.scrapmagazine.com/s/nazomarket/product/product.html?pno=p150',
          },
        ],
      },
    ],
  },
  {
    id: 'alchemy-academy',
    title: 'アルケミーアカデミー',
    format: 'ホール公演',
    image: '/works/archive/alchemy-academy.webp',
    status: '開催終了',
    summary: '錬成術の専門学校の入学試験に挑む。錬成を使ったパズルを解き、合格を目指そう。 (仮)',
    history: [
      {
        date: '2026-09-05',
        edition: '東京',
        facts: {
          開催日: '2026年9月5日・6日 (仮)',
          開演時間: '両日 10:00／13:00／16:30／19:30 (仮)',
          会場: 'よだかのレコード ドラマチック謎解きゲーム1号店 -CLASSIC-',
          プレイ人数: '1〜3人',
          所要時間: '約120分',
        },
        links: [{ label: '東京公演の記録 (仮)', url: 'https://escape.id/Clockrow-org/e-AmyAmy/' }],
      },
    ],
  },
  {
    id: 'incident',
    title: 'INCIDENT',
    format: 'ルーム公演',
    image: '/works/archive/incident.webp',
    status: '開催終了',
    summary: '研究室を最後に姿を消した友人。研究室に残された装置を使って、友人を救い出そう。 (仮)',
    history: [
      {
        date: '2026-03-14',
        edition: '謎キャン2026',
        facts: {
          開催日: '2026年3月14日・15日 (仮)',
          開演時間: '両日 10:10／12:05／14:00／15:55／17:50 (仮)',
          会場: '東京・蔵前 街ハック！本社 2階213 (仮)',
          プレイ人数: '1〜4人',
          所要時間: '90分',
        },
        links: [
          {
            label: '謎キャン2026の公演情報 (仮)',
            url: 'https://escape.id/nazocam2026-org/e-C-lock-row/',
          },
          {
            label: '謎キャン2026の作品紹介 (仮)',
            url: 'https://nazocam2026.studio.site/content/incident',
          },
        ],
      },
    ],
  },
  {
    id: 'materialize-mystery',
    title: 'Materialize Mystery',
    format: 'カフェ公演',
    image: '/logo.png',
    status: '開催終了',
    summary: '謎の答えが実体化する装置を使い、自分たちのペースで謎を解き進めるカフェ型公演。 (仮)',
    history: [
      {
        date: '2026-03-08',
        edition: '彩燕祭2026',
        facts: {
          開催日時: '2026年3月8日 9:30〜18:00 (仮)',
          会場: '東京科学大学 大岡山キャンパス 西9号館3階325号室 (仮)',
          プレイ人数: '1卓4人まで',
          制限時間: 'なし (仮)',
          ヒント: 'スマートフォンのLINEで確認できます。 (仮)',
        },
        links: [
          { label: '彩燕祭2026の企画紹介 (仮)', url: 'https://fes.isct-se-students.jp/lajoc00pu6' },
        ],
      },
    ],
  },
  {
    id: '2',
    title: '2',
    format: 'ホール公演',
    image: '/works/archive/2.webp',
    status: '開催終了',
    summary:
      'ありふれた謎解き公演に見えた会場で、告げられたのは第2ステップから始めるというルール。 (仮)',
    history: [
      {
        date: '2025-12-24',
        edition: '東京',
        facts: {
          開催期間: '2025年12月24日〜28日 (仮)',
          開演時間: '24〜26日 19:30／27・28日 10:00・13:00・16:00・19:00 (仮)',
          会場: 'よだかのレコード ドラマチック謎解きゲーム1号店 -CLASSIC-',
          プレイ人数: '1〜4人',
          所要時間: '約120分',
          レーベル: 'ブラック',
        },
        links: [
          {
            label: '東京公演の記録 (仮)',
            url: 'https://escape.id/Clockrow-org/e-url-wo-atenaidene22222/',
          },
        ],
      },
    ],
  },
  {
    id: 'printf',
    title: 'printf',
    format: 'ホール公演',
    image: '/works/archive/printf.webp',
    status: '開催終了',
    summary: 'まだ印刷されていない問題を掲げた、チームで謎を解きながら物語を進める公演。 (仮)',
    history: [
      {
        date: '2025-12-20',
        edition: '東京最宴祭２',
        facts: {
          開催日: '2025年12月20日・21日 (仮)',
          会場: '東京・蔵前 街ハック！本社 (仮)',
          プレイ人数: '1チーム6人',
          所要時間: '120分',
          公演料金: '1人3,300円 (仮)',
        },
        links: [
          {
            label: '東京最宴祭２の公演詳細 (仮)',
            url: 'https://sites.google.com/view/t-saien2/%E5%85%AC%E6%BC%94%E8%A9%B3%E7%B4%B0#h.yi2cwnkukj3g',
          },
        ],
      },
    ],
  },
  {
    id: 'dr-palette',
    title: 'Dr.パレットと謎の薬',
    format: '周遊',
    image: '/logo.png',
    status: '開催終了',
    summary: '工大祭実行委員会と共同制作した、大岡山キャンパスを巡る謎解き。 (仮)',
    history: [
      {
        date: '2025-11-02',
        edition: '工大祭2025',
        facts: {
          開催日: '2025年11月2日 (仮)',
          会場: '東京科学大学 大岡山キャンパス 学内各所 (仮)',
          共同企画: '工大祭実行委員会 × C-lock-row (仮)',
        },
        links: [
          {
            label: '工大祭2025の企画紹介 (仮)',
            url: 'https://2025.koudaisai.jp/events/?plan=J-016',
          },
          {
            label: '東京科学大学の工大祭2025案内 (仮)',
            url: 'https://www.isct.ac.jp/ja/news/kdvas16mem4o',
          },
        ],
      },
    ],
  },
  {
    id: 'tobimachi-2025',
    title: '飛びまち2025',
    format: '街歩き',
    image: '/works/archive/tobimachi-2025.webp',
    status: '開催終了',
    summary: '会場で受け取った冊子を片手に大岡山を歩く、第3回の街歩き謎解き。 (仮)',
    history: [
      {
        date: '2025-10-27',
        edition: '大岡山',
        facts: {
          開催期間: '2025年10月27日〜11月2日',
          会場: '大岡山商店街（冊子配布：Dショップチェーン 大岡山店） (仮)',
          所要時間: '1〜2時間',
          プレイ人数: '1人から (仮)',
          主催: 'おおお知るまちプロジェクト',
        },
        links: [
          {
            label: '飛びまち2025の開催報告 (仮)',
            url: 'https://note.com/oooshirumachi/n/ne2085e0e35ae',
          },
          {
            label: '飛びまち2025の企画紹介 (仮)',
            url: 'https://note.com/oooshirumachi/n/na92a1df50ec9',
          },
        ],
      },
    ],
  },
  {
    id: 'top-spot',
    title: 'TOP SPOT',
    format: 'ルーム公演',
    image: '/works/archive/top-spot.webp',
    status: '開催終了',
    summary: 'C-lock-rowのレーベルブラックによる、高難度の謎に挑むルーム公演。 (仮)',
    history: [
      {
        date: '2025-05-03',
        edition: '謎解きフェスタ',
        facts: {
          開催日: '2025年5月3日・4日 (仮)',
          会場: '東京・品川 タカラッシュ本社 (仮)',
          プレイ人数: '3〜4人',
          所要時間: '60分（説明等を含む） (仮)',
          料金: '1人2,000円（税込） (仮)',
        },
        links: [
          {
            label: '謎解きフェスタの公演情報 (仮)',
            url: 'https://escape.id/nazotokifesta-org/e-topspot/',
          },
          {
            label: 'タカラッシュの開催案内 (仮)',
            url: 'https://huntersvillage.jp/quest/nazofesta-takarush18',
          },
        ],
      },
      {
        date: '2025-03-15',
        edition: '謎キャン2025',
        facts: {
          開催日: '2025年3月15日・16日 (仮)',
          会場: '東京・蔵前 街ハック！本社 2階218 (仮)',
          プレイ人数: '2〜4人',
          所要時間: '50分',
          料金: '1人2,000円 (仮)',
        },
        links: [
          {
            label: '謎キャン2025の作品紹介 (仮)',
            url: 'https://ivory965016.studio.site/contents/top_spot',
          },
          {
            label: '謎キャン2025の公演情報 (仮)',
            url: 'https://escape.id/nazocam2025-org/e-Clockrow_218/',
          },
        ],
      },
    ],
  },
  {
    id: 'tobimachi-2024',
    title: '飛びまち2024',
    format: '街歩き',
    image: '/works/archive/tobimachi-2024.webp',
    status: '開催終了',
    summary: '大岡山の街と「飛びまち」の会場を使った、2024年の街歩き謎解き。 (仮)',
    history: [
      {
        date: '2024-10-21',
        edition: '大岡山',
        facts: {
          開催期間: '2024年10月21日〜27日 (仮)',
          会場: '大岡山商店街（冊子配布：Dショップチェーン 大岡山店） (仮)',
          所要時間: '1〜2時間',
          プレイ人数: '1人から (仮)',
          主催: 'おおお知るまちプロジェクト',
        },
        links: [
          {
            label: '飛びまち2024の開催報告 (仮)',
            url: 'https://note.com/oooshirumachi/n/n3e6cebf972dc',
          },
          {
            label: '飛びまち2024の企画紹介 (仮)',
            url: 'https://note.com/oooshirumachi/n/n190c6d1386d7',
          },
        ],
      },
    ],
  },
  {
    id: 'limit-answer',
    title: 'リミットアンサー',
    format: '公演',
    image: '/works/archive/limit-answer.webp',
    status: '開催終了',
    summary: 'テレビ番組の収録を訪れたあなたが、解答に制限のある謎解きに挑む。 (仮)',
    history: [
      {
        date: '2024-01-13',
        edition: '謎解きフェスタ',
        facts: {
          開催日: '2024年1月13日・14日 (仮)',
          会場: '東京・品川 タカラッシュ本社 (仮)',
          プレイ人数: '2〜6人',
          所要時間: '60分（説明20分を含む） (仮)',
          料金: '1人2,400円（税込） (仮)',
        },
        links: [
          {
            label: '謎解きフェスタの公演詳細 (仮)',
            url: 'https://huntersvillage.jp/quest/nazofesta-takarush8',
          },
        ],
      },
    ],
  },
  {
    id: 'shirota',
    title: 'シロタ博士とホーミー・カラッツ方程式',
    format: '公演',
    image: '/works/archive/shirota.webp',
    status: '開催終了',
    summary: 'シロタ博士の発明品がもたらす、不思議なパズルに挑む謎解き公演。 (仮)',
    history: [
      {
        date: '2023-11-04',
        edition: 'ナゾガク2023',
        facts: {
          開催日: '2023年11月4日・5日 (仮)',
          会場: '埼玉・みずほ台井上病院スタジオ 3-K 中病室 (仮)',
          プレイ人数: '1〜3人（個人戦） (仮)',
          プレイ時間: '10分／20分 (仮)',
          料金: '1人1,500円／2人2,400円／3人3,000円 (仮)',
        },
        links: [
          {
            label: 'ナゾガク2023の出展情報 (仮)',
            url: 'https://sites.google.com/view/nazogaku2023/%E5%87%BA%E5%B1%95%E5%9B%A3%E4%BD%93%E6%83%85%E5%A0%B1%E9%83%A8%E5%B1%8B%E8%B2%B8%E3%81%97#h.hok9z8p63nwi',
          },
        ],
      },
    ],
  },
  {
    id: 'tobimachi-2023',
    title: '飛びまち2023',
    format: '街歩き',
    image: '/works/archive/tobimachi-2023.webp',
    status: '開催終了',
    summary: '大岡山で寄り道を楽しみながら、街を舞台にした謎に挑む。 (仮)',
    history: [
      {
        date: '2023-10-23',
        edition: '大岡山',
        facts: {
          開催期間: '2023年10月23日〜29日 (仮)',
          会場: '大岡山（受付：Dショップチェーン 大岡山店） (仮)',
          主催: 'おおお知るまちプロジェクト',
        },
        links: [
          {
            label: '飛びまち2023の開催報告 (仮)',
            url: 'https://note.com/oooshirumachi/n/n1b744ab7a542',
          },
        ],
      },
    ],
  },
  {
    id: 'connect',
    title: 'Connect',
    format: 'ルーム公演',
    image: '/works/archive/connect.webp',
    status: '開催終了',
    summary:
      '少年の失われた記憶をたどる「追憶」と、世界の終焉に立ち向かう「終焉」。2つのルーム公演を巡るコラボ企画。 (仮)',
    history: [
      {
        date: '2017-02-18',
        edition: '東京・小川町',
        editionIsDraft: true,
        facts: {
          開催期間: '2017年2月18日〜26日 (仮)',
          会場: 'あすか会議室小川町会議室',
          共同制作: 'AnotherVision × kiki × C-lock-row (仮)',
        },
        links: [
          {
            label: 'AnotherVisionの公演記録 (仮)',
            url: 'https://anothervision.tokyo/contents/details/connect',
          },
        ],
      },
    ],
  },
]

export const works: Work[] = [
  performance,
  ...atHome,
  ...pastWorks,
  ...archivedWorks.map((work) => ({ ...work, date: work.history[0].date, facts: {}, links: [] })),
  ...additionalWorks,
].map(withHistory)
