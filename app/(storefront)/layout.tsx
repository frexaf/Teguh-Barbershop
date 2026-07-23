import { Container } from '@tokoqu/ui'
import { StoreHeader } from '@/components/layout/StoreHeader'
import { CartProvider } from '@/lib/cart-store'
import { siteConfig } from '@/config/site.config'

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <StoreHeader />
      <Container className="min-h-dvh py-4">{children}</Container>

      <footer className="border-t border-[var(--color-border)] py-9 text-center">
        <p className="font-display text-lg font-semibold tracking-tight">
          {siteConfig.businessName}
        </p>
        <p className="mt-1 text-xs text-[var(--color-foreground-muted)]">{siteConfig.tagline}</p>
        <p className="eyebrow mt-4 text-[var(--color-foreground-muted)]">
          © {new Date().getFullYear()} {siteConfig.businessName}
        </p>
      </footer>
    </CartProvider>
  )
}
