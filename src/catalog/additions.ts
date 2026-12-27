import type { Work } from '../works'
import { market2026, nazogaku2023 } from './appearances.ts'

const campus = '東京科学大学 大岡山キャンパス'
const festival2026 = {
  date: '2026-10-10',
  status: '開催終了',
  image: '/logo.png',
  links: [{ label: '工大祭2026の出展情報 (仮)', url: 'https://koudaisai.jp/events/I-015' }],
} as const satisfies Partial<Work>

const newStudents = {
  企画: '工大祭2026 新入生制作 (仮)',
  開催日: '2026年10月10日・11日 (仮)',
  会場: campus + ' 南2号館202教室 (仮)',
  料金: '1人1,000円 (仮)',
}

const line2022 = {
  format: 'LINE謎',
  date: '2022-04-02',
  status: '公開記録',
  image: '/logo.png',
  links: [
    {
      label: '新年度の4作品を紹介した記事 (仮)',
      url: 'https://note.com/c_lock_row/n/nc27e1b7a4288',
    },
  ],
} as const satisfies Partial<Work>

export const additionalWorks: Work[] = [
  {
    ...festival2026,
    id: 'kyu',
    title: '玉求！',
    format: 'ホール公演',
    summary: 'ダンジョンで待ち受けるモンスターに、謎解きと球投げで挑むホール公演。 (仮)',
    facts: {
      企画: '工大祭2026',
      開催日: '2026年10月10日・11日 (仮)',
      会場: campus,
      プレイ人数: '1チーム4人 (仮)',
      所要時間: '約120分',
      制限時間: '70分',
      ハッシュタグ: '#しろくろきゅう',
    },
  },
  {
    ...festival2026,
    id: 'maze',
    title: '言葉操る宝石が導く迷宮',
    format: 'ルーム公演',
    summary: '言葉を操る宝石に導かれ、仲間と迷宮に挑む。工大祭2026の新入生制作第1作。 (仮)',
    facts: {
      ...newStudents,
      プレイ人数: '最大4人',
      所要時間: '約50分',
      ハッシュタグ: '#しろくろるがく',
    },
  },
  {
    ...festival2026,
    id: 'school',
    title: '見知らぬ母校からの脱出',
    format: 'ルーム公演',
    summary: '舞台は、知っているはずの「母校」。工大祭2026の新入生制作第2作。 (仮)',
    facts: {
      ...newStudents,
      プレイ人数: '2〜3人',
      所要時間: '60分〜',
      ハッシュタグ: '#しろくろ母校脱出',
    },
  },
  {
    ...festival2026,
    id: 'sync',
    title: 'SYNC RIDDLE',
    format: 'ルーム公演',
    summary: '2〜3人のチームで挑む、工大祭2026の新入生制作第3作。 (仮)',
    facts: {
      ...newStudents,
      プレイ人数: '2〜3人',
      所要時間: '60分',
      ハッシュタグ: '#しろくろしんくり',
    },
  },
  {
    id: 'camera',
    title: 'ジャスト・イン・カメラ',
    format: '持ち帰り謎',
    date: '2026-10-03',
    image: '/logo.png',
    status: '販売記録',
    summary:
      '全国の書店で展開する「学生謎解きサークル対抗戦」第2弾に向けて制作した謎解き冊子。 (仮)',
    facts: {
      販売期間: '2026年10月3日〜2027年4月4日（予定） (仮)',
      販売場所: '全国の取扱書店・Amazon',
      価格: '1,650円（税込）',
      所要時間: '約2〜3時間（企画共通の目安） (仮)',
      必要なもの: 'インターネットに接続できる端末 (仮)',
      注意事項: '色の識別が必要な謎があります。 (仮)',
      ハッシュタグ: '#しろくろジャストインカメラ',
    },
    links: [
      {
        label: '学生謎解きサークル対抗戦の案内 (仮)',
        url: 'https://hon-hikidashi.jp/event/196074/',
      },
    ],
    history: [
      market2026,
      { date: '2026-10-03', edition: '書店販売開始', editionIsDraft: true, links: [] },
    ],
  },
  {
    id: 'museum',
    title: '怪盗這い寄る美術館',
    format: 'LINE謎',
    date: '2025-03-29',
    image: '/logo.png',
    status: '公開記録',
    summary: '美術館を舞台にした、2025年度の新歓LINE謎。 (仮)',
    facts: { 告知日: '2025年3月29日', 公開時の料金: '無料', ハッシュタグ: '#しろくろ美術館' },
    links: [
      {
        label: '公開時のお知らせ (仮)',
        url: 'https://x.com/C_lock_row/status/1905953094632161361',
      },
    ],
  },
  {
    id: 'robot',
    title: '謎解き！ロボットメイキング',
    format: '周遊',
    date: '2024-11-03',
    status: '開催終了',
    image: '/logo.png',
    summary: '大岡山キャンパスを巡ってロボットの完成を目指す、工大祭実行委員会との合同企画。 (仮)',
    facts: {
      学祭会期: '2024年11月3日・4日 (仮)',
      会場: campus,
      料金: '冊子 100円',
      共同企画: '工大祭実行委員会（JIZI） × C-lock-row (仮)',
    },
    links: [
      { label: '工大祭2024の紹介 (仮)', url: 'https://admissions.isct.ac.jp/ja/news/5w6xou85w7sq' },
    ],
  },
  {
    id: 'shikikaku',
    title: '色覚',
    format: '持ち帰り謎',
    date: '2023-05-13',
    status: '出展終了',
    image: '/logo.png',
    summary: '色を手がかりに解き進める、LINEを使った持ち帰り謎。 (仮)',
    facts: {
      必要なもの: 'LINEが使える端末 (仮)',
      注意事項: '色の識別が必要な謎があります。 (仮)',
      ハッシュタグ: '#色覚なぞ',
    },
    links: [],
    history: [
      market2026,
      nazogaku2023('1,000円'),
      { date: '2023-05-13', edition: '販売記録', editionIsDraft: true, links: [] },
    ],
  },
  {
    id: 'lunar',
    title: 'Lunar Balance',
    format: 'Web謎',
    date: '2022-05-14',
    status: '公開記録',
    image: '/logo.png',
    summary: '均衡をテーマに試行錯誤を重ねる、Web謎シリーズ「怪異」の第3作。 (仮)',
    facts: {
      シリーズ: '怪異',
      難易度: '10 / 10（CROWD） (仮)',
      所要時間: '2時間〜',
      プレイ人数: '協力推奨',
    },
    links: [
      {
        label: 'CROWDの作品紹介 (仮)',
        url: 'https://clockrow.github.io/crowd/kaii/lunar-balance/',
      },
    ],
  },
  {
    ...line2022,
    id: 'tekisei',
    title: 'テキセイ',
    summary: '2022年度の新歓で公開した、15分から挑めるLINE謎。 (仮)',
    facts: { 所要時間: '15分〜', ハッシュタグ: '#テキセイ謎' },
  },
  {
    ...line2022,
    id: 'kotoba',
    title: '解き手の言葉',
    summary: '通常とエキスパートの2通りで挑める、2022年度の新歓LINE謎。 (仮)',
    facts: { 所要時間: '通常10分〜、エキスパート20分〜 (仮)', ハッシュタグ: '#解き手の言葉' },
  },
  {
    ...line2022,
    id: 'happiness',
    title: 'ハピネス新歓謎',
    summary: '新歓を題材にした、2022年度の短編LINE謎。 (仮)',
    facts: { 所要時間: '10分〜', ハッシュタグ: '#ハピネス新歓謎' },
  },
  {
    ...line2022,
    id: 'knowledge',
    title: '知識謎',
    summary: '新年度に発表した4作のうち、じっくり時間をかけて挑む一作。 (仮)',
    facts: { 所要時間: '30分〜', ハッシュタグ: '#知識謎謎' },
  },
  {
    id: 'e-sns',
    title: 'Eradicate INK',
    format: 'LINE謎',
    date: '2020-04-25',
    image: '/logo.png',
    status: '公開記録',
    summary: '「しろくろSNSバトル」でEチームが発表したLINE謎。 (仮)',
    facts: { 告知日: '2020年4月25日', ハッシュタグ: '#しろくろSNSバトル #しろくろSNS_E' },
    links: [
      {
        label: '公開時のお知らせ (仮)',
        url: 'https://x.com/C_lock_row/status/1253881679355105280',
      },
    ],
  },
  {
    id: 'kaminazo',
    title: '紙謎 未来からの想いで｜応援謎',
    titleIsDraft: true,
    format: 'SNS謎',
    date: '2019-11-28',
    status: '開催終了',
    image: '/logo.png',
    summary: '『紙謎 未来からの想いで』の発売記念キャンペーンに、応援謎を2問提供。 (仮)',
    facts: { 開催期間: '2019年11月28日〜12月4日', 担当: '応援謎の第7問・第8問 (仮)' },
    links: [
      {
        label: 'キャンペーンの紹介 (仮)',
        url: 'https://www.lasengle.co.jp/games/kaminazo/news/ouennazo.html',
      },
    ],
  },
  {
    id: 'twcodia',
    title: '異世界王国TwC∅dia',
    format: '公演',
    date: '2018-10-06',
    image: '/logo.png',
    status: '開催終了',
    summary: '工大祭2018で開催した、異世界王国を舞台にした謎解き公演。 (仮)',
    facts: { 開催日: '2018年10月6日・7日 (仮)', 会場: '東京工業大学 大岡山キャンパス' },
    links: [],
    afterPlay: [
      { label: '公演と持ち帰り謎の解説 (仮)', url: 'https://note.com/c_lock_row/n/n6df5fd60abd3' },
    ],
  },
  {
    id: 'number',
    title: 'NUMBER＋',
    format: '持ち帰り謎',
    date: '2016-10-09',
    image: '/logo.png',
    status: '出展終了',
    summary: '紙1枚を使って数字の謎に挑む、謎キャン2016で販売した作品。 (仮)',
    facts: {},
    links: [],
    history: [
      nazogaku2023('500円（封筒込み） (仮)'),
      { date: '2016-10-09', edition: '謎キャン2016', links: [] },
    ],
  },
  {
    id: 'saikawa',
    title: '犀川研究室入室試験',
    format: 'Web謎',
    date: '2015-10-01',
    image: '/logo.png',
    status: '開催終了',
    summary:
      'テレビアニメ『すべてがFになる THE PERFECT INSIDER』の連動企画で、犀川創平編の謎を制作。 (仮)',
    facts: { 応募期間: '2015年10月1日〜23日 (仮)', 担当: '犀川創平編' },
    links: [
      {
        label: 'アニプレックスの企画告知 (仮)',
        url: 'https://www.aniplex.co.jp/lineup/allf/news/detail/?id=36325',
      },
    ],
  },
]
