const teamMembers = [
  {
    initials: 'NJ',
    name: 'Nina (NAPIESV)',
    role: 'Penjaga Gagasan & Jurnal',
    description:
      'Menangkap celetukan awal dan merawat rasa Bungah menjadi ruang nyata bersama warga.',
    color: '#004735',
    initialsColor: '#F4D936',
  },
  {
    initials: 'MS',
    name: 'Mas Sur',
    role: 'Koordinator Lapangan',
    description:
      'Putra Pak Suhartono yang memohon izin sesepuh "Ngremboko" dan mengawal pembangunan fisik.',
    color: '#9D2D16',
    initialsColor: '#FFFFFF',
  },
  {
    initials: 'MW',
    name: 'Mbak Wien',
    role: 'Warung & Kelompok Ibu',
    description:
      'Istri Mas Sur yang mengelola warung kecil serta wadah guyub pembuatan tempe dan anyaman.',
    color: '#E18400',
    initialsColor: '#FFFFFF',
  },
  {
    initials: 'UR',
    name: 'UR',
    role: 'Jejaring Konservasi',
    description:
      'Menghubungkan konservasi alam karst, mahasiswa KKN, serta program kepemudaan desa.',
    color: '#2862E8',
    initialsColor: '#FFFFFF',
  },
]

export default function TeamSection() {
  return (
    <section
      id="penggiat"
      className="relative bg-[#FAF9F6] px-6 pt-16 pb-20 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-[1120px]">
        {/* JUDUL SECTION */}
        <div className="mb-12 grid items-end gap-5 md:grid-cols-2">
          <div>
            <p className="mb-2 font-[family-name:var(--font-nunito)] text-xs font-extrabold tracking-[1.5px] text-[#D94B1B]">
              PENGGERAK RUANG BELAJAR
            </p>

            <h2 className="font-[family-name:var(--font-baloo)] text-3xl leading-tight font-extrabold text-[#004735] md:text-[30px]">
              Penggiat Tompak Watu
            </h2>
          </div>

          <p className="max-w-[460px] justify-self-end font-[family-name:var(--font-nunito)] text-sm leading-relaxed text-[#777777]">
            Orang-orang di balik keseharian, pendampingan warga, dan tumbuhnya
            ekosistem Padepokan Tompak Watu.
          </p>
        </div>

        {/* KARTU PENGGIAT */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.initials}
              className="rounded-[25px] border border-[#EAE8E2] bg-white p-5 text-center shadow-[0_4px_12px_rgba(0,0,0,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* AREA INISIAL */}
              <div
                className="relative flex h-[305px] items-center justify-center overflow-hidden rounded-t-full rounded-b-lg"
                style={{ backgroundColor: member.color }}
              >
                <span
                  className="font-[family-name:var(--font-baloo)] text-[42px] font-extrabold"
                  style={{ color: member.initialsColor }}
                >
                  {member.initials}
                </span>

                {/* LABEL PERAN */}
                <div className="absolute right-2 bottom-2 left-2 rounded-full bg-white/20 px-2 py-1.5">
                  <p className="font-[family-name:var(--font-nunito)] text-[10px] font-semibold text-white">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* IDENTITAS DAN DESKRIPSI */}
              <div className="pt-4 pb-3">
                <h3 className="mb-3 font-[family-name:var(--font-baloo)] text-[17px] leading-tight font-extrabold text-[#004735]">
                  {member.name}
                </h3>

                <p className="font-[family-name:var(--font-nunito)] text-xs leading-[1.7] text-[#777777]">
                  {member.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
