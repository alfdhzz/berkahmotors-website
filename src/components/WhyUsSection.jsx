import { BUSINESS_INFO, WHY_US_ITEMS } from '../data/workshop'
import { InstagramIcon, TikTokIcon } from './Icons'

export default function WhyUsSection() {
  const { social } = BUSINESS_INFO

  return (
    <section id="tentang-kami" className="border-t border-navy-950/10 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-navy-900" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel-500">
              Tentang Berkah Motorss
            </p>
          </div>
          <h2 className="mb-5 font-heading text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl">
            Mengapa Pengendara di Bekasi Memilih Berkah Motorss?
          </h2>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">
            Kami percaya bengkel motor yang baik bukan cuma soal hasil rapi, tapi juga soal kejujuran
            estimasi biaya dan komunikasi yang enak dengan pemilik motor.
          </p>
        </div>

        {/* 3 Clean Editorial Columns with Top Rules (No Generic Icon Boxes) */}
        <div className="mb-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {WHY_US_ITEMS.map((item, idx) => (
            <article key={item.id} className="border-t-2 border-navy-900 pt-6">
              <p className="mb-4 font-heading text-xs font-bold tracking-[0.18em] text-steel-500">
                0{idx + 1}
              </p>
              <h3 className="mb-4 font-heading text-xl font-bold text-navy-950">{item.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>

        {/* Clean 2-Column Social Proof Links */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <a
            href={social.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-lg bg-editorial-dark p-6 text-white transition-all hover:opacity-95 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-start gap-4">
              <TikTokIcon className="mt-1 h-7 w-7 shrink-0 text-ice-100" />
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-steel-300">
                  TikTok Resmi
                </p>
                <h3 className="mb-1.5 font-heading text-xl font-bold text-white">
                  {social.tiktokHandle}
                </h3>
                <p className="text-sm leading-relaxed text-ice-100/80">
                  {social.tiktokFollowers} Followers · {social.tiktokLikes} Likes — Video hasil
                  garapan &amp; edukasi bengkel.
                </p>
              </div>
            </div>
            <span className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-ice-100 group-hover:text-navy-950">
              Buka TikTok ↗
            </span>
          </a>

          <a
            href={social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-lg border border-navy-950/15 bg-ice-surface p-6 text-navy-950 transition-colors hover:border-navy-900 sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-start gap-4">
              <InstagramIcon className="mt-1 h-7 w-7 shrink-0 text-navy-900" />
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-steel-500">
                  Instagram Resmi
                </p>
                <h3 className="mb-1.5 font-heading text-xl font-bold text-navy-950">
                  {social.instagramHandle}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {social.instagramFollowers} Followers — Galeri servis harian, proyek bore up, dan
                  info bengkel.
                </p>
              </div>
            </div>
            <span className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-navy-900">
              Buka Instagram ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
