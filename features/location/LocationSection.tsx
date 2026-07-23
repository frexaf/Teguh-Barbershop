import { LuMapPin, LuExternalLink } from 'react-icons/lu'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '@/config/site.config'

/**
 * Lokasi + kontak WhatsApp di bagian bawah halaman. Sengaja bersudut tajam
 * (sharp corners) agar selaras dengan gaya khas template faraway. Full-bleed
 * lewat `-mx-4` supaya pita latar menyentuh tepi layar.
 */
export function LocationSection() {
  return (
    <section
      id="location"
      className="-mx-4 mt-8 scroll-mt-20 border-t-2 border-[var(--color-foreground)] bg-[var(--color-surface-muted)] px-4 py-10"
    >
      {/* Header */}
      <div className="mb-6">
        <div className="mb-3 inline-flex items-center justify-center border-2 border-[var(--color-foreground)] bg-[var(--color-surface)] p-2.5">
          <LuMapPin className="h-5 w-5 text-[var(--color-brand)]" />
        </div>
        <p className="eyebrow text-[var(--color-foreground-muted)]">Lokasi & Kontak</p>
        <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight">
          Kunjungi & Hubungi Kami
        </h2>
        <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">
          Datang langsung ke toko atau chat kami lewat WhatsApp.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Peta */}
        <div className="flex flex-col gap-3 md:order-2">
          <div className="overflow-hidden border-2 border-[var(--color-foreground)]">
            <iframe
              width="100%"
              height={260}
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={siteConfig.mapsEmbedUrl}
              title={`Peta lokasi ${siteConfig.businessName}`}
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(siteConfig.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--color-brand)] px-6 font-medium text-[var(--color-brand-foreground)] transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <span>Buka di Google Maps</span>
            <LuExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4 md:order-1">
          {/* Alamat */}
          <div className="border-2 border-[var(--color-foreground)] bg-[var(--color-surface)] p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--color-surface-muted)]">
                <LuMapPin className="h-5 w-5 text-[var(--color-brand)]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-[var(--color-foreground-muted)]">
                  ALAMAT
                </p>
                <p className="mt-1 text-base font-medium leading-relaxed">{siteConfig.address}</p>
              </div>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="border-2 border-[var(--color-foreground)] bg-[var(--color-surface)] p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--color-surface-muted)]">
                <FaWhatsapp className="h-5 w-5 text-[#25D366]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="eyebrow text-[var(--color-foreground-muted)]">
                  HUBUNGI KAMI
                </p>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-base font-medium text-[var(--color-brand)] hover:opacity-80"
                >
                  Chat WhatsApp
                  <LuExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
