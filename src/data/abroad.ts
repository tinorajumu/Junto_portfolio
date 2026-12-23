import type { Bi } from '../lib/types'

// 留学の写真は public/abroad/NN.webp（位置情報などは入れていない）。
// 人の顔がはっきり写っているものは載せていない。
export interface AbroadPhoto {
  file: string
  caption: Bi
}

export const abroadPhotos: AbroadPhoto[] = [
  { file: '13', caption: { ja: '春のキャンパス。噴水と花。', en: 'Spring on campus — the fountain and blossoms.' } },
  { file: '05', caption: { ja: 'クリントン大統領図書館（リトルロック）。', en: 'Clinton Presidential Center, Little Rock.' } },
  { file: '07', caption: { ja: 'ホワイトハウスの閣議室を再現した展示。', en: 'A replica of the Cabinet Room.' } },
  { file: '02', caption: { ja: 'アーカンソーは赤の州。レイザーバックスの帽子。', en: 'Arkansas is a red state — my Razorbacks cap.' } },
  { file: '03', caption: { ja: '授業を受けていた教室。', en: 'A classroom where I studied English.' } },
  { file: '12', caption: { ja: '大学の国際交流イベントのステージ。', en: 'The stage at an international culture night.' } },
  { file: '10', caption: { ja: '潜水艦の博物館。小さく写っているのが私です。', en: "A submarine museum — that's me, tiny, at the bottom." } },
  { file: '14', caption: { ja: '夏の朝のキャンパス。', en: 'Campus on a summer morning.' } },
  { file: '09', caption: { ja: 'リトルロックの路面電車。', en: "Little Rock's streetcar." } },
  { file: '04', caption: { ja: '遠出した日に見た、歴史のある建物。', en: 'A grand historic building seen on a day trip.' } },
  { file: '06', caption: { ja: '展示されていた大統領専用車。', en: 'The presidential limousine on display.' } },
  { file: '08', caption: { ja: '館内の展示ホール。', en: 'An exhibition hall inside the museum.' } },
  { file: '11', caption: { ja: '潜水艦の中。', en: 'Inside the submarine.' } },
  { file: '15', caption: { ja: '山の上から見た夜明け。', en: 'Dawn from a hilltop.' } },
  { file: '16', caption: { ja: '7月4日の花火。', en: 'Fourth of July fireworks.' } },
  { file: '17', caption: { ja: 'ノースリトルロックの古い水車小屋。', en: 'The old mill in North Little Rock.' } },
  { file: '18', caption: { ja: 'ドッグタウンの壁画。', en: 'A mural in Dogtown.' } },
  { file: '19', caption: { ja: '屋外の映画の夜。', en: 'An outdoor movie night.' } },
  { file: '01', caption: { ja: '移動の途中、機内から見た翼。', en: 'A wing out the window, somewhere on the way.' } },
]

export const abroadFacts = {
  school: {
    ja: 'University of Arkansas at Little Rock（アメリカ・アーカンソー州）／ IELP（集中英語プログラム）',
    en: 'University of Arkansas at Little Rock, Arkansas, USA — IELP (Intensive English Language Program)',
  } satisfies Bi,
  period: { ja: '2024年8月13日 〜 2025年8月12日（1年間）', en: 'Aug 13, 2024 – Aug 12, 2025 (one year)' } satisfies Bi,
  intro: {
    ja: '大学の英語プログラムに1年間留学しました。クラスの日本人は私ひとりだったので、授業も生活も英語だけ。ゼロから「使える英語」にしていった1年です。',
    en: 'I spent a year in the university\'s English program. I was the only Japanese student in my class, so class and daily life were English-only — a year of turning "school English" into English I could actually use.',
  } satisfies Bi,
  stats: [
    { label: { ja: '授業の理解度', en: 'Understanding in class' } satisfies Bi, from: 20, to: 75 },
    { label: { ja: '英語力（自己評価）', en: 'English ability (self-assessed)' } satisfies Bi, from: 20, to: 80 },
  ],
  highlights: [
    { ja: 'クラスの日本人は私ひとり。授業中も休み時間も英語。', en: 'The only Japanese student in my class — English in lessons and in the break room.' },
    { ja: '学生団体IFOのイベントや、教会のBCMの集まりに参加。食事会や国際交流の夜で、いろいろな国の友だちができました。', en: 'Joined IFO events and BCM gatherings — dinners and international nights where I made friends from many countries.' },
    { ja: 'ホットスプリングスの桜まつりなど、アーカンソーの季節行事にも出かけました。', en: 'Went to seasonal events across Arkansas, including the Sakura festival in Hot Springs.' },
  ] satisfies Bi[],
}
