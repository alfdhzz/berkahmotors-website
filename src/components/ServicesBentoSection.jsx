import { ArrowRightIcon } from './Icons'
import { buildWaLink } from '../data/workshop'

export default function ServicesBentoSection() {
  return (
    <section id="layanan" className="border-y border-navy-950/10 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-navy-900" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-steel-500">
                Layanan Bengkel Lengkap
              </p>
            </div>
            <h2 className="mb-5 font-heading text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl">
              Perawatan Harian Hingga Upgrade Performa Mesin
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg sm:leading-relaxed">
              Selain spesialis CVT, Berkah Motorss menangani berbagai keluhan mesin, sistem injeksi,
              kelistrikan, hingga modifikasi performa harian dan touring.
            </p>
          </div>

          <a
            href={buildWaLink('Halo Berkah Motorss, saya mau konsultasi keluhan motor saya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-fit items-center gap-2 rounded-md border border-navy-950/20 px-5 py-3 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-950 hover:bg-navy-950 hover:text-white"
          >
            <span>Konsultasi Keluhan Motor</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        {/* Architectural Bento Grid (Numbered 01–05, No AI Icon Boxes) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {/* 01. Spesialis Injeksi & Tune Up */}
          <article className="flex flex-col justify-between rounded-lg border border-navy-950/12 bg-ice-surface p-6 transition-colors hover:border-steel-500 sm:p-8 md:col-span-4">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-navy-950/10 pb-4">
                <span className="font-heading text-sm font-bold tracking-wider text-steel-500">
                  01
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/70">
                  Throttle Body · Reset ECU
                </span>
              </div>
              <h3 className="mb-4 font-heading text-2xl font-bold text-navy-950">
                Spesialis Injeksi &amp; Tune Up
              </h3>
              <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600">
                Pembersihan throttle body, reset ECU, pengecekan sensor injeksi, dan optimasi
                pembakaran agar konsumsi BBM tetap irit serta tarikan gas kembali responsif tanpa
                brebet.
              </p>
            </div>
            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau tanya layanan Spesialis Injeksi & Tune Up.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-steel-300 underline-offset-4 transition-colors hover:text-steel-500"
            >
              <span>Tanya Layanan Injeksi</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </article>

          {/* 02. Kelistrikan & Lampu */}
          <article className="flex flex-col justify-between rounded-lg border border-navy-950/12 bg-white p-6 transition-colors hover:border-steel-500 sm:p-8 md:col-span-2">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-navy-950/10 pb-4">
                <span className="font-heading text-sm font-bold tracking-wider text-steel-500">
                  02
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/70">
                  Biled &amp; Kabel Bodi
                </span>
              </div>
              <h3 className="mb-4 font-heading text-xl font-bold text-navy-950">
                Kelistrikan &amp; Lampu
              </h3>
              <p className="mb-8 text-base leading-relaxed text-slate-600">
                Perbaikan kabel bodi, pasang alarm, upgrade lampu Biled/Proji rapi, dan perbaikan
                kelistrikan pengisian aki.
              </p>
            </div>
            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau tanya layanan Kelistrikan & Lampu Biled/Proji.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-steel-300 underline-offset-4 transition-colors hover:text-steel-500"
            >
              <span>Tanya Kelistrikan</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </article>

          {/* 03. Turun Mesin (Overhaul) */}
          <article className="flex flex-col justify-between rounded-lg border border-navy-950/12 bg-white p-6 transition-colors hover:border-steel-500 sm:p-8 md:col-span-2">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-navy-950/10 pb-4">
                <span className="font-heading text-sm font-bold tracking-wider text-steel-500">
                  03
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/70">
                  Engine Overhaul
                </span>
              </div>
              <h3 className="mb-4 font-heading text-xl font-bold text-navy-950">
                Turun Mesin (Overhaul)
              </h3>
              <p className="mb-8 text-base leading-relaxed text-slate-600">
                Perbaikan mesin ngebul, ganti stang seher, skir klep, dan pembersihan ruang bakar
                menyeluruh dengan presisi.
              </p>
            </div>
            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau konsultasi Turun Mesin (Overhaul).'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-steel-300 underline-offset-4 transition-colors hover:text-steel-500"
            >
              <span>Konsultasi Overhaul</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </article>

          {/* 04. Bore Up & Upgrade Performa */}
          <article className="flex flex-col justify-between rounded-lg bg-editorial-dark p-6 text-white shadow-lg sm:p-8 md:col-span-4">
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-heading text-sm font-bold tracking-wider text-ice-100">
                  04
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-steel-300">
                  Harian &amp; Touring Spec
                </span>
              </div>
              <h3 className="mb-4 font-heading text-2xl font-bold text-white">
                Bore Up &amp; Upgrade Performa
              </h3>
              <p className="mb-8 max-w-xl text-base leading-relaxed text-ice-100/80">
                Custom kirian CVT, porting polish, dan setting mesin harian maupun touring. Diracik
                sesuai karakter berkendara Anda agar tenaga naik signifikan namun tetap aman dipakai
                harian.
              </p>
            </div>
            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau konsultasi Bore Up / Upgrade Performa motor.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-ice-100 underline decoration-steel-300/60 underline-offset-4 transition-colors hover:text-white"
            >
              <span>Konsultasi Racikan Mesin</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </article>

          {/* 05. Servis Ringan & Ganti Oli */}
          <article className="flex flex-col justify-between gap-6 rounded-lg border border-navy-950/12 bg-ice-surface p-6 sm:p-8 md:col-span-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="font-heading text-sm font-bold tracking-wider text-steel-500">
                  05
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/70">
                  Perawatan Rutin Berkala
                </span>
              </div>
              <h3 className="mb-2.5 font-heading text-xl font-bold text-navy-950 sm:text-2xl">
                Servis Ringan &amp; Ganti Oli Berkala
              </h3>
              <p className="text-base leading-relaxed text-slate-600">
                Perawatan rutin berkala untuk menjaga keawetan komponen mesin, pengecekan
                pengereman, filter udara, busi, serta penggantian oli mesin &amp; oli gardan sesuai
                rekomendasi pabrikan.
              </p>
            </div>
            <a
              href={buildWaLink('Halo Berkah Motorss, saya mau booking Servis Ringan & Ganti Oli.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-md bg-navy-950 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-900"
            >
              <span>Booking Servis Ringan</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
