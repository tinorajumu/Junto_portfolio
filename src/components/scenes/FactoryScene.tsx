import AquariumFactory from '../factory/AquariumFactory'
import FeedingClicker from '../factory/FeedingClicker'
import GlowFish from '../shared/GlowFish'
import { usePortfolio } from '../../lib/PortfolioContext'
import { useLanguage } from '../../i18n/LanguageContext'
import { useReiVoice } from '../../lib/rei/useReiVoice'

export default function FactoryScene() {
  const { feedbackLog } = usePortfolio()
  const { t, lang } = useLanguage()
  const { current } = useReiVoice()

  return (
    <div className="relative h-full w-full">
      <div className="absolute left-1/2 top-3 z-10 -translate-x-1/2 text-center">
        <p className="font-display text-xs tracking-[0.3em] text-gold">{t('factorySceneLabel')}</p>
        <h2 className="font-display text-lg font-bold text-white">{t('factoryTitle')}</h2>
      </div>

      <FeedingClicker />
      <AquariumFactory />

      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex min-h-[3rem] justify-center px-4" aria-live="polite">
        {current && (
          <p className="max-w-xl rounded-md border border-gold/40 bg-black/70 px-4 py-2 text-center text-sm text-white shadow-lg backdrop-blur-sm">
            <span className="mr-2 font-display text-[10px] tracking-widest text-gold">{t('reiSays')}</span>
            {lang === 'ja' ? current.ja : current.en}
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {feedbackLog.slice(0, 6).map((fish, i) => (
          <GlowFish key={fish.id} fish={fish} seed={i + 1} />
        ))}
      </div>
    </div>
  )
}
