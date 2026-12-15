const activities = [
  {
    title: 'Ruang Belajar & Retret Hening',
    description:
      'Pusat pelatihan keterampilan mandiri warga, dialog komunitas, serta penyelenggaraan Retret Sudhamala dan Sandhana Wellness Retreat untuk mengenali diri dan merawat harmoni jiwa-raga di bukit karst.',
    href: '#ruang-belajar',
  },
  {
    title: 'Pelatihan Bambu & Tempe Dusun',
    description:
      'Pelatihan kerajinan bambu dan pembuatan tempe berkembang dari memasok 3 warung menjadi 6 warung dalam 3 bulan. Menjadi ruang aman dan nyaman bagi ibu-ibu rumah tangga untuk saling bertukar cerita dan canda-tawa.',
    href: '#pelatihan-bambu',
  },
  {
    title: 'Distribusi Air Bersih & Konservasi',
    description:
      'Menyalurkan bantuan tangki air bersih darurat saat kemarau panjang ke rumah warga dan rumah ibadah di Legundi & Wintaos. Bersama Rerasan Gunung Kidul merawat Telaga Jurug Jero & Sumur serta 5.000 bibit alpukat.',
    href: '#konservasi',
  },
  {
    title: 'Pelatihan Sablon & Warung Warga',
    description:
      'Pelatihan sablon dan kegiatan olahraga bagi pemuda desa (Lounds & Wintaos). Di padepokan, bibit bahagia menyebar. Pak Suhartono sibuk kembali ngangon kambing, serta tumbuhnya warung Mas Sur & Mbak Wien.',
    href: '#sablon',
  },
]

const statistics = [
  {
    value: '1.530 m²',
    label: 'LAHAN KARST DIOLAH BERSAMA',
  },
  {
    value: '5.000',
    label: 'BIBIT POHON DIBAGIKAN GRATIS',
  },
  {
    value: '7',
    label: 'PADUKUHAN MENERIMA MANFAAT',
  },
]

export default function ActivitiesSection() {
  return (
    <section
      id="kegiatan"
      className="relative isolate overflow-hidden bg-[#FAF9F6]"
    >
      {/* AREA HIJAU */}
      <div className="relative bg-[#004735] px-6 pt-24 pb-24 text-white md:px-12 md:pt-28 md:pb-28 lg:px-20">
        {/* ZIGZAG KREM BAGIAN ATAS */}

        <svg
          className="pointer-events-none absolute top-0 left-0 z-20 h-12 w-full md:h-16"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* AKSEN HIJAU MUDA DI BELAKANG */}
          <path
            d="
              M0 0H1440V25
              L1400 43 L1350 20
              L1300 39 L1250 17
              L1200 42 L1150 19
              L1100 39 L1050 17
              L1000 43 L950 20
              L900 39 L850 17
              L800 42 L750 19
              L700 39 L650 17
              L600 43 L550 20
              L500 39 L450 17
              L400 42 L350 19
              L300 39 L250 17
              L200 43 L150 20
              L100 39 L50 17
              L0 40Z
            "
            fill="#185B49"
          />

          {/* BIDANG KREM UTAMA */}
          <path
            d="
              M0 0H1440V18
              L1410 32 L1370 15
              L1330 36 L1285 13
              L1245 31 L1200 14
              L1160 36 L1115 13
              L1075 32 L1030 15
              L990 35 L945 13
              L905 31 L860 14
              L820 36 L775 13
              L735 32 L690 15
              L650 35 L605 13
              L565 31 L520 14
              L480 36 L435 13
              L395 32 L350 15
              L310 35 L265 13
              L225 31 L180 14
              L140 36 L95 13
              L55 32 L0 15Z
            "
            fill="#FAF9F6"
          />
        </svg>

        {/* KONTEN UTAMA */}
        <div className="relative z-10 mx-auto max-w-[1120px]">
          {/* JUDUL SECTION */}
          <div className="mb-7 grid gap-4 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.15em] text-[#E7C94C]">
                KEGIATAN KAMI
              </p>

              <h2 className="font-[family-name:var(--font-baloo)] text-2xl leading-tight font-extrabold text-white md:text-3xl">
                Empat Gerakan Utama
              </h2>
            </div>

            <p className="max-w-[370px] text-xs leading-relaxed text-[#C6D8D0] md:justify-self-end">
              Mengimplementasikan filosofi Tandur Bungah di tanah berbatu untuk
              kesejahteraan bersama.
            </p>
          </div>

          {/* KARTU KEGIATAN */}
          <div className="grid gap-4 md:grid-cols-2">
            {activities.map((activity) => (
              <article
                key={activity.title}
                className="group rounded-2xl border border-white/10 bg-[#195D4B] p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-[#216A55] md:p-6"
              >
                <h3 className="mb-3 font-[family-name:var(--font-baloo)] text-base leading-snug font-bold text-white md:text-lg">
                  {activity.title}
                </h3>

                <p className="text-[11px] leading-[1.7] text-[#C6D8D0] md:text-xs">
                  {activity.description}
                </p>

                <a
                  href={activity.href}
                  className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold text-[#E7C94C] transition-colors hover:text-white"
                >
                  Lihat Selengkapnya
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>

          {/* PEMBATAS STATISTIK */}
          <div className="mt-10 border-t border-white/15 pt-7">
            <div className="grid grid-cols-3 gap-3 text-center">
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <p className="font-[family-name:var(--font-baloo)] text-2xl leading-tight font-extrabold text-[#E7C94C] md:text-4xl">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-[8px] leading-relaxed text-[#AFC8BD] md:text-[10px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ZIGZAG KREM BAGIAN BAWAH */}
        <svg
          className="pointer-events-none absolute bottom-0 left-0 z-20 h-12 w-full md:h-16"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* AKSEN HIJAU MUDA DI BELAKANG */}
          <path
            d="
        M0 35
        L45 17 L90 39
        L135 20 L180 43
        L225 17 L270 39
        L315 19 L360 42
        L405 17 L450 39
        L495 20 L540 43
        L585 17 L630 39
        L675 19 L720 42
        L765 17 L810 39
        L855 20 L900 43
        L945 17 L990 39
        L1035 19 L1080 42
        L1125 17 L1170 39
        L1215 20 L1260 43
        L1305 17 L1350 39
        L1395 20 L1440 35
        V60H0Z
        "
            fill="#185B49"
          />

          {/* BIDANG KREM UTAMA */}
          <path
            d="
        M0 40
        L45 27 L90 45
        L135 24 L180 47
        L225 29 L270 46
        L315 24 L360 47
        L405 28 L450 45
        L495 25 L540 47
        L585 29 L630 46
        L675 24 L720 47
        L765 28 L810 45
        L855 25 L900 47
        L945 29 L990 46
        L1035 24 L1080 47
        L1125 28 L1170 45
        L1215 25 L1260 47
        L1305 29 L1350 46
        L1395 24 L1440 40
        V60H0Z
        "
            fill="#FAF9F6"
          />
        </svg>
      </div>
    </section>
  )
}
