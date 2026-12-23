import { useEffect, useRef, type ReactNode } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

// ポップアップ。Escと背景クリックで閉じる。開いている間はフォーカスを中に置く。
export default function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const { t } = useLanguage()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    panelRef.current?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`rig-panel flex max-h-[88vh] w-full flex-col rounded-md border border-gold/40 shadow-[0_0_30px_rgba(0,0,0,0.7)] outline-none ${
          wide ? 'max-w-4xl' : 'max-w-2xl'
        }`}
      >
        <div className="flex items-center justify-between border-b border-rig-border px-4 py-3">
          <h3 className="font-display text-sm tracking-widest text-gold">{title}</h3>
          <button onClick={onClose} className="rounded-sm border border-rig-border px-2 py-0.5 text-xs text-gray-300 hover:border-gold/60">
            {t('close')} ×
          </button>
        </div>
        <div className="overflow-y-auto px-4 py-4">{children}</div>
      </div>
    </div>
  )
}
