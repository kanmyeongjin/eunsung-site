import Image from 'next/image'
import PageTitle from '@/components/sections/PageTitle'
import CompanyTable from '@/components/sections/CompanyTable'
import Contact from '@/components/sections/Contact'
import { CONTENT, type Locale } from '@/content/site'

export default function AboutView({ locale }: { locale: Locale }) {
  const a = CONTENT[locale].about
  return (
    <div lang={locale}>
      <PageTitle title={a.title} description={a.description} />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{a.greetingHeading}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-[15rem_1fr] md:gap-16">
          <figure>
            <Image src="/images/ceo.jpg" alt={a.photoAlt} width={600} height={800} className="h-auto w-48 md:w-full" />
            <figcaption className="mt-3 text-sm text-steel">{a.photoCaption}</figcaption>
          </figure>
          <div className="max-w-2xl">
            <p className="whitespace-pre-line text-[16px] leading-[1.9]">{a.greeting}</p>
            <p className="mt-10 font-semibold">{a.signature}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">{a.overviewHeading}</h2>
          <div className="max-w-3xl">
            <CompanyTable locale={locale} />
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">{a.locationHeading}</h2>
          <Contact locale={locale} />
        </div>
      </section>
    </div>
  )
}
