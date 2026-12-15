import Image from 'next/image'

export default function AboutSection() {
  return (
    <section
      id="tentang-kami"
      className="bg-[#FAF9F6] px-6 py-20 text-[#004735] md:py-28"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        {/* FOTO KOMUNITAS */}
        <div className="relative mx-auto aspect-[1.05/1] w-full max-w-[430px] rounded-[28px] border-[7px] border-white shadow-[0_4px_12px_rgba(0,0,0,0.10)]">
          <div className="relative h-full w-full overflow-hidden rounded-[20px]">
            <Image
              src="/images/about/foto-komunitas.png"
              alt="Kebersamaan penggiat Padepokan Tompak Watu"
              fill
              sizes="(max-width: 768px) 100vw, 430px"
              className="object-cover"
            />
          </div>
        </div>

        {/* NARASI TENTANG KAMI */}
        <div className="max-w-[650px]">
          <p className="mb-3 font-[family-name:var(--font-nunito)] text-xs font-extrabold tracking-[1.5px] text-[#D94B1B]">
            TENTANG KAMI &amp; BERDIRINYA
          </p>

          <h2 className="mb-5 font-[family-name:var(--font-baloo)] text-3xl leading-[1.15] font-extrabold md:text-[34px]">
            Manifestasi di Atas Tanah Berbatu Seluas 1.530 m²
          </h2>

          <div className="space-y-5 font-[family-name:var(--font-nunito)] text-[14px] leading-[1.7] text-[#686868]">
            <p>
              Padepokan{' '}
              <strong className="text-[#444444]">“Tompak Watu”</strong>{' '}
              dimanifestasikan di atas tanah berbatu di Dukuh Legundi,
              Girimulyo, Kecamatan Panggang, Kabupaten Gunungkidul, Yogyakarta.
              Siapapun yang melihat atau mendengar ide pembangunan di atas lahan
              penuh batu seluas{' '}
              <strong className="text-[#444444]">1.530 m²</strong> mungkin akan
              terheran-heran.
            </p>

            <p>
              Namun bagaimanapun, pembangunan Tompak Watu terus berjalan dan
              perlahan mewujud sampai sekarang. Dengan latar belakang rentetan
              ‘kebetulan’ dan perjuangan komunitas desa mewujudkan visi untuk
              berdaya bersama, setiap batu dan jengkal tanahnya menjadi saksi
              tumbuhnya ruang belajar dan dialog lintas komunitas.
            </p>
          </div>

          {/* TOMBOL TENTANG KAMI */}
          <a
            href="#penggiat"
            className="mt-6 inline-flex items-center gap-4 rounded-full bg-[#E84B16] px-6 py-3 font-[family-name:var(--font-nunito)] text-sm font-extrabold text-white shadow-md transition hover:bg-[#C83D13]"
          >
            Tentang Kami
            <span className="text-lg" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
