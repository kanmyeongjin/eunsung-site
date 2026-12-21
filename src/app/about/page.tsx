import Image from 'next/image'
import PageTitle from '@/components/sections/PageTitle'
import CompanyTable from '@/components/sections/CompanyTable'
import Contact from '@/components/sections/Contact'
import { CEO_GREETING, COMPANY } from '@/constants/site'

export default function AboutPage() {
  return (
    <>
      <PageTitle title="회사소개" description="주식회사 은성이앤지의 인사말과 회사 정보입니다." />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">대표 인사말</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-[15rem_1fr] md:gap-16">
          <figure>
            <Image
              src="/images/ceo.jpg"
              alt={`${COMPANY.legalName} 대표이사 ${COMPANY.ceo}`}
              width={600}
              height={800}
              className="h-auto w-48 md:w-full"
            />
            <figcaption className="mt-3 text-sm text-steel">대표이사 {COMPANY.ceo}</figcaption>
          </figure>
          <div className="max-w-2xl">
            <p className="whitespace-pre-line text-[16px] leading-[1.9]">{CEO_GREETING}</p>
            <p className="mt-10 font-semibold">
              {COMPANY.legalName} 대표이사 {COMPANY.ceo}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">회사 개요</h2>
          <div className="max-w-3xl">
            <CompanyTable />
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">오시는 길</h2>
          <Contact />
        </div>
      </section>
    </>
  )
}
