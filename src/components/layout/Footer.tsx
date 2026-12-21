'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { COMPANY, CONTENT } from '@/content/site'
import { localeFromPath, localePath } from '@/lib/locale'

export default function Footer() {
  const locale = localeFromPath(usePathname())
  const t = CONTENT[locale]
  const f = t.footer
  const other = CONTENT[locale === 'ko' ? 'en' : 'ko']

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <p className="text-base font-semibold text-white">
          {t.legalName}
          <span className="ml-2 font-normal text-white/60">{other.legalName}</span>
        </p>
        <dl className="mt-6 grid gap-x-10 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-white/45">{f.ceo}</dt>
          <dd>{t.ceo}</dd>
          <dt className="text-white/45">{f.businessNumber}</dt>
          <dd>{COMPANY.businessNumber}</dd>
          <dt className="text-white/45">{f.address}</dt>
          <dd>
            {t.address}
            <span className="block text-xs text-white/45">{other.address}</span>
          </dd>
          <dt className="text-white/45">{f.phoneFax}</dt>
          <dd>
            {t.phone} · {t.fax}
          </dd>
          <dt className="text-white/45">{f.hours}</dt>
          <dd>{t.hours}</dd>
          <dt className="text-white/45">{f.email}</dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white hover:underline">
              {COMPANY.email}
            </a>
          </dd>
        </dl>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>{COMPANY.copyright}</p>
          <Link href={localePath(locale, '/privacy/')} className="font-semibold text-white/70 hover:text-white">
            {f.privacy}
          </Link>
        </div>
      </div>
    </footer>
  )
}
