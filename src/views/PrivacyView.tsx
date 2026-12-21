import PageTitle from '@/components/sections/PageTitle'
import { CONTENT, type Locale } from '@/content/site'

export default function PrivacyView({ locale }: { locale: Locale }) {
  const p = CONTENT[locale].privacy
  return (
    <div lang={locale}>
      <PageTitle title={p.title} description={p.description} />
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        {p.sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-lg font-bold">{section.title}</h2>
            <p className="mt-3 text-[15px] leading-[1.85]">{section.body}</p>
          </section>
        ))}
        <section className="mb-10">
          <h2 className="text-lg font-bold">{p.officerHeading}</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-[7rem_1fr]">
            {p.officer.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-steel">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <p className="border-t border-rule pt-6 text-sm text-steel">{p.effective}</p>
      </article>
    </div>
  )
}
