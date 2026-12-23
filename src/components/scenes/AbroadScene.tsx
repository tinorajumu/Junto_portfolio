import { useState } from 'react'
import { abroadFacts, abroadPhotos } from '../../data/abroad'
import { useLanguage } from '../../i18n/LanguageContext'
import Modal from '../shared/Modal'

const BASE = import.meta.env.BASE_URL

function StatBar({ label, from, to }: { label: string; from: number; to: number }) {
  return (
    <div className="rig-panel rounded-sm border p-3">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-white">
        <span className="text-gray-500">{from}%</span>
        <span className="mx-2 text-gold">→</span>
        <span className="text-glow-gold text-gold">{to}%</span>
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-rig-panelStrong">
        <div className="h-full rounded-full bg-gold/80" style={{ width: `${to}%` }} />
      </div>
    </div>
  )
}

export default function AbroadScene() {
  const { t, pick } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const photo = openIndex === null ? null : abroadPhotos[openIndex]

  return (
    <div className="h-full overflow-y-auto px-6 py-10 sm:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="font-display text-xs tracking-[0.3em] text-gold">{t('abroadSceneLabel')}</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          {pick({ ja: 'アーカンソー留学の1年', en: 'A Year in Arkansas' })}
        </h2>
        <p className="mt-2 text-sm text-gray-400">{pick(abroadFacts.school)}</p>
        <p className="text-sm text-gold">{pick(abroadFacts.period)}</p>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-300">{pick(abroadFacts.intro)}</p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {abroadFacts.stats.map((s) => (
            <StatBar key={s.from + s.to} label={pick(s.label)} from={s.from} to={s.to} />
          ))}
        </div>

        <ul className="mt-6 space-y-2 text-sm text-gray-300">
          {abroadFacts.highlights.map((h, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-gold">▸</span>
              <span>{pick(h)}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 font-display text-sm tracking-widest text-gray-500">PHOTOS</h3>
        <div className="mt-3 columns-2 gap-3 sm:columns-3">
          {abroadPhotos.map((p, i) => (
            <button
              key={p.file}
              onClick={() => setOpenIndex(i)}
              className="group relative mb-3 block w-full overflow-hidden rounded-sm border border-rig-border text-left hover:border-gold/60"
            >
              <img
                src={`${BASE}abroad/thumb/${p.file}.webp`}
                alt={pick(p.caption)}
                loading="lazy"
                decoding="async"
                className="w-full transition duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {photo && openIndex !== null && (
        <Modal title={`PHOTO ${openIndex + 1} / ${abroadPhotos.length}`} onClose={() => setOpenIndex(null)} wide>
          <img src={`${BASE}abroad/${photo.file}.webp`} alt={pick(photo.caption)} className="mx-auto max-h-[65vh] rounded-sm" />
          <p className="mt-3 text-center text-sm text-gray-300">{pick(photo.caption)}</p>
          <div className="mt-3 flex justify-center gap-3">
            <button
              onClick={() => setOpenIndex((openIndex + abroadPhotos.length - 1) % abroadPhotos.length)}
              className="rounded-sm border border-rig-border px-4 py-1.5 text-xs text-gray-300 hover:border-gold/60"
            >
              ←
            </button>
            <button
              onClick={() => setOpenIndex((openIndex + 1) % abroadPhotos.length)}
              className="rounded-sm border border-rig-border px-4 py-1.5 text-xs text-gray-300 hover:border-gold/60"
            >
              →
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
