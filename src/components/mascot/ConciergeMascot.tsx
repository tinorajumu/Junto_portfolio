import { useEffect, useRef, useState } from 'react'
import { fallbackResponses, mascotRules } from '../../data/mascotRules'
import { reiVoice } from '../../lib/rei/voice'
import { useLanguage } from '../../i18n/LanguageContext'
import type { Bi, Expression } from '../../lib/types'

const INTRO_VOICE = 'hello1'

const EXPRESSION_FACE: Record<Expression, string> = {
  happy: '(＾▽＾)',
  angry: '(￣^￣)',
  sad: '(；ω；)',
  relaxed: '(・ω・)',
  surprised: '(⊙_⊙)',
  neutral: '(・_・)',
}

// 短い英字のキーワード（hi / ai / rei など）は、単語として現れたときだけ一致にする（"this" の hi に反応しないように）。
function keywordMatches(normalized: string, keyword: string) {
  const kw = keyword.toLowerCase()
  if (/^[a-z0-9]{1,3}$/.test(kw)) return new RegExp(`(^|[^a-z0-9])${kw}($|[^a-z0-9])`).test(normalized)
  return normalized.includes(kw)
}

function matchRule(input: string) {
  const normalized = input.toLowerCase()
  for (const rule of mascotRules) {
    if (rule.keywords.some((kw) => keywordMatches(normalized, kw))) return rule
  }
  return null
}

/** 録音の台詞（画面に出す文）と、文字だけで添える案内をつなげる */
function composeMessage(voiceId: string, guide: Bi | undefined, lang: 'ja' | 'en') {
  const line = reiVoice.get(voiceId)
  const spoken = line ? (lang === 'ja' ? line.ja : line.en) : ''
  const written = guide ? guide[lang] : ''
  return [spoken, written].filter(Boolean).join('\n')
}

// ブラウザ標準 Web Speech API。未対応ブラウザでは音声機能を静かに無効化する。
type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((e: any) => void) | null
  onerror: ((e: any) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

export default function ConciergeMascot() {
  const { lang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [message, setMessage] = useState(() => composeMessage(INTRO_VOICE, undefined, lang))
  const [expression, setExpression] = useState<Expression>('happy')
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const hasGreetedRef = useRef(false)

  // 声は、あらかじめ作っておいた零の録音だけを使う（その場で生成はしない。ブラウザの読み上げも使わない）。
  const respond = (userText: string) => {
    const rule = matchRule(userText)
    const fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    const voiceId = rule?.voice ?? fallback.voice
    const guide = rule ? rule.guide : fallback.guide
    setExpression(rule?.expression ?? 'neutral')
    setMessage(composeMessage(voiceId, guide, lang))
    void reiVoice.say(voiceId)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    respond(input.trim())
    setInput('')
  }

  const handleToggleOpen = () => {
    setOpen((v) => !v)
    if (!hasGreetedRef.current) {
      hasGreetedRef.current = true
      setMessage(composeMessage(INTRO_VOICE, undefined, lang))
      void reiVoice.say(INTRO_VOICE)
    }
  }

  const toggleListening = () => {
    const SpeechRecognitionCtor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognitionCtor) {
      setMessage(t('companionNoSpeechRecognition'))
      return
    }
    if (listening) {
      recognitionRef.current?.stop()
      return
    }
    const recognition: SpeechRecognitionLike = new SpeechRecognitionCtor()
    recognition.lang = lang === 'ja' ? 'ja-JP' : 'en-US'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript
      if (transcript) respond(transcript)
    }
    recognition.onerror = () => setListening(false)
    recognition.onend = () => setListening(false)
    recognitionRef.current = recognition
    recognition.start()
    setListening(true)
  }

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      reiVoice.stop()
    }
  }, [])

  return (
    <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 sm:bottom-4 sm:right-4">
      {open && (
        <div className="rig-panel w-64 rounded-md border p-3 shadow-[0_0_20px_rgba(0,0,0,0.6)] sm:w-72">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-[10px] tracking-widest text-gold">{t('companionTitle')}</span>
            <button onClick={() => setOpen(false)} className="text-gray-500 hover:text-white">
              ×
            </button>
          </div>
          <div className="mb-2 flex items-start gap-2">
            <span className="text-2xl leading-none">{EXPRESSION_FACE[expression]}</span>
            <p className="whitespace-pre-line rounded-md bg-rig-panelSoft px-2 py-1.5 text-xs text-gray-200">{message}</p>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-1">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('companionPlaceholder')}
              className="min-w-0 flex-1 rounded-sm border border-rig-border bg-rig-panelStrong px-2 py-1 text-xs text-white placeholder:text-gray-600 focus:border-gold focus:outline-none"
            />
            <button
              type="button"
              onClick={toggleListening}
              className={`shrink-0 rounded-sm border px-2 text-xs ${
                listening ? 'border-live bg-live/20 text-live animate-blink' : 'border-rig-border text-gray-400 hover:border-gold'
              }`}
              title={t('companionMicTitle')}
            >
              🎤
            </button>
            <button
              type="submit"
              className="shrink-0 rounded-sm bg-gold px-2 text-xs font-semibold text-black hover:bg-gold/80"
            >
              {t('companionSend')}
            </button>
          </form>
          <p className="mt-2 text-[10px] leading-snug text-gray-500">{t('companionVoiceNote')}</p>
        </div>
      )}
      <button
        onClick={handleToggleOpen}
        className="rig-panel flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold text-2xl shadow-[0_0_18px_rgba(203,161,53,0.4)]"
        aria-label={t('companionOpenLabel')}
      >
        {EXPRESSION_FACE[expression]}
      </button>
    </div>
  )
}
