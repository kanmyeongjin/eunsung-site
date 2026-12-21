import { CONTENT, type Locale } from '@/content/site'

export default function CompanyTable({ locale }: { locale: Locale }) {
  return (
    <dl className="border-t-2 border-ink">
      {CONTENT[locale].overview.map((item) => (
        <div key={item.label} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt className="text-sm font-semibold">{item.label}</dt>
          <dd className="text-sm text-steel sm:text-[15px] sm:text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
