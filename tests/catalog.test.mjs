import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { additionalWorks } from '../src/catalog/additions.ts'
import { additionalHistory, withHistory } from '../src/catalog/appearances.ts'
import { formatWorkTitle, performance, workCategoryByFormat, works } from '../src/works.ts'

const byId = new Map(works.map((work) => [work.id, work]))

test('既存の作品と追加作品に重複や参照切れがない', () => {
  assert.equal(byId.size, works.length)
  assert.equal(new Set(works.map((work) => work.title)).size, works.length)
  assert.equal(byId.get(performance.id), performance)
  for (const work of additionalWorks) assert.ok(byId.has(work.id), work.id)
  for (const id of Object.keys(additionalHistory)) assert.ok(byId.has(id), id)
  for (const work of works) {
    assert.match(work.id, /^[a-z0-9-]+$/)
    assert.ok(workCategoryByFormat[work.format], work.id)
    const history = work.history ?? []
    for (const image of [work.image, work.cardImage, ...history.map((event) => event.image)]) {
      if (image) assert.ok(existsSync(new URL('../public' + image, import.meta.url)), image)
    }
    for (const { url } of [
      ...work.links,
      ...(work.afterPlay ?? []),
      ...history.flatMap((h) => h.links),
    ]) {
      const target = new URL(url)
      assert.equal(target.protocol, 'https:', work.id)
      assert.doesNotMatch(target.hostname, /^(drive|docs)\.google\.com$/, work.id)
    }
  }
})

test('LINE謎とSNS謎は既存のWeb謎で絞り込める', () => {
  assert.equal(workCategoryByFormat.LINE謎, 'Web謎')
  assert.equal(workCategoryByFormat.SNS謎, 'Web謎')
})

test('履歴は新しい順で各回が一度だけ現れ、再適用しても増えない', () => {
  for (const work of works) {
    const history = work.history ?? []
    const dates = history.map((entry) => entry.date)
    for (const date of [work.date, ...dates]) {
      assert.match(date, /^\d{4}-(0[1-9]|1[0-2])(-\d{2})?$/, work.id)
    }
    assert.deepEqual(dates, [...dates].sort().reverse(), work.id)
    assert.equal(new Set(history.map((h) => h.date + h.edition)).size, history.length, work.id)
    if (history.length && work.format !== '持ち帰り謎') assert.equal(work.date, dates[0], work.id)
    assert.deepEqual(withHistory(structuredClone(work)), work, work.id)
  }
})

test('初演と再演、チケット争奪戦を同じ作品の該当回にまとめる', () => {
  const two = byId.get('2')
  assert.deepEqual(
    two.history.map((h) => h.date),
    ['2026-11-14', '2025-12-24', '2025-11-02'],
  )
  const half = byId.get('nibunnoichi')
  const [osaka, tokyo] = half.history
  assert.equal(half.date, '2026-11-14')
  assert.equal(tokyo.date, '2026-08-29')
  assert.match(tokyo.facts.会場, /東京/)
  assert.match(osaka.facts.会場, /大阪/)
  assert.equal(tokyo.facts.所要時間, '約150分')
  assert.ok(!osaka.facts.所要時間 && !half.facts.所要時間)
  assert.ok(tokyo.links.some((link) => link.url.includes('escape.id')))
  assert.ok(!osaka.links.some((link) => link.url.includes('escape.id')))
  assert.equal(half.afterPlay.length, 2)
  for (const [work, count] of [
    [two, 2],
    [half, 3],
  ]) {
    const links = work.history.flatMap((entry) => entry.links)
    assert.equal(links.filter((link) => link.label.includes('チケット争奪戦')).length, count)
  }
})

test('再販を加えても通販開始日と注文先は変わらない', () => {
  const kit = byId.get('tenbai')
  assert.equal(kit.date, '2023-10-27')
  assert.equal(kit.history.at(-1).date, kit.date)
  assert.equal(kit.history[0].date, '2026-11-07')
  assert.ok(kit.links.some((link) => link.primary && link.url.includes('booth.pm')))
})

test('仮の表示名を作品名や履歴の照合キーに混ぜない', () => {
  const work = byId.get('cargo')
  assert.equal(formatWorkTitle(work), 'CARGO')
  assert.equal(formatWorkTitle({ ...work, titleIsDraft: true }), 'CARGO (仮)')
  for (const item of works) {
    assert.doesNotMatch(item.title, /\(仮\)/)
    assert.doesNotMatch(item.status, /\(仮\)/)
    for (const event of item.history ?? []) assert.doesNotMatch(event.edition, /\(仮\)/)
    for (const entry of [item, ...(item.history ?? [])]) {
      if (entry.facts?.ハッシュタグ) assert.doesNotMatch(entry.facts.ハッシュタグ, /\(仮\)/)
    }
  }
})
