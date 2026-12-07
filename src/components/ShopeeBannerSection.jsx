import { ExternalLinkIcon, ShoppingBagIcon } from './Icons'
import { BUSINESS_INFO } from '../data/workshop'

export default function ShopeeBannerSection() {
  const { shopee, logoPath } = BUSINESS_INFO

  return (
    <section id="sparepart-shopee" className="bg-ice-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-lg bg-shopee-gradient text-white shadow-xl shadow-navy-950/15">
          <div className="grid grid-cols-1 items-center gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-ice-100/70" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ice-100">
                  Shopee Official Store · {shopee.storeId}
                </p>
              </div>

              <h2 className="mb-5 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Butuh Sparepart Original atau Racing? Belanja Online di Shopee Kami!
              </h2>

              <p className="mb-8 max-w-xl text-base leading-relaxed text-ice-100/85 sm:text-lg sm:leading-relaxed">
                Tersedia suku cadang motor matic &amp; sport, komponen CVT, kampas ganda, roller,
                v-belt, hingga part upgrade performa. Siap kirim ke seluruh Indonesia atau langsung
                pasang di bengkel.
              </p>

              <a
                href={shopee.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-md bg-shopee px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-navy-950/30 transition-colors hover:bg-shopee-dark sm:w-auto"
              >
                <ShoppingBagIcon className="h-5 w-5 shrink-0" />
                <span>Kunjungi Toko Shopee</span>
                <ExternalLinkIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>

            {/* Right Store Ledger */}
            <div className="border-t border-white/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div className="mb-8 flex items-center gap-4">
                <img
                  src={logoPath}
                  alt={`Toko Shopee ${shopee.storeId}`}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-full object-cover ring-1 ring-ice-100/60"
                />
                <div>
                  <h3 className="font-heading text-xl font-bold text-white">{shopee.storeName}</h3>
                  <p className="text-sm text-ice-100/80">ID Toko: {shopee.storeId}</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-6 border-y border-white/15 py-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ice-100/70">
                    Rating Toko
                  </dt>
                  <dd className="mt-1.5 font-heading text-3xl font-extrabold text-white">
                    {shopee.rating} <span className="text-lg font-semibold text-ice-100">/ 5.0</span>
                  </dd>
                  <p className="mt-1 text-xs text-ice-100/75">{shopee.reviews} Penilaian</p>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ice-100/70">
                    Katalog Produk
                  </dt>
                  <dd className="mt-1.5 font-heading text-3xl font-extrabold text-ice-100">
                    {shopee.products}
                  </dd>
                  <p className="mt-1 text-xs text-ice-100/75">Sparepart Ori &amp; Racing</p>
                </div>
              </dl>

              <p className="mt-5 text-sm leading-relaxed text-ice-100/80">
                Pengiriman ke seluruh Indonesia dengan pengemasan aman langsung dari bengkel kami di
                Tambun Utara.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
