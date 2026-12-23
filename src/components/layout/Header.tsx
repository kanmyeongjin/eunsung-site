'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { LOGO_SRC } from '@/content/logo'
import { CONTENT } from '@/content/site'
import { basePath, localeFromPath, localePath, switchPath } from '@/lib/locale'

export default function Header() {
  const pathname = usePathname()
  const locale = localeFromPath(pathname)
  const t = CONTENT[locale]
  const current = basePath(pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const langSwitch = (
    <Link
      href={switchPath(pathname)}
      onClick={closeMenu}
      aria-label={t.langSwitchLabel}
      className="flex items-center gap-1.5 text-[13px] font-medium"
    >
      <span lang="ko" className={locale === 'ko' ? 'text-ink' : 'text-steel/60'}>KO</span>
      <span aria-hidden="true" className="text-rule">/</span>
      <span lang="en" className={locale === 'en' ? 'text-ink' : 'text-steel/60'}>EN</span>
    </Link>
  )

  const links = (mobile: boolean) =>
    t.nav.map((item) => {
      const active = current === item.path
      return (
        <li key={item.path}>
          <Link
            href={localePath(locale, item.path)}
            onClick={closeMenu}
            aria-current={active ? 'page' : undefined}
            className={
              mobile
                ? `block py-3 text-[15px] ${active ? 'font-semibold text-ink' : 'text-steel'}`
                : `text-[15px] ${active ? 'font-semibold text-ink underline decoration-fire decoration-2 underline-offset-[22px]' : 'text-steel hover:text-ink'}`
            }
          >
            {item.label}
          </Link>
        </li>
      )
    })

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href={localePath(locale, '/')} className="flex items-center gap-3" onClick={closeMenu}>
          <Image src={LOGO_SRC} alt="" width={160} height={40} loading="eager" className="h-6 w-auto md:h-7" />
          <span className="text-[15px] font-semibold tracking-tight text-ink">{t.legalName}</span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <nav aria-label="Main">
            <ul className="flex gap-10">{links(false)}</ul>
          </nav>
          <span aria-hidden="true" className="h-4 w-px bg-rule" />
          {langSwitch}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {langSwitch}
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition-transform ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition-transform ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-rule bg-white md:hidden">
          <nav aria-label="Main" className="mx-auto max-w-6xl px-5 py-4">
            <ul>{links(true)}</ul>
          </nav>
        </div>
      )}
    </header>
  )
}
