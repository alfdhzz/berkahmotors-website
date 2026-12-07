import { useEffect, useRef, useState } from 'react'
import { BUSINESS_INFO, buildWaLink } from '../data/workshop'
import { CloseIcon, WhatsAppIcon } from './Icons'

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onOutsideClick)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onOutsideClick)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const { whatsapp, logoPath } = BUSINESS_INFO

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          id="wa-popover"
          role="dialog"
          aria-label="Pilih Admin WhatsApp Berkah Motorss"
          className="w-[300px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-lg border border-navy-950/15 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-editorial-dark px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <img
                src={logoPath}
                alt="Berkah Motorss"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full object-cover ring-1 ring-ice-100/60"
              />
              <div>
                <p className="font-heading text-sm font-bold text-white">Tanya Mekanik</p>
                <p className="text-xs text-ice-100/80">Berkah Motorss · Tambun Utara</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup jendela WhatsApp"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-ice-100/80 hover:bg-white/10 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 p-4">
            <p className="text-xs font-medium leading-relaxed text-slate-600">
              Pilih admin WhatsApp untuk booking servis CVT, konsultasi kerusakan, atau layanan
              darurat:
            </p>

            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau tanya / booking servis motor.',
                whatsapp.primaryNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 transition-colors hover:bg-emerald-100"
            >
              <div>
                <p className="text-sm font-bold text-navy-950">Admin 1 (Utama)</p>
                <p className="text-xs text-slate-600">
                  {whatsapp.primaryDisplay} · Booking &amp; Konsultasi
                </p>
              </div>
              <span className="font-bold text-wa-green">→</span>
            </a>

            <a
              href={buildWaLink(
                'Halo Berkah Motorss, saya mau tanya / konsultasi servis motor.',
                whatsapp.secondaryNumber
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-between rounded-md border border-navy-950/10 bg-ice-surface px-4 py-3 transition-colors hover:border-steel-500"
            >
              <div>
                <p className="text-sm font-bold text-navy-950">Admin 2 (Alternatif)</p>
                <p className="text-xs text-slate-600">
                  {whatsapp.secondaryDisplay} · Info &amp; Sparepart
                </p>
              </div>
              <span className="font-bold text-navy-900">→</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="wa-popover"
        className="inline-flex min-h-[52px] items-center gap-2.5 rounded-md bg-wa-green px-5 py-3 text-sm font-bold text-white shadow-xl shadow-navy-950/30 transition-colors hover:bg-wa-green-dark sm:text-base"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>Tanya Mekanik</span>
      </button>
    </div>
  )
}
