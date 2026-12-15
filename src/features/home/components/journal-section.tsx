import Link from 'next/link'

const resources = [
  {
    icon: 'users',
    title: 'Jejaring & Kolaborasi',
    description:
      'Bekerja bersama Rerasan Gunung Kidul, KKN, serta sanggar tani & mural untuk merawat harmoni desa.',
    href: '#jejaring',
    iconColor: '#4B8BA8',
    iconBg: '#E8F5FA',
  },
  {
    icon: 'file',
    title: 'Laporan & Akuntabilitas',
    description:
      'Keterbukaan donasi, laporan kegiatan tangki air darurat, dan pembangunan fisik lahan seluas 1.530 m².',
    href: '#laporan',
    iconColor: '#D95B32',
    iconBg: '#FFF0E8',
  },
  {
    icon: 'book',
    title: 'Jurnal & Catatan Rasa',
    description:
      'Refleksi batin tentang makna “Bungah”, restu tetua “Ngremboko”, dan dinamika kehidupan warga karst.',
    href: '#jurnal',
    iconColor: '#315C43',
    iconBg: '#F8F7C9',
  },
]

function ResourceIcon({ type }: { type: string }) {
  if (type === 'users') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="7" r="3.2" />
        <path d="M5 21v-2.2a4.8 4.8 0 0 1 4.8-4.8h4.4a4.8 4.8 0 0 1 4.8 4.8V21" />
      </svg>
    )
  }

  if (type === 'file') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V5a1.5 1.5 0 0 1 1-1.5Z" />
        <path d="M14 3.5V9h5" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 7.5C9.5 5.5 6.5 5 3 5.8v14c3.5-.8 6.5-.3 9 1.7" />
      <path d="M12 7.5c2.5-2 5.5-2.5 9-1.7v14c-3.5-.8-6.5-.3-9 1.7" />
      <path d="M12 7.5v14" />
    </svg>
  )
}

export default function JournalSection() {
  return (
    <section
      id="informasi"
      className="relative overflow-hidden bg-[#FAF9F6] px-6 pt-16 pb-12 md:px-12 md:pt-20 md:pb-16 lg:px-20"
    >
      <div className="mx-auto grid max-w-[1500px] gap-6 md:grid-cols-3">
        {resources.map((resource) => (
          <article
            key={resource.title}
            className="rounded-[25px] border border-[#EEEEEE] bg-white p-6 shadow-[0_3px_12px_rgba(0,0,0,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-md md:p-7"
          >
            {/* IKON */}
            <div
              className="mb-6 flex h-[50px] w-[50px] items-center justify-center rounded-[15px]"
              style={{
                backgroundColor: resource.iconBg,
                color: resource.iconColor,
              }}
            >
              <ResourceIcon type={resource.icon} />
            </div>

            {/* JUDUL */}
            <h3 className="mb-3 font-[family-name:var(--font-baloo)] text-lg leading-tight font-extrabold text-[#004735]">
              {resource.title}
            </h3>

            {/* DESKRIPSI */}
            <p className="min-h-[55px] font-[family-name:var(--font-nunito)] text-sm leading-[1.7] text-[#858585]">
              {resource.description}
            </p>

            {/* LINK */}
            <div className="mt-5 border-t border-[#F1F0EC] pt-4">
              <Link
                href={resource.href}
                className="inline-flex items-center gap-2 font-[family-name:var(--font-nunito)] text-sm font-extrabold text-[#D94B1B] transition-colors hover:text-[#004735]"
              >
                Lihat Selengkapnya
                <span className="text-lg" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
