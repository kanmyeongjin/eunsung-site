import { COMPANY, CONTENT, type Locale } from '@/content/site'

export default function Contact({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]
  const l = t.contact.labels
  return (
    <div>
      <p className="text-sm text-steel">{l.main}</p>
      <a href={`tel:${COMPANY.phoneIntl}`} className="mt-1 block text-3xl font-bold tracking-tight hover:text-fire md:text-4xl">
        {t.phone}
      </a>
      <p className="mt-2 text-sm text-steel">{t.hours}</p>
      <dl className="mt-8 space-y-3 text-[15px]">
        <div className="flex gap-4">
          <dt className="w-16 flex-shrink-0 text-steel">{l.fax}</dt>
          <dd>{t.fax}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-16 flex-shrink-0 text-steel">{l.email}</dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`} className="underline decoration-rule underline-offset-4 hover:decoration-fire">
              {COMPANY.email}
            </a>
          </dd>
        </div>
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
