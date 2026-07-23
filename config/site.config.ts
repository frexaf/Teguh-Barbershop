/**
 * ★ THE MAIN FILE INTERNS EDIT ★
 *
 * Everything client-specific lives here. Change these values to rebrand the
 * whole site — no need to touch components or logic.
 */
export const siteConfig = {
  businessName: 'Barber Teguh',

  // Tenant slug — the `{slug}` segment of the backend's public routes
  // (`/public/<slug>/products`, `/orders`, …). Must match the tenant in the
  // backend. Only used when NEXT_PUBLIC_API_URL is set; otherwise local data.
  slug: 'barber-teguh',

  tagline: 'Belanja mudah — transfer & konfirmasi lewat WhatsApp.',
  logo: '',
  primaryColor: '#0F766E', // emerald — brand color for buttons, prices, highlights
  accentColor: '#D4A24E', // gold — badges, cart count, small accents

  // Mode admin: 'transfer' = transfer bank + konfirmasi WhatsApp + daftar pengiriman.
  commerceMode: 'transfer' as const,

  // Hero foto full-bleed di halaman utama. Kosongkan untuk pakai latar polos.
  coverImage:
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=70',

  whatsappNumber: '6281234567890',

  // Shown on checkout for manual bank transfer.
  bankAccount: {
    bank: 'BCA',
    accountNumber: '1234567890',
    accountName: 'Faraway Label',
  },

  // ---- Lokasi & kontak (ditampilkan di bagian bawah halaman) ----
  address: 'Jalan Cikini Raya No. 42, Jakarta Pusat, Indonesia',
  // Google Maps → Share → Embed a map → salin nilai `src` dari iframe.
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3208471841953!2d106.82966762346898!3d-6.194457760644906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e6e6e6e6e7%3A0x6e6e6e6e6e6e6e6e!2sCikini!5e0!3m2!1sid!2sid!4v1234567890',

  currency: 'IDR',
} as const

export type SiteConfig = typeof siteConfig
