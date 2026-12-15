import Image from 'next/image'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[700px] overflow-hidden bg-[#004735] text-white">
      {/* ORNAMEN KONTUR TOPOGRAFI KIRI */}
      <svg
        className="pointer-events-none absolute top-[275px] -left-[145px] z-0 h-[700px] w-[570px] opacity-[0.2]"
        viewBox="0 0 570 650"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {Array.from({ length: 15 }, (_, i) => {
          const scale = 0.72 + i * 0.025

          return (
            <path
              key={i}
              d="
              M 35 75
              C 95 20 175 55 215 115
              C 255 175 325 150 355 220
              C 390 285 345 335 320 380
              C 285 445 350 485 295 535
              C 245 585 175 535 120 570
              C 55 605 0 550 5 485
              C 10 420 45 380 15 315
              C -15 245 0 190 25 145
              C 45 110 5 95 35 75
              Z
            "
              transform={`translate(210 325) scale(${scale}) translate(-210 -325)`}
              stroke="#B4D2C0"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          )
        })}
      </svg>

      {/* KONTEN UTAMA */}
      <div className="relative z-10 mx-auto grid min-h-[680px] max-w-[1150px] items-center gap-12 px-6 pt-16 pb-28 md:grid-cols-[1.05fr_0.95fr] md:px-8 lg:px-0">
        {/* KOLOM KIRI */}
        <div className="relative z-10 max-w-[680px]">
          {/* JUDUL */}
          <h1 className="font-[family-name:var(--font-baloo)] text-[42px] leading-[1.12] font-extrabold tracking-[-1px] sm:text-[50px] md:text-[58px] lg:text-[64px]">
            <span className="block">Nandur Bungah</span>

            <span className="flex flex-wrap items-center gap-3">
              untuk
              {/* IKON TANAMAN */}
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E84B16] sm:h-12 sm:w-12">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20v-8m0 3c-5 0-7-3-7-7 4 0 7 2 7 7Zm0-3c0-4 3-7 7-7 0 4-2 7-7 7Z" />
                </svg>
              </span>
              kehidupan
            </span>

            <span className="block">yang lestari.</span>
          </h1>

          {/* DESKRIPSI */}
          <p className="mt-7 max-w-[540px] font-[family-name:var(--font-nunito)] text-[16px] leading-[1.85] font-normal text-[#C6D8D0] sm:text-[18px]">
            Bermula dari celah tanah tandus mencari tanah, lahan berbatu 1.530
            m² di perbukitan karst Panggang justru &quot;mendatangi&quot; kami.
            Di sini, para tetua desa menyematkan restu doa:
            &quot;Ngremboko—tumbuh bersama warga.&quot;
          </p>

          {/* TOMBOL */}
          <Link
            href="#tentang-kami"
            className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#E84B16] px-7 py-3.5 font-[family-name:var(--font-nunito)] text-[16px] font-bold text-white transition-all duration-300 hover:bg-[#cf3d0d]"
          >
            Tentang Kami
            <span className="text-2xl leading-none" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        {/* KOLOM KANAN - FOTO */}
        <div className="relative z-10 mx-auto h-[300px] w-full max-w-[500px] sm:h-[360px] md:h-[410px]">
          <div className="relative h-full w-full overflow-hidden rounded-[28px]">
            <Image
              src="/images/hero/foto-padepokan.png"
              alt="Padepokan Tompak Watu"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* ORNAMEN BAMBU KANAN */}
      <svg
        className="pointer-events-none absolute right-0 bottom-8 z-[5] hidden h-[390px] w-[360px] opacity-20 md:block"
        viewBox="0 0 360 390"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="#82B49B" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M285 390 Q265 300 270 210 Q268 120 310 15" />
          <path d="M270 390 Q245 300 215 220 Q190 145 155 85" />
          <path d="M270 245 Q225 205 195 155" />
          <path d="M275 190 Q315 155 340 105" />
          <path d="M260 300 Q220 280 190 250" />
        </g>

        <g stroke="#82B49B" strokeWidth="1.5" fill="none">
          <path d="M263 310 Q278 307 288 310" />
          <path d="M263 225 Q278 221 286 225" />
          <path d="M265 145 Q280 141 290 145" />
          <path d="M235 310 Q250 305 260 308" />
          <path d="M205 225 Q220 220 230 225" />
        </g>

        <g stroke="#82B49B" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path d="M115 390 Q110 325 105 260 Q100 205 80 145" />
          <path d="M125 390 Q140 325 150 270 Q160 215 180 175" />
          <path d="M105 270 Q65 240 35 215" />
          <path d="M110 230 Q140 200 155 175" />
          <path d="M125 320 Q80 295 55 270" />
          <path d="M145 285 Q180 260 205 245" />
        </g>

        <g fill="#82B49B">
          <path d="M310 20 Q330 -2 360 -5 Q345 20 310 20Z" />
          <path d="M310 25 Q290 2 295 -18 Q315 0 310 25Z" />
          <path d="M320 40 Q345 22 365 25 Q345 45 320 40Z" />
          <path d="M340 110 Q350 75 365 62 Q363 95 340 110Z" />
          <path d="M340 110 Q365 90 380 95 Q365 115 340 110Z" />
          <path d="M330 95 Q310 65 315 45 Q335 68 330 95Z" />
          <path d="M340 175 Q365 150 380 155 Q360 180 340 175Z" />
          <path d="M335 170 Q320 140 330 120 Q345 145 335 170Z" />
          <path d="M215 155 Q180 130 165 105 Q205 115 215 155Z" />
          <path d="M205 155 Q225 115 245 105 Q240 140 205 155Z" />
          <path d="M195 160 Q160 160 140 140 Q175 135 195 160Z" />
          <path d="M195 245 Q160 225 145 200 Q180 210 195 245Z" />
          <path d="M195 240 Q210 200 230 190 Q225 225 195 240Z" />
          <path d="M265 300 Q230 280 215 255 Q250 265 265 300Z" />
          <path d="M275 320 Q305 285 330 285 Q310 315 275 320Z" />
          <path d="M280 350 Q245 335 230 310 Q265 320 280 350Z" />
          <path d="M290 365 Q320 335 350 345 Q325 370 290 365Z" />
        </g>

        <g fill="#82B49B">
          <path d="M80 145 Q55 115 60 90 Q85 115 80 145Z" />
          <path d="M80 145 Q45 130 30 105 Q65 115 80 145Z" />
          <path d="M85 140 Q95 105 115 95 Q110 125 85 140Z" />
          <path d="M45 220 Q15 200 0 175 Q30 185 45 220Z" />
          <path d="M45 215 Q55 185 75 175 Q70 205 45 215Z" />
          <path d="M65 240 Q30 235 10 215 Q45 215 65 240Z" />
          <path d="M105 230 Q80 200 85 180 Q110 200 105 230Z" />
          <path d="M110 225 Q125 190 145 185 Q135 215 110 225Z" />
          <path d="M155 180 Q140 145 150 125 Q170 155 155 180Z" />
          <path d="M155 180 Q180 150 205 150 Q185 180 155 180Z" />
          <path d="M110 300 Q80 280 70 255 Q100 265 110 300Z" />
          <path d="M115 300 Q130 270 150 260 Q145 290 115 300Z" />
          <path d="M120 340 Q85 325 70 300 Q105 310 120 340Z" />
          <path d="M130 345 Q155 315 180 315 Q160 340 130 345Z" />
          <path d="M100 370 Q70 355 55 330 Q90 340 100 370Z" />
          <path d="M125 375 Q145 350 170 350 Q150 375 125 375Z" />
        </g>
      </svg>

      {/* LAPISAN HIJAU ZIG-ZAG */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-20 h-12 w-full"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 35 L45 10 L90 38 L145 15 L195 40 L250 12 L305 38 L360 15 L415 40 L470 12 L525 38 L580 15 L635 40 L690 12 L745 38 L800 15 L855 40 L910 12 L965 38 L1020 15 L1075 40 L1130 12 L1185 38 L1240 15 L1295 40 L1350 12 L1400 38 L1440 18 V60 H0 Z"
          fill="#185B49"
        />
      </svg>

      {/* ZIG-ZAG KREM BAWAH */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-30 h-8 w-full md:h-10"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 15L30 35L65 12L100 32L135 8L175 34L215 13L250 35L285 9L325 32L365 12L405 35L445 10L485 33L525 12L565 35L605 8L645 33L685 12L725 35L765 10L805 33L845 12L885 35L925 9L965 33L1005 12L1045 35L1085 9L1125 33L1165 12L1205 35L1245 10L1285 33L1325 12L1365 35L1405 10L1440 30V40H0V15Z"
          fill="#FAF9F6"
        />
      </svg>
    </section>
  )
}
