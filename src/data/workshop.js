export const BUSINESS_INFO = {
  brandName: 'Berkah Motorss',
  tagline: 'Bengkel & Service Motor',
  owner: 'Mas Saepul',
  logoPath: '/logo-berkah-motor.jpg',
  address: {
    short: 'Jl. Raya Villa Bekasi Indah 1, Jejalen Jaya, Tambun Utara, Bekasi.',
    landmark: 'Depan SMA/SMK Yadika 13',
  },
  hours: {
    openDays: 'Sabtu – Kamis',
    openTime: '08.00 – 20.00 WIB',
    closedDay: 'Jumat',
    closedLabel: 'Tutup / Libur Bengkel',
    note: 'Buka Setiap Hari (Jumat Tutup / Sesuai Jadwal). Disarankan booking via WhatsApp agar tidak antre lama.',
    emergencyBadge: 'Melayani Konsultasi / Darurat',
  },
  whatsapp: {
    primaryNumber: '6287811543482',
    primaryDisplay: '0878-1154-3482',
    secondaryNumber: '6285814290965',
    secondaryDisplay: '0858-1429-0965',
  },
  social: {
    instagramHandle: '@berkah_motorss12',
    instagramUrl: 'https://www.instagram.com/berkah_motorss12/',
    instagramFollowers: '2.7K+',
    tiktokHandle: '@berkahmotorss2',
    tiktokUrl: 'https://www.tiktok.com/@berkahmotorss2',
    tiktokFollowers: '3.1K+',
    tiktokLikes: '31.5K+',
  },
  shopee: {
    storeId: 'Berkah12motor',
    storeName: 'BERKAH MOTORSS',
    url: 'https://id.shp.ee/eK74S7XK',
    rating: '4.9',
    reviews: '264+',
    products: '323+',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=SMA+Yadika+13+Jl+Raya+Villa+Bekasi+Indah+1+Jejalen+Jaya+Tambun+Utara+Bekasi',
    embedUrl:
      'https://maps.google.com/maps?q=SMA%20Yadika%2013%20Tambun%20Utara%20Bekasi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
}

export function buildWaLink(message, number = BUSINESS_INFO.whatsapp.primaryNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Paket Servis CVT', href: '#paket-cvt' },
  { label: 'Sparepart Shopee', href: '#sparepart-shopee' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Lokasi', href: '#lokasi' },
]

export const CVT_CHECKLIST = [
  'Pembersihan Case CVT',
  'Pembersihan Pulley Depan + Roller',
  'Pembersihan Pulley Belakang',
  'Pembersihan Mangkok Ganda + Kampas',
  'Greasing Pulley (Pelumasan khusus)',
  'Conditioning V-Belt',
]

export const CVT_PACKAGES = [
  {
    id: 'under-150',
    badge: '110cc – 125cc',
    title: 'Matic di Bawah 150cc',
    price: 'Rp 35.000',
    popular: false,
    models:
      'Honda Beat, Scoopy, Genio, Vario 110/125, Yamaha Mio Series, Fazzio, dan motor matic harian di bawah 150cc lainnya.',
    waMessage:
      'Halo Berkah Motorss, saya mau booking Servis CVT paket Rp 35.000 untuk motor ...',
  },
  {
    id: '150-160',
    badge: '150cc – 160cc',
    title: 'Matic 150cc – 160cc',
    price: 'Rp 50.000',
    popular: true,
    models:
      'Yamaha NMAX, Aerox, Lexi, Honda PCX 150/160, ADV 150/160, Vario 150/160, dan matic kelas 150cc–160cc lainnya.',
    waMessage:
      'Halo Berkah Motorss, saya mau booking Servis CVT paket Rp 50.000 (150cc-160cc) untuk motor ...',
  },
  {
    id: '250-up',
    badge: '250cc ke Atas',
    title: 'Matic 250cc ke Atas',
    price: 'Rp 65.000',
    popular: false,
    models:
      'Yamaha XMAX, Honda ADV 250 / Forza, dan big scooter 250cc ke atas untuk performa touring yang halus dan responsif.',
    waMessage:
      'Halo Berkah Motorss, saya mau booking Servis CVT paket Rp 65.000 (250cc+) untuk motor ...',
  },
]

export const WHY_US_ITEMS = [
  {
    id: 'harga-jujur',
    title: 'Harga Jujur & Transparan',
    description:
      'Rincian biaya dijelaskan di awal sebelum pengerjaan dimulai. Tidak ada biaya tersembunyi atau penggantian komponen tanpa persetujuan Anda.',
  },
  {
    id: 'mekanik-ahli',
    title: 'Mekanik Berpengalaman',
    description:
      'Ditangani langsung oleh Mas Saepul & tim yang ahli di bidang motor matic 110cc–250cc maupun sport, dari servis ringan hingga bore up.',
  },
  {
    id: 'komunitas-aktif',
    title: 'Komunitas & Edukasi Aktif',
    description:
      'Dokumentasi pengerjaan nyata, tips perawatan motor, dan hasil garapan bisa Anda lihat langsung di TikTok @berkahmotorss2 dan Instagram @berkah_motorss12.',
  },
]
