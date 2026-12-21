import PageTitle from '@/components/sections/PageTitle'
import Contact from '@/components/sections/Contact'
import { CONTENT, type Locale } from '@/content/site'

export default function ContactView({ locale }: { locale: Locale }) {
  const c = CONTENT[locale].contact
  return (
    <div lang={locale}>
      <PageTitle title={c.title} description={c.description} />
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <Contact locale={locale} />
        <div>
          <h2 className="text-xl font-bold">{c.tipsHeading}</h2>
          <ul className="mt-6 border-t-2 border-ink">
            {c.tips.map((item) => (
              <li key={item} className="border-b border-rule py-4 text-[15px]">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-steel">{c.emailNote}</p>
        </div>
      </section>
    </div>
  )
}
