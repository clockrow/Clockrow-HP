# 作品データの更新

作品一覧と詳細の入口は [`works`](../works.ts)。作品ごとのURLは `/works/{id}` なので、再演や再販でもIDを変えない。

- 新規作品は [additions.ts](./additions.ts) に1作品1件ずつ登録する。新規作品の再演は同じ作品の `history` へ追加する。
- [works.ts](../works.ts) にある作品の開催回は [appearances.ts](./appearances.ts) の `additionalHistory` にIDを指定して足す。日付と開催回名が一致した場合は既存の記述を優先する。
- 開催履歴は新しい順。一覧は最古の回、詳細は公演なら直近の回、持ち帰り謎なら最初に確認した販売日を使う。月しか判明していないときは `YYYY-MM` を使う。
- 料金や参加条件、チケット争奪戦の案内は該当回に置く。解説は `afterPlay` に入れる。今も遊べるか未確認の作品には「公開記録」「販売記録」を使い、直接プレイを促すリンクを付けない。
- 画像は公開用のものを用意できるまで `/logo.png` を使う。部内の資料や共有URLは含めない。

## 仮原稿の扱い

書き起こし、要約、複数の情報を組み合わせた説明、原文との一致を確認できていない文言は末尾に ` (仮)` を付ける。原文をそのまま転記した箇所はその表記を保つ。台帳の「紹介文案」も仮原稿に含める。

- 紹介文、案内、リンク名は各テキストの末尾で管理する。原稿が確定したらその箇所だけ印を外す。
- 作品名と開催回名の仮表記は `titleIsDraft` と `editionIsDraft` で指定する。照合に使う名前やIDには印を入れない。
- ナビゲーションや項目名、状態表示などの文言は表示側で管理する。絞り込みや判定に使う値は変えない。

## 今回の照合範囲

基点は `feat/works-page` の `7c1974c`。過去の候補47作品のうち既存22作品と追加18作品を収録。既存の開催予定「CARGO」を加えて41作品。LINE謎とSNS謎は一覧の「Web謎」に含める。

| 既存作品 | 追加した回 |
| --- | --- |
| リミットアンサー | 工大祭2023 |
| アルケミーアカデミー | 工大祭2024 |
| Materialize Mystery | 工大祭2025 |
| 2 | 工大祭2025、大阪 |
| ニブンノイチ | 大阪 |
| 転売注意 | ナゾガク2023、ナゾトキマーケット2026 |

「2」「ニブンノイチ」のチケット争奪戦は計5件。東京・大阪の各回から参照する。「111」の収録作や「Connect」の内訳は作品数に加算しない。

## 公開情報の補足

各作品・開催回のリンクに加え、以下を照合に使用した。

- 工大祭2026の[企画ページ](https://koudaisai.jp/events/I-015)は団体全体の案内。個別名は[団体の告知の転載](https://community.twstalker.com/C_lock_row)を参照し、「言葉操る宝石が導く迷宮」は訂正後の表記を採用。「玉求！」の時間は[外部の公演記録](https://mysterylog.com/event/eventDetail/F0I2XIDf4bhHGmpCDGQK)に基づく。
- 工大祭2025は[一時中止の告知](https://students.isct.ac.jp/ja/news/ea037yugycky)があり、日付は学祭会期として記載した。大阪再演は[団体の告知の転載](https://instalker.org/C_lock_row)と[外部の開催記録](https://mysterylog.com/organization/21xIotz0akqrmX8Q7oJc)を照合した。
- ナゾトキマーケット2026は[出展告知](https://x.com/C_lock_row/status/2117949993638052193)と[商品紹介](https://note.com/mild_panda0110/n/n77580d750915)を参照。「ナンプラ」と「NUMBER＋」の同一性は未確認のため、この回の「NUMBER＋」の再販は保留。
- 「犀川研究室入室試験」は[企画告知](https://www.aniplex.co.jp/lineup/allf/news/detail/?id=36325)と旧出題ページの検索記録を照合。団体の担当は犀川創平編。旧出題ページはリンク切れ。

## 保留した7作品

| 候補 | 追加に必要な確認 |
| --- | --- |
| [ツートン](https://www.nazo.site/content/contents/eb62b45d)・[フェルマーの鴉はしゃべらない](https://www.nazo.site/content/contents/6682b400) | 初演日・会場、後者は題名の表記も確認 |
| [Anti-virus software](https://www.nazo.site/content/contents/ece83854)・[Brain Chain](https://www.nazo.site/content/contents/19f87566)・[VS.the Computer](https://www.nazo.site/content/contents/919da146)・[Decrease](https://www.nazo.site/content/contents/feb54421) | SNSバトル各チームの公開日。Eチームの日付は流用しない |
| [2026年度新歓LINE謎](https://x.com/C_lock_row/status/2038225855764459780) | 公開告知で正式表記・公開日を確認 |

別枠で、制作名義が未確定の4企画と「printf」の2017年・2020年の開催候補も保留している。

## 検証

Node.js 24 で `node tests/catalog.test.mjs` を実行し、IDや履歴、画像の参照先をチェックする。続いて `npm run build` で型検査と本番ビルドを行う。
