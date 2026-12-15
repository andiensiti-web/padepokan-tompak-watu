'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const leftLinks = [
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Kegiatan Kami', href: '#kegiatan' },
  { label: 'Jejaring', href: '#jejaring' },
]

const rightLinks = [
  { label: 'Seni', href: '#seni' },
  { label: 'Laporan', href: '#laporan' },
  { label: 'Jurnal', href: '#jurnal' },
]

const allLinks = [...leftLinks, ...rightLinks]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="relative z-50 bg-[#004735] px-6 text-white">
      <nav className="mx-auto flex max-w-[1150px] items-center justify-between border-b border-white/10 py-3 md:grid md:grid-cols-[1fr_auto_1fr] md:py-4">
        {/* LOGO */}
        <Link
          href="/"
          aria-label="Padepokan Tompak Watu"
          className="flex shrink-0 items-center justify-center md:col-start-2"
        >
          <Image
            src="/images/logo/logo-tompak-watu.png"
            alt="Logo Padepokan Tompak Watu"
            width={100}
            height={100}
            priority
            className="h-[54px] w-[54px] object-contain brightness-0 invert md:h-[65px] md:w-[65px]"
          />
        </Link>

        {/* MENU KIRI - DESKTOP */}
        <div className="hidden items-center gap-6 md:col-start-1 md:row-start-1 md:flex">
          {leftLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-[family-name:var(--font-nunito)] text-xs font-semibold transition-colors hover:text-orange-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* MENU KANAN - DESKTOP */}
        <div className="hidden items-center justify-end gap-6 md:col-start-3 md:row-start-1 md:flex">
          {rightLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-[family-name:var(--font-nunito)] text-xs font-semibold transition-colors hover:text-orange-400"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* HAMBURGER BUTTON - MOBILE */}
        <button
          type="button"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-white/10 md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute top-full right-0 left-0 border-t border-white/10 bg-[#004735] px-6 py-4 shadow-lg md:hidden"
        >
          <div className="mx-auto flex max-w-[1150px] flex-col">
            {allLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-white/10 py-3 font-[family-name:var(--font-nunito)] text-sm font-semibold transition-colors last:border-b-0 hover:text-orange-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
