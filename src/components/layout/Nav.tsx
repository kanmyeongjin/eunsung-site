'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/constants/site'

type NavProps = {
  onLinkClick?: () => void
}

export default function Nav({ onLinkClick }: NavProps) {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, ''))

  return (
    <nav aria-label="주 메뉴">
      <ul className="flex flex-col md:flex-row md:gap-10">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onLinkClick}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`block py-3 text-[15px] md:py-0 ${
                isActive(item.href)
                  ? 'font-semibold text-ink md:underline md:decoration-fire md:decoration-2 md:underline-offset-[22px]'
                  : 'text-steel hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
