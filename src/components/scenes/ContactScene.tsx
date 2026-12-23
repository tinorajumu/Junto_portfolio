import { useState } from 'react'
import { aiDisclosure, contactEmail, credits } from '../../data/ai'
import { useLanguage } from '../../i18n/LanguageContext'

function buildBody(name: string, reply: string, message: string, lang: 'ja' | 'en') {
  const lines = [message.trim(), '', '---', `${lang === 'ja' ? 'お名前' : 'Name'}: ${name.trim() || '-'}`]
  if (reply.trim()) lines.push(`${lang === 'ja' ? '返信先' : 'Reply to'}: ${reply.trim()}`)
  return lines.join('\n')
}

export default function ContactScene() {
  const { lang, t, pick } = useLanguage()
  const [name, setName] = useState('')
  const [reply, setReply] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [hint, setHint] = useState('')

  const subjectText = subject.trim() || (lang === 'ja' ? 'ポートフォリオを見ました' : 'About your portfolio')

  const gmailUrl = () =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(buildBody(name, reply, message, lang))}`
  const mailtoUrl = () =>
    `mailto:${contactEmail}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(buildBody(name, reply, message, lang))}`

  const guard = () => {
    if (!message.trim()) {
      setHint(t('contactNeedMessage'))
      return false
    }
    setHint('')
    return true
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setHint(t('contactCopied'))
    } catch {
      setHint(contactEmail)
    }
  }

  const field =
    'w-full rounded-sm border border-rig-border bg-rig-panelStrong px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:border-gold focus:outline-none'

  return (
    <div className="h-full overflow-y-auto px-6 py-10 sm:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="font-display text-xs tracking-[0.3em] text-gold">{t('contactSceneLabel')}</p>

        <h2 className="mt-2 font-display text-3xl font-bold text-white">{t('contactTitle')}</h2>
        <p className="mt-3 text-sm text-gray-300">
          {t('contactEmail')}:{' '}
          <a href={`mailto:${contactEmail}`} className="font-semibold text-gold hover:underline">
            {contactEmail}
          </a>{' '}
          <button onClick={copy} className="ml-2 rounded-sm border border-rig-border px-2 py-0.5 text-[11px] text-gray-300 hover:border-gold/60">
            {t('contactCopy')}
          </button>
        </p>

        <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder={t('contactName')} maxLength={60} autoComplete="name" />
            <input className={field} value={reply} onChange={(e) => setReply(e.target.value)} placeholder={t('contactReply')} maxLength={120} type="email" autoComplete="email" />
          </div>
          <input className={field} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={t('contactSubject')} maxLength={100} />
          <textarea className={`${field} h-36 resize-y`} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t('contactMessage')} maxLength={3000} />
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={gmailUrl()}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                if (!guard()) e.preventDefault()
              }}
              className="rounded-sm bg-gold px-4 py-2 text-xs font-semibold text-black hover:bg-gold/80"
            >
              {t('contactGmail')} ↗
            </a>
            <a
              href={mailtoUrl()}
              onClick={(e) => {
                if (!guard()) e.preventDefault()
              }}
              className="rounded-sm border border-gold/50 px-4 py-2 text-xs font-semibold text-gold hover:bg-gold/10"
            >
              {t('contactMailto')}
            </a>
            {hint && <span className="text-xs text-gold">{hint}</span>}
          </div>
          <p className="text-[11px] text-gray-500">{t('contactFormNote')}</p>
        </form>

        <h2 className="mt-12 font-display text-3xl font-bold text-white">{pick({ ja: 'AIの使い方とクレジット', en: 'AI use & credits' })}</h2>
        <p className="mt-2 text-sm text-gray-400">
          {pick({
            ja: 'このサイトでAIがどこに使われているか、使っている素材やライブラリを、隠さず書いておきます。',
            en: 'Where AI is used on this site, and which materials and libraries it depends on — stated openly.',
          })}
        </p>

        <div className="mt-4 space-y-3">
          {aiDisclosure.map((item) => (
            <div key={item.title.en} className="rig-panel rounded-sm border p-4">
              <p className="font-display text-sm font-semibold text-white">{pick(item.title)}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-300">{pick(item.body)}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-8 font-display text-sm tracking-widest text-gray-500">CREDITS / LICENSES</h3>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
          {credits.map((c) => (
            <li key={c.name} className="rig-panel rounded-sm border p-3">
              <a href={c.url} target="_blank" rel="noreferrer" className="font-semibold text-gold hover:underline">
                {c.name} ↗
              </a>
              <p className="mt-0.5 text-gray-400">
                {pick(c.use)} · {c.license}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[11px] text-gray-600">© Junto Murai</p>
      </div>
    </div>
  )
}
