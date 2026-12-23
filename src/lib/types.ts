export interface FeedbackFish {
  id: string
  text: string
  author: string
  createdAt: number
  hue: number
}

export type SceneId = 'profile' | 'timeline' | 'factory' | 'abroad' | 'contact'

// 日本語と英語の対。表示する側は useLanguage().pick() で選ぶ。
export interface Bi {
  ja: string
  en: string
}

export type MotionName = 'idle' | 'walk' | 'run' | 'jump'

export type Expression = 'happy' | 'angry' | 'sad' | 'relaxed' | 'surprised' | 'neutral'
