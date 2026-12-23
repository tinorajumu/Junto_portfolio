import { useEffect, useRef, useState } from 'react'
import { asciiDataUrl } from '../../lib/easter/ascii'
import { reiVoice } from '../../lib/rei/voice'
import { useLanguage } from '../../i18n/LanguageContext'
import { useReiVoice } from '../../lib/rei/useReiVoice'

const SEQUENCE = 'DSKR'
const RAIN_CHARS = 'DSKR01ドジョウ零水槽DSKR'

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  if (!el) return false
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
}

/**
 * イースターエッグ。
 *  - Shiftを押しながら D → S → K → R と打つと「DSKRモード」: 写真がぜんぶ文字(ASCIIアート)になり、
 *    文字の雨が降り、3D画面は緑の端末の色になって、零が「DSKRで生まれたんだ！」としゃべる。もう一度か Esc で戻る。
 *  - プロフィール写真を素早く5回クリックすると、ドジョウの群れが画面を横切る。
 */
export default function DskrEasterEgg() {
  const { t } = useLanguage()
  const { current } = useReiVoice()
  const [active, setActive] = useState(false)
  const [swarm, setSwarm] = useState(0)
  const bufferRef = useRef({ text: '', at: 0 })
  const activeRef = useRef(false)

  // キー入力: Shift + D S K R
  useEffect(() => {
    const toggle = () => {
      activeRef.current = !activeRef.current
      setActive(activeRef.current)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeRef.current) {
        toggle()
        return
      }
      if (isTyping(e.target) || !e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key.length !== 1) return
      const now = performance.now()
      const buf = bufferRef.current
      if (now - buf.at > 2500) buf.text = ''
      buf.at = now
      buf.text = (buf.text + e.key.toUpperCase()).slice(-SEQUENCE.length)
      if (buf.text === SEQUENCE) {
        buf.text = ''
        toggle()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // プロフィール写真を5回すばやくクリック → ドジョウの群れ
  useEffect(() => {
    let count = 0
    let last = 0
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-egg="avatar"]')
      if (!el) return
      const now = performance.now()
      count = now - last < 900 ? count + 1 : 1
      last = now
      if (count >= 5) {
        count = 0
        setSwarm((n) => n + 1)
        void reiVoice.say('wow')
        window.setTimeout(() => setSwarm(0), 5200)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // DSKRモードの中身
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    root.classList.add('dskr-mode')
    window.dispatchEvent(new CustomEvent('dskr-mode', { detail: { on: true } }))
    void reiVoice.say('dskr')

    const converted = new Set<HTMLImageElement>()
    const convert = (img: HTMLImageElement) => {
      if (converted.has(img) || img.dataset.dskrSrc || img.closest('[data-dskr-skip]')) return
      const run = () => {
        const url = asciiDataUrl(img)
        if (!url) return
        img.dataset.dskrSrc = img.currentSrc || img.src
        img.dataset.dskrSrcset = img.getAttribute('srcset') ?? ''
        img.removeAttribute('srcset')
        img.src = url
        converted.add(img)
      }
      if (img.complete && img.naturalWidth) run()
      else img.addEventListener('load', run, { once: true })
    }
    const scan = () => document.querySelectorAll('img').forEach(convert)
    scan()
    const observer = new MutationObserver(() => scan())
    observer.observe(document.body, { childList: true, subtree: true })

    // 文字の雨
    const canvas = document.createElement('canvas')
    canvas.className = 'dskr-rain'
    canvas.setAttribute('aria-hidden', 'true')
    Object.assign(canvas.style, { position: 'fixed', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', zIndex: '45', opacity: '0.55' })
    document.body.appendChild(canvas)
    const ctx = canvas.getContext('2d')
    const size = 16
    let drops: number[] = []
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -40)
    }
    resize()
    window.addEventListener('resize', resize)
    let raf = 0
    let lastFrame = 0
    const draw = (time: number) => {
      raf = requestAnimationFrame(draw)
      if (!ctx || time - lastFrame < 55) return
      lastFrame = time
      ctx.fillStyle = 'rgba(4,16,13,0.14)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = `${size}px "Courier New", monospace`
      drops.forEach((y, i) => {
        const ch = RAIN_CHARS[Math.floor(Math.random() * RAIN_CHARS.length)]
        ctx.fillStyle = Math.random() > 0.96 ? '#e8fff6' : '#39e6c2'
        ctx.fillText(ch, i * size, y * size)
        drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1
      })
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      observer.disconnect()
      canvas.remove()
      root.classList.remove('dskr-mode')
      document.querySelectorAll<HTMLImageElement>('img[data-dskr-src]').forEach((img) => {
        img.src = img.dataset.dskrSrc ?? img.src
        if (img.dataset.dskrSrcset) img.setAttribute('srcset', img.dataset.dskrSrcset)
        delete img.dataset.dskrSrc
        delete img.dataset.dskrSrcset
      })
      window.dispatchEvent(new CustomEvent('dskr-mode', { detail: { on: false } }))
      reiVoice.stop()
    }
  }, [active])

  return (
    <>
      {active && (
        <div data-dskr-skip className="pointer-events-none fixed left-1/2 top-14 z-[60] max-w-[92vw] -translate-x-1/2 text-center">
          <p className="rounded-sm border border-bioluminescent/60 bg-black/80 px-4 py-2 font-mono text-xs text-bioluminescent shadow-[0_0_18px_rgba(57,230,194,0.5)]">
            {t('eggOn')}
          </p>
          {current && <p className="mt-2 rounded-sm bg-black/70 px-3 py-1 font-mono text-xs text-white">{current.ja}</p>}
        </div>
      )}
      {swarm > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={`${swarm}-${i}`}
              className="egg-fish absolute text-2xl"
              style={{ top: `${6 + ((i * 53) % 86)}%`, animationDelay: `${(i % 6) * 0.35}s`, animationDuration: `${3.2 + (i % 4) * 0.6}s` }}
            >
              {i % 3 === 0 ? '🐠' : '🐟'}
            </span>
          ))}
        </div>
      )}
    </>
  )
}
