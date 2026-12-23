import { profileJa, profileEn, hobby } from '../../data/profile'
import { snsLinks, pixelBloom, works } from '../../data/links'
import { usePortfolio } from '../../lib/PortfolioContext'
import { useLanguage } from '../../i18n/LanguageContext'
import EventsSection from './EventsSection'

function ExternalLink({ url, children, strong = false }: { url: string; children: React.ReactNode; strong?: boolean }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={`rounded-sm border px-4 py-2 text-xs font-semibold ${
        strong ? 'border-gold bg-gold/10 text-gold hover:bg-gold/20' : 'border-gold/50 text-gold hover:bg-gold/10'
      }`}
    >
      {children}
    </a>
  )
}

export default function ProfileScene() {
  const { setActiveScene } = usePortfolio()
  const { lang, t, pick } = useLanguage()
  const profile = lang === 'ja' ? profileJa : profileEn

  return (
    <div className="h-full overflow-y-auto px-6 py-10 sm:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-xs tracking-[0.3em] text-gold">{t('profileScenelabel')}</p>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
          <img
            src={profile.photo}
            alt={profile.name}
            data-egg="avatar"
            className="h-28 w-28 shrink-0 rounded-md border border-rig-border object-cover sm:h-32 sm:w-32"
          />
          <div>
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
              {profile.name}
              <span className="ml-3 text-lg font-normal text-gray-500">{profile.nameJa}</span>
            </h1>
            <p className="mt-2 inline-block rounded-sm border border-gold/60 bg-gold/10 px-2.5 py-0.5 font-display text-xs font-semibold tracking-wider text-gold">
              {profile.role}
            </p>
            <p className="mt-2 text-sm text-gray-400">{profile.affiliation}</p>
            <p className="mt-3 text-glow-gold font-display text-xl text-gold">{profile.tagline}</p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-sm leading-relaxed text-gray-300">
          {profile.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <h2 className="mt-10 font-display text-sm tracking-widest text-gray-500">{t('skillStack')}</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {profile.skills.map((skill) => (
            <div key={skill.label} className="rig-panel rounded-sm border p-3">
              <p className="font-display text-sm font-semibold text-white">{skill.label}</p>
              <p className="mt-1 text-xs text-gray-400">{skill.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 inline-flex items-center gap-3 rig-panel rounded-sm border p-2">
          <img src={hobby.photo} alt={hobby.captionJa} className="h-16 w-16 rounded-sm object-cover" />
          <span className="pr-2 text-xs text-gray-400">{lang === 'ja' ? hobby.captionJa : hobby.captionEn}</span>
        </div>

        <h2 className="mt-10 font-display text-sm tracking-widest text-gray-500">{t('pixelBloomTitle')}</h2>
        <div className="mt-3 rig-panel rounded-sm border border-gold/30 p-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-xl font-bold text-white">{pixelBloom.name}</p>
            <p className="text-xs font-semibold text-gold">
              {t('roleLabel')}: {pick(pixelBloom.role)}
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-gray-300">{pick(pixelBloom.summary)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {pixelBloom.links.map((link) => (
              <ExternalLink key={link.id} url={link.url}>
                {link.label} ↗
              </ExternalLink>
            ))}
          </div>
        </div>

        <h2 className="mt-10 font-display text-sm tracking-widest text-gray-500">{t('worksTitle')}</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {works.map((work) => (
            <div key={work.id} className="rig-panel flex flex-col rounded-sm border p-4">
              <p className="font-display text-sm font-semibold text-white">{pick(work.title)}</p>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-gray-400">{pick(work.summary)}</p>
              <div className="mt-3">
                <ExternalLink url={work.url}>{pick(work.cta)}</ExternalLink>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-sm tracking-widest text-gray-500">{t('snsLinks')}</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {snsLinks.map((link) => (
            <ExternalLink key={link.id} url={link.url}>
              {link.label} ↗
            </ExternalLink>
          ))}
          <button
            onClick={() => setActiveScene('timeline')}
            className="rounded-sm bg-gold px-4 py-2 text-xs font-semibold text-black hover:bg-gold/80"
          >
            {t('viewTimeline')}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-gray-600">{t('youtrustNote')}</p>

        <EventsSection />
      </div>
    </div>
  )
}
