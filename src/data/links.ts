import type { Bi } from '../lib/types'

export interface LinkItem {
  id: string
  label: string
  url: string
}

/** プロフィールのSNS・外部リンク */
export const snsLinks: LinkItem[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/tinorajumu' },
  { id: 'youtrust', label: 'YouTrust', url: 'https://youtrust.jp/users/junto_m' },
]

export const role: Bi = { ja: 'PixelBloom運営', en: 'Pixel Bloom Management Team' }

export const pixelBloom = {
  name: 'Pixel Bloom',
  role,
  summary: {
    ja: 'DSKRのメンバーが集まるVTuberグループ。メンバーの配信・イベント出展・ホームページやDiscordの運営を、AIアシスタント「パビィ」と一緒に回しています。',
    en: 'A VTuber group made up of DSKR members. I help run its streams, event booths, website and Discord — together with our AI assistant "Pabii".',
  } satisfies Bi,
  links: [
    { id: 'pb-site', label: 'Website', url: 'https://pixel-bloom-site.vercel.app/' },
    { id: 'pb-x', label: 'X (@DSKR_VGroup)', url: 'https://x.com/DSKR_VGroup' },
    { id: 'pb-yt', label: 'YouTube', url: 'https://www.youtube.com/@PixelBloom_Official_VT' },
  ] as LinkItem[],
}

export interface WorkItem {
  id: string
  title: Bi
  summary: Bi
  url: string
  cta: Bi
  note?: Bi
}

export const works: WorkItem[] = [
  {
    id: 'arcana',
    title: { ja: 'ARCANA DUEL BOX（ミニゲームスペース）', en: 'ARCANA DUEL BOX (mini-game space)' },
    summary: {
      ja: 'DSKRのミニゲームスペース。ブラウザからそのまま遊べます。',
      en: "DSKR's mini-game space. Play right in your browser.",
    },
    url: 'https://arcana-duel-box.vercel.app/',
    cta: { ja: '遊ぶ ↗', en: 'Play ↗' },
  },
  {
    id: 'utsushiyo-book',
    title: { ja: 'UTSUSHIYO 解説書（Amazonで販売中）', en: 'UTSUSHIYO guide book (on Amazon)' },
    summary: {
      ja: '自作の配信ソフト「UTSUSHIYO」の使い方をまとめた本です。Amazonの著者ページから見られます。',
      en: 'A book on how to use UTSUSHIYO, the streaming software I built. Find it on my Amazon author page.',
    },
    url: 'https://www.amazon.co.jp/stores/author/B0HP6ZZNTL/allbooks',
    cta: { ja: 'Amazonで見る ↗', en: 'View on Amazon ↗' },
  },
]
