import { COMPANY, CONTENT, type Locale } from '@/content/site'

export default function Contact({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]
  const l = t.contact.labels
  return (
    <div>
      <p className="text-sm text-steel">{l.email}</p>
      <a href={`mailto:${COMPANY.email}`} className="mt-1 block break-all text-xl font-bold tracking-tight hover:text-fire md:text-2xl">
        {COMPANY.email}
      </a>
      <p className="mt-2 text-sm text-steel">{t.hours}</p>
      <dl className="mt-8 space-y-3 text-[15px]">
        <div className="flex gap-4">
          <dt className="w-16 flex-shrink-0 text-steel">{l.address}</dt>
          <dd>
            {t.address}
            <a
              href={COMPANY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm text-steel underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-fire"
            >
              {l.map}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  )
}
