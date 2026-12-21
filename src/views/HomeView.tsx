import Link from 'next/link'
import PipingDiagram from '@/components/sections/PipingDiagram'
import CompanyTable from '@/components/sections/CompanyTable'
import Contact from '@/components/sections/Contact'
import { CONTENT, type Locale } from '@/content/site'
import { localePath } from '@/lib/locale'

export default function HomeView({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]
  const h = t.home
  return (
    <div lang={locale}>
      <section className="border-b border-rule">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_1fr] md:px-8 md:py-24">
          <div>
            <h1 className="text-[2.1rem] font-bold leading-[1.25] tracking-tight md:text-5xl md:leading-[1.2]">
              {h.headline[0]}
              <br />
              {h.headline[1]}
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-steel">{h.lead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href={localePath(locale, '/services/')}
                className="inline-block bg-ink px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-fire"
              >
                {h.primaryCta}
              </Link>
              <Link
                href={localePath(locale, '/contact/')}
                className="text-[15px] font-medium underline decoration-rule underline-offset-4 hover:decoration-fire"
              >
                {h.secondaryCta}
              </Link>
            </div>
          </div>
          <figure className="border border-rule bg-mist p-6 md:p-8">
            <PipingDiagram labels={h.diagram} title={h.diagramCaption} />
            <figcaption className="mt-4 text-xs text-steel">{h.diagramCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{h.servicesHeading}</h2>
          <Link
            href={localePath(locale, '/services/')}
            className="text-[15px] text-steel underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-fire"
          >
            {h.servicesMore}
          </Link>
        </div>
        <ul className="mt-10 border-t-2 border-ink">
          {t.services.map((service) => (
            <li key={service.id} className="grid gap-3 border-b border-rule py-8 md:grid-cols-[13rem_1fr_1fr] md:gap-10">
              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-1 text-sm text-steel">{service.subtitle}</p>
              </div>
              <p className="text-[15px] leading-relaxed">{service.paragraphs[0]}</p>
              <p className="text-sm leading-relaxed text-steel">
                {service.scope.slice(0, 3).join(', ')}
                {h.scopeSuffix}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">{h.infoHeading}</h2>
            <CompanyTable locale={locale} />
          </div>
          <div>
            <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">{h.contactHeading}</h2>
            <Contact locale={locale} />
          </div>
        </div>
      </section>
    </div>
  )
}
