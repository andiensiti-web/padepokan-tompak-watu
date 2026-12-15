import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white px-6 py-10 md:px-12 md:py-14 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        {/* INFORMASI FOOTER */}
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          {/* LOGO DAN ALAMAT */}
          <div>
            <Link href="/" className="mb-3 inline-flex items-center gap-3">
              <Image
                src="/images/logo/logo footer.png"
                alt="Logo Padepokan Tompak Watu"
                width={60}
                height={60}
                className="h-[55px] w-[55px] object-contain"
              />

              <div className="flex flex-col leading-tight">
                <span className="font-[family-name:var(--font-nunito)] text-sm font-medium text-[#004735]">
                  Padepokan
                </span>
                <span className="font-[family-name:var(--font-baloo)] text-[23px] leading-none font-extrabold text-[#004735]">
                  Tompak Watu
                </span>
              </div>
            </Link>

            <p className="font-[family-name:var(--font-nunito)] text-xs text-[#888888]">
              XC6M+3CH, Dukuh Legundi, Girimulyo, Panggang, Gunungkidul, DIY
              55872
            </p>
          </div>

          {/* TOMBOL KONTAK */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#kontak"
              className="inline-flex items-center gap-2 rounded-full bg-[#E84B16] px-5 py-3 font-[family-name:var(--font-nunito)] text-xs font-bold text-white transition hover:bg-[#C83D13]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              Hubungi WhatsApp
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dusun+Legundi+Girimulyo+Panggang+Gunungkidul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#EAE8E2] bg-white px-5 py-3 font-[family-name:var(--font-nunito)] text-xs font-bold text-[#004735] transition hover:bg-[#F7F6F2]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Buka Google Maps
            </a>
          </div>
        </div>

        {/* GARIS PEMBATAS */}
        <div className="mt-8 border-t border-[#EAE8E2] pt-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-[family-name:var(--font-nunito)] text-xs text-[#999999]">
              © 2026 Padepokan Tompak Watu. Semua hak dilindungi undang-undang.
            </p>

            {/* MEDIA SOSIAL */}
            <div className="flex items-center gap-3">
              {/* INSTAGRAM */}
              <a
                href="#instagram"
                aria-label="Instagram Padepokan Tompak Watu"
                className="text-[#777777] transition hover:text-[#E84B16]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>

              {/* FACEBOOK */}
              <a
                href="#facebook"
                aria-label="Facebook Padepokan Tompak Watu"
                className="text-[#777777] transition hover:text-[#E84B16]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <circle cx="12" cy="12" r="11" fill="currentColor" />
                  <path
                    d="M13.5 21v-7.8h2.6l.4-3h-3V8.3c0-.9.3-1.5 1.5-1.5h1.6V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.5v3h2.7V21h3.3Z"
                    fill="white"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
