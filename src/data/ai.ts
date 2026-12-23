import type { Bi } from '../lib/types'

export const contactEmail = 'jun10m.0909@gmail.com'

export interface AiItem {
  title: Bi
  body: Bi
}

// このサイトでのAIの使い方。事実だけを書く（盛らない・隠さない）。
export const aiDisclosure: AiItem[] = [
  {
    title: { ja: 'コードの作成', en: 'Code' },
    body: {
      ja: 'このサイトとツールのコードは、AIのコーディング支援（Claude など）の助けを借りて書き、動作を確かめながら私が方向づけて仕上げています。',
      en: 'The code of this site and its tools was written with the help of AI coding assistants (such as Claude); I direct the work and check that it behaves.',
    },
  },
  {
    title: { ja: '白河零（AI VTuber）の声', en: 'Voice of Rei Shirakawa (AI VTuber)' },
    body: {
      ja: '零の声はAIの音声合成と声質変換（Qwen3-TTS + Seed-VC）で作った合成音声です。このサイトで流れる声は、あらかじめ作っておいた録音で、訪問者の入力から声を生成することはありません。',
      en: "Rei's voice is synthetic speech made with AI text-to-speech and voice conversion (Qwen3-TTS + Seed-VC). The lines you hear here are pre-generated recordings; nothing is generated from visitor input.",
    },
  },
  {
    title: { ja: '白河零の動き', en: "Rei's motion" },
    body: {
      ja: '零の動き（手を振る・考える・驚くなど）は、私たちが作った動きエンジンで生成した動きを、あらかじめ素体の骨に合わせて書き出したデータです。再生はあなたのブラウザの中だけで行われます。',
      en: "Rei's gestures (waving, thinking, startling…) come from our own motion engine, pre-baked onto the body's skeleton. Playback happens only inside your browser.",
    },
  },
  {
    title: { ja: '案内役のコンパニオン', en: 'The companion chat' },
    body: {
      ja: '右下の白河零との会話は、あらかじめ決めたキーワード規則で返事を選ぶ仕組みで、生成AI（LLM）には接続していません。音声入力を使う場合は、ブラウザ標準の音声認識（Web Speech API）が使われ、ブラウザの提供元に音声が送られることがあります。',
      en: 'The chat with Rei at the bottom right picks replies from fixed keyword rules — it is not connected to a generative AI (LLM). If you use voice input, your browser\'s Web Speech API is used, and the browser vendor may receive the audio.',
    },
  },
  {
    title: { ja: '画像・写真', en: 'Images and photos' },
    body: {
      ja: '留学の写真と趣味の写真は私が撮影したものです。AIで作った画像を使う場合は、その旨を明記します。',
      en: 'The study-abroad and hobby photos were taken by me. If AI-generated images are used, it will be stated.',
    },
  },
  {
    title: { ja: 'データの扱い', en: 'Your data' },
    body: {
      ja: '感想・エサやり・年表の進み具合は、あなたのブラウザの中（localStorage）にだけ保存され、サーバーには送りません。アクセス解析や広告のトラッキングは入れていません。フォントはGoogle Fontsから読み込みます。',
      en: 'Feedback, feeding and timeline progress are stored only in your browser (localStorage) and never sent to a server. There is no analytics or ad tracking. Fonts are loaded from Google Fonts.',
    },
  },
]

export interface Credit {
  name: string
  use: Bi
  license: string
  url: string
}

export const credits: Credit[] = [
  { name: 'React', use: { ja: 'UI', en: 'UI' }, license: 'MIT', url: 'https://react.dev/' },
  { name: 'three.js', use: { ja: '3D表示', en: '3D rendering' }, license: 'MIT', url: 'https://threejs.org/' },
  { name: '@pixiv/three-vrm', use: { ja: 'VRMのお面', en: 'VRM mask' }, license: 'MIT', url: 'https://github.com/pixiv/three-vrm' },
  { name: 'GSAP', use: { ja: '年表のアニメーション', en: 'Timeline animation' }, license: 'GSAP Standard License', url: 'https://gsap.com/standard-license/' },
  { name: 'Tailwind CSS', use: { ja: 'スタイル', en: 'Styling' }, license: 'MIT', url: 'https://tailwindcss.com/' },
  { name: 'Vite', use: { ja: 'ビルド', en: 'Build tool' }, license: 'MIT', url: 'https://vite.dev/' },
  { name: 'Rajdhani / Noto Sans JP', use: { ja: 'フォント', en: 'Fonts' }, license: 'SIL OFL 1.1', url: 'https://fonts.google.com/' },
  { name: 'Mixamo', use: { ja: '素体と基本モーション（待機・歩く・走る・ジャンプ）', en: 'Body model and base clips (idle / walk / run / jump)' }, license: 'Adobe Mixamo terms', url: 'https://www.mixamo.com/' },
]
