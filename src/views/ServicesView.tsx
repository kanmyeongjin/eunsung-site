import PageTitle from '@/components/sections/PageTitle'
import { CONTENT, type Locale } from '@/content/site'

export default function ServicesView({ locale }: { locale: Locale }) {
  const t = CONTENT[locale]
  const p = t.servicesPage
  return (
    <div lang={locale}>
      <PageTitle title={p.title} description={p.description} />

      <nav aria-label={p.jumpLabel} className="border-b border-rule">
        <ul className="mx-auto flex max-w-6xl gap-8 overflow-x-auto px-5 md:px-8">
          {t.services.map((service) => (
            <li key={service.id}>
              <a href={`#${service.id}`} className="block whitespace-nowrap py-4 text-[15px] text-steel hover:text-ink">
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {t.services.map((service) => (
          <section
            key={service.id}
            id={service.id}
            className="grid gap-8 border-b border-rule py-16 last:border-b-0 md:grid-cols-[16rem_1fr] md:gap-16 md:py-20"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{service.title}</h2>
              <p className="mt-2 text-steel">{service.subtitle}</p>
            </div>
            <div>
              {service.paragraphs.map((para) => (
                <p key={para} className="mb-4 max-w-2xl text-[16px] leading-relaxed">
                  {para}
                </p>
              ))}
              <h3 className="mt-10 text-sm font-semibold text-steel">{p.scopeHeading}</h3>
              <ul className="mt-3 grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
                {service.scope.map((item) => (
                  <li key={item} className="border-b border-rule py-3 text-[15px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
