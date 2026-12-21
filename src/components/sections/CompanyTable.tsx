import { COMPANY_OVERVIEW } from '@/constants/site'

export default function CompanyTable() {
  return (
    <dl className="border-t-2 border-ink">
      {COMPANY_OVERVIEW.map((item) => (
        <div
          key={item.label}
          className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
        >
          <dt className="text-sm font-semibold">{item.label}</dt>
          <dd className="text-sm text-steel sm:text-[15px] sm:text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
