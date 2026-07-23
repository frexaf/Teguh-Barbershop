'use client'

import { Button } from '@tokoqu/ui'
import { formatIDR } from '@tokoqu/shared/utils'
import type { Product } from '@tokoqu/shared/types'
import { useCart, lineKey } from '@/lib/cart-store'
import { QtyStepper } from '@/components/QtyStepper'
import { ProductImage } from '@/components/ProductImage'

interface ProductCardProps {
  product: Product
  /** Open the detail drawer (full photo + description + catatan). */
  onOpenDetail: (product: Product) => void
}

/**
 * Editorial catalog card: hairline-framed photo, restrained type, and an
 * ink-outline "Tambah" button that turns into a − / qty / + stepper once the
 * note-less line of this product is in the cart.
 */
export function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const { lines, add, setQty } = useCart()
  const soldOut = !product.available

  // The "quick add" line is the note-less variant of this product.
  const id = lineKey(product.id)
  const line = lines.find((l) => l.id === id)

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        aria-label={`Lihat detail ${product.name}`}
        className="group relative block cursor-pointer overflow-hidden border border-[var(--color-border)]"
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          category={product.category}
          aspect="portrait"
          sizes="(max-width: 640px) 50vw, 240px"
          className="w-full rounded-none border-0 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {soldOut && (
          <span className="eyebrow absolute left-0 top-0 bg-[var(--color-foreground)] px-2 py-1 text-white">
            Habis
          </span>
        )}
        {product.category && (
          <span className="eyebrow absolute bottom-0 left-0 bg-[var(--color-surface)]/90 px-2 py-1 text-[var(--color-foreground-muted)]">
            {product.category}
          </span>
        )}
      </button>

      <div className="mt-3 flex flex-1 flex-col">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="cursor-pointer text-left"
        >
          <p className="line-clamp-2 text-sm font-medium leading-snug">{product.name}</p>
        </button>
        <p className="mt-1 text-sm font-semibold tabular-nums">{formatIDR(product.price)}</p>

        <div className="mt-3">
          {soldOut ? (
            <Button
              size="sm"
              fullWidth
              variant="outline"
              disabled
              className="border-[var(--color-border)] text-xs uppercase tracking-[0.1em]"
            >
              Stok habis
            </Button>
          ) : line ? (
            <QtyStepper
              qty={line.qty}
              label={product.name}
              onDec={() => setQty(id, line.qty - 1)}
              onInc={() => setQty(id, line.qty + 1)}
            />
          ) : (
            <Button
              size="sm"
              fullWidth
              variant="outline"
              onClick={() => add(product)}
              aria-label={`Tambah ${product.name} ke keranjang`}
              className="border-[var(--color-foreground)] text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[var(--color-foreground)] hover:text-[var(--color-surface)]"
            >
              + Keranjang
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
