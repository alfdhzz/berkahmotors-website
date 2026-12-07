import { useMemo } from 'react'
import { BUSINESS_INFO, buildWaLink } from '../data/workshop'
import { ArrowRightIcon, WhatsAppIcon } from './Icons'

function getWorkshopStatusWIB() {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Jakarta',
      weekday: 'short',
      hour: '2-digit',
      hour12: false,
    })
    const parts = formatter.formatToParts(new Date())
    const weekday = parts.find((p) => p.type === 'weekday')?.value || ''
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '10', 10)

    if (weekday === 'Fri') {
      return { label: 'Jumat Libur • WA Konsultasi Aktif', dotClass: 'bg-amber-400' }
    }
    if (hour >= 8 && hour < 20) {
      return { label: 'Buka Hari Ini • 08.00 – 20.00 WIB', dotClass: 'bg-emerald-400' }
    }
    return { label: 'Sabtu – Kamis • 08.00 – 20.00 WIB', dotClass: 'bg-ice-100' }
  } catch {
    return { label: 'Sabtu – Kamis • 08.00 – 20.00 WIB', dotClass: 'bg-emerald-400' }
  }
}

export default function HeroSection() {
  const status = useMemo(() => getWorkshopStatusWIB(), [])
  const heroBookingUrl = buildWaLink(
    'Halo Berkah Motorss, saya mau booking servis motor. Mohon info jadwal yang tersedia.'
  )

  return (
    <section id="beranda" className="bg-hero-gradient text-white">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-24 lg:pt-24">
        {/* Asymmetric Editorial Split: Copy Left (6 cols) + Real Workshop Photography Right (6 cols) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            {/* Editorial Eyebrow Line (No AI Pill Badge) */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-ice-100/70" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ice-100">
                Tambun Utara, Bekasi · Shopee {BUSINESS_INFO.shopee.rating}★
              </p>
            </div>

            {/* Crisp Solid Editorial Headline */}
            <h1 className="mb-6 font-heading text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Solusi Perawatan &amp; Performa Motor Terbaik di Tambun Utara.
            </h1>

            <p className="mb-10 max-w-xl text-base leading-relaxed text-ice-100/85 sm:text-lg sm:leading-relaxed">
              Spesialis Servis CVT, Injeksi, Kelistrikan, hingga Bore Up &amp; Turun Mesin.
              Dikerjakan langsung oleh <strong className="font-semibold text-white">Mas Saepul</strong>{' '}
              &amp; tim dengan estimasi harga jujur sebelum pengerjaan.
            </p>

            {/* Crisp Action Row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={heroBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-md bg-ice-100 px-7 py-3.5 text-base font-bold text-navy-950 transition-colors hover:bg-white"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-navy-900" />
                <span>Booking Servis Sekarang</span>
              </a>

              <a
                href="#paket-cvt"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-ice-100 hover:bg-white/5"
              >
                <span>Lihat Daftar Harga CVT</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Documentary Workshop Photograph with Architectural Caption Bar */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-white/15 bg-navy-950 shadow-2xl shadow-navy-950/60">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                <img
                  src="/hero-bengkel.jpg"
                  alt="Mekanik Berkah Motorss sedang melakukan servis CVT motor matic di bengkel Tambun Utara"
                  width={1280}
                  height={800}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/85 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${status.dotClass}`} />
                    {status.label}
                  </span>
                  <span className="text-ice-100/90">Depan SMA/SMK Yadika 13</span>
                </div>
              </div>

              <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-navy-950/90 px-5 py-4 text-sm">
                <div className="flex items-center gap-3">
                  <img
                    src={BUSINESS_INFO.logoPath}
                    alt="Logo Berkah Motor"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-ice-100/40"
                  />
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      {BUSINESS_INFO.brandName}
                    </p>
                    <p className="text-xs text-steel-300">Kepala Mekanik: {BUSINESS_INFO.owner}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-ice-100">
                  Servis CVT Mulai Rp 35.000
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Clean Typographic Social Proof Ledger (Zero AI Icon Boxes) */}
        <div className="mt-16 border-t border-white/15 pt-8 lg:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
            <div className="sm:pr-8">
              <p className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {BUSINESS_INFO.social.tiktokFollowers}
              </p>
              <p className="mt-1 text-sm text-ice-100/75">
                Pengikut TikTok ({BUSINESS_INFO.social.tiktokHandle} · {BUSINESS_INFO.social.tiktokLikes} Likes)
              </p>
            </div>

            <div className="sm:px-8">
              <p className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {BUSINESS_INFO.social.instagramFollowers}
              </p>
              <p className="mt-1 text-sm text-ice-100/75">
                Pengikut Instagram ({BUSINESS_INFO.social.instagramHandle})
              </p>
            </div>

            <div className="sm:pl-8">
              <p className="font-heading text-2xl font-extrabold text-ice-100 sm:text-3xl">
                {BUSINESS_INFO.shopee.products} Produk
              </p>
              <p className="mt-1 text-sm text-ice-100/75">
                Sparepart di Shopee {BUSINESS_INFO.shopee.storeId} · Rating {BUSINESS_INFO.shopee.rating}/5.0
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
