'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { COMPANY } from '@/constants/site'
import Nav from './Nav'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <Image
            src="/images/logo.png"
            alt=""
            width={160}
            height={40}
            priority
            className="h-6 w-auto md:h-7"
          />
          <span className="text-[15px] font-semibold tracking-tight text-ink">
            {COMPANY.legalName}
          </span>
        </Link>

        <div className="hidden md:block">
          <Nav />
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition-transform ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition-transform ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-rule bg-white md:hidden">
          <div className="mx-auto max-w-6xl px-5 py-4">
            <Nav onLinkClick={closeMenu} />
          </div>
        </div>
      )}
    </header>
  )
}
