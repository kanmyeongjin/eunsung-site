import PageTitle from '@/components/sections/PageTitle'
import { SERVICE_DETAILS } from '@/constants/site'

export default function ServicesPage() {
  return (
    <>
      <PageTitle
        title="사업분야"
        description="소방설비, 기계설비, 위생설비 공사를 시공합니다."
      />

      <nav aria-label="사업분야 바로가기" className="border-b border-rule">
        <ul className="mx-auto flex max-w-6xl gap-8 overflow-x-auto px-5 md:px-8">
          {SERVICE_DETAILS.map((service) => (
            <li key={service.id}>
              <a
                href={`#${service.id}`}
                className="block whitespace-nowrap py-4 text-[15px] text-steel hover:text-ink"
              >
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {SERVICE_DETAILS.map((service) => (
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
              <p className="max-w-2xl text-[16px] leading-relaxed">{service.description}</p>
              <h3 className="mt-10 text-sm font-semibold text-steel">시공 범위</h3>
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
    </>
  )
}
