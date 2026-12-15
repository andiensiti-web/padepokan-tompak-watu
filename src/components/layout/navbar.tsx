import Image from 'next/image'
import Link from 'next/link'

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

export default function Navbar() {
  return (
    <header className="relative z-50 bg-[#004735] px-6 text-white">
      <nav className="mx-auto grid max-w-[1150px] grid-cols-[1fr_auto_1fr] items-center border-b border-white/10 py-3 sm:py-4">
        {/* MENU KIRI */}
        <div className="flex items-center gap-3 sm:gap-6">
          {leftLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-[family-name:var(--font-nunito)] text-[10px] font-semibold transition-colors hover:text-orange-400 sm:text-xs"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* LOGO TENGAH */}
        <Link
          href="/"
          aria-label="Padepokan Tompak Watu"
          className="flex shrink-0 items-center justify-center"
        >
          <Image
            src="/images/logo/logo-tompak-watu.png"
            alt="Logo Padepokan Tompak Watu"
            width={100}
            height={100}
            priority
            className="h-[54px] w-[54px] object-contain brightness-0 invert sm:h-[65px] sm:w-[65px]"
          />
        </Link>

        {/* MENU KANAN */}
        <div className="flex items-center justify-end gap-3 sm:gap-6">
          {rightLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-[family-name:var(--font-nunito)] text-[10px] font-semibold transition-colors hover:text-orange-400 sm:text-xs"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
