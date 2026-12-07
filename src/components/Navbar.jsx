import { useEffect, useState } from 'react'
import { BUSINESS_INFO, NAV_LINKS, buildWaLink } from '../data/workshop'
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const bookingUrl = buildWaLink('Halo Berkah Motorss, saya ingin booking servis motor.')

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-navy-950/40' : ''
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Logo + Brand */}
        <a
          href="#beranda"
          className="group flex min-h-[48px] items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ice-100"
        >
          <img
            src={BUSINESS_INFO.logoPath}
            alt="Logo Berkah Motor - Bengkel & Service Motor"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-ice-100/50 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-base font-extrabold tracking-tight text-white sm:text-lg">
              BERKAH MOTORSS
            </span>
            <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-steel-300">
              {BUSINESS_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Center: Desktop Nav */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ice-100/75 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[46px] items-center justify-center gap-2 rounded-md bg-wa-green px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-wa-green-dark sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Booking via WA</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-white/15 bg-navy-900/60 text-ice-100 transition-colors hover:border-ice-100/50 hover:text-white lg:hidden"
          >
            {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-navy-950 px-5 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center border-b border-white/5 px-2 text-base font-medium text-ice-100/90 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-md bg-wa-green px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-wa-green-dark"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Booking via WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
