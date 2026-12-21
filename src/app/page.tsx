import Link from 'next/link'
import PipingDiagram from '@/components/sections/PipingDiagram'
import CompanyTable from '@/components/sections/CompanyTable'
import Contact from '@/components/sections/Contact'
import { SERVICE_DETAILS } from '@/constants/site'

export default function Home() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.05fr_1fr] md:px-8 md:py-24">
          <div>
            <h1 className="text-[2.1rem] font-bold leading-[1.25] tracking-tight md:text-5xl md:leading-[1.2]">
              건물 안의 소방과 설비,
              <br />
              시공으로 책임집니다
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-steel">
              주식회사 은성이앤지는 2012년부터 소방시설과 기계설비 공사를 해 온
              설비 시공 회사입니다.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/services/"
                className="inline-block bg-ink px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-fire"
              >
                사업분야 보기
              </Link>
              <Link
                href="#contact"
                className="text-[15px] font-medium underline decoration-rule underline-offset-4 hover:decoration-fire"
              >
                연락처
              </Link>
            </div>
          </div>
          <figure className="border border-rule bg-mist p-6 md:p-8">
            <PipingDiagram />
            <figcaption className="mt-4 text-xs text-steel">
              스프링클러 배관 계통 개념도
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">사업분야</h2>
          <Link
            href="/services/"
            className="text-[15px] text-steel underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-fire"
          >
            시공 범위 자세히 보기
          </Link>
        </div>
        <ul className="mt-10 border-t-2 border-ink">
          {SERVICE_DETAILS.map((service) => (
            <li
              key={service.id}
              className="grid gap-3 border-b border-rule py-8 md:grid-cols-[13rem_1fr_1fr] md:gap-10"
            >
              <div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-1 text-sm text-steel">{service.subtitle}</p>
              </div>
              <p className="text-[15px] leading-relaxed">{service.description}</p>
              <p className="text-sm leading-relaxed text-steel">
                {service.scope.slice(0, 3).join(', ')} 등
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">회사 정보</h2>
            <CompanyTable />
          </div>
          <div>
            <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">연락처</h2>
            <Contact />
          </div>
        </div>
      </section>
    </>
  )
}
