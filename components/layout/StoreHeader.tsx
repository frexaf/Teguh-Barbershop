'use client'

import Link from 'next/link'
import { LuShoppingCart } from 'react-icons/lu'
import { Navbar } from '@tokoqu/ui'
import { siteConfig } from '@/config/site.config'
import { useCart } from '@/lib/cart-store'

/** Template-owned header for the retail catalog, with a live cart count. */
export function StoreHeader() {
  const { totalItems } = useCart()

  return (
    <Navbar>
      <Link
        href="/"
        className="font-display text-xl font-semibold tracking-tight"
      >
        {siteConfig.businessName}
      </Link>
      <div className="flex items-center gap-5">
        <Link href="/cart" aria-label="Lihat keranjang" className="relative p-1">
          <LuShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-[var(--accent,var(--color-brand))] px-1 text-xs font-bold text-white tabular-nums">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </Navbar>
  )
}
