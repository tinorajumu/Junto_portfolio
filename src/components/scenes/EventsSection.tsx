import { useState } from 'react'
import { events, eventStatus, type PortfolioEvent } from '../../data/events'
import { useLanguage } from '../../i18n/LanguageContext'
import Modal from '../shared/Modal'

function statusBadge(status: ReturnType<typeof eventStatus>) {
  if (status === 'upcoming') return 'bg-gold/20 text-gold'
  if (status === 'ongoing') return 'bg-live/20 text-live'
  return 'bg-gray-500/20 text-gray-400'
}

function EventCard({ event, expanded, onOpen }: { event: PortfolioEvent; expanded: boolean; onOpen?: () => void }) {
  const { pick, t } = useLanguage()
  const status = eventStatus(event)
  const statusLabel = status === 'upcoming' ? t('eventUpcoming') : status === 'ongoing' ? t('eventOngoing') : t('eventEnded')
  const kindLabel = event.kind === 'online' ? t('eventOnline') : event.kind === 'offline' ? t('eventOffline') : `${t('eventOffline')} + ${t('eventOnline')}`

  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className={`rounded-sm px-2 py-0.5 font-semibold ${statusBadge(status)}`}>{statusLabel}</span>
        <span className="rounded-sm bg-bioluminescent/15 px-2 py-0.5 font-semibold text-bioluminescent">{kindLabel}</span>
        {event.booth && (
          <span className="rounded-sm bg-gold/15 px-2 py-0.5 font-semibold text-gold">
            {t('eventBooth')} {event.booth}
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-base font-semibold text-white">{pick(event.title)}</p>
      <p className="mt-1 text-xs text-gray-400">{pick(event.when)}</p>
    </>
  )

  if (!expanded) {
    return (
      <button onClick={onOpen} className="rig-panel w-full rounded-sm border p-4 text-left transition hover:border-gold/60">
        {body}
        <span className="mt-2 inline-block text-xs font-semibold text-gold">{t('eventDetail')}</span>
      </button>
    )
  }

  return (
    <div className="rig-panel rounded-sm border p-4">
      {body}
      <dl className="mt-3 space-y-1.5 text-xs text-gray-300">
        {event.venue && (
          <div className="flex gap-2">
            <dt className="w-12 shrink-0 text-gray-500">{t('eventVenue')}</dt>
            <dd>{pick(event.venue)}</dd>
          </div>
        )}
        {event.note && <p className="pt-1 text-gray-400">{pick(event.note)}</p>}
      </dl>
      <div className="mt-3 flex flex-wrap gap-2">
        {event.url && (
          <a href={event.url} target="_blank" rel="noreferrer" className="rounded-sm border border-gold/50 px-3 py-1.5 text-xs font-semibold text-gold hover:bg-gold/10">
            {t('eventOfficial')}
          </a>
        )}
      </div>
      {event.related && (
        <div className="mt-3">
          <p className="text-[11px] tracking-widest text-gray-500">{t('eventRelated')}</p>
          <ul className="mt-1 space-y-1 text-xs">
            {event.related.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer" className="text-gold hover:underline">
                  {pick(r.label)} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function EventsSection() {
  const { t } = useLanguage()
  const [open, setOpen] = useState<'all' | string | null>(null)
  const detail = open && open !== 'all' ? events.find((e) => e.id === open) : null

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-sm tracking-widest text-gray-500">{t('events')}</h2>
        {events.length > 0 && (
          <button onClick={() => setOpen('all')} className="rounded-sm border border-gold/50 px-3 py-1 text-xs font-semibold text-gold hover:bg-gold/10">
            {t('eventsOpenAll')}
          </button>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-500">{t('eventsNote')}</p>

      {events.length === 0 ? (
        <div className="mt-3 rig-panel rounded-sm border p-4 text-sm text-gray-500">{t('noEvents')}</div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {events.map((event) => (
            <EventCard key={event.id} event={event} expanded={false} onOpen={() => setOpen(event.id)} />
          ))}
        </div>
      )}

      {open === 'all' && (
        <Modal title={t('events')} onClose={() => setOpen(null)} wide>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {events.map((event) => (
              <EventCard key={event.id} event={event} expanded />
            ))}
          </div>
        </Modal>
      )}
      {detail && (
        <Modal title={t('events')} onClose={() => setOpen(null)}>
          <EventCard event={detail} expanded />
        </Modal>
      )}
    </div>
  )
}
