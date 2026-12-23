import type { Bi, Expression } from '../lib/types'

export interface MascotRule {
  id: string
  keywords: string[]
  /** 零が実際に声に出す録音の台詞ID（src/data/reiVoice.generated.ts）。画面にも同じ文を出す。 */
  voice: string
  /** 声のあとに文字だけで添える案内（なければ声の台詞だけ） */
  guide?: Bi
  expression?: Expression
}

// 声はすべて、あらかじめ作ってある零の録音。録音にない文は声にしない（読み上げ機能は使わない）。
export const mascotRules: MascotRule[] = [
  { id: 'greeting', keywords: ['こんにちは', 'こんれい', 'はじめまして', 'やあ', 'hello', 'hi'], voice: 'hello3', expression: 'happy',
    guide: { ja: '左のスイッチャーでシーンを切り替えられますよ。', en: 'Use the switcher on the left to change scenes.' } },
  { id: 'profile', keywords: ['プロフィール', 'profile', '自己紹介', '経歴'], voice: 'think3', expression: 'neutral',
    guide: { ja: 'Scene 1: Profile に、村井洵仁さんの経歴・肩書（PixelBloom運営）・リンクがまとまっています。', en: "Scene 1: Profile has Junto Murai's background, his title (Pixel Bloom Management Team) and links." } },
  { id: 'timeline', keywords: ['年表', 'タイムライン', 'timeline', '歴史'], voice: 'think1', expression: 'happy',
    guide: { ja: 'Scene 2: Timeline で年代をクリックすると、水流がファクトリーまで流れていきますよ。', en: 'In Scene 2: Timeline, clicking an era sends a stream of water down to the Factory.' } },
  { id: 'factory', keywords: ['工場', 'ファクトリー', 'factory', '水槽', '3d'], voice: 'think2', expression: 'surprised',
    guide: { ja: 'Scene 3: Factory で3D水槽と、ランダムに動く私が見られます。', en: 'Scene 3: Factory shows the 3D tank — and me, moving at random.' } },
  { id: 'dojo', keywords: ['ドジョウ', 'どじょう', '魚', 'fish'], voice: 'think1', expression: 'happy',
    guide: { ja: '小学5年生からドジョウの研究をしていて、水槽の中を今も泳いでいます。', en: 'He has researched loach since 5th grade, and they still swim in the tank.' } },
  { id: 'feed', keywords: ['えさ', '餌', 'エサ', 'feed'], voice: 'easy', expression: 'happy',
    guide: { ja: 'Factoryの「エサをあげる」でドジョウが増えます。50匹を超えると…？', en: 'The "Feed" button in the Factory adds loach. Past 50, something may happen…' } },
  { id: 'depth', keywords: ['深海', '深い', 'depth', 'スクロール'], voice: 'think2', expression: 'surprised',
    guide: { ja: '一番下までスクロールすると深海エリア。感想魚が泳いでいます。', en: 'Scroll to the very bottom to enter the deep sea, where feedback fish swim.' } },
  { id: 'thanks', keywords: ['ありがとう', 'thanks', 'thank you'], voice: 'thanks_back', expression: 'happy' },
  { id: 'utsushiyo', keywords: ['utsushiyo', 'うつしよ', '配信'], voice: 'think3', expression: 'relaxed',
    guide: { ja: 'このサイトのUIは、自作の配信ソフト「UTSUSHIYO」がモチーフです。解説書はAmazonで販売中（Profileの作ったもの）。', en: 'The UI is inspired by UTSUSHIYO, his own streaming software. The guide book is on Amazon (see Works on Profile).' } },
  { id: 'event', keywords: ['イベント', 'event', '出演', '配信予定', 'コミケ', 'comiket'], voice: 'think2', expression: 'neutral',
    guide: { ja: 'Profileの一番下に、パビィがニュースに載せたイベント一覧があります（ポップアップでも見られます）。', en: 'At the bottom of Profile is the list of events Pabii posted in the news — also viewable in a popup.' } },
  { id: 'companion', keywords: ['白河零', 'しらかわ', 'コンパニオン', 'companion', 'rei'], voice: 'self_intro', expression: 'happy' },
  { id: 'dislike', keywords: ['嫌い', 'つまらない', 'クソ'], voice: 'oops', expression: 'sad' },

  { id: 'ai', keywords: ['ai', '人工知能', '生成', 'ライセンス', 'license', '声', 'voice'], voice: 'ai_voice', expression: 'happy',
    guide: { ja: 'このサイトでのAIの使い方は、Scene 5: Contact にまとめてあります。', en: 'How AI is used on this site is written up in Scene 5: Contact.' } },
  { id: 'dskr', keywords: ['dskr', 'ディーエスケーアール'], voice: 'dskr', expression: 'happy' },
  { id: 'game', keywords: ['ゲーム', 'game', 'ミニゲーム', '遊'], voice: 'game_play', expression: 'happy',
    guide: { ja: 'ミニゲームスペースは、Profileの「作ったもの」から行けます。', en: 'The mini-game space is under Works on the Profile scene.' } },
  { id: 'birthday', keywords: ['誕生日', 'birthday', '何歳', '年齢'], voice: 'birthday', expression: 'happy' },
  { id: 'food', keywords: ['好きな食べ物', '食べ物', '寿司', 'food', 'favorite'], voice: 'food', expression: 'happy' },
  { id: 'abroad', keywords: ['留学', 'abroad', 'アメリカ', 'アーカンソー', 'arkansas', '英語'], voice: 'think1', expression: 'happy',
    guide: { ja: 'Scene 4: Abroad に、アーカンソー留学1年間の写真があります。', en: 'Scene 4: Abroad has photos from a year in Arkansas.' } },
  { id: 'contact', keywords: ['連絡', 'メール', 'contact', 'mail', 'gmail', '問い合わせ'], voice: 'think2', expression: 'neutral',
    guide: { ja: 'Scene 5: Contact に、メールアドレスと問い合わせフォームがあります。', en: 'Scene 5: Contact has the email address and a message form.' } },
  { id: 'pixelbloom', keywords: ['pixel bloom', 'pixelbloom', 'ピクセルブルーム', '運営', 'パビィ', 'pabii'], voice: 'think3', expression: 'happy',
    guide: { ja: 'Pixel Bloomは、DSKRのメンバーによるVTuberグループ。村井洵仁さんは運営をしています。リンクはProfileにあります。', en: 'Pixel Bloom is a VTuber group of DSKR members, run in part by Junto Murai. Links are on the Profile scene.' } },
  { id: 'praise', keywords: ['かわいい', '可愛い', 'すごい', 'かっこいい', 'cute', 'cool', 'nice', 'awesome'], voice: 'praise', expression: 'happy' },
  { id: 'genki', keywords: ['元気', 'how are you', '調子'], voice: 'genki', expression: 'happy' },
  { id: 'xmas', keywords: ['クリスマス', 'christmas', 'サンタ'], voice: 'xmas1', expression: 'happy' },
  { id: 'tongue', keywords: ['早口', '早口言葉', 'tongue'], voice: 'tongue1', expression: 'happy' },
  { id: 'asmr', keywords: ['asmr', 'ささやき'], voice: 'asmr', expression: 'neutral' },
  { id: 'bye', keywords: ['バイバイ', 'bye', 'またね', 'さようなら', 'おつれい'], voice: 'bye', expression: 'happy' },
  { id: 'egg', keywords: ['イースター', 'easter', '隠し', 'secret', 'ひみつ', '秘密'], voice: 'think2', expression: 'surprised',
    guide: { ja: 'Shiftキーを押しながら「D」「S」「K」「R」と打ってみてください。Escで戻れます。', en: 'Hold Shift and type D, S, K, R. Press Esc to go back.' } },
]

export const fallbackResponses: { id: string; voice: string; guide: Bi }[] = [
  {
    id: 'fallback1',
    voice: 'think1',
    guide: {
      ja: 'うまく聞き取れませんでした。「プロフィール」「留学」「イベント」「AI」などと話しかけてみてください。',
      en: "I didn't quite catch that. Try \"profile\", \"abroad\", \"events\" or \"AI\".",
    },
  },
  {
    id: 'fallback2',
    voice: 'think2',
    guide: {
      ja: 'もう一度お願いします！たとえば「ドジョウについて教えて」「誕生日は？」など。',
      en: 'Could you say that again? For example "tell me about the loach" or "when is your birthday?"',
    },
  },
]
