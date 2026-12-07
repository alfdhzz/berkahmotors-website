import { ArrowRightIcon } from './Icons'
import { CVT_CHECKLIST, CVT_PACKAGES, buildWaLink } from '../data/workshop'

export default function CvtPricingSection() {
  return (
    <section id="paket-cvt" className="bg-ice-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Top Split: Heading + 6-Step Spec List on Left, Close-up CVT Photo on Right */}
        <div className="mb-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-navy-900" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel-500">
                Harga Jujur &amp; Transparan
              </p>
            </div>

            <h2 className="mb-5 font-heading text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl">
              Paket Spesialis Servis CVT
            </h2>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">
              Tarikan motor kembali enteng, bebas gredek, dan akselerasi maksimal. Setiap paket
              mencakup 6 tahap pengerjaan menyeluruh standar bengkel Berkah Motorss:
            </p>

            {/* Numbered Mechanic Spec Checklist (01–06) */}
            <ol className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-navy-950/10 pt-6 sm:grid-cols-2">
              {CVT_CHECKLIST.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-3.5 text-base leading-relaxed text-navy-950"
                >
                  <span className="font-heading text-xs font-bold tracking-wider text-steel-500">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-navy-950/10 bg-white shadow-md">
              <img
                src="/cvt-service.jpg"
                alt="Komponen pulley CVT, roller, mangkok ganda, dan V-belt yang telah dibersihkan"
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-navy-950/10 px-5 py-3.5 text-xs font-medium text-slate-600">
                <span>Pembersihan menyeluruh &amp; greasing khusus</span>
                <span className="font-semibold text-navy-900">Bebas Gredek</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3 Architectural Price Cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {CVT_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-lg p-6 transition-all duration-300 sm:p-8 ${
                pkg.popular
                  ? 'bg-editorial-dark text-white shadow-2xl shadow-navy-950/20 ring-1 ring-white/10'
                  : 'border border-navy-950/12 bg-white text-navy-950 hover:border-steel-500'
              }`}
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      pkg.popular ? 'text-ice-100' : 'text-steel-500'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  {pkg.popular && (
                    <span className="rounded-sm bg-ice-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                      Paling Populer
                    </span>
                  )}
                </div>

                <h3
                  className={`mb-4 font-heading text-2xl font-bold ${
                    pkg.popular ? 'text-white' : 'text-navy-950'
                  }`}
                >
                  {pkg.title}
                </h3>

                <div
                  className={`mb-6 flex items-baseline gap-2 border-b pb-6 ${
                    pkg.popular ? 'border-white/15' : 'border-navy-950/10'
                  }`}
                >
                  <span
                    className={`font-heading text-4xl font-extrabold tracking-tight ${
                      pkg.popular ? 'text-ice-100' : 'text-navy-950'
                    }`}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      pkg.popular ? 'text-steel-300' : 'text-slate-500'
                    }`}
                  >
                    / pengerjaan
                  </span>
                </div>

                <p
                  className={`mb-3 text-xs font-bold uppercase tracking-[0.14em] ${
                    pkg.popular ? 'text-steel-300' : 'text-slate-500'
                  }`}
                >
                  Cocok Untuk Motor
                </p>
                <p
                  className={`mb-8 text-base leading-relaxed ${
                    pkg.popular ? 'text-ice-100/85' : 'text-slate-600'
                  }`}
                >
                  {pkg.models}
                </p>
              </div>

              <a
                href={buildWaLink(pkg.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md px-6 py-3.5 text-base font-semibold transition-colors ${
                  pkg.popular
                    ? 'bg-ice-100 text-navy-950 hover:bg-white'
                    : 'bg-navy-950 text-white hover:bg-navy-900'
                }`}
              >
                <span>Pilih Paket Ini</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
