import Image from 'next/image'
import { siteConfig } from '@/config/site.config'
import { CatalogGrid } from '@/features/catalog/CatalogGrid'
import { CartBar } from '@/features/cart/CartBar'
import { LocationSection } from '@/features/location/LocationSection'

export default function HomePage() {
  return (
    <>
      {/* Hero — full-bleed lifestyle photo with the wordmark overlaid. */}
      <section className="relative -mx-4 -mt-4 flex min-h-[62svh] items-end overflow-hidden">
        {siteConfig.coverImage ? (
          <Image
            src={siteConfig.coverImage}
            alt={siteConfig.businessName}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-[var(--color-brand)]" />
        )}
        {/* Legibility scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

        <div className="relative w-full px-5 pb-8">
          <p className="eyebrow text-white/80">Koleksi 2026</p>
          <h1 className="font-display mt-2 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl">
            {siteConfig.businessName}
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/85">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* Section header */}
      <div className="mb-4 mt-7 flex items-baseline justify-between border-b border-[var(--color-foreground)] pb-2">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Katalog</h2>
        <span className="eyebrow text-[var(--color-foreground-muted)]">Pilih &amp; pesan</span>
      </div>

      <CatalogGrid />
      <LocationSection />
      <CartBar />
    </>
  )
}
