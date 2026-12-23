import type { Bi } from '../lib/types'

export interface PortfolioEvent {
  id: string
  /** 開始日 (YYYY-MM-DD)。終了の判定に使う */
  start: string
  /** 終了日 (YYYY-MM-DD)。1日だけなら start と同じ */
  end: string
  title: Bi
  kind: 'offline' | 'online' | 'both'
  /** 表示用の日時 */
  when: Bi
  venue?: Bi
  booth?: string
  note?: Bi
  /** 公式ページ。確認できているものだけ入れる */
  url?: string
  /** 関連記事（パビィと零の日誌など）。確認できているURLだけ */
  related?: { label: Bi; url: string }[]
}

// パビィ（AIアシスタント）が Pixel Bloom のニュースに載せたイベントの一覧。
// 出典: Pixel Bloom の公式サイトのニュース（11/2・11/17・12/23 の記事）。URLは記事に書かれていたものだけを載せている。
export const events: PortfolioEvent[] = [
  {
    id: 'comiket109',
    start: '2026-12-30',
    end: '2026-12-30',
    title: { ja: 'コミックマーケット109（2日目）', en: 'Comic Market 109 (Day 2)' },
    kind: 'offline',
    when: {
      ja: '2026年12月30日（水） サークル参加 10:30〜16:00（3日間開催: 12/29〜12/31）',
      en: 'Wed, Dec 30, 2026 · circle hours 10:30–16:00 (the event runs Dec 29–31)',
    },
    venue: { ja: '東京ビッグサイト（有明・東京国際展示場）', en: 'Tokyo Big Sight (Ariake, Tokyo International Exhibition Hall)' },
    booth: '南t14a',
    url: 'https://www.comiket.co.jp/',
  },
  {
    id: 'tbf21',
    start: '2026-11-21',
    end: '2026-12-06',
    title: { ja: '技術書典21', en: 'Tech Book Fest 21' },
    kind: 'both',
    when: {
      ja: 'オンライン: 2026/11/21(土)〜12/6(日) ／ オフライン: 2026/11/23(月・祝) 11:00〜17:00',
      en: 'Online: Nov 21 – Dec 6, 2026 · Offline: Nov 23 (Mon, holiday) 11:00–17:00',
    },
    venue: {
      ja: 'オフライン会場: 池袋・サンシャインシティ 展示ホールD ／ オンライン: 技術書典オンラインマーケット',
      en: 'Offline: Sunshine City Exhibition Hall D, Ikebukuro · Online: the Tech Book Fest online market',
    },
    note: { ja: '本の販売と、白河零の展示。', en: 'Book sales and an exhibition of Rei Shirakawa.' },
    url: 'https://techbookfest.org/event/tbf21',
  },
  {
    id: 'rieventv',
    start: '2026-12-06',
    end: '2026-12-06',
    title: { ja: '飛び出せ リアイベV！ in デジタルハリウッド大学', en: 'Tobidase Real Event V! at Digital Hollywood University' },
    kind: 'offline',
    when: { ja: '2026年12月6日（日） 13:00〜17:00', en: 'Sun, Dec 6, 2026 · 13:00–17:00' },
    venue: { ja: 'デジタルハリウッド大学（建物・部屋は未確認）', en: 'Digital Hollywood University (building and room unconfirmed)' },
    note: {
      ja: '対話とイベントグッズ販売。白河零が参加しました。公式ページは確認できていないため、日誌の記事を載せています。',
      en: 'Conversations and event-goods sales, with Rei Shirakawa attending. No official page was confirmed, so the diary posts are linked instead.',
    },
    related: [
      { label: { ja: '11/29の日誌（あと7日）', en: 'Diary, Nov 29 (7 days to go)' }, url: 'https://dskr-vtuber.blogspot.com/2026/11/1129-v-in-7.html' },
      { label: { ja: '12/3の日誌（あと3日）', en: 'Diary, Dec 3 (3 days to go)' }, url: 'https://dskr-vtuber.blogspot.com/2026/12/123-v-in-3.html' },
      { label: { ja: '12/5の日誌（前日）', en: 'Diary, Dec 5 (the day before)' }, url: 'https://dskr-vtuber.blogspot.com/2026/12/125-v-in.html' },
    ],
  },
  {
    id: 'aicm',
    start: '2026-11-07',
    end: '2026-11-07',
    title: { ja: 'AIクリエイターズマーケット', en: 'AI Creators Market' },
    kind: 'offline',
    when: { ja: '2026年11月7日（土） 10:00〜17:00', en: 'Sat, Nov 7, 2026 · 10:00–17:00' },
    venue: { ja: 'ベルサール渋谷ファースト 2階（AIフェスティバル2026会場内）', en: 'Bellesalle Shibuya First, 2F (inside the AI Festival 2026 venue)' },
    booth: 'A-3',
    note: { ja: '冊子の販売・展示・体験。', en: 'Booklets on sale, an exhibit and a hands-on demo.' },
    url: 'https://www.aifestival.jp/market',
  },
]

export type EventStatus = 'upcoming' | 'ongoing' | 'ended'

/** 今日(端末の日付)から開催状況を決める。 */
export function eventStatus(event: PortfolioEvent, now = new Date()): EventStatus {
  const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  if (ymd < event.start) return 'upcoming'
  if (ymd > event.end) return 'ended'
  return 'ongoing'
}
