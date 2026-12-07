import { MapPinIcon, WhatsAppIcon } from './Icons'
import { BUSINESS_INFO, buildWaLink } from '../data/workshop'

export default function FooterLocationSection() {
  const { address, hours, whatsapp, social, shopee, maps, logoPath } = BUSINESS_INFO
  const currentYear = new Date().getFullYear()

  return (
    <footer id="lokasi" className="bg-footer-gradient pb-12 pt-20 text-ice-100/90 lg:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            {/* Brand + Logo */}
            <div className="mb-8 flex items-center gap-4">
              <img
                src={logoPath}
                alt="Logo Berkah Motor"
                width={60}
                height={60}
                loading="lazy"
                className="h-15 w-15 shrink-0 rounded-full object-cover ring-1 ring-ice-100/50"
              />
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                  BERKAH MOTORSS
                </h2>
                <p className="text-sm text-steel-300">
                  Mas Saepul Bengkel · Bengkel &amp; Service Motor Tambun Utara
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="mb-8 space-y-6">
              <div>
                <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-ice-100">
                  Alamat Lengkap Bengkel
                </h3>
                <p className="text-base leading-relaxed text-ice-100/80">
                  Jl. Raya Villa Bekasi Indah 1, RT 01/RW 01, Desa Jejalen Jaya, Kampung Kebon,
                  Kec. Tambun Utara{' '}
                  <strong className="font-semibold text-white">
                    (Persis di {address.landmark})
                  </strong>
                  , Kabupaten Bekasi, Jawa Barat 17510.
                </p>
              </div>

              {/* Clean Operational Hours Ledger */}
              <div className="border-y border-white/15 py-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-white">
                    Jam Operasional
                  </h3>
                  <span className="text-xs font-semibold text-emerald-300">
                    • {hours.emergencyBadge}
                  </span>
                </div>
                <dl className="space-y-3 text-base">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-steel-300">{hours.openDays}</dt>
                    <dd className="font-semibold text-white">{hours.openTime}</dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-steel-300">{hours.closedDay}</dt>
                    <dd className="font-semibold text-amber-300">{hours.closedLabel}</dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-steel-300">Konsultasi WhatsApp</dt>
                    <dd className="font-medium text-ice-100">Aktif Merespons Pelanggan</dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-steel-300">*{hours.note}</p>
              </div>

              {/* Dual WhatsApp Admin Contacts */}
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-ice-100">
                  WhatsApp Booking &amp; Konsultasi
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={buildWaLink(
                      'Halo Admin 1 Berkah Motorss, saya mau booking servis motor.',
                      whatsapp.primaryNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-md border border-white/15 bg-navy-950/50 px-4 py-3 transition-colors hover:border-ice-100"
                  >
                    <div>
                      <p className="text-xs font-medium text-emerald-400">Admin 1 (Utama)</p>
                      <p className="font-heading text-base font-bold text-white">
                        {whatsapp.primaryDisplay}
                      </p>
                    </div>
                    <span className="text-ice-100" aria-hidden="true">
                      →
                    </span>
                  </a>

                  <a
                    href={buildWaLink(
                      'Halo Admin 2 Berkah Motorss, saya mau konsultasi servis motor.',
                      whatsapp.secondaryNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-md border border-white/15 bg-navy-950/50 px-4 py-3 transition-colors hover:border-ice-100"
                  >
                    <div>
                      <p className="text-xs font-medium text-steel-300">Admin 2 (Alternatif)</p>
                      <p className="font-heading text-base font-bold text-white">
                        {whatsapp.secondaryDisplay}
                      </p>
                    </div>
                    <span className="text-steel-300" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-md bg-ice-100 px-6 py-3.5 text-base font-bold text-navy-950 transition-colors hover:bg-white"
              >
                <MapPinIcon className="h-5 w-5 shrink-0" />
                <span>Buka Rute di Google Maps</span>
              </a>

              <a
                href={buildWaLink('Halo Berkah Motorss, saya mau tanya servis motor.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-md bg-wa-green px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-wa-green-dark"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Chat WhatsApp Sekarang</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Map Embed */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-navy-950 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                  Peta Lokasi Bengkel
                </span>
                <span className="text-xs text-steel-300">{address.landmark}</span>
              </div>
              <div className="relative min-h-[360px] flex-1 bg-navy-950">
                <iframe
                  title="Peta Lokasi Berkah Motorss Tambun Utara, Bekasi"
                  src={maps.embedUrl}
                  className="h-full min-h-[360px] w-full border-0 lg:min-h-[460px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-steel-300 sm:flex-row">
          <p>© {currentYear} Berkah Motorss (Mas Saepul Bengkel). Hak Cipta Dilindungi.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={shopee.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Shopee
            </a>
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href={social.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
