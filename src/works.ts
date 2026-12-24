export interface Work {
  id: string
  title: string
  format: string
  date: string
  status: '開催終了' | '出展終了' | '開催予定' | '開催中' | '公開中' | '販売中' | '通販'
  image: string
  cardImage?: string
  summary: string
  facts: Record<string, string>
  links: { label: string; url: string; primary?: boolean }[]
  afterPlay?: { label: string; url: string }[]
}

// 画像は各開催回の公開版を使用。横長の告知画像が別にある場合は cardImage に指定する。
export const performance: Work = {
  id: 'cargo',
  image: '/works/cargo.webp',
  cardImage: '/works/cargo-wide.webp',
  title: 'CARGO',
  format: 'ホール公演',
  date: '2027.02',
  status: '開催予定',
  summary:
    '機密資料を積んだ輸送船に、仲間が潜入した。情報班のあなたは、届いた通信を読み解き、船内の仲間に指示を送る。',
  facts: {
    開催期間: '2027年2月6日（土）〜4月4日（日）',
    エリア: '東京・池袋',
    会場: 'リドラの謎解きスタジオ（池袋駅から徒歩約5分）',
    プレイ人数: '1〜4人',
    所要時間: '約120分',
    前売券: '通常 4,000円／4人グループ 15,600円（税込）',
    当日券: '通常 4,300円／4人グループ 16,800円（税込）。前売完売時は販売なし。',
    難易度: '一部の謎はチームごとに難易度を選べます。ヒントあり。',
    参加方法:
      '1人から参加できます。通常券では相席や、同行者と別のチームになる場合があります。再参加にはリピーター専用グループ券が必要です。',
    受付: '開演20分前に開場、2分前に入場締切。前売券は前日23時59分まで。',
    年齢: '中学生以下は18歳以上の保護者同伴、小学生以上はチケットが必要です。未就学児の同伴はグループ券のみです。',
    注意事項:
      '日本語のみ。大きな音や光の演出、参加制限があります。エレベーターでの案内が必要な方は1週間前までに主催者へご連絡ください。',
    主催: 'RIDDLER',
    共同制作: 'RIDDLER × C-lock-row',
    ハッシュタグ: '#リドラCARGO',
  },
  links: [
    { label: '参加条件・事前連絡の確認', url: 'https://st.riddler.co.jp/cargo/#before' },
    { label: '公演特設サイト', url: 'https://st.riddler.co.jp/cargo/' },
    { primary: true, label: '日程・チケットを見る', url: 'https://escape.id/riddler-org/e-cargo/' },
  ],
}

export const atHome: (Work & { guide: string })[] = [
  {
    id: 'unidentified',
    image: '/works/unidentified.webp',
    guide: '難易度 7/10',
    title: '正体不明',
    format: 'Web謎',
    date: '2022.04',
    status: '公開中',
    summary: '知識と試行錯誤を頼りに、目の前の謎の正体を見極めよう。',
    facts: {
      所要時間: '1〜2時間',
      プレイ人数: '協力推奨',
      難易度: '7 / 10（CROWD）',
      遊び方: 'ブラウザで遊べます。検索も可能です。ヒントは出題サイト内にあります。',
      シリーズ: '怪異',
      公開日: '2022年4月30日',
    },
    links: [
      {
        primary: true,
        label: 'CROWDで遊ぶ',
        url: 'https://clockrow.github.io/crowd/kaii/unidentified/',
      },
    ],
  },
  {
    id: 'comaze',
    image: '/works/comaze.webp',
    guide: '難易度 10/10',
    title: 'CoMaze',
    format: 'Web謎',
    date: '2022.05',
    status: '公開中',
    summary: '仲間と力を合わせて、迷路に挑む長編のWeb謎。',
    facts: {
      所要時間: '3時間〜',
      プレイ人数: '協力推奨',
      難易度: '10 / 10（CROWD）',
      プレイ環境: 'ブラウザのWebフォントを有効にしてください。',
      シリーズ: '怪異',
      公開日: '2022年5月6日',
    },
    links: [
      { primary: true, label: 'CROWDで遊ぶ', url: 'https://clockrow.github.io/crowd/kaii/comaze/' },
    ],
  },
  {
    id: 'colorful',
    image: '/works/colorful.webp',
    guide: 'PC推奨',
    title: 'カラフル',
    format: 'Web謎',
    date: '2025.12',
    status: '販売中',
    summary: '色と画面の仕掛けを手がかりに、試行錯誤しながら進めるWeb謎。',
    facts: {
      所要時間: '90分〜',
      料金: '900円',
      難易度: '4 / 5（ESCAPE.ID GAMES）・中〜上級者向け',
      プレイ環境: 'PC推奨。スマートフォンやタブレットでは一部操作が難しい場面があります。',
      ヒント: '全問にヒントと解答があります。',
      制作: 'C-lock-row',
    },
    links: [
      {
        primary: true,
        label: 'ESCAPE.ID GAMESで購入する',
        url: 'https://escape.id/game/g-c6gnE-colorful/',
      },
    ],
  },
  {
    id: 'tenbai',
    image: '/works/tenbai.webp',
    guide: '配送商品',
    title: '転売注意',
    format: '持ち帰り謎',
    date: '2023.10',
    status: '通販',
    summary: '物語の始まりは、ある架空の転売騒動。自宅に届くキットで謎に挑もう。',
    facts: {
      料金: '2,500円',
      販売方法: 'BOOTHで注文後、ご自宅へ配送します。',
      販売開始: '2023年10月27日',
      注意事項: '商品の転売は禁止です。在庫、送料、発送時期はショップでご確認ください。',
    },
    links: [
      {
        primary: true,
        label: 'BOOTHで商品を見る',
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
    date: '2026.11',
    status: '開催終了',
    summary: '展示を眺めながら、自分のペースで「みえる謎」を巡る、自由入場の謎解き展。',
    facts: {
      開催日: '2026年11月14日・15日',
      開催時間: '10:30〜20:00',
      入場料: '300円',
      会場: '大阪・浪速区民センター 第7会議室',
      プレイ人数: '1人',
      所要時間: '5分〜',
      入場方法: 'チケット購入日のみ再入場可',
      ハッシュタグ: '#しろくろみえるな',
    },
    links: [
      { label: '大阪展示の記録を見る', url: 'https://escape.id/Clockrow-org/e-mierunazoten/' },
    ],
  },
  {
    id: 'koudaisai-2026',
    image: '/works/koudaisai-2026.webp',
    title: 'ナゾトキ防空隊魔法部！〜隕石防衛ミッション〜',
    format: '周遊',
    date: '2026.10',
    status: '開催終了',
    summary: 'スマートフォンと冊子を片手にキャンパスを巡り、迫り来る隕石から工大祭を守ろう。',
    facts: {
      開催日: '2026年10月10日・11日',
      開催場所: '東京科学大学 大岡山キャンパス',
      所要時間: '60〜120分',
      料金: '冊子 200円（税込）',
      必要なもの: 'LINEが使える端末',
      共同企画: '工大祭実行委員会（JIZI） × C-lock-row',
      おまけ謎: '工大祭実行委員会（JIZI）',
    },
    links: [{ label: '工大祭2026の企画を見る', url: 'https://koudaisai.jp/official/riddle/' }],
  },
  {
    id: 'nibunnoichi',
    image: '/works/nibunnoichi.webp',
    title: 'ニブンノイチ',
    format: 'ホール公演',
    date: '2026.08',
    status: '開催終了',
    summary: 'かつての公演のあらゆるものが半分になったら、あなたのチームは最後まで解き切れるか。',
    facts: {
      開催期間: '2026年8月29日〜9月3日',
      会場: '東京・よだかのレコード ドラマチック謎解きゲーム1号店 -CLASSIC-',
      プレイ人数: '1〜4人',
      所要時間: '約150分',
      レーベル: 'ブラック（高難度・メタ要素あり）',
      ハッシュタグ: '#しろくろニブイチ',
    },
    links: [
      { label: '東京公演の記録を見る', url: 'https://escape.id/Clockrow-org/e-chase-in-purchase/' },
    ],
    afterPlay: [
      { label: 'チケット争奪戦の解説', url: 'https://note.com/c_lock_row/n/nc4d9bc4c0c68' },
      { label: '第2回チケット争奪戦の解説', url: 'https://note.com/c_lock_row/n/n97e59d2911a5' },
    ],
  },
]

export const works = [performance, ...atHome, ...pastWorks]

// 各開催回に対応する主催者・共催者の一般向け案内。
export const archive = [
  {
    date: '2026.11',
    format: '持ち帰り謎',
    title: 'なくしもの',
    image: '/works/archive/nakushimono.webp',
    edition: 'ナゾトキマーケット2026',
    url: 'https://www.scrapmagazine.com/s/nazomarket/product/product.html?pno=p149',
  },
  {
    date: '2026.11',
    format: '持ち帰り謎',
    title: '111',
    image: '/works/archive/111.webp',
    edition: 'ナゾトキマーケット2026',
    url: 'https://www.scrapmagazine.com/s/nazomarket/product/product.html?pno=p150',
  },
  {
    date: '2026.09',
    format: 'ホール公演',
    title: 'アルケミーアカデミー',
    image: '/works/archive/alchemy-academy.webp',
    edition: '東京',
    url: 'https://escape.id/Clockrow-org/e-AmyAmy/',
  },
  {
    date: '2026.03',
    format: 'ルーム公演',
    title: 'INCIDENT',
    image: '/works/archive/incident.webp',
    edition: '謎キャン2026',
    url: 'https://nazocam2026.studio.site/content/incident',
  },
  {
    date: '2026.03',
    format: 'カフェ公演',
    title: 'Materialize Mystery',
    image: '/logo.png',
    edition: '彩燕祭2026',
    url: 'https://fes.isct-se-students.jp/lajoc00pu6',
  },
  {
    date: '2025.12',
    format: 'ホール公演',
    title: '2',
    image: '/works/archive/2.webp',
    edition: '東京',
    url: 'https://escape.id/Clockrow-org/e-url-wo-atenaidene22222/',
  },
  {
    date: '2025.12',
    format: 'ホール公演',
    title: 'printf',
    image: '/works/archive/printf.webp',
    edition: '東京最宴祭２',
    url: 'https://sites.google.com/view/t-saien2/%E5%85%AC%E6%BC%94%E8%A9%B3%E7%B4%B0#h.yi2cwnkukj3g',
  },
  {
    date: '2025.11',
    format: '周遊',
    title: 'Dr.パレットと謎の薬',
    image: '/logo.png',
    edition: '工大祭2025',
    url: 'https://2025.koudaisai.jp/events/?plan=J-016',
  },
  {
    date: '2025.10',
    format: '街歩き',
    title: '飛びまち2025',
    image: '/works/archive/tobimachi-2025.webp',
    edition: '大岡山',
    url: 'https://note.com/oooshirumachi/n/ne2085e0e35ae',
  },
  {
    date: '2025.05',
    format: 'ルーム公演',
    title: 'TOP SPOT',
    image: '/works/archive/top-spot.webp',
    edition: '謎解きフェスタ',
    url: 'https://escape.id/nazotokifesta-org/e-topspot/',
  },
  {
    date: '2025.03',
    format: 'ルーム公演',
    title: 'TOP SPOT',
    image: '/works/archive/top-spot.webp',
    edition: '謎キャン2025',
    url: 'https://ivory965016.studio.site/contents/top_spot',
  },
  {
    date: '2025.03',
    format: '展示',
    title: 'みえる謎展',
    image: '/works/archive/mieru-nazocam.webp',
    edition: '謎キャン2025',
    url: 'https://ivory965016.studio.site/contents/mieru_nazoten',
  },
  {
    date: '2024.10',
    format: '街歩き',
    title: '飛びまち2024',
    image: '/works/archive/tobimachi-2024.webp',
    edition: '大岡山',
    url: 'https://note.com/oooshirumachi/n/n3e6cebf972dc',
  },
  {
    date: '2024.01',
    format: '公演',
    title: 'リミットアンサー',
    image: '/works/archive/limit-answer.webp',
    edition: '謎解きフェスタ',
    url: 'https://huntersvillage.jp/quest/nazofesta-takarush8',
  },
  {
    date: '2023.11',
    format: '公演',
    title: 'シロタ博士とホーミー・カラッツ方程式',
    image: '/works/archive/shirota.webp',
    edition: 'ナゾガク2023',
    url: 'https://sites.google.com/view/nazogaku2023/%E5%87%BA%E5%B1%95%E5%9B%A3%E4%BD%93%E6%83%85%E5%A0%B1%E9%83%A8%E5%B1%8B%E8%B2%B8%E3%81%97',
  },
  {
    date: '2023.10',
    format: '街歩き',
    title: '飛びまち2023',
    image: '/works/archive/tobimachi-2023.webp',
    edition: '大岡山',
    url: 'https://note.com/oooshirumachi/n/n1b744ab7a542',
  },
  {
    date: '2017.02',
    format: 'ルーム公演',
    title: 'Connect',
    image: '/works/archive/connect.webp',
    edition: '東京・小川町',
    url: 'https://www.anothervision.tokyo/contents/details/connect',
  },
]
